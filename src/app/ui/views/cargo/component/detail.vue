<template>
  <DetailLayout
    scrollSidebar
    customClass="px-0"
    :onBack="goBack"
    :title="cargoNo"
    :loading="isLoading"
    :error="isError"
    :errorType="errorCause"
    :onTryAgain="fetchDetailData"
  >
    <template #data>
      <!-- Detail Pengiriman -->
      <div class="space-y-6">
        <Title :label="$t('Detail pengiriman')" :fontSize="20" />
        <div class="flex gap-y-6 flex-row flex-wrap">
          <DataWrapper
            class="w-1/2"
            :label="$t('Kota asal')"
            :value="originCity"
          />
          <DataWrapper
            class="w-1/2"
            :label="$t('Kota tujuan')"
            :value="destinationCity"
          />
          <DataWrapper
            class="w-1/2"
            :label="$t('Tipe kargo')"
            :value="cargoType"
          />
          <DataWrapper
            class="w-1/2"
            :label="$t('Kode bandara tujuan')"
            :value="destinationAirport"
          />
          <DataWrapper
            class="w-1/2"
            :label="$t('Komoditas kargo')"
            :value="cargoCommodity"
          />
          <DataWrapper
            class="w-1/2"
            :label="$t('Produk kargo')"
            :value="cargoProduct"
          />
          <DataWrapper
            class="w-1/2"
            :label="$t('NOG')"
            :value="nog"
          />
          <DataWrapper
            v-if="detailData.cargoType === 'plane'"
            class="w-1/2 capitalize"
            :label="$t('SHC')"
            :value="shcValue"
          />
          <DataWrapper
            class="w-1/2"
            :label="$t('No. kargo')"
            :value="cargoNumberOrBookingRequestId"
          />
          <DataWrapper
            class="w-1/2"
            :label="
              `${
                detailData.cargoType === 'plane'
                  ? $t('No. penerbangan')
                  : $t('No. seri kendaraan')
              }`
            "
            :value="vehiclePoliceNumber"
          />
          <DataWrapper
            class="w-1/2"
            :label="$t('Tanggal keberangkatan')"
            :value="departureDate"
          />
          <DataWrapper
            class="w-1/2"
            :label="$t('Tanggal kedatangan')"
            :value="arrivalDate"
          />
        </div>
      </div>
      <div class="pr-6">
        <hr />
      </div>

      <!-- Detail kargo -->
      <div class="space-y-6">
        <Title :label="$t('Detail kargo')" :fontSize="20" />
        <div class="flex gap-y-6 flex-col">
          <div class="grid grid-cols-3">
            <DataWrapper
              :label="$t('Total STT')"
              :value="totalStt"
            />
            <DataWrapper
              :label="$t('Koli kargo')"
              :value="cargoActualPiece"
            />
          </div>
          <div class="grid grid-cols-3">
            <DataWrapper
              :label="$t('Berat kotor (STT)')"
              :value="totalGrossWeight"
            />
            <DataWrapper
              :label="$t('Berat kotor (Timbang ulang)')"
              :value="totalEstCargoGrossWeight"
            />
            <DataWrapper
              :label="$t('Berat kotor kargo')"
              :value="totalActualCargoGrossWeight"
            />
          </div>
          <div class="grid grid-cols-3">
            <DataWrapper
              :label="$t('Berat volume (STT)')"
              :value="totalVolumeWeight"
            />
            <DataWrapper
              :label="$t('Berat volume (Timbang ulang)')"
              :value="totalEstCargoVolumeWeight"
            />
            <DataWrapper
              :label="$t('Berat volume kargo')"
              :value="totalActualCargoVolumeWeight"
            />
          </div>
          <div class="grid grid-cols-3">
            <DataWrapper
              :label="$t('Chargeable weight (STT)')"
              :value="cargoTotalChargeableWeight"
            />
            <DataWrapper
              :label="$t('Chargeable weight (Timbang ulang)')"
              :value="cargoTotalEstimateChargeableWeight"
            />
            <DataWrapper
              :label="$t('Chargeable weight kargo')"
              :value="cargoTotalCustomChargeableWeight"
            />
          </div>
          <DataWrapper
            v-if="detailData.photoProof?.length"
            class="w-1/2"
            :label="$t('Bukti Foto perubahan berat')"
          >
            <div class="flex flex-wrap gap-2">
              <div
                v-for="(item, index) in detailData.photoProof"
                :key="index"
                class="p-1 rounded-lg bg-gray-lp-1000 w-10 h-10 flex items-center justify-center"
              >
                <img
                  :src="item"
                  class="w-full h-full object-cover rounded-lg"
                  :alt="`Bukti foto perubahan berat koli ${index + 1}`"
                  @click="isPreviewPhotoProof = true"
                />
              </div>
            </div>
          </DataWrapper>
        </div>
      </div>

      <div class="pr-6" v-show="showDetailKoli">
        <hr />
      </div>

      <!-- Detail Koli -->
      <div
        class="detail-pieces overflow-y-scroll"
        v-show="showDetailKoli"
      >
        <Title :label="$t('Detail koli')" :fontSize="20" class="mb-6" />
        <TableV2
          :data="detailData.cargoDimensionCustom"
          :columns="columnsPieces"
          :pagination="pagination"
          hidePagination
          :borderTop="true"
          :isEmpty="true"
          bgHeader="bg-white"
          infiniteScroll
          pinnedSubstractHeight="211px"
          :groupAction="true"
          isPinnedScrollBottom
        />
      </div>
      <div class="pr-6 space-y-0">
        <hr />
      </div>
      <div class="detail-cargo-detail pb-6 space-y-0 mt-6">
        <TableV2
          :data="detailData.detailStt"
          :columns="columns"
          :pagination="pagination"
          hidePagination
          :borderTop="false"
          bgHeader="bg-white border-t border-gray-lp-1400"
          borderRowColor="border-white"
          isBorderOnHeadBgWhite
          :isEmpty="isSttEmpty"
          :emptyMessage="$t('Tidak ada STT atau bagging di dalam kargo ini')"
        />
      </div>
    </template>
    <template #sub-data>
      <LpButton
        v-if="ableToEdit && !detailData.cargoStatus"
        :title="$t('Ubah')"
        @click="goToEdit"
        outline
        textColor="red-lp-100"
        iconLeft="pencil-alt"
      />

      <div v-if="isAbleToCancel" class="mt-2">
        <span
          class="px-2 py-0.5 font-medium bg-yellow-lp-200 text-yellow-lp-100 rounded-2xl mt-6"
        >
          Dalam Proses Booking
        </span>
        <LpButton
          :class="!isButtonAble ? 'block' : 'hidden'"
          :title="$t('Batalkan')"
          @click="
            () => {
              handlerCancelCargo(detailData.id, detailData.cargoNumber);
              confirmationCancelCargo();
            }
          "
          outline
          textColor="red-lp-100"
          customClass="w-40 mt-6"
        />
      </div>

      <div
        v-if="
          detailData.cargoStatus === 'cancel' ||
            detailData.cargoStatus === 'failed'
        "
        class="mt-2"
      >
        <span
          class="px-2 py-0.5 font-medium bg-red-lp-600 text-red-lp-200 rounded-2xl mt-6"
        >
          {{ $t("Dibatalkan / Gagal Booking") }}
        </span>
        <LpButton
          :title="$t('Booking Ulang')"
          @click="() => handlerModalReBooking(true)"
          customClass="w-40 mt-6 text-white"
        />
        <LpButton
          :title="$t('Hapus')"
          @click="
            () => {
              handlerDeleteCargo(detailData.id, detailData.cargoNumber);
              confirmationDeleteCargo();
            }
          "
          outline
          customClass="w-40 mt-6"
          textColor="red-lp-100"
        />
      </div>

      <DataWrapper
        :label="$t('Tanggal dibuat')"
        :value="createdAt"
        :caption="createdBy"
      />
      <div>
        <hr />
      </div>
      <div>
        <DataWrapper
          v-show="!isFromListFailedBooking"
          :label="$t('Print resi kargo')"
        >
          <LpButton
            v-if="!$route.query.rc_no"
            @click="printPdf"
            class="mt-3 w-48"
            flat
            dense
            iconLeft="printer"
            :title="$t('Print PDF')"
          />
          <LpButton
            @click="
              printLabel(
                $route.query?.rc_no ? $route.query?.rc_no : cargoNo,
                $route.query?.rc_no ? 'retry' : ''
              )
            "
            class="w-48"
            flat
            iconLeft="invoice"
            dense
            :title="$t('Print label')"
          />
        </DataWrapper>
      </div>
    </template>
  </DetailLayout>

  <Modal
    v-show="showModalReBooking"
    :onSubmit="() => goToReBooking()"
    :onClose="() => handlerModalReBooking(false)"
    :title="
      $t('Konfirmasi Booking Ulang Kargo?', {
        cargoNumber: detailData.cargoNumber
      })
    "
    :message="$t('Pastikan seluruh detail STT sudah benar dan sesuai')"
    image="badge-confirmation-general"
    :textSuccess="$t('Proses')"
    :textCancel="$t('Kembali')"
    class="px-8"
  />

  <!-- Print -->
  <div class="hidden">
    <Print ref="print" />
  </div>

  <PreviewImagePod
    v-if="isPreviewPhotoProof"
    :data="detailData.photoProof"
    :onClose="() => isPreviewPhotoProof = false"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import {
  checkRolePermission,
  convertDecimalWithComma,
  dateToDateString,
  dateToTime,
  formatDate,
} from "@/app/infrastructures/misc/Utils";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { CargoData, CargoDetailStt, DimensionCustomData } from "@/domain/entities/Cargo";
import {
  CARGO,
  INCOMING_OUTGOING
} from "@/app/infrastructures/misc/RolePermission";
import { CargoController } from "@/app/ui/controllers/CargoController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import Print from "../modules/print.vue";
import {
  ModalMessageEntities,
  QueryParamsEntities2
} from "@/domain/entities/MainApp";
import router from "@/app/ui/router";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";
import formatValueNumber from "@/app/infrastructures/misc/common-library/FormatValueNumber";
import { FlagsPermissionCargo } from "@/feature-flags/flags-permission-cargo";
import moment from "moment";
import PreviewImagePod from "../../shipment/tracking-stt-cargo/tracking-stt-tab/component/preview-image-pod.vue";


@Options({
  components: {
    DetailLayout,
    Title,
    Print,
    PreviewImagePod
  }
})
export default class Detail extends Vue {
  confirmationCancelCargo() {
    CargoController.setCancelFromDetail(true);
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        title: this.$t("Apakah anda yakin ingin membatalkan?"),
        message: this.$t(
          'Jika memilih "Ya" sistem akan membatalkan proses booking'
        ),
        textCancel: this.$t("Ya"),
        textSuccess: this.$t("Tidak"),
        onSubmit: () => MainAppController.closeMessageModal(),
        onClose: () => this.cancelCargo(),
        image: "badge-confirmation-general"
      })
    );
  }

  confirmationDeleteCargo() {
    CargoController.setDeleteFromDetail(true);
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        title: this.$t("Apakah anda yakin ingin menghapus?"),
        message: this.$t(
          "Data yang sudah dihapus akan hilang dari daftar Dibatalkan/Gagal"
        ),
        textCancel: this.$t("Ya"),
        textSuccess: this.$t("Tidak"),
        onSubmit: () => MainAppController.closeMessageModal(),
        onClose: () => this.deleteCargo(),
        image: "badge-confirmation-general"
      })
    );
  }

  get partnerName() {
    return this.detailData.partnerName || "-";
  }



  get partnerType() {
    return this.detailData.partnerType || "-";
  }

  get originCity() {
    return this.detailData.originCityCode && this.detailData.originCityName
      ? `${this.detailData.originCityCode} - ${this.detailData.originCityName}`
      : "-";
  }

  get destinationCity() {
    return this.detailData.destinationCityCode &&
      this.detailData.destinationCityName
      ? `${this.detailData.destinationCityCode} - ${this.detailData.destinationCityName}`
      : "-";
  }

  get cargoType() {
    return this.detailData.cargoType || "-";
  }

  get destinationAirport() {
    if (
      !this.detailData.airportDestinationCityCode ||
      !this.detailData.airportDestinationCityName
    ) {
      return "-";
    }
    return this.detailData.cargoType === "plane"
      ? `${this.detailData.airportDestinationCityCode} - ${this.detailData.airportDestinationCityName}`
      : "-";
  }

  get cargoCommodity() {
    return this.detailData.cargoCommodity || "-";
  }

  get cargoProduct() {
    return this.detailData.cargoProduct || "-";
  }

  get nog() {
    return this.detailData.nog || "-";
  }

  get cargoNumberOrBookingRequestId() {
    return this.detailData.bookingRequestId || this.detailData.cargoNumber;
  }

  get vehiclePoliceNumber() {
    return this.detailData.vehiclePoliceNumber || "-";
  }

  get departureDate() {
    return formatDate(this.detailData.departureDate);
  }

  get arrivalDate() {
    return formatDate(this.detailData.arrivalDate);
  }

  get totalStt() {
    return this.detailData.totalStt ? this.detailData.totalStt.toString() : "-";
  }

  get totalPieces() {
    return this.detailData.totalPieces
      ? this.detailData.totalPieces.toString()
      : "-";
  }

  get totalEstCargoGrossWeight() {
    return this.detailData.totalEstCargoGrossWeight
      ? `${this.convertDecimalWithComma(
          this.detailData.totalEstCargoGrossWeight
        )} Kg`
      : "-";
  }

  get totalEstCargoVolumeWeight() {
    return this.detailData.totalEstCargoVolumeWeight
      ? `${this.convertDecimalWithComma(
          this.detailData.totalEstCargoVolumeWeight
        )} Kg`
      : "-";
  }

  get totalGrossWeight() {
    return this.detailData.totalGrossWeight
      ? `${this.convertDecimalWithComma(this.detailData.totalGrossWeight)} Kg`
      : "-";
  }

  get totalVolumeWeight() {
    return this.detailData.totalVolumeWeight
      ? `${this.convertDecimalWithComma(this.detailData.totalVolumeWeight)} Kg`
      : "-";
  }

  get totalActualCargoGrossWeight() {
    return this.detailData.totalActualCargoGrossWeight
      ? `${this.formatValueNumber(
          this.detailData.totalActualCargoGrossWeight
        )} Kg`
      : "-";
  }

  get totalActualCargoVolumeWeight() {
    return this.detailData.totalActualCargoVolumeWeight
      ? `${this.formatValueNumber(
          this.detailData.totalActualCargoVolumeWeight
        )} Kg`
      : "-";
  }

  get cargoActualPiece() {
    return this.detailData.cargoActualPiece
      ? this.detailData.cargoActualPiece.toString()
      : "-";
  }

  get cargoTotalChargeableWeight() {
    return this.detailData.cargoTotalChargeableWeight
      ? `${this.convertDecimalWithComma(this.detailData.cargoTotalChargeableWeight)} Kg`
      : "-";
  }

  get cargoTotalCustomChargeableWeight() {
    return this.detailData.cargoTotalCustomChargeableWeight
      ? `${this.convertDecimalWithComma(this.detailData.cargoTotalCustomChargeableWeight)} Kg`
      : "-";
  }

  get cargoTotalEstimateChargeableWeight() {
    return this.detailData.cargoTotalEstimateChargeableWeight
      ? `${this.convertDecimalWithComma(this.detailData.cargoTotalEstimateChargeableWeight)} Kg`
      : "-";
  }

  get configTimeoutCancelCargo() {
    return FlagsPermissionCargo.config_time_cancel_cargo.getValue();
  }

  get isButtonAble() {
    return FlagsPermissionCargo.feature_flight_v2_enable.isEnabled();
  }

  dateTimeNow = moment();

  get diffMinutesDateTime() {
    if (this.configTimeoutCancelCargo === 0) return true;
    const created = this.$moment(this.detailData.createdAt);
    const now = this.dateTimeNow;
    const diff = now.diff(created, "minutes");
    return diff >= this.configTimeoutCancelCargo;
  }

  get isAbleToCancel() {
    return this.detailData.cargoStatus.includes("process") && this.diffMinutesDateTime
  }

  get createdAt() {
    return formatDate(this.detailData.createdAt);
  }

  get createdBy() {
    return this.detailData.createdBy || "-";
  }

  get shcValue() {
    return (
      `${this.detailData.shcCode} - ${this.detailData.shcDescription}` || "-"
    );
  }

  get ableToEdit() {
    return (
      checkRolePermission(CARGO.EDIT) ||
      checkRolePermission(INCOMING_OUTGOING.CARGO_EDIT)
    );
  }

  get showDetailKoli() {
    return (
      this.detailData.cargoType === "plane" &&
      this.detailData.isPlaneManual === false &&
      this.detailData.cargoDimensionCustom?.[0]?.sttOrBag
    );
  }
  mounted() {
    this.fetchDetailData();
    this.refs = this.$refs;
    this.startIntervalDateTime();
    
  }

  unmounted() {
    CargoController.resetCargoData();
    this.stopInterval();
  }

  dateTimeInterval = null as any;

  startIntervalDateTime() {
    this.dateTimeInterval = setInterval(() => {
      this.dateTimeNow = moment();
    }, 1000);
  }

  stopInterval() {
    clearInterval(this.dateTimeInterval);
  }

  get cargoNo(): any {
    return decodeURIComponent(String(this.$route.params?.id));
  }
  get rcNo(): any {
    return decodeURIComponent(String(this.$route.query?.rc_no));
  }

  get isFromListFailedBooking() {
    return this.$route.query.rc_no;
  }

  fetchDetailData() {
    const isPrint = false;
    if (this.$route.query.rc_no) {
      CargoController.getDetailRetryCargo({
        cargoNo: this.rcNo,
        isPrint: isPrint
      });
    } else {
      CargoController.getDetailCargo({
        cargoNo: this.cargoNo,
        isPrint: isPrint
      });
    }
  }

  get detailData(): CargoData {
    return CargoController.cargoDetailData;
  }

  get accountData() {
    return AccountController.accountData;
  }

  get isLoading() {
    return CargoController.isLoading;
  }

  get isError() {
    return CargoController.isError;
  }
  get errorCause() {
    return CargoController.errorCause;
  }

  get totalDimension() {
    if (
      !this.detailData.actualDimension.length ||
      !this.detailData.actualDimension.width ||
      !this.detailData.actualDimension.height
    ) {
      return "-";
    }
    return `
      ${this.detailData.actualDimension.length} x 
      ${this.detailData.actualDimension.width} x 
      ${this.detailData.actualDimension.height} CM
    `;
  }

  get isSttEmpty() {
    return !this.detailData.detailStt.length;
  }

  showModalReBooking = false;
  handlerModalReBooking(val: boolean) {
    this.showModalReBooking = val;
  }

  goToReBooking() {
    const bookingQueryObject = {
      autofill: true,
      rcId: this.$route.query.rc_no
    };
    const bookingQuery = new QueryParamsEntities2(bookingQueryObject);
    router.push(`/cargo/create?${bookingQuery.queryString}`);
    ReadyToCargoController.setFlowBooking("rebooking");
    CargoController.setIsDeleteStt(false);
    this.handlerModalReBooking(false);
  }

  handlerCancelCargo(id: number, cargoNo: string) {
    CargoController.setCargoIdToCancelOrDelete(id);
    CargoController.setCargoNoForModal(cargoNo);
  }

  handlerDeleteCargo(id: number, cargoNo: string) {
    CargoController.setCargoIdToCancelOrDelete(id);
    CargoController.setCargoNoForModal(cargoNo);
  }

  // table
  get columns() {
    return [
      {
        name: "No.",
        styleHead: "w-12 text-left whitespace-nowrap text-black-lp-300",
        render: (_: CargoDetailStt, i: number) =>
          `<span class="font-normal text-black-lp-300 whitespace-nowrap">${i +
            1}</span>`
      },
      {
        name: "No. bag",
        styleHead: "w-40 text-left whitespace-nowrap text-black-lp-300",
        render: (item: CargoDetailStt) =>
          `<div class="font-normal text-black-lp-300 whitespace-normal break-all">${item.baggingVendorNumber ||
            item.baggingNumber ||
            "-"}</div>`
      },
      {
        name: "Chargeable<br>bag",
        styleHead: " w-32 text-left whitespace-nowrap text-black-lp-300",
        render: (item: CargoDetailStt) =>
          `<div class="font-normal text-black-lp-300 whitespace-normal break-all">${this.decimalNumberColumnData(
            item.bagCustomChargeableWeight
          )}</div>`
      },
      {
        name: "No. STT",
        styleHead: "w-40 text-left whitespace-nowrap text-black-lp-300",
        render: (item: CargoDetailStt) => {
          return `<div class="text-black-lp-300 whitespace-normal break-all">
                  ${item.sttNumber || "-"}
                </div>`;
        }
      },
      {
        name: "No. referensi",
        styleHead: "w-48 text-left whitespace-nowrap text-black-lp-300",
        render: (item: CargoDetailStt) => {
          return `<div class="text-black-lp-300 whitespace-normal break-all">
                  ${item.sttNoRefExternal || "-"}
                </div>`;
        }
      },
      {
        name: "Chargeable<br>weight STT",
        styleHead: " w-32 text-left whitespace-nowrap text-black-lp-300",
        render: (item: CargoDetailStt) => {
          return `<div class="text-black-lp-300 whitespace-normal break-all">
                  ${this.decimalNumberColumnData(item.chargeableWeight)}
                </div>`;
        }
      },
      {
        name: "Berat<br>kotor STT",
        styleHead: "w-32 text-left whitespace-nowrap text-black-lp-300",
        render: (item: CargoDetailStt) =>
          `<span class="font-normal text-black-lp-300 whitespace-normal break-all">${this.decimalNumberColumnData(
            item.sttGrossWeight)
          }</span>`
      },
      {
        name: "Berat<br>volume STT",
        styleHead: "w-32 text-left whitespace-nowrap text-black-lp-300",
        render: (item: CargoDetailStt) =>
          `<span class="font-normal text-black-lp-300 whitespace-normal break-all">${this.decimalNumberColumnData(
            item.sttVolumeWeight)
          }</span>`
      },
      {
        name: "Koli",
        styleHead: "w-24 text-left whitespace-nowrap text-black-lp-300",
        render: (item: CargoDetailStt) =>
          `<span class="font-normal text-black-lp-300 whitespace-nowrap">${
            item.sttTotalPiece || "-"
          }</span>`
      },
      {
        name: "Jenis<br>pengiriman",
        styleHead: "w-32 text-left whitespace-normal break-all text-black-lp-300",
        render: (item: CargoDetailStt) => {
          return `<div class="text-black-lp-300 rounded capitalize  px-2 py-0 bg-gray-lp-1400 whitespace-normal break-all">
                  ${item.sttProductType || "-"}
                </div>`;
        }
      },
      {
        name: "Komoditas",
        styleHead: " w-40 text-left whitespace-normal break-all text-black-lp-300",
        render: (item: CargoDetailStt) => {
          return `<div class="text-black-lp-300 whitespace-normal break-all">
                  ${item.sttCommodityName || "-"}
                </div>`;
        }
      },
      {
        name: "Kota tujuan",
        styleHead: " w-48 text-left whitespace-normal break-all text-black-lp-300",
        render: (item: CargoDetailStt) => {
          return `<div class="text-black-lp-300 rounded capitalize  px-2 py-0 bg-gray-lp-1400 whitespace-normal break-all">
                  ${item.destination || "-"}
                </div>`;
        }
      },
    ];
  }

  get columnsPieces() {
    return [
      {
        name: "No. STT/bag",
        styleHead: "w-30 text-left whitespace-nowrap",
        render: (item: DimensionCustomData) =>
          `<span class="font-normal text-12px text-black-lp-300 whitespace-nowrap">${item.sttOrBag}</span>`
      },
      {
        name: this.$t("Berat kotor"),
        styleHead: "w-30 text-left whitespace-nowrap",
        render: (item: DimensionCustomData) =>
          `<span class="font-normal text-12px text-black-lp-300 whitespace-nowrap">${this.decimalNumberColumnData(
            item.grossWeight
          )}</span>`
      },
      {
        name: this.$t("Dimensi/paket (P x L x T)"),
        styleHead: "w-30 text-left whitespace-nowrap",
        render: (item: DimensionCustomData) =>
          `<span class="font-normal text-12px text-black-lp-300 whitespace-nowrap">
            ${this.convertDecimalWithComma(item.length) || "-"} x ${this.convertDecimalWithComma(item.width) || "-"} x ${this.convertDecimalWithComma(item.height) || "-"} cm
          </span>`
      },
      {
        name: this.$t("Berat volume"),
        styleHead: "w-30 text-left whitespace-nowrap",
        render: (item: DimensionCustomData) =>
          `<span class="font-normal text-12px text-black-lp-300 whitespace-nowrap">
            ${item.volumeWeight}
          </span>`
      },
    ];
  };

  pagination = {
    page: 1,
    limit: 100
  };

  // route navigatiion
  goBack() {
    const path =
      (this.$route.meta as any)["parent-path"] || this.$route.matched[0].path;
    this.$router.push(path);
  }
  goToEdit() {
    this.$router.push(`${this.$route.path}/edit`);
  }

  convertDecimalWithComma(value: any) {
    return convertDecimalWithComma(value, 2);
  }

  decimalNumberColumnData(number: number | string) {
    const decimalNumber = convertDecimalWithComma(number, 2);
    return decimalNumber !== 0 ? `${decimalNumber} kg` : "0 kg";
  }

  totalPiecesColumnData(total: number) {
    return total != 0 ? total : "-";
  }

  formatValueNumber(number: any) {
    if (typeof number === "string") {
      const convert = +number.replace(",", ".");
      return formatValueNumber(convert);
    }
    return formatValueNumber(number);
  }

  // Print
  check = null;
  refs: any = "";
  cargoNumber = "";

  async printPdf() {
    this.refs.print.printManifestV2(this.cargoNo);
    this.cargoNumber = this.cargoNo;
  }

  async printLabel(cargoNo: string, type: string) {
    this.refs.print.printData(cargoNo, "label", type);
    this.cargoNumber = this.cargoNo;
  }

  cancelCargo() {
    CargoController.cancelCargo();
    this.handlerModalCancelBooking(false);
  }
  deleteCargo() {
    CargoController.deleteCargo();
    this.handlerModalDeleteBooking(false);
  }
  showModalCancelBooking = false;
  handlerModalCancelBooking(val: boolean) {
    this.showModalCancelBooking = val;
  }
  showModalDeleteBooking = false;
  handlerModalDeleteBooking(val: boolean) {
    this.showModalDeleteBooking = val;
  }

  // photo proof
  isPreviewPhotoProof = false;
}
</script>
<style scoped>
.detail-cargo-detail > ::v-deep(div) {
  @apply pb-0 -mt-8;
}
.detail-cargo-detail ::v-deep(#table-key) {
  @apply m-0;
}
.detail-pieces ::v-deep(#table-key) {
  @apply border border-gray-lp-400 rounded-md border-b-0 m-0;
}
.detail-pieces > ::v-deep(div) {
  @apply pb-0 border-b-0;
}
.detail-pieces ::v-deep #table-key th {
  @apply border-b border-gray-lp-400 rounded-none text-12px;
}
.detail-pieces ::v-deep #table-key th#No\.STT\/bag-0 {
  @apply border-b border-gray-lp-400 rounded-tl-md text-12px;
}
.detail-pieces ::v-deep #table-key th#Beratvolume-3 {
  @apply border-b border-gray-lp-400 rounded-tr-md text-12px;
}
.detail-pieces {
  @apply overflow-y-scroll;
}
.detail-pieces ::v-deep(#table-parent)::-webkit-scrollbar {
  height: 8px;
  width: 8px;
}
.detail-pieces ::v-deep(#table-parent)::-webkit-scrollbar {
  background: transparent;
  height: 10px;
  left: -10px;
}
.detail-pieces ::v-deep(#table-parent)::-webkit-scrollbar-track {
  background: #ebecf0;
  @apply rounded-lg;
}
.detail-pieces ::v-deep(#table-parent)::-webkit-scrollbar-thumb {
  width: 3px;
  background: #d4d5d8;
  @apply rounded-lg;
}
.detail-pieces ::v-deep(#table-parent)::-webkit-scrollbar-corner {
  background-color: transparent;
}
.detail-pieces-zero-shadow {
  width: 1px;
  position: absolute;
  right: -8px;
  box-shadow: -10px 0px 10px 1px rgba(0, 0, 0, 0.4);
}
</style>
