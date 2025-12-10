<template>
  <EmptyState
    v-if="cargoListAvailable"
    customMessage="Oops.. Belum ada data yang dapat ditampilkan"
  />
  <TableV2
    v-else
    :columns="!isActionAble ? columns : columns.slice(0, -1)"
    :data="cargoList"
    :loading="isLoading"
    v-model:pagination="pagination"
    :totalColumnFreeze="!isActionAble ? 1 : 0"
    paginationStyle="v3"
    isRightFreeze
    @request="fetchCargoList('retry')"
    :errorCause="errorCause"
    :isDetailAble="ableToViewDetail"
    :isTabList="true"
    @click="onClickRow"
    :groupAction="true"
    :groupOptions="actionGroupOptions"

  />
  <div
    v-click-outside="() => (chevronUp = chevronUp.map(() => false))"
    class="hidden"
  ></div>


  <Modal
    v-show="showModalCancelBooking"
    :onSubmit="() => handlerModalCancelBooking(false)"
    :onClose="() => cancelCargo()"
    title="Apakah anda yakin ingin membatalkan?"
    message="Jika memilih &#34;Ya&#34; sistem akan membatalkan proses booking"
    image="badge-confirmation-general"
    textSuccess="Tidak"
    textCancel="Ya"
    class="px-8"
  />

  <!-- Print -->
  <div class="hidden">
    <Print ref="print" />
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { ellipsisString } from "@/app/infrastructures/misc/Utils";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import formatValueNumber from "@/app/infrastructures/misc/common-library/FormatValueNumber";
import formatDateWithoutTime from "@/app/infrastructures/misc/common-library/FormatDateWithoutTime";
import router from "../../router";
import { CargoController } from "../../controllers/CargoController";
import { NGenController } from "../../controllers/NGenController";
import { CARGO } from "@/app/infrastructures/misc/RolePermission";
import { CargoData } from "@/domain/entities/Cargo";
import { capitalize } from "@vue/shared";
import Print from "./modules/print.vue";
import moment from "moment";
import { FlagsPermissionCargo } from "@/feature-flags/flags-permission-cargo";

@Options({
  components: { Print },
  computed: {
    ableToViewDetail() {
      return checkRolePermission(CARGO.DETAIL);
    }
  }
})
export default class TabBookingInProgress extends Vue {
  mounted() {
    this.refs = this.$refs;
    CargoController.setFirstPage();
    CargoController.setCargoStatus(
      "process-immediate,process,process-immediate-tracking,process-webhook,sabre"
    );
    this.fetchCargoList("retry");
    this.fetchLastIdRetryCargo();
    this.startInterval();
    this.startIntervalDateTime();
    this.$posthog.startSessionRecording();
  }
  unmounted() {
    CargoController.onReset();
    this.stopInterval();
  }

  fetchInterval = null as any;
  dateTimeInterval = null as any;
  startIntervalDateTime() {
    this.dateTimeInterval = setInterval(() => {
      this.dateTimeNow = moment();
    }, 1000);
  }
  startInterval() {
    this.fetchInterval = setInterval(() => {
      this.fetchLastIdRetryCargo();
    }, FlagsPermissionCargo.config_interval_auto_refresh_cargo.getValue() * 1000);
  }
  stopInterval() {
    clearInterval(this.fetchInterval);
    clearInterval(this.dateTimeInterval);
  }

  lastIdRetryCargo = 0;
  async fetchRetryCargoListWithoutLoading() {
    await CargoController.fetchCargoList({ type: "retry" });
  }
  async fetchCargoList(type: string) {
    this.isLoading = true;
    await CargoController.fetchCargoList({ type });
    this.isLoading = false;
  }
  async fetchLastIdRetryCargo() {
    const newLastIdRetryCargo = await CargoController.fetchLastIdCargoRetryCargo(
      "retry-cargo"
    );
    if (this.lastIdRetryCargo === 0 && newLastIdRetryCargo !== 0) {
      this.lastIdRetryCargo = newLastIdRetryCargo;
    }
    if (this.lastIdRetryCargo === 0 || newLastIdRetryCargo === 0) return;
    if (this.lastIdRetryCargo !== newLastIdRetryCargo) {
      this.lastIdRetryCargo = newLastIdRetryCargo;
      await this.fetchRetryCargoListWithoutLoading();
    }
  }

  cancelCargo() {
    CargoController.cancelCargo();
    this.handlerModalCancelBooking(false);
  }

  // loading
  isLoading = false;

  // error cause
  get errorCause() {
    return CargoController.errorCause;
  }

  showModalCancelBooking = false;
  handlerModalCancelBooking(val: boolean) {
    this.showModalCancelBooking = val;
  }
  formatValueNumber(number: number) {
    return formatValueNumber(number);
  }

  get columns() {
    return [
      {
        name: "No.",
        styleHead: "w-12 text-left whitespace-no-wrap align-top",
        render: (_: any, index: any) => {
          return `<div class="overflow-ellipsis text-left">${index +
            1 +
            this.pagination.limit * (this.pagination.page - 1)}</div>`;
        }
      },
      {
        name: "No. Kargo",
        styleHead: "w-56 text-left whitespace-no-wrap align-top break-all",
        render: (item: CargoData) => {
          return `<p class="w-full break-all text-left">${
            this.convertCargoNo(item.bookingRequestId, item.cargoNumber)
              .converted
          }</p>`;
        }
      },
      {
        name: "Kota Asal",
        styleHead: "w-56 text-left whitespace-no-wrap align-top",
        render: (item: CargoData) => {
          return `<div class="overflow-ellipsis text-left">${this.cityColumnData(
            item.originCityCode,
            item.originCityName
          )}</div>`;
        }
      },
      {
        name: "Kota Tujuan",
        styleHead: "w-56 text-left whitespace-no-wrap align-top",
        render: (item: CargoData) => {
          return `<div class="overflow-ellipsis text-left">${this.cityColumnData(
            item.destinationCityCode,
            item.destinationCityName
          )}</div>`;
        }
      },
      {
        name: "Kode Bandara Tujuan",
        styleHead: "w-64 text-left whitespace-no-wrap align-top",
        render: (item: CargoData) => {
          return `<div class="overflow-ellipsis text-left">${this.airportDestinationCode(
            item
          )}</div>`;
        }
      },
      {
        name: "No. Seri Kendaraan",
        styleHead: "w-40 text-left whitespace-no-wrap align-top",
        render: (item: CargoData) => {
          return `<div class="overflow-ellipsis text-left">${item.vehiclePoliceNumber ||
            "-"}</div>`;
        }
      },
      {
        name: "Tipe Kargo",
        styleHead: "w-40 text-left whitespace-no-wrap align-top",
        render: (item: CargoData) => {
          return `<div class="overflow-ellipsis text-left">${this.cargoTypeColumnData(
            item.cargoType
          )}</div>`;
        }
      },
      {
        name: "Total STT",
        styleHead: "w-28 text-left whitespace-no-wrap align-top",
        render: (item: CargoData) => {
          return `<div class="overflow-ellipsis text-left">${item.totalStt}</div>`;
        }
      },
      {
        name: "Total Koli",
        styleHead: "w-28 text-left whitespace-no-wrap align-top",
        render: (item: CargoData) => {
          return `<div class="overflow-ellipsis text-left">${item.cargoActualPiece}</div>`;
        }
      },
      {
        name: this.$t("Chargeable</br>weight kargo"),
        styleHead: "w-40 whitespace-no-wrap align-top text-left",
        render: (item: CargoData) => {
          return `<div class="overflow-ellipsis text-left">${this.formatValueNumber(
            item.cargoTotalCustomChargeableWeight
          )} Kg</div>`;
        }
      },
      {
        name: "Berat</br>kotor kargo",
        styleHead: "w-40 text-center whitespace-no-wrap align-top",
        render: (item: CargoData) => {
          return `<div class="overflow-ellipsis text-left">${this.formatValueNumber(
            item.totalActualCargoGrossWeight
          )} Kg</div>`;
        }
      },
      {
        name: "Berat</br>volume kargo",
        styleHead: "w-40 text-center whitespace-no-wrap align-top",
        render: (item: CargoData) => {
          return `<div class="overflow-ellipsis text-left">${this.formatValueNumber(
            item.totalActualCargoVolumeWeight
          )} Kg</div>`;
        }
      },
      {
        name: "Tanggal Dibuat",
        styleHead: "w-56 text-left whitespace-no-wrap align-top",
        render: (item: CargoData) => {
          return `<div class="flex flex-col"><div class="overflow-ellipsis text-left">${formatDate(
            item.createdAt
          )}<div class="truncate text-gray-lp-600 w-32">${item.createdBy ||
            "-"}</div></div>`;
        }
      },
      {
        name: "Tanggal Diubah",
        styleHead: "w-56 text-left whitespace-no-wrap align-top",
        render: (item: CargoData) => {
          return `<div class="flex flex-col"><div class="overflow-ellipsis text-left">${item.updatedAt ? formatDateWithoutTime(
            item.updatedAt
          ) : '-'}<div class="truncate text-gray-lp-600 w-32">${item.updatedBy ||
            "-"}</div></div>`;
        }
      },
      {
        name: "Action",
        key: "actionable_column",
        styleHead: "w-28 text-left align-top",
        showButton: (item: CargoData) => {
          if (this.configTimeoutCancelCargo === 0) return true;
          const created = this.$moment(item.createdAt);
          const now = this.dateTimeNow;
          const diff = now.diff(created, "minutes");
          return diff >= this.configTimeoutCancelCargo;
        }
      }
    ];
  }

  dateTimeNow = moment();

  airportDestinationCode(item: CargoData) {
    return item.cargoType === "plane"
      ? `${item.airportDestinationCityCode} - ${item.airportDestinationCityName}`
      : "-";
  }

  get configTimeoutCancelCargo() {
    return FlagsPermissionCargo.config_time_cancel_cargo.getValue();
  }


  get isActionAble() {
    return FlagsPermissionCargo.feature_flight_v2_enable.isEnabled();
  }

  actionGroupOptions = (item: any) => {
    return [
      {
        icon: "x-circle-outline-gray",
        label: "Batalkan",
        clickFunction: () => {
          CargoController.setCargoIdToCancelOrDelete(item.id);
          CargoController.setCargoNoForModal(item.cargoNumber);
          this.handlerModalCancelBooking(true);
        }
      }
    ];
  };

  convertCargoNo(bookingRequestId: string, cargoNumber: string) {
    const result = bookingRequestId ? bookingRequestId : cargoNumber;
    return { converted: ellipsisString(result, 40), result };
  }

  cityColumnData(cityCode: string, cityName: string) {
    return cityCode && cityName ? `${cityCode} - ${cityName}` : "-";
  }

  cargoTypeColumnData(type: string) {
    return type ? capitalize(type) : "-";
  }

  async downloadEPL(id: number) {
    await CargoController.getDownloadData({ id: id, type: "epl" });
  }

  async downloadManifest(id: number) {
    await CargoController.getDownloadData({ id: id, type: "cargo" });
  }

  printAWBLionCargo(AWBNo: number) {
    NGenController.printAWBLionCargo({ AWBNo: AWBNo });
  }

  // Print
  check = null;
  refs: any = "";
  cargoNumber = "";

  chevronUp: boolean[] = [];

  get pagination() {
    return CargoController.retryCargo.pagination;
  }

  get cargoList() {
    return CargoController.retryCargo.data;
  }

  get cargoListAvailable() {
    return (
      !this.cargoList.length && !this.isLoading && this.pagination.page === 1
    );
  }

  // detail
  onClickRow(item: CargoData) {
    router.push(
      `/cargo/${encodeURIComponent(
        this.convertCargoNo(item.bookingRequestId, item.cargoNumber).result
      )}?rc_no=${item.id}`
    );
  }
}
</script>
