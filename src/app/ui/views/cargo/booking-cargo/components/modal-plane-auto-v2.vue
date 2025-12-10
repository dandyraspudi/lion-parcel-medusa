<template>
  <Dialog
    buttonId="button_x_modal_form_cargo_plane"
    class="dialog-airport"
    v-model="showSelectAirport"
    :title="
      (flowBooking.includes('rtc') && !isEditCargo)
        ? 'Lengkapi data berikut'
        : isEditCargo ? 'Pilih jadwal pesawat' : 'Bandara Tujuan'
    "
    persistent
    :onReset="cancelPopupAirport"
  >
    <div 
      :style="{
      width: isEditCargo ? '41vw' : '50vw',
      maxHeight: '70vh'
    }" 
    class="space-y-3 overflow-auto">
      <!-- Section Cut Off Time -->
      <div
        v-if="isAllowEditCutoff()"
        class="flex flex-row items-center p-2 bg-red-lp-1300 gap-x-2 w-full rounded-lg"
      >
        <img
          src="@/app/ui/assets/svg/ics_f_warning_circle_red.svg"
          alt="exclamation"
          class="h-4"
        />
        <p class="text-red-lp-100 font-normal text-12px">
          Cut off time kargo sudah lewat, pilih ulang jadwal keberangkatan
          pesawat
        </p>
      </div>
      <!-- Section Cut Off Time -->

      <div class="flex flex-col gap-6 w-full">
        <div v-if="!isEditCargo" class="flex-col justify-start items-start gap-3 flex">
          <div class="text-black-lp-300 text-base font-semibold">
            Lengkapi data booking
          </div>
          <div class="gap-5 grid grid-cols-2 w-full">
            <DataWrapper
              label="Komoditas group (kargo)"
              asterisk
              class="w-full"
            >
              <CustomDropdown
                class="w-full my-2"
                placeholder="Pilih komoditas"
                :options="commodityOptions"
                @select="onSelectCommodity"
                :selectedItem="commodityItem"
                isCustomWidth
                :isDisabled="disableCommodityGroup"
              />
            </DataWrapper>

            <DataWrapper label="Tipe produk kargo" class="w-full">
              <Select
                :onOpenSelect="onOpenSelectCargoProduct"
                :onCloseSelect="onCloseSelectCargoProduct"
                :isOpenMenu="isOpenSelectCargoProduct"
                :value="formBooking.cargoProduct"
                :onChooseSelect="onSelectCargoProduct"
                :dataSelect="listProductCargo"
                customClass="w-full"
                class="w-full whitespace-no-wrap my-2 z-10"
              />
            </DataWrapper>

            <DataWrapper label="NOG" optional class="w-full">
              <LpInput
                class="w-full"
                @change="onChangeNog"
                v-model="formBooking.nog"
                placeholder="Masukan NOG"
              />
            </DataWrapper>
            <DataWrapper label="SHC" optional class="w-full">
              <LpInput
                disabled
                v-model="shcValue"
                placeholder="Masukan SHC"
                class="w-full"
              />
            </DataWrapper>
          </div>
        </div>
        <div v-if="!isEditCargo" class="self-stretch border border-gray-lp-400"></div>
        <div class="flex-col justify-start items-start gap-5 flex w-full">
          <div :class="['flex-col justify-start items-start gap-3 flex', { 'w-full': isEditCargo }]">
            <div v-if="!isEditCargo" class="text-black-lp-300 text-base font-semibold">
              Pilih jadwal pesawat
            </div>
            <div :class="`${!isEditCargo? 'gap-5 grid grid-cols-2' : 'w-full'}`">
              <DataWrapper label="Tanggal keberangkatan">
                <Datepicker
                  id="date_picker_departure_date_modal_form_cargo_plane"
                  class="my-1.5 w-full"
                  :setDefaultDate="true"
                  :minDate="new Date()"
                  v-model="form.estDepartureDate"
                  @selected="setPeriodeStart"
                />
              </DataWrapper>
              <DataWrapper
                label="Batas waktu pencarian"
                v-if="
                  (flowBooking.includes('rtc') && !isEditCargo)
                "
              >
                <lp-input
                  suffix="Menit"
                  placeholder="0"
                  :isErrorIconInput="false"
                  :isErrorIconCaption="false"
                  v-model="form.thresholdTime"
                  @change="onChangeThresholdTime"
                  :error="+form.thresholdTime < 1"
                  :format="numberOnly"
                />
              </DataWrapper>
              <DataWrapper label="Bandara asal">
                <div class="py-3">
                  <CustomDropdown
                    id="select_origin_airport_modal_form_cargo_plane"
                    :options="optionAirportOrigin"
                    @select="selectAirportOrigin"
                    placeholder="Pilih bandara asal"
                    isCustomWidth
                    :selectedItem="airportOrigin"
                    class="w-full"
                    preventUnselect
                  >
                    <div
                      class="text-gray-lp-500 text-center w-full"
                      v-if="!selectAirportOrigin"
                    >
                      Data tidak ditemukan
                    </div>
                  </CustomDropdown>
                </div>
              </DataWrapper>
              <DataWrapper label="Bandara tujuan">
                <div class="py-3">
                  <CustomDropdown
                    id="select_destination_airport_modal_form_cargo_plane"
                    :options="optionAirportDestination"
                    @select="selectAirportDestination"
                    placeholder="Pilih bandara tujuan"
                    isCustomWidth
                    :selectedItem="airportDestination"
                    class="w-full"
                    preventUnselect
                  >
                    <div
                      class="text-gray-lp-500 text-center w-full"
                      v-if="!optionAirportDestination"
                    >
                      Data tidak ditemukan
                    </div>
                  </CustomDropdown>
                </div>
              </DataWrapper>
              <DataWrapper
                label="Batas waktu pencarian"
                v-if="
                  (flowBooking.includes('rtc') && isEditCargo) || !isRtc ||
                    (flowBooking === 'rebooking' &&
                      $route.query.rcId)
                "
                class="mb-4"
              >
                <lp-input
                  id="input_threshold_time_modal_form_cargo_plane"
                  suffix="Menit"
                  placeholder="0"
                  :isErrorIconInput="false"
                  v-model="form.thresholdTime"
                  @change="onChangeThresholdTime"
                  :error="+form.thresholdTime > tresholdMaxTime"
                  :format="numberOnly"
                  :errorCaption="`Batas waktu pencarian melebihi batas maksimum ${tresholdMaxTime} menit.`"
                  customClassSuffix="customSuffix"
                />
              </DataWrapper>
              <div
                class="flex flex-row gap-4 col-span-2"
                v-if="isShowFieldWeight"
              >
                <DataWrapper label="Aktual Total Berat Kotor Kargo" class="w-1/2">
                  <lp-input
                    id="weight_modal_form_cargo_plane"
                    suffix="Kg"
                    placeholder="0"
                    :model-value="actualGrossWeight"
                    @change="onChangeTotalCargoGrossWeight"
                    :format="numberOnly"
                    :disabled="!isRtc"
                    disableBackground
                  />
                </DataWrapper>
                <DataWrapper label="Aktual Total Berat Volume Kargo" class="w-1/2">
                  <lp-input
                    id="input_volume_weight_modal_form_cargo_plane"
                    suffix="Kg"
                    placeholder="0"
                    :model-value="actualVolumeWeight"
                    @change="onChangeTotalCargoVolumeWeight"
                    :format="numberOnly"
                    :disabled="!isRtc"
                    disableBackground
                  />
                </DataWrapper>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="flex flex-row justify-end gap-4 mt-12">
        <LpButton
          id="button_cancel_modal_form_cargo_plane"
          @click="cancelPopupAirport"
          customClass="px-8 py-2"
          title="Batal"
          textColor="red-lp-300"
          outline
        />
        <LpButton
          id="button_submit_next_modal_form_cargo_plane"
          @click="onChooseButtonAirport"
          customClass="px-8 py-2"
          title="Lanjutkan"
          textColor="white"
          :disabled="isDisabledAirport"
        />
      </div>
    </div>
  </Dialog>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Options, Vue } from "vue-class-component";
import RadioButton from "primevue/radiobutton";
import CustomDropdown from "@/app/ui/components/custom-dropdown/index.vue";
import { CargoController } from "@/app/ui/controllers/CargoController";
import debounce from "lodash/debounce";
import {
  formatDate,
  formatValueNumber,
  getDataSessionStorage,
  numberOnly,
  parsingErrorResponse,
  storeDatatoSessionStorage
} from "@/app/infrastructures/misc/Utils";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";
import { gtmCargoData } from "../../modules/gtm";
import { AirportData, CargoProductData } from "@/domain/entities/Cargo";
import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";
import { OptionsClass } from "@/domain/entities/MainApp";
import { flags } from "@/feature-flags";
import { MainAppController } from "@/app/ui/controllers/MainAppController";

@Options({
  emits: ["closePopup"],
  components: {
    CustomDropdown,
    RadioButton
  }
})

export default class ModalPlaneAutoV2 extends Vue {
  // airport
  airportMappingData(data: AirportData[]) {
    return data.map((airport) => ({
      ...airport,
      name: `${airport.airportCode} - ${airport.airportName}`,
      value: airport.airportCode
    }));
  }
  defaultDataAirport: any[] = [];

  mounted() {
    this.isAllowEditCutoff();
    CargoController.setIsOverCutOffTime(this.isAllowEditCutoff());
    this.defaultDataAirport = this.airportsPopupModel;

    if (this.defaultDataAirport?.length) {
      CargoController.form.airportOrigin = this.defaultDataAirport[0];
      CargoController.form.airportDestination = this.defaultDataAirport[
        this.defaultDataAirport.length - 1
      ];
    }

    this.getCargoProductList();
  }
  onChangeTotalCargoGrossWeight(value: number) {
    CargoController.setOnChangeTotalActualGrossWeight(value);
  }

  onChangeThresholdTime(value: number) {
    CargoController.setOnChangeThresholdTime(value);
  }

  onChangeTotalCargoVolumeWeight(value: number) {
    CargoController.setOnChangeTotalCargoVolumeWeight(value);
  }

  public setPeriodeStart(date: Date) {
    const estDepartureDate = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    );
    const estArrivalDate = this.$moment(date)
      .add(6, "days")
      .toISOString();
    this.form.estDepartureDate = estDepartureDate;
    this.form.estArrivalDate = estArrivalDate;

    const cargoInputForm = JSON.parse(
      getDataSessionStorage("cargo-input-data") || "{}"
    );
    cargoInputForm.estDepartureDate = estDepartureDate;
    cargoInputForm.estArrivalDate = estArrivalDate;
    storeDatatoSessionStorage("cargo-input-data", cargoInputForm);
  }

  get showSelectAirport() {
    const isShow = CargoController.showSelectAirport;
    const isUseGtm = isShow && !this.isRtc && this.form.cargoType
    if (isUseGtm) {
      const gtmPopupView = gtmCargoData({
        type: this.form.cargoType,
        isAuto: true
      }).popupView;

      dataLayer(gtmPopupView.eventName, gtmPopupView.property, []);
    }
    return isShow;
  }
  set showSelectAirport(bool: boolean) {
    CargoController.setShowSelectAirport(bool);
  }
  set showSelectAirportToLocalStorage(bool: boolean) {
    CargoController.setShowSelectAirportToLocalStorage(bool);
  }
  get airportOrigin() {
    return CargoController.form.airportOrigin;
  }

  get optionAirportOrigin() {
    return this.airportMappingData(CargoController.airportDataOrigin.data);
  }

  numberOnly(value: string) {
    return numberOnly(value);
  }

  // airport list
  get isPlaneAuto() {
    return (
      this.form.cargoType === "plane" && this.form.cargoTypeStatus === "auto"
    );
  }
  selectAirportOrigin(item: any) {
    if (this.airportOrigin.name == item.name) return
    CargoController.setDefaultAirportOrigin(item);
    const mapName = {
      ...item,
      airportName: `${item.airportCode} - ${item.airportName}`
    };
    if (this.airportsPopupModel.length > 1) {
      this.airportsPopupModel[0] = mapName;
    } else {
      this.airportsPopupModel.unshift(mapName);
    }
  }

  get airportDestination() {
    return CargoController.form.airportDestination;
  }

  get optionAirportDestination() {
    return this.airportMappingData(CargoController.airportDataDestination.data);
  }

  selectAirportDestination(item: any) {
    if (this.airportDestination.name == item.name) return
    CargoController.form.airportDestination = item;
    const mapName = {
      ...item,
      airportName: `${item.airportCode} - ${item.airportName}`
    };
    this.airportsPopupModel[this.airportsPopupModel.length - 1] = mapName;
  }

  get cargoData() {
    return CargoController.cargoType;
  }

  get form() {
    return CargoController.form;
  }

  get isRtc() {
    return this.form.isRtc;
  }

  get cargoInputForm() {
    return CargoController.cargoInputForm;
  }

  get isEditCargo() {
    return [0, 1].includes(CargoController.progressValue);
  }

  // transit total
  get airportsPopupModel() {
    return CargoController.airportsPopupModel;
  }

  setAirportPopUpModel(val: any) {
    CargoController.setAirportsPopupModel(val);
  }
  setDefaultDataToAirportPopup() {
    this.setAirportPopUpModel(JSON.parse(JSON.stringify(this.form.airports)));
  }
  cancelPopupAirport() {
    const validationAllowEditCutoff = this.flowBooking !== "rebooking" && !CargoController.isChangeVolumeActual && CargoController.progressValue !== 1
    storeDatatoSessionStorage("is-change-threshold-time", false);
    this.setDefaultDataToAirportPopup();
    this.showSelectAirport = false;
    this.form.isChangeAirport = false;
    this.showSelectAirportToLocalStorage = false;
    this.$emit("closePopup");
    if (validationAllowEditCutoff) {
      this.isAllowEditCutoff();
      CargoController.calculationVolumeWeight(this.form.actualTotalSTTPieces)
    }
  }

  get flowBooking() {
    return ReadyToCargoController.flowBooking;
  }

  isEditCutOff = false;

  isAllowEditCutoff() {
    this.isEditCutOff = this.isEditRtcCutoff && this.isAllowed;
    return this.isEditRtcCutoff && this.isAllowed && this.isPlaneAuto;
  }

  get isEditRtcCutoff() {
    return ReadyToCargoController.flowBooking === "rtc-edit" &&
      this.cutOffTime.hours !== undefined &&
      this.cutOffTime.minutes !== undefined;
  }

  get isAllowed() {
    const today = this.todayTime
    return (+this.cutOffTime.hours < +today.hours ||
        (+this.cutOffTime.hours === +today.hours &&
          +this.cutOffTime.minutes < +today.minutes)) &&
      CargoController.progressValue !== -1;
  }

  get todayTime() {
    return {
      hours: formatDate(new Date())
        ?.split(",")[1]
        ?.split(":")[0]
        ?.trim(),
      minutes: formatDate(new Date())
        ?.split(",")[1]
        ?.split(":")[1]
        ?.replace(/\bwib\b|\bwita\b|\bwit\b|\bgmt\b/gi, "")
        ?.trim()
    };
  }

  get cutOffTime() {
    return {
      hours: ReadyToCargoController.readyToCargoDetail.cutOffTime?.split(
        ":"
      )[0],
      minutes: ReadyToCargoController.readyToCargoDetail.cutOffTime?.split(
        ":"
      )[1]
    };
  }

  get isDisabledAirport() {
    return (
      !this.airportOrigin.name ||
      !this.airportDestination.name ||
      !this.form.estDepartureDate ||
      !parseFloat(
        `${this.form.actualTotalCargoGrossWeight}`.replace(",", ".")
      ) ||
      !parseFloat(
        `${this.form.actualTotalCargoVolumeWeight}`.replace(",", ".")
      ) ||
      this.airportsPopupModel.indexOf("") >= 0 ||
      this.form.thresholdTime < 1 ||
      this.form.thresholdTime > this.tresholdMaxTime ||
      !this.formBooking.cargoProduct
    );
  }
  onChooseButtonAirport() {
    CargoController.resetFlightData(); //reset flightData if choose button lanjut / change schedule on modal plane
    if (this.airportOrigin.name && this.airportDestination.name) {
      CargoController.setPlaneAutoFlow(true);
      this.form.airports = JSON.parse(JSON.stringify(this.airportsPopupModel));
      this.showSelectAirport = false;
      this.form.flightsData = [];
      CargoController.setShowPlaneSchedule(false);
      this.$nextTick(() => {
        CargoController.setShowPlaneSchedule(true);
      });
      this.defaultDataAirport = [this.form.airports[this.form.airports.length - 1]];
    }
    if (this.isRtc) {
      CargoController.setProgressValue(1);
    }
    if (
      this.form.cargoType === "plane" &&
      this.form.cargoTypeStatus === "auto"
    ) {
      CargoController.setProgressValue(1);
    }
    this.showSelectAirportToLocalStorage = false;
  }

  get detail() {
    return ReadyToCargoController.readyToCargoDetail;
  }

  get formBooking() {
    return CargoController.form;
  }

  // commodity
  get commodityOptions(): OptionsClass[] {
    return CargoController.commodityOptions;
  }
  get commodityItem() {
    return CargoController.commodityItem;
  }
  onSelectCommodity(val: any) {
    if (val.value === this.commodityItem.value) {
      CargoController.setCommodityItem({
        value: "",
        name: ""
      });
      this.formBooking.cargoCommodityName = "";
      this.formBooking.cargoCommodityCode = "";
      this.formBooking.shcCode = "";
      this.formBooking.shcName = "";
      return;
    }
    CargoController.setCommodityItem(val);
    this.formBooking.cargoCommodityName = val.name;
    this.formBooking.cargoCommodityCode = val.value;
    this.formBooking.shcName = val.shcName;
    this.formBooking.shcCode = val.shcCode;
    const comodity = new OptionsClass({
      name: val.name,
      value: val.value,
      shcCode: val.shcCode,
      shcName: val.shcName
    });
    this.setCargoComodity(comodity);
  }
  setCargoComodity(value: OptionsClass) {
    CargoController.setCargoComodity(value);
  }
  get disableCommodityGroup(): boolean {
    return CargoController.disableCommodityGroup;
  }

  // nog
  onChangeNog(value: string) {
    CargoController.setOnChangeNog(value);
  }

  // shc
  get shcValue() {
    return this.formBooking.shcCode && this.formBooking.shcName
      ? `${this.formBooking.shcCode} - ${this.formBooking.shcName}`
      : "-";
  }

  get isShowFieldWeight() {
    return (
      this.flowBooking === "manual" ||
      this.flowBooking === "rtc-edit" ||
      this.flowBooking === "rebooking"
    );
  }

  get tresholdMaxTime() {
    return flags.cargo_config_flight_treshold_max.getValue();
  }

  // new dimension per koli
  get isValidDimension(): boolean {
    return CargoController.dimensionPerKoliData.dimensionPieces.every(
      e => e.sttOrBag
    );
  }
  get isDimensionPlaneAutoV2(): boolean {
    const isRtcOrRebooking =
      this.isRtc && this.formBooking.cargoType === "plane";
    return Boolean(
      !flags.feature_hide_dimension_koli.isEnabled() &&
        this.isValidDimension &&
        (this.isPlaneAuto || isRtcOrRebooking)
    );
  }
  get actualGrossWeight(): string {
    return this.isDimensionPlaneAutoV2
      ? formatValueNumber(
          CargoController.dimensionPerKoliData.actualGrossWeight
        )
      : this.form.actualTotalCargoGrossWeight;
  }
  get actualVolumeWeight(): string {
    return this.isDimensionPlaneAutoV2
      ? formatValueNumber(
          CargoController.dimensionPerKoliData.actualVolumeWeight
        )
      : this.form.actualTotalCargoVolumeWeight;
  }

  async getCargoProductList() {
    try {
      await CargoController.getCargoProductList({
        status: "active"
      });

      if (!CargoController.cargoProductList.data.length) return;

      const foundData = CargoController.cargoProductList.data.find(
        (e: CargoProductData) =>
          e.cargoProductTypeCode === this.formBooking.cargoProduct
      );

      if (!foundData) {
        CargoController.setOnSelectCargoProduct(
          CargoController.cargoProductList.data[0].cargoProductTypeCode
        );
      }
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(
          error,
          "Gagal mengambil data!",
          this.getCargoProductList
        )
      );
    }
  }
  get listProductCargo() {
    const defaultChoices: any = [
      {
        name: "Pilih tipe produk kargo",
        value: "",
        status: ""
      }
    ];
    const cargos = CargoController.cargoProductList.data.map((e: any) => ({
      name: e.cargoProductTypeCode,
      value: e.cargoProductTypeCode,
      status: e.cargoProductTypeStatus
    }));

    return defaultChoices.concat(cargos);
  }
  isOpenSelectCargoProduct = false;
  onOpenSelectCargoProduct() {
    this.isOpenSelectCargoProduct = true;
  }
  onCloseSelectCargoProduct() {
    this.isOpenSelectCargoProduct = false;
  }
  onSelectCargoProduct(_: string, value: string) {
    this.onCloseSelectCargoProduct();
    CargoController.setOnSelectCargoProduct(value);
  }
}
</script>

<style scoped>
::v-deep(.dialog-airport .dialog) {
  width: 500px;
}
::v-deep(.customSuffix) {
  color: #A7A8AA !important;
}
</style>