<template>
  <div
    class="bg-white flex flex-col text-12px xxl:text-14px text-black-lp-300 overflow-hidden h-screen w-full"
  >
    <DetailLayout
      :onBack="goBack"
      :title="progress === -1 ? 'Daftar Siap Dikargo' : $t('Booking Kargo')"
      :vertical-separator="false"
      fullPage
      :is-floating-action="false"
      v-model:leave-page-confirmation="leavePageConfirmation"
      @leave-page="onLeavePage"
      @cancel-leave-page="cancelLeavePage"
      :isTab="progress === -1"
      :usePaddingVertical="`pt-2 pb-6`"
    >
      <template #top-right>
        <div
          v-if="progress === -1"
          class="w-14/20 flex flex-row items-center justify-end space-x-4"
        >
          <div class="w-1/2">
            <SelectSearch
              :isLoading="isLoadingClientPartner"
              :options="listClientParentData"
              keyName="display"
              keyValue="id"
              placeholder="Pilih klien"
              v-model="clientValue"
              @update:model-value="onChangeClient"
              :server-side="false"
            />
          </div>
          <div class="w-2/5">
            <SelectSearch
              @focus="fetchDestinationCity"
              @filter="fetchDestinationCity"
              :isLoading="isLoadingCity"
              :options="optionDestinationCity"
              keyName="name"
              keyValue="code"
              placeholder="Pilih kota tujuan"
              v-model="destinationCityRTC"
              @update:model-value="chooseDestination"
            />
          </div>
          <LpButton
            outline
            textColor="red-lp-100"
            title="Booking Baru"
            fontWeight="semibold"
            color="red-lp-100"
            @click="goToManualBooking"
          />
        </div>
        <template v-if="isRebookingBookNow">
          <div v-show="false">
            <CargoProcessCargo ref="BookingCargo" />
          </div>
          <LpButton
            id="button_choose_flight_create_booking_cargo"
            title="Booking sekarang"
            fontWeight="semibold"
            :disabled="disabledScheduleOption || disabledV2"
            textColor="white"
            @click="handleConfirmRebookingBookNow"
          />
        </template>

        <LpButton
          id="button_choose_flight_create_booking_cargo"
          v-else-if="isSelectSchedule"
          title="Pilih jadwal"
          fontWeight="semibold"
          :disabled="disabledScheduleOption || disabledV2"
          textColor="white"
          @click="showModalPlaneAuto(tokenNgen)"
        />

        <LpButton
          v-if="isButtonTopRight"
          textColor="white"
          :title="$t(titleButtonTopRight)"
          fontWeight="semibold"
          @click="goToThirdStep"
          :disabled="
            !isDisableFindCargo || isErrorDiffPiecesActualThanDimensionPieces
          "
        />
        <CargoProcessCargo @leave-page="onLeavePage" v-if="progress === 2" />
        <CargoProcessCargo
          @leave-page="onLeavePage"
          @onCheckCutOffEditRTC="onCheckCutOffEdit"
          v-if="
            progress === 0 &&
              (isRebookingRTC && form.cargoType === 'plane'
                ? form.flightsData.length
                : isRTC || (isRebookingRTC && form.cargoType !== 'plane')) &&
              progress !== 1
          "
        />
      </template>
      <template #data>
        <ListReadyToCargo @leave-page="onLeavePage" v-if="progress === -1" />
        <FirstStep v-else-if="progress === 0" />
        <SecondStep v-else-if="progress === 1" />
        <ThirdStep v-else-if="progress === 2" />
      </template>
    </DetailLayout>
  </div>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { mixins, Options, Vue } from "vue-class-component";
import TheStepperBookingCargo from "@/app/ui/views/cargo/booking-cargo/components/the-stepper-booking-cargo.vue";
import { defineAsyncComponent } from "vue";
import { CargoController } from "@/app/ui/controllers/CargoController";
import { storeDatatoSessionStorage } from "@/app/infrastructures/misc/SessionStorage";
import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";
import {
  ReadyToCargo,
  ReadyToCargoListEntities,
  RequestReadyToCargoList
} from "@/domain/entities/ReadyToCargo";
import { checkRolePermission,firstCapitalize, formatDate } from "@/app/infrastructures/misc/Utils";
import { CargoInputData, DimensionPerKoliData, CargoData, DimensionPerKoliDetail } from "@/domain/entities/Cargo";
import { OptionsClass, ModalMessageEntities } from "@/domain/entities/MainApp";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { NGenController } from "@/app/ui/controllers/NGenController";
import { getTokenNGen } from "@/app/infrastructures/misc/Cookies";
import { flags } from "@/feature-flags";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import debounce from "lodash/debounce";
import { GTMBookingCargoEvent } from "@/app/infrastructures/misc/gtm-event/custom-events/booking-cargo-event";
import { READY_TO_CARGO } from "@/app/infrastructures/misc/RolePermission";
import { ClientController } from "@/app/ui/controllers/ClientController";
import { FlagsPermissionCargo } from "@/feature-flags/flags-permission-cargo";
import SelectCargo from "./v2/CargoPlaneAutoV2";
const FirstStep = defineAsyncComponent({
  loader: () =>
    import("@/app/ui/views/cargo/booking-cargo/first-step/index.vue")
});
const SecondStep = defineAsyncComponent({
  loader: () =>
    import("@/app/ui/views/cargo/booking-cargo/second-step/index.vue")
});
const ThirdStep = defineAsyncComponent({
  loader: () =>
    import("@/app/ui/views/cargo/booking-cargo/third-step/index.vue")
});
const CargoProcessCargo = defineAsyncComponent({
  loader: () =>
    import(
      "@/app/ui/views/cargo/booking-cargo/third-step/cargo-process-cargo.vue"
    )
});
const ListReadyToCargo = defineAsyncComponent({
  loader: () =>
    import("@/app/ui/views/cargo/booking-cargo/ready-to-cargo-flow/index.vue")
});
import { getDataSessionStorage } from "@/app/infrastructures/misc/Utils";

@Options({
  components: {
    CargoProcessCargo,
    TheStepperBookingCargo,
    FirstStep,
    SecondStep,
    ThirdStep,
    ListReadyToCargo
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      if (this.sttResultFinal.length) {
        this.onReset();
      }
      next();
    }
    if (this.answerLeavingPage || this.isFromCutOff) {
      CargoController.setIsFromCutOff(false);
      next();
    } else {
      this.leavePageConfirmation = true;
      this.nextPath = to.path;
      next(false);
    }
  }
})
export default class BookingCargo extends mixins(SelectCargo) {
  created() {
    this.checkFlowBooking();
    CargoController.resetForm();
    ClientController.getRTCListClientParent(CargoController.activeTabs);
    this.$posthog.startSessionRecording();
  }
  get listClientParentData() {
    const defaultData = [
      {
        id: "Semua klien",
        name: "Semua klien",
        code: "",
        display: "Semua klien",
        isActive: false
      }
    ];
    const clients = this.clientParentData.map((item: any) => ({
      id: item.id,
      name: item.name,
      code: item.code,
      display: item.name,
      isActive: false
    }));
    return defaultData.concat(clients);
  }
  get clientValue() {
    return CargoController.clientValue;
  }
  get clientParentData() {
    return ClientController.clientParentData;
  }
  get isLoadingClientPartner() {
    return ClientController.isLoading;
  }
  onChangeClient(value: any) {
    CargoController.setClientValue(value);
    this.onChangePagination(1);
  }

  get isFromCutOff() {
    return CargoController.isFromCutOff;
  }

  fetchDestinationCity = debounce((search: string) => {
    LocationController.getCityList({
      search: search,
      status: "",
      page: 1,
      limit: 10
    });
  }, 250);

  get isLoadingCity() {
    return LocationController.isLoadingDestinationCity;
  }

  get optionDestinationCity() {
    return CargoController.optionDestinationCity;
  }

  get destinationCityRTC() {
    return CargoController.destinationCityRTC;
  }

  chooseDestination(param: any) {
    CargoController.setDestinationCityRTC(param);
    this.onChangePagination(1);
    GTMBookingCargoEvent("filter_card_RTC", {
      "3LC_destination": this.destinationCityRTC?.code,
      timestamp: new Date().getTime()
    });
  }

  onChangePagination(newPage: number) {
    this.readyToCargoList.pagination.page = newPage;
    this.fetchReadyToCargoList();
  }

  get titleButtonTopRight() {
    return this.isEditReadyToCargo ? "Lanjutkan" : "Pilih kargo";
  }

  get showButtonDimension() {
    return flags.feature_hide_dimension_koli.isEnabled();
  }

  get isErrorDiffPiecesActualThanDimensionPieces() {
    if (this.showButtonDimension) {
      return false;
    }
    return CargoController.isErrorDiffPiecesActualThanDimensionPieces;
  }

  get sttResultFinal() {
    return CargoController.sttResultFinal;
  }

  get cargoInputForm() {
    return CargoController.cargoInputForm;
  }

  get isShowPlaneScheduleFromLocalStorage() {
    return CargoController.isShowPlaneScheduleFromLocalStorage;
  }

  async checkFlowBooking() {
    switch (this.flowBooking) {
      case "manual":
        if (CargoController.sourceSttFromLocalStorage.length) {
          this.goToManualBooking();
        } else {
          if (this.readyToCargoList.data.length) {
            CargoController.setProgressValue(-1);
          }
        }
        CargoController.setIsEditReadyToCargo(false);
        break;
      case "rtc-process":
        if (this.cargoInputForm.id == 0) {
          await ReadyToCargoController.getDetailReadyToCargo(
            ReadyToCargoController.readyToCargoDetail.id,
            "rtc-process"
          );
        }
        CargoController.mappingReadyToCargo();
        if (this.form.cargoTypeStatus === "auto") {
          this.form.airportOrigin.airportCode =
            ReadyToCargoController.readyToCargoDetail.originCode;
          this.form.airportDestination.airportCode =
            ReadyToCargoController.readyToCargoDetail.destinationCode;
        }
        if (CargoController.progressValue === 1) {
          if (
            this.readyToCargoDetailData.cargoType === "plane" &&
            !this.readyToCargoDetailData.cutOffTime
          ) {
            CargoController.setProgressValue(-1);
            this.onReset();
          }
        }
        break;
      case "rtc-edit":
        if (this.cargoInputForm.id == 0) {
          await ReadyToCargoController.getDetailReadyToCargo(
            ReadyToCargoController.readyToCargoDetail.id,
            "rtc-edit"
          );
        }
        CargoController.setIsEditReadyToCargo(true);
        if (CargoController.progressValue == 2) {
          CargoController.setProgressValue(2);
          return;
        }

        if (
          CargoController.progressValue === 1 ||
          CargoController.progressValue === -1
        ) {
          CargoController.setIsChangeCargoType(false);
          if (
            this.readyToCargoDetailData.cargoType === "plane" &&
            !this.readyToCargoDetailData.cutOffTime
          ) {
            CargoController.setProgressValue(-1);
            this.onReset();
            return;
          }
        }
        CargoController.setProgressValue(0);
        break;
      case "rebooking":
        if (CargoController.progressValue == 2) {
          // if rebooking stil on third step, after reload shall stay on third stepp
          CargoController.setProgressValue(2);
          return;
        }
        CargoController.setIsChangeCargoType(false);
        CargoController.setProgressValue(0);
        break;
      default:
        if (
          checkRolePermission(READY_TO_CARGO.LIST)
        ) {
          CargoController.setProgressValue(-1);
        } else {
          this.goToManualBooking();
        }
        break;
    }
  }

  goToManualBooking() {
    this.setFlowBooking("manual");
    if (
      !CargoController.sttResultFinal.length &&
      FlagsPermissionCargo.feature_is_gamification.isEnabled()
    ) {
      CargoController.setIsModalGamification(true);
      CargoController.setIsModalGamificationDone(false);
    } else {
      CargoController.setProgressValue(0);
    }
    if (checkRolePermission(READY_TO_CARGO.LIST)) {
      ReadyToCargoController.setEventName("booking_newcargo");
    } else {
      ReadyToCargoController.setEventName("booking_cargo");
    }
  }

  async goToThirdStep() {
    if (this.selectScheduleV2()) return;

    if (
      this.flowBooking === "rtc-process" &&
      this.isShowPlaneScheduleFromLocalStorage
    ) {
      this.onReset();
      CargoController.setShowPlaneSchedule(false);
      CargoController.setProgressValue(-1);
    }
    if (this.isEditReadyToCargo || this.flowBooking === "rtc-process") {
      let isAuth = false;
      if (!this.isPlaneAuto) {
        CargoController.setProgressValue(2);
        return;
      }
      if (!getTokenNGen() && this.form.cargoType === "plane") {
        isAuth = await NGenController.onLoginNGen();
      } else {
        isAuth = true;
      }
      if (isAuth) {
        this.handleValidAuth();
      }
    } else {
      CargoController.setShowModalCargoType(true);
    }
  }

  async handleValidAuth() {
    if (!this.form.flightsData.length && this.form.cargoType === "plane") {
      await this.initPlaneAuto(this.form);
      this.showSelectAirport = true;
      CargoController.setAirportsPopupModel(
        JSON.parse(JSON.stringify(CargoController.form.airports))
      );
      this.form.cargoType = "plane";
      this.form.cargoTypeStatus = "auto";
      CargoController.setShowSelectAirportToLocalStorage(true);
    } else {
      CargoController.setProgressValue(2);
    }
  }

  get isPlaneAuto() {
    return this.cargoType.type === "plane" && this.cargoType.status === "auto";
  }

  get disabledScheduleOption() {
    return (
      !this.form.destinationCityCode ||
      !parseFloat(
        `${this.form.actualTotalCargoGrossWeight}`.replace(",", ".")
      ) ||
      !parseFloat(`${this.form.actualTotalCargoVolumeWeight}`.replace(",", ".")) ||
      !this.isUploadPhotoAdjustWeightValid
    );
  }

  get cargoType() {
    return CargoController.cargoType;
  }
  get showSelectAirport() {
    return CargoController.showSelectAirport;
  }

  set showSelectAirport(bool: boolean) {
    CargoController.setShowSelectAirport(bool);
  }

  get originCity(): OptionsClass {
    const detailDistrict = LocationController.districtDetail;
    return new OptionsClass({
      name: `${detailDistrict.cityCode} - ${firstCapitalize(
        detailDistrict.cityName.toLowerCase()
      )}`,
      code: detailDistrict.cityCode
    });
  }

  async initPlaneAuto(data: any): Promise<void> {
    await this.fetchAirportOrigin(this.originCity.code || "");
    await this.fetchAirportDestination(data.destinationCityCode || "");
  }

  fetchAirportOrigin(search: string) {
    search = search || "";
    search = search.split(" - ").length > 1 ? search.split(" - ")[1] : search;
    return CargoController.getAirportListOrigin({
      airportCode: "",
      cityCode: search,
      page: 1,
      limit: 10,
      isLocation: false
    });
  }
  fetchAirportDestination(search: string) {
    search = search || "";
    search = search.split(" - ").length > 1 ? search.split(" - ")[1] : search;
    return CargoController.getAirportListDestination({
      airportCode: "",
      cityCode: search,
      page: 1,
      limit: 10
    });
  }

  setFlowBooking(value: string) {
    ReadyToCargoController.setFlowBooking(value);
  }

  get flowBooking() {
    return ReadyToCargoController.flowBooking;
  }

  leavePageConfirmation = false;
  saveConfirmation = false;
  nextPath = "";
  answerLeavingPage = false;
  goBack() {
    if (this.validationBackV2()) return;

    CargoController.setIsAwbValid(false);
    this.handleBackBookingCargo(
      this.progress,
      this.isPlaneAutoFlow,
      this.isCargoPlaneManual,
      this.isFillForm,
      this.isShowPlaneSchedule,
      this.flowBooking
    );
  }

  handleBackBookingCargo(
    progress: number,
    isPlaneAutoFlow: boolean,
    isCargoPlaneManual: boolean,
    isFillForm: boolean,
    isShowPlaneSchedule: boolean,
    flowBooking: string
  ) {
    if (progress === 2 || progress === 0) {
      if (flowBooking !== "rebooking" && !this.isFromRebookingRTC) {
        this.onResetFirstStep();
      }
      if (
        flowBooking == "rebooking" &&
        !isShowPlaneSchedule &&
        progress === 0
      ) {
        const path = "/cargo";
        this.$router.push(path);
      } else if (isPlaneAutoFlow && isShowPlaneSchedule) {
        //auto
        CargoController.setPlaneAutoFlow(false);
        CargoController.setShowPlaneSchedule(false);
        return;
      } else if (isPlaneAutoFlow || isCargoPlaneManual || isFillForm) {
        //manual/auto
        if (flowBooking === "rtc-process") {
          //from rtc-process step 2
          this.onReset();
          CargoController.setProgressValue(-1);
          CargoController.setFillForm(false);
          return;
        }
        //back on rtc-edit first step all cargo type and cargo status
        if (flowBooking === "rtc-edit" && progress === 0) {
          //from rtc-process step 2
          this.onReset();
          CargoController.setProgressValue(-1);
          CargoController.setFillForm(false);
          return;
        }
        if (
          (flowBooking === "manual" || flowBooking === "rebooking") &&
          progress === 2
        ) {
          CargoController.setProgressValue(0);
          CargoController.setFillForm(false);
          CargoController.setCargoType({});
          CargoController.setDefaultFlightData();
          CargoController.setEditFlightData([]);
          CargoController.setDimensionHeight({
            totalSttPieces: this.form.actualTotalSTTPieces,
            totalVolumeWeights: this.parseNumber(this.form.actualTotalCargoVolumeWeight)
          })
          // if (isCargoPlaneManual) CargoController.resetForm();
          return;
        }
        this.fetchReadyToCargoList();
        if (flowBooking !== "rtc-edit") {
          this.form.cargoType = "";
          this.form.cargoTypeStatus = "";
          CargoController.setDefaultFlightData();
        }
        const isPlaneScheduleExist = !!this.readyToCargoDetailData
          ?.flightsData[0]?.departureHour;
        if (flowBooking != "rtc-process" && !isPlaneScheduleExist) {
          CargoController.resetFlightData();
          CargoController.setResetDefaultAirportOrigin();
        }
        return;
      } else {
        //from step 0 to step -1 (list ready to cargo)
        CargoController.setProgressValue(-1);
        CargoController.setIsEditReadyToCargo(false);
        this.onReset();
        return;
      }
    } else {
      if (
        this.flowBooking.includes("rtc") ||
        this.flowBooking === "manual" ||
        this.flowBooking === "rebooking"
      ) {
        this.handleBackFromPlaneSchedule(this.handleConfirmBackFromPlaneSchedule)
        return;
      }
      this.onReset();
      const path = "/cargo";
      this.$router.push(path);
    }
  }

  onResetFirstStep() {
    CargoController.setOnChangeVehicleNumber("");
    CargoController.setUpdateFromBookingCargoNumber("");
    CargoController.setOnChangeNog("");
    CargoController.setIsChangeCargoType(false);
    CargoController.setOnSelectCargoProduct("Express");
    CargoController.setDimensionPerKoliData(new DimensionPerKoliData());
    CargoController.setIsDimensionSaved(false);
    CargoController.setIsSttUpdated(false);
  }

  async fetchReadyToCargoList() {
    MainAppController.showLoading();
    try {
      let clientId = this.clientValue.id;
      if (this.clientValue.id === "Semua klien") {
        clientId = "";
      }
      CargoController.setReadyToCargoList(
        await ReadyToCargoController.getReadyToCargoList(
          new RequestReadyToCargoList({
            page: this.readyToCargoList.pagination.page,
            limit: this.readyToCargoList.pagination.limit,
            destinationCode: this.destinationCityRTC?.code,
            clientParentId: clientId,
            transportType: CargoController.activeTabs
          })
        )
      );
      if (!this.readyToCargoList.data.length && this.progress !== -1) {
        this.$router.push("/cargo");
      } else {
        CargoController.setProgressValue(-1);
      }
    } catch (error) {
      this.$router.push("/cargo");
    } finally {
      MainAppController.closeLoading();
    }
  }

  get readyToCargoList() {
    return CargoController.readyToCargoList;
  }

  setFlightDataFromRTC() {
    const backupFlight = JSON.parse(
      getDataSessionStorage("backup-flight-rtc") || "[]"
    );
    this.form.flightsData = backupFlight;
    CargoController.setEditFlightData(backupFlight);
    storeDatatoSessionStorage("backup-flight-rtc", []);
  }

  get detailFlightsData() {
    return ReadyToCargoController.detailFlightsData;
  }

  get readyToCargoDetailData() {
    return ReadyToCargoController.readyToCargoDetail;
  }

  get isPlaneAutoFlow() {
    return CargoController.isPlaneAutoFlow;
  }

  get isFillForm() {
    return CargoController.isFillForm;
  }

  get isCargoPlaneManual() {
    return (
      this.form.cargoType === "plane" && this.form.cargoTypeStatus !== "auto"
    );
  }

  onLeavePage(path?: string) {
    this.answerLeavingPage = true;
    const nextPath = path || this.nextPath;
    this.$router.push(nextPath);
    this.onReset();
    CargoController.setPlaneAutoFlow(false);
    CargoController.setFillForm(false);
    if (this.readyToCargoList.data.length) CargoController.setProgressValue(-1);
  }
  cancelLeavePage() {
    if (
      !CargoController.isModalGamificationDone &&
      this.flowBooking === "manual"
    ) {
      CargoController.setIsModalGamification(true);
    }
  }

  onReset() {
    this.setFlowBooking("");
    CargoController.resetCargoData();
  }

  get progress(): number {
    return CargoController.progressValue;
  }

  get form() {
    return CargoController.form;
  }
  get isDisableFindCargo() {
    return (
      this.form.actualTotalCargoGrossWeight &&
      +this.form.actualTotalCargoGrossWeight?.replace(",", ".") &&
      this.form.actualTotalCargoVolumeWeight &&
      +this.form.actualTotalCargoVolumeWeight.replace(",", ".") &&
      this.form.actualDimension.length &&
      this.form.actualDimension.width &&
      this.form.actualDimension.height &&
      this.form.cargoCommodityCode &&
      this.form.actualTotalSTTPieces &&
      !this.form.actualTotalSTTPieces.toString().includes(",") &&
      this.form.actualTotalSTTPieces > 0 &&
      this.isUploadPhotoAdjustWeightValid
    );
  }

  get isEditReadyToCargo() {
    return CargoController.isEditReadyToCargo;
  }

  get isRTC() {
    return ReadyToCargoController.flowBooking.includes("rtc");
  }

  get isRebookingRTC() {
    return (
      this.flowBooking === "rebooking" &&
      this.$route.query.rcId
    );
  }

  get isFromRebookingRTC() {
    return CargoController.isRebookingFromRTC;
  }

  get dataDetailRetryCargo() {
    return CargoController.cargoDetailData;
  }

  get minimumWeight() {
    return FlagsPermissionCargo.validation_3lc_cargo_minimum_weight.getValue();
  }
  get volumeWeightFlag() {
    return this.minimumWeight !== 0;
  }

  get isRebookingBookNow() {
    const cargoInputFormLocalstorage = JSON.parse(
      getDataSessionStorage("cargo-input-data") || "{}"
    )
    let cargoInputForm = CargoController.cargoDetailData;

    if (cargoInputFormLocalstorage.id) {
      cargoInputForm = cargoInputFormLocalstorage
    }

    const volumeWeight =
      this.volumeWeightFlag
      ? cargoInputForm.totalActualCargoVolumeWeight < this.minimumWeight
        ? this.minimumWeight
        : cargoInputForm.totalActualCargoVolumeWeight
      : cargoInputForm.totalActualCargoVolumeWeight;

    const cargoData = new CargoData({isUseSabre: cargoInputForm.isUseSabre, cargoType: this.form.cargoType, totalActualCargoVolumeWeight: volumeWeight})

    return (
      this.isRebookingRTC &&
      cargoData.isUseSabreForRebooking &&
        !cargoInputForm.isOverCutoffTime &&
        cargoInputForm.reasonFailed.toLowerCase() !== "penerbangan tidak tersedia" &&
        this.isPlaneAuto &&
        !CargoController.isChangeCargoType
    )
  }

  get tokenNgen() {
    return getTokenNGen();
  }

  onCheckCutOffEdit() {
    this.showModalPlaneAuto(this.tokenNgen, true);
  }

  async showModalPlaneAuto(isAuthNgen: any, isFromCuttOff = false) {
    if (!isFromCuttOff) {
      CargoController.resetFlightData();
      CargoController.setResetDefaultAirportOrigin();
    }
    const isAuth = isAuthNgen ? true : await NGenController.onLoginNGen();
    if (isAuth) {
      await this.initPlaneAuto({
        destinationCityCode: this.form.destinationCityCode
      });
      CargoController.setIsBookingAuto(true);
      CargoController.setAirportsPopupModel(
        JSON.parse(JSON.stringify(CargoController.form.airports))
      );
      CargoController.setShowSelectAirportToLocalStorage(true);
      CargoController.setAirportsPopupModel(
        JSON.parse(JSON.stringify(CargoController.form.airports))
      );
      this.form.transit = "0"
      this.showSelectAirport = true;
    }
  }

  get isShowPlaneSchedule() {
    return CargoController.isShowPlaneSchedule;
  }

  get isSelectSchedule(): boolean {
    return (
      (this.progress == 0 &&
        this.isRebookingRTC &&
        !this.form.flightsData.length &&
        this.form.cargoType === "plane") ||
      this.selectedCargoTypeV2BookingManual
    );
  }

  get isButtonTopRight(): boolean {
    return !!(
      this.sttResultFinal.length &&
      this.progress === 0 &&
      !this.isShowPlaneSchedule &&
      !this.isRTC &&
      !this.isRebookingRTC &&
      !this.selectedCargoTypeV2BookingManual
    );
  }

  handleBackFromPlaneSchedule(onSubmit: () => void) {
    if (CargoController.isShowPlaneSchedule) {
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          image: "badge-confirmation-general",
          title: "Yakin ingin keluar?",
          message: "Daftar jadwal pesawat belum selesai dimuat jika kamu keluar sekarang.",
          onSubmit,
          onClose: MainAppController.closeMessageModal,
          textSuccess: "Keluar",
          textCancel: "Tetap di sini",
          customWidth: "417px",
          customButton: "w-full",
          customParentButton: "w-full",
          customWrapperButton: "w-full px-6",
        })
      );
    }
  }

  handleConfirmBackFromPlaneSchedule() {
    CargoController.resetFlightData()
    if (this.flowBooking.includes("rtc")) {
      CargoController.setCargoType({
        type: this.readyToCargoDetailData.cargoType,
        status:
          this.readyToCargoDetailData.cargoType == "plane"
            ? "auto"
            : "manual"
      });
      this.setFlightDataFromRTC();
    }
    CargoController.setIsChangeCargoType(false);
    CargoController.setFillForm(false);
    CargoController.setPlaneAutoFlow(false);
    if (
      this.readyToCargoDetailData.cargoType === "plane" &&
      this.readyToCargoDetailData.isMoreThanCutOffTime
    ) {
      CargoController.setProgressValue(-1);
      this.onReset();
    } else {
      CargoController.setProgressValue(0);
    }
    MainAppController.closeMessageModal()
  }

  handleConfirmRebookingBookNow() {
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        image: "badge-confirmation-general",
        title: "Konfirmasi pembuatan?",
        message: "Pastikan kembali seluruh detail STT sudah benar dan sesuai.",
        onSubmit: async () => {
          MainAppController.closeMessageModal();
          await (this.$refs.BookingCargo as any).onSave();
        },
        onClose: () => {
          MainAppController.closeMessageModal();
          CargoController.resetFlightData();
        },
        textSuccess: "Proses",
        textCancel: "Batal",
        customWidth: "417px",
        customButton: "w-full",
        customParentButton: "w-full",
        customWrapperButton: "w-full px-6",
      })
    );
  }

  get totalGrossWeights() {
    return CargoController.totalGrossWeights || "0";
  }

  private parseNumber(value: string) {
    if (typeof value === "number") return value;
    return value ? Number(value.replace(",", ".")) : 0;
  }

  get isValidationAdjustWeightProofPhotoEnable() {
    return FlagsPermissionCargo.validation_adjust_weight_proof_photo_enable.isEnabled() && (this.flowBooking !== "rebooking" || this.cargoInputForm.isAllowUseProof);
  }

  get totalVolumeWeights() {
    return CargoController.totalVolumeWeights;
  }

  get totalNewCalculationGrossWeights() {
    return CargoController.totalNewCalculationGrossWeights;
  }

  get totalNewCalculationVolumeWeights() {
    return CargoController.totalNewCalculationVolumeWeights;
  }

  get chargeableWeight() {
    return Math.max(
      1,
      this.parseNumber(String(this.totalNewCalculationGrossWeights)),
      this.parseNumber(String(this.totalNewCalculationVolumeWeights))
    );
  }

  get actualChargeableWeight() {
    return Math.max(
      1,
      this.parseNumber(this.form.actualTotalCargoGrossWeight),
      this.parseNumber(this.form.actualTotalCargoVolumeWeight)
    );
  }

  get isUploadPhotoAdjustWeightValid() {
    if (this.showEditDimensionPerKoli && !this.showDimensionPerKoliV1) return true;
    const actualChargeableWeight = this.actualChargeableWeight;
    const chargeableWeight = this.chargeableWeight;
    const isError = actualChargeableWeight >= chargeableWeight + 1;
    return isError && this.isValidationAdjustWeightProofPhotoEnable ? this.form.photoProof.filter((photo) => photo).length > 0 : true;
  }

  get flagHideDimension() {
    return flags.feature_hide_dimension_koli.isEnabled();
  }

  get showEditDimensionPerKoli(): boolean {
    return (
      !this.flagHideDimension &&
      (this.selectedCargoType ||
        this.isRtcShowDimensionV2 ||
        this.isRebookingShowDimensionV2)
    );
  }

  get dimensionPerKoliData(): DimensionPerKoliDetail[] {
    return CargoController.dimensionPerKoliData.dimensionPieces;
  }

  get isRebookingShowDimensionV2(): boolean {
    const validDimension = this.dimensionPerKoliData.every((e) => e.sttOrBag);
    return !!(this.isFromRebookingRTC
      ? this.dimensionPerKoliData?.length && validDimension
      : true);
  }

  get isRtcShowDimensionV2(): boolean {
    const validDimension = this.dimensionPerKoliData.every((e) => e.sttOrBag);
    return !!(this.flowBooking.includes("rtc") && !this.isFromRebookingRTC
      ? this.dimensionPerKoliData?.length && validDimension
      : true);
  }

  get showDimensionPerKoliV1() {
    const showValidation = (
      !this.selectedCargoType ||
      this.flagHideDimension ||
      !this.isRtcShowDimensionV2 ||
      !this.isRebookingShowDimensionV2
    );
    if (!showValidation) this.form.photoProof = [];
    return showValidation;
  }
}
</script>
