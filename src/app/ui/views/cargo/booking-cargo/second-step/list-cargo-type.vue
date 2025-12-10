<template>
  <EmptyState
    icon="cargo-unavailable"
    v-if="cargoAvailable"
    :customMessage="$t('cargo.notFoundCargoType')"
  />
  <div class="w-full flex flex-col" v-if="isLoading">
    <skeleton width="600px" height="40px" />
    <skeleton class="mt-10" width="800px" height="40px" />
    <skeleton class="mt-3" width="700px" height="20px" />
    <skeleton class="mt-3" width="500px" height="20px" />
    <skeleton class="mt-3" width="800px" height="20px" />
  </div>
  <div class="grid gap-6 w-full" v-if="!isLoading && cargoOptions.length">
    <template v-for="(option, index) in cargoOptions" :key="option">
      <CargoTypeCard
        v-if="option === 'truck' || option === 'train'"
        :icon="cargoType(option).icon"
        :type="cargoType(option).label"
        :origin="originCity.name"
        :isActive="isOptionActive(option, 'manual')"
        :destination="destinationCity.label"
        @click="() => showPopupMaxKoliPlane(option, 'manual')"
      />
      <div v-if="option === 'plane-manual' && !$route.query?.rcId">
        <CargoTypeCard
          icon="cargo-plane"
          type="Pesawat"
          :origin="originCity.name"
          :isActive="isOptionActive('plane', 'manual')"
          :destination="destinationCity.label"
          @click="() => showPopupMaxKoliPlane('plane', 'manual')"
        />
        <div class="flex flex-row mt-2 items-center">
          <img
            src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
            class="w-4 pt-0.5 max-w-none"
            alt="exclamation tiangle red"
          />
          <p class="text-red-lp-1200 text-14px xxl:text-16px pl-1">
            {{$t('Jika memilih booking manual. Anda harus booking terlebih dulu di sistem nGen.')}}
          </p>
        </div>
      </div>
      <CargoTypeCard
        v-if="option === 'plane'"
        :isManual="false"
        :icon="cargoType(option).icon"
        :type="cargoType(option).label"
        :origin="originCity.name"
        :destination="destinationCity.label"
        :isActive="isOptionActive(option, 'auto')"
        @click="() => showPopupMaxKoliPlane(option, 'auto')"
      />
      <CargoTypeCard
        v-if="index === cargoOptions.length - 1 && option === 'ship'"
        :icon="cargoType(option).icon"
        :type="cargoType(option).label"
        :origin="originCity.name"
        :isActive="isOptionActive(option)"
        :destination="destinationCity.label"
        @click="() => onBookingCargo(option, 'manual')"
      />
    </template>
  </div>
</template>

<script lang="ts">
import { getTokenNGen } from "@/app/infrastructures/misc/Cookies";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";
import { CargoController } from "@/app/ui/controllers/CargoController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { NGenController } from "@/app/ui/controllers/NGenController";
import { ModalMessageEntities, OptionsClass } from "@/domain/entities/MainApp";
import { Options, Vue } from "vue-class-component";
import { cargoTypeData } from "../../modules/cargo-module";
import { gtmCargoData } from "../../modules/gtm";
import CargoTypeCard from "@/app/ui/views/cargo/booking-cargo/components/cargo-type-card.vue";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import firstCapitalize from "@/app/infrastructures/misc/common-library/FirstCapitalize";
import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";
import { FlagsPermissionCargo } from "@/feature-flags/flags-permission-cargo";

@Options({
  components: {
    CargoTypeCard
  },
  emits: ["onChoose"]
})
export default class ListCargoType extends Vue {
  get form() {
    return CargoController.form;
  }

  selectedOption = "";
  planeStatus = "";

  isOptionActive(option: any, status?: any) {
    return status
      ? status === this.planeStatus && option === this.selectedOption
      : option === this.selectedOption;
  }

  // origin city
  get originCity(): OptionsClass {
    const detailDistrict = LocationController.districtDetail;
    return new OptionsClass({
      name: `${detailDistrict.cityCode} - ${firstCapitalize(
        detailDistrict.cityName.toLowerCase()
      )}`,
      code: detailDistrict.cityCode
    });
  }
  get destinationCity(): OptionsClass {
    return CargoController.destinationCity;
  }

  // search cargo
  cargoType(type: any) {
    return cargoTypeData(type);
  }
  isSearch = false;
  get isLoading() {
    return CargoController.isLoading;
  }
  get cargoOptions() {
    return CargoController.cargoOptions.data.map(item => item.transportType);
  }
  get cargoAvailable() {
    return CargoController.isCargoAvailable;
  }

  // on choose cargo type
  get isNGenValid() {
    return !!getTokenNGen();
  }
  setDefaultDataToAirportPopup() {
    CargoController.setAirportsPopupModel(
      JSON.parse(JSON.stringify(this.form.airports))
    );
  }
  get showPlaneSchedule() {
    return CargoController.isShowPlaneSchedule;
  }
  set showPlaneSchedule(value: boolean) {
    CargoController.setShowPlaneSchedule(value);
  }

  get flowBooking() {
    return ReadyToCargoController.flowBooking;
  }
  cancelPopupAirport() {
    this.setDefaultDataToAirportPopup();
    this.showSelectAirport = false;
  }
  async onResetPopup() {
    if (!this.showPlaneSchedule && (this.flowBooking.includes("manual") || this.flowBooking === "rebooking" && !CargoController.cargoDetailData.isFromRtc)) CargoController.resetModalPlaneAuto();
  }
  get showSelectAirport() {
    return CargoController.showSelectAirport;
  }
  set showSelectAirport(bool: boolean) {
    CargoController.setShowSelectAirport(bool);
  }
  onShowBookingForm(val: boolean) {
    CargoController.setShowBookingForm(val);
  }

  get totalSttPieces() {
    return CargoController.totalSttPieces;
  }

  get flagFeatureFlight() {
    return FlagsPermissionCargo.feature_flight_v2_enable.isEnabled();
  }

  validationMaxPieces(cargoType: any, cargoStatus: any) {
    const validation = 
      // cargoType === "plane" &&
      // this.totalSttPieces > 15 &&
      // !this.flagFeatureFlight ||
        cargoStatus === "manual" &&
          cargoType === "plane" &&
          CargoController.totalPcs > 15

    return validation;
  }

  showPopupMaxKoliPlane(cargoType: any, cargoStatus: any) {
    if (this.validationMaxPieces(cargoType, cargoStatus)) {
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          title: this.$t("Maksimal Koli Pesawat adalah 15 koli"),
          image: "max-koli-plane",
          message:
            this.$t("Mohon ubah jumlah koli di dalam kargo atau pilih transportasi kargo lainnya"),
          textCancel: this.$t("Transportasi Lain"),
          textSuccess: this.$t("Ubah Koli"),
          onClose: () => {
            MainAppController.closeMessageModal();
          },
          onSubmit: () => {
            MainAppController.closeMessageModal();
            CargoController.setShowModalCargoType(false);
          }
        })
      );
      return;
    }
    this.planeStatus = cargoStatus;
    this.onBookingCargo(cargoType, cargoStatus);
  }
  async onBookingCargo(type: any, status: any) {
    // cargo plane auth
    if (type === "plane") {
      await NGenController.onLoginNGen();
    }
    this.selectedOption = type;
    this.$emit("onChoose", type, status);

    // cargo plane auto
    if (type === "plane" && status === "auto") {
      const gtmPlaneAuto = gtmCargoData({
        type: this.form.cargoType,
        isAuto: true
      })?.type;

      // gtm cargo auto
      dataLayer(gtmPlaneAuto?.eventName, gtmPlaneAuto?.property, []);
      this.cancelPopupAirport();
      this.onResetPopup();
    } else {
      // gtm cargo manual
      if (type !== "ship") {
        const gtmCargoType = gtmCargoData({ type: this.form.cargoType })?.type;
        if (gtmCargoType?.eventName) {
          dataLayer(gtmCargoType.eventName, gtmCargoType.property, []);
        }
      }

      // go to form booking
      this.onShowBookingForm(type === "plane" ? this.isNGenValid : true);

      // gtm truck/train
      if (this.form.cargoType === "truck" || this.form.cargoType === "train") {
        const gtmDetailView = gtmCargoData({ type: this.form.cargoType })
          .detailView;

        if (gtmDetailView?.eventName) {
          dataLayer(gtmDetailView.eventName, gtmDetailView.property, []);
        }
      }
    }
  }
}
</script>
