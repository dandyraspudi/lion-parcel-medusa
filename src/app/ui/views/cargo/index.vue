<template>
  <div
    id="pickup-manifest"
    class="relative bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen w-full"
  >
    <div
      class="flex flex-col justify-between items-start border-b border-gray-lp-400 z-20 relative pt-8"
    >
      <div
        v-show="isAdvancedFilterOpened"
        class="fixed right-0 h-full z-20"
        :style="
          `background-color:rgba(0,0,0,0.3); top: 9rem; width: calc(100% - ${
            isAdvancedFilterOpened && isCollapseSidebar ? `60px` : `264px`
          });`
        "
      />
      <Breadcrumb />
      <div
        class="flex flex-row py-6 align-middle items-center justify-between w-full"
      >
        <div
          class="text-20px text-black-lp-200 flex flex-row items-center flex-no-wrap relative"
        >
          <span class="mr-8 font-semibold" style="align-self: center;">{{
            getTitle
          }}</span>
          <Search
            :onInput="onSearch"
            :onClear="clearSearch"
            :value="searchValue"
            :placeholder="$t('Cari')"
          />
          <AdvancedFilter
            :model-value="advancedFilterData"
            isCityOrigin
            isCityDestination
            isType
            isAirport
            :customPlaceholder="$t('Pilih Tipe Kargo')"
            :titleTypeCustom="$t('Tipe Kargo')"
            :customTitlePlaceholderCity="$t('Kota Asal')"
            :customTitlePlaceholderCityDestination="$t('Kota Tujuan')"
            :customTitlePlaceholderAirportCode="$t('Kode Bandara Tujuan')"
            :customTypeList="typeList"
            :isScroll="false"
            :isDisabled="false"
            @change="onChangeAdvancedFilter"
            @opened="onOpenedAdvancedFilter"
            @reset="onResetAdvancedFilter"
            ref="advancedFilter"
          />
          <time-range-picker
            :startDate="periodeStart"
            :endDate="periodeEnd"
            @select="setPeriode"
            default="custom"
            class="ml-2"
          />
        </div>
        <lp-button
          v-if="ableToCreate"
          @click="handlerModalSTTPaid(true)"
          :title="$t('Booking Kargo')"
          textColor="white"
        />
      </div>
    </div>
    <div v-if="!accountIsForeign" class="flex justify-between">
      <div class="flex gap-x-6 text-16px border-b border-gray-lp-400 pt-4">
        <button
          v-for="tab in tabs"
          :key="tab.name"
          @click="changeTabs(tab.name)"
          :class="
            `pb-4 font-semibold hover:text-red-lp-100 focus:outline-none ${
              isTabActive(tab.name)
                ? 'text-red-lp-100 border-b-2 border-red-lp-100'
                : 'text-gray-lp-600'
            }`
          "
        >
          {{ tab.title }}
        </button>
      </div>
      <div class="pt-2">
        <lp-button
          v-if="isCargoListDownload"
          @click="download(cargoListStatus)"
          :title="`Download Data ${cargoListStatus ? 'Gagal' : 'Berhasil'}`"
          outline
          textColor="red-lp-100"
          iconLeft="document-download-outline"
        />
      </div>
    </div>
    <router-view />

    <Modal
      v-show="showModalSTTPaid"
      :onSubmit="goToCreate"
      title="Pastikan Nomor STT Sudah Terbayar"
      message="Cek kembali nomor STT Adjusted atau yang kelebihan berat, pastikan sudah terbayar lunas"
      image="payment/payment-cash-illustration"
      textSuccess="OK"
      class="px-8"
    />
  </div>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Vue, Options } from "vue-class-component";
import {
  checkRolePermission,
  firstCapitalize,
  formatTimeNumber
} from "@/app/infrastructures/misc/Utils";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { CARGO } from "@/app/infrastructures/misc/RolePermission";
import { CargoController } from "../../controllers/CargoController";
import debounce from "lodash/debounce";
import EmptyState from "@/app/ui/components/empty-list/index.vue";
import router from "../../router";
import Print from "./modules/print.vue";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";
import { MainAppController } from "../../controllers/MainAppController";
import { CargoData, CargoInputData } from "@/domain/entities/Cargo";
import { OptionsClass } from "@/domain/entities/MainApp";
import { LocationController } from "../../controllers/LocationController";

@Options({
  components: {
    EmptyState,
    Print
  },
  computed: {
    getTitle() {
      return this.$route.meta.name;
    },
    ableToCreate() {
      return checkRolePermission(CARGO.CREATE);
    },
    ableToViewDetail() {
      return checkRolePermission(CARGO.DETAIL);
    }
  },
  directives: {
    "click-outside": {
      beforeMount: function(el, binding) {
        const ourClickEventHandler = (event: any) => {
          if (!el.contains(event.target) && el !== event.target) {
            binding.value(event);
          }
        };
        el.__vueClickEventHandler__ = ourClickEventHandler;
        document.addEventListener("click", ourClickEventHandler);
      },
      unmounted: function(el) {
        document.removeEventListener("click", el.__vueClickEventHandler__);
      }
    }
  }
})
export default class Cargo extends Vue {
  // Tabs
  tabs = [
    { name: "booking-success", title: "Berhasil Booking" },
    { name: "booking-in-progress", title: "Dalam Proses Booking" },
    { name: "booking-canceled", title: "Dibatalkan/Gagal Booking" }
  ];

  changeTabs(value: string) {
    (this.$refs.advancedFilter as any)?.resetfilter(false);
    this.$router.push({
      name: value
    });
  }

  get accountIsForeign() {
    return AccountController.accountData.accountIsForeign;
  }

  isTabActive(name: string) {
    return name === this.$route.name;
  }

  mounted() {
    CargoController.setFirstPage();
    CargoController.setPlaneBooking(false);
    this.refs = this.$refs;
  }
  unmounted() {
    CargoController.setFirstPage();
    CargoController.onReset();
  }

  fetchCargoList() {
    CargoController.fetchCargoList({
      type: CargoController.cargoStatus ? "retry" : ""
    });
  }

  // filter date
  get periodeStart() {
    return CargoController.periodeStart;
  }

  get periodeEnd() {
    return CargoController.periodeEnd;
  }

  setPeriode(value: Array<any>) {
    CargoController.setPeriodeStart(value[0]);
    CargoController.setPeriodeEnd(value[1]);
    if (value[0] && value[1]) {
      CargoController.setFirstPage();
      this.fetchCargoList();
    }
  }

  showModalSTTPaid = false;
  handlerModalSTTPaid(val: boolean) {
    if (this.accountIsForeign) {
      dataLayer("booking_cargo_click", {}, [
        "userId",
        "username",
        "userType",
        "timestamp"
      ]);
      CargoController.resetCargoInputForm(new CargoInputData()); //add inital value cargo-input-data on localstorage for booking cargo
      router.push("/cargo/create");
      this.getTabs();
    }
    this.showModalSTTPaid = val;
  }

  // goToCreate
  goToCreate() {
    dataLayer("booking_cargo_click", {}, [
      "userId",
      "username",
      "userType",
      "timestamp"
    ]);
    CargoController.resetCargoInputForm(new CargoInputData()); //add inital value cargo-input-data on localstorage for booking cargo
    router.push("/cargo/create");
    this.handlerModalSTTPaid(false);
    this.getTabs();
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

  async getTabs() {
    await CargoController.getCargoOptions({
      origin: {
        code: this.originCity.code || "",
        name: this.originCity.name
      },
      destination: {
        code: "",
        name: ""
      },
      isPlaneManual: false
    });
  }

  refs: any = "";

  get dataProfile() {
    return AccountController.accountData;
  }

  get roleAccount() {
    return (
      (this.dataProfile.account_type === "partner"
        ? this.dataProfile.account_type_detail.type
        : this.dataProfile.account_type) || "internal"
    );
  }

  //Filter Search
  search = "";
  onSearch(value: string) {
    CargoController.searchAction(value);
  }
  get searchValue() {
    return CargoController.search;
  }
  clearSearch() {
    CargoController.searchAction("");
    this.search = "";
  }

  // advance filter
  get isCollapseSidebar() {
    return AccountController.isCollapseSidebar;
  }
  isAdvancedFilterOpened = false;
  onChangeAdvancedFilter = debounce(event => {
    CargoController.setAdvanceFilterData(event);
    CargoController.setFirstPage();
    this.fetchCargoList();
  }, 500);
  onOpenedAdvancedFilter(event: any) {
    this.isAdvancedFilterOpened = event;
  }
  onResetAdvancedFilter = debounce((isFetch: boolean) => {
    CargoController.setAdvanceFilterData({
      type: { name: "", value: "" },
      cityOriginCode: "",
      cityDestinationCode: "",
      airport: ""
    });
    CargoController.setFirstPage();
    if (isFetch) this.fetchCargoList();
  }, 500);

  get advancedFilterData() {
    return CargoController.advanceFilterData;
  }
  get typeList() {
    return [
      {
        name: this.$t("Pesawat"),
        value: "plane"
      },
      {
        name: this.$t("Truk"),
        value: "truck"
      },
      {
        name: this.$t("Kereta"),
        value: "train"
      },
      {
        name: this.$t("Kapal"),
        value: "ship"
      }
    ];
  }

  get isCargoListDownload() {
    return (
      CargoController.cargoStatus !==
        "process-immediate,process,process-immediate-tracking,process-webhook" &&
      this.$route.name !== "booking-in-progress"
    );
  }

  get cargoListStatus() {
    return CargoController.cargoStatus;
  }

  get cargoListSuccessMapping() {
    const res: any = [];
    CargoController.cargoData.data.forEach((item: CargoData) => {
      const departure = item.cargoType === 'plane' ? item.departureTime : item.departureDate
      const arrival = item.cargoType === 'plane' ? item.arrivalTime : item.arrivalDate
      res.push({
        "No Kargo": item.cargoNumber,
        "Tipe Kargo":
          this.typeList.find(type => type.value === item.cargoType)?.name || "",
        "Kota Asal": `${item.originCityCode} - ${item.originCityName}`,
        "Kota Tujuan": `${item.destinationCityCode} - ${item.destinationCityName}`,
        "Kode Bandara Asal":
          item.cargoType === "plane"
            ? `${item.airportOriginCityCode} - ${item.airportOriginCityName}`
            : "-",
        "Kode Bandara Tujuan":
          item.cargoType === "plane"
            ? `${item.airportDestinationCityCode} - ${item.airportDestinationCityName}`
            : "-",
        "No seri kendaraan/No penerbangan": item.vehiclePoliceNumber,
        "Tanggal keberangkatan": this.$moment(item.departureDate).format(
          "DD MMMM YYYY"
        ),
        "Jam keberangkatan": departure
          ? this.$moment(departure)
              .utcOffset(departure)
              .format("HH:mm")
          : "-",
        "Tanggal kedatangan": this.$moment(item.arrivalDate).format(
          "DD MMMM YYYY"
        ),
        "Jam kedatangan": arrival
          ? this.$moment(arrival)
              .utcOffset(arrival)
              .format("HH:mm")
          : "-",
        "Total STT": item.totalStt,
        "Total Koli Kargo": item.totalPieces,
        "Chargeable weight kargo": item.cargoTotalCustomChargeableWeight,
        "Berat kotor kargo": item.cargoTotalCustomGrossWeight,
        "Berat volume kargo": item.cargoTotalCustomVolumeWeight,
        "Chargeable weight (Timbang Ulang)": item.cargoTotalEstimateChargeableWeight,
        "Total Berat kotor (Timbang Ulang)": item.cargoTotalEstimateGrossWeight,
        "Total Berat Dimensi Aktual": item.totalActualCargoVolumeWeight,
        "Total Berat volume (Timbang Ulang)": item.cargoTotalEstimateVolumeWeight,
        "Total Chargeable weight STT": item.cargoTotalChargeableWeight,
        "Total Berat kotor STT": item.cargoTotalGrossWeight,
        "Total Berat volume STT": item.cargoTotalVolumeWeight,
        "Tanggal dibuat": this.$moment(item.createdAt).format(
          "DD/MM/YYYY HH:mm"
        ),
        "Dibuat oleh": item.createdBy,
        "Tanggal diubah": item.updatedAt
          ? this.$moment(item.updatedAt).format("DD/MM/YYYY HH:mm")
          : "-",
        "Diubah oleh": item.updatedBy
      });
    });
    return res;
  }

  get cargoListFailedMapping() {
    const res: any = [];
    CargoController.retryCargo.data.forEach((item: any, index: number) => {
      res.push({
        "No Kargo": index + 1,
        "Tipe Kargo": item.cargoType,
        "Status Kargo": "Gagal",
        "Alasan Gagal": item.reasonFailed,
        "Kota Asal": item.originCityCode,
        "Kota Tujuan": item.destinationCityCode,
        "Kode Bandara Asal":
          item.cargoType === "plane"
            ? `${item.airportOriginCityCode} - ${item.airportOriginCityName}`
            : "-",
        "Kode Bandara Tujuan":
          item.cargoType === "plane"
            ? `${item.airportDestinationCityCode} - ${item.airportDestinationCityName}`
            : "-",
        "TotalSTT": item.totalStt,
        "TotalKoli": item.totalPieces,
        "Total Berat Kotor Aktual": item.totalActualCargoGrossWeight,
        "Total Berat Dimensi Aktual": item.totalActualCargoVolumeWeight,
        "NoSeriKendaraan": item.vehiclePoliceNumber,
        "ETD": formatTimeNumber(item.departureDate).slice(0, 5),
        "ETA": formatTimeNumber(item.arrivalDate).slice(0, 5),
        "TanggalDibuat": item.createdAt,
        "TanggalDiubah": item.updatedAt,
        "Dibuat oleh": item.createdBy
      });
    });
    return res;
  }

  async download(status: any) {
    MainAppController.showLoading();
    const XLSX = await import("xlsx");
    const data = XLSX.utils.json_to_sheet(
      status ? this.cargoListFailedMapping : this.cargoListSuccessMapping
    );
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(
      wb,
      data,
      status ? "cargo_list_failed" : "cargo_list_success"
    );
    XLSX.writeFile(
      wb,
      status ? "cargo-list-failed.xlsx" : "cargo-list-success.xlsx"
    );
    MainAppController.closeLoading();
  }
}
</script>
<style scoped>
#pickup-manifest ::v-deep(.icon-chevron-up img) {
  filter: brightness(0);
  width: 18px;
}
#pickup-manifest ::v-deep(.icon-chevron-down img) {
  transform: rotate(180deg);
}
@media only screen and (max-width: 1204px) {
  ::v-deep(.time-range-picker-content) {
    transform: scale(0.77);
    top: 10px;
    left: -70px;
  }
}
</style>
<style>
.pickup-manifest-group-options .p-overlaypanel-content {
  padding: 0 !important;
}
.pickup-manifest-group-options .p-overlaypanel-content div {
  padding-left: 30px !important;
  padding-right: 30px !important;
  padding-top: 2px !important;
  padding-bottom: 2px !important;
  width: 190px;
}
</style>
