<template>
  <DetailLayout
    scrollSidebar
    customClass="px-0"
    :onBack="goBack"
    :title="detailData.shipmentId"
    :loading="apiDetailData.loading"
    :error="!!apiDetailData.errorType"
    :errorType="apiDetailData.errorType"
    :onTryAgain="fetchDetail"
  >
    <template #data>
      <div class="flex flex-col pt-2 pb-6">
        <Title label="Detail Informasi" />
        <div class="pb-8">
          <div
            class="flex flex-col w-full gap-y-1 pt-8"
            v-if="detailData.isShipmentDone"
          >
            <div class="font-semibold items-center">Shipment ID</div>
            <div
              class="flex flex-row w-full gap-y-1 gap-x-3"
              v-if="detailData.isShipmentDone"
            >
              <div class="font-normal">{{ detailData.shipmentId }}</div>
              <lp-button
                title="Copy"
                flat
                compact
                customClass="text-red-lp-100"
                iconLeft="copy-clipboard"
                sizeIcon="15px"
                color="transparent"
                @click="copyShipmentId"
              />
            </div>
          </div>
          <div class="grid grid-cols-2 gap-y-8 pt-8">
            <DataWrapper
              label="Referensi Klien"
              :value="detailData.clientRef"
            />
            <DataWrapper
              v-if="!isPcaEmpty"
              label="3LC Pick Up"
              :value="detailData.the3LcPickup"
            />
          </div>
          <div v-if="isPcaEmpty" class="grid grid-cols-2 mt-6 gap-y-8">
            <DataWrapper label="3LC Pick Up" :value="detailData.the3LcPickup" />
            <DataWrapper label="Kecamatan, Kota" :value="detailData.origin" />
          </div>
          <CardAddress v-if="!isPcaEmpty" :data="detailData" />
          <div class="flex flex-col w-full gap-y-8 pt-8">
            <DataWrapper
              v-if="isPcaEmpty"
              label="Alamat Pick Up"
              :value="detailData.pickupAddress"
            />
            <DataWrapper
              v-if="isPcaEmpty"
              label="Titik Kordinat Google Maps"
              :value="detailData.geoloc"
            />
            <DataWrapper
              label="Catatan untuk kurir"
              :value="detailData.courierNote"
            />
            <div class="flex flex-row">
              <DataWrapper
                class="w-1/2"
                label="Estimasi Jumlah Koli"
                :value="detailData.estimateTotalKoli"
              />
              <DataWrapper
                class="w-1/2"
                label="Estimasi jumlah tonase"
                :value="detailData.estimateTotalTonase + ' kg'"
              />
            </div>
            <div class="flex flex-row w-full">
              <DataWrapper
                class="w-1/2"
                label="Tipe Armada"
                :value="detailData.transportType"
              />
              <DataWrapper
                class="w-1/2"
                label="Jenis Pengiriman"
                :value="detailData.serviceCode"
              />
            </div>
            <div class="flex flex-row">
              <DataWrapper
                class="w-1/2"
                label="Tanggal Pick Up"
                :value="getFormattedPickupDate(detailData.pickupDate)"
              />
              <DataWrapper
                class="w-1/2"
                label="Jam Pick Up"
                :value="detailData.formattedPickupTime"
              />
            </div>
            <div class="flex flex-row" v-if="detailData.isShipmentDone">
              <DataWrapper
                class="w-1/2"
                label="Aktual jumlah koli"
                :value="detailData.actualTotalKoli"
              />
            </div>
            <DataWrapper
              v-if="detailData.shouldPickupProofImageShown"
              label="Bukti Foto Pickup"
              class="w-6/12"
            >
              <div class="flex flex-row space-x-3 mt-2">
                <div
                  v-for="(photo, index) in detailData.pickupProof"
                  :key="photo"
                  style="
                    box-shadow: 2px 2px 2px 2px #e0e0e0;
                    border-radius: 5px;
                  "
                >
                  <div class="py-1 px-1">
                    <img
                      v-if="photo"
                      :src="photo"
                      alt="photo"
                      class="rounded object-cover cursor-pointer"
                      style="height: 104px; width: 104px"
                      @click="() => onPreview(photo)"
                    />
                  </div>
                  <div class="pb-1">
                    <p align="center">Foto {{ index + 1 }}</p>
                  </div>
                </div>
              </div>
            </DataWrapper>
          </div>
        </div>
        <Title label="Daftar STT" />
        <div class="py-3 pr-6">
          <TableV2
            :data="detailData.listStt"
            :columns="columns"
            :pagination="pagination"
            hidePagination
            :borderTop="false"
            :isEmpty="isSttEmpty"
            emptyHeaderMessage="Belum ada daftar STT"
            emptyMessage="Tunggu STT Anda diproses oleh Agen/POS Lion Parcel."
          />
        </div>
      </div>
    </template>

    <template #sub-data>
      <DataWrapper label="Status permintaan Pick Up">
        <ChipsV2
          :title="detailData.lastStatusGenesis"
          :label="detailData.lastStatusColor"
          :boldText="false"
          class="mt-1"
        />
      </DataWrapper>
      <DataWrapper
        v-if="!detailData.isCancelled"
        label="Nomor Kendaraan"
        :value="detailData.getPlatNo"
      />
      <DataWrapper
        v-if="detailData.shouldCourierDataShown"
        label="Nama kurir"
        :value="detailData.courierName"
      />
      <DataWrapper
        v-if="detailData.shouldCourierDataShown"
        label="Nomor kontak kurir"
        :value="detailData.courierPhone"
      />
      <DataWrapper v-if="detailData.isCancelled" label="Alasan pembatalan">
        <div class="py-2 text-black-lp-300 flex">
          <div class="rounded px-2 py-2 bg-gray-lp-1000">
            {{ detailData.cancelNote || "-" }}
          </div>
        </div>
      </DataWrapper>
      <DataWrapper
        label="Tanggal Dibuat"
        :value="detailData.formatCreatedAt"
        :caption="detailData.createdBy"
      />
      <DataWrapper
        label="Tanggal Diperbarui"
        :value="detailData.formatUpdatedAt"
        :caption="detailData.updatedBy"
      />
      <LpButton
        v-if="detailData.isCancelable && isAdminTransport"
        title="Batalkan"
        customClass="w-1/2"
        @click="onButtonCancelPressed"
        outline
        textColor="red-lp-100"
      />
    </template>
  </DetailLayout>

  <!-- MODAL SUCCESS -->
  <Modal
    v-if="showModalSuccess"
    v-bind="modalMessageEntities"
    custom-width="430px"
  >
    <template #custom>
      <section>
        <h5 class="text-sm font-semibold text-gray-lp-300 mb-2">
          Pick Up berhasil dibatalkan
        </h5>
        <p class="text-xs text-gray-lp-800 mb-2">
          Pick Up dengan nomor shipment "{{ detailData.shipmentId }}" berhasil
          dibatalkan.
        </p>
      </section>
    </template>
    <template #custom-button>
      <div class="w-36">
        <lp-button
          class="text-white"
          is-width-full
          font-bold
          title="OK"
          @click="onCloseModalSucces"
        />
      </div>
    </template>
  </Modal>
  <!-- END MODAL SUCCESS -->

  <!-- MODAL FAILED -->
  <Modal v-if="showModalFailed" v-bind="modalErrorMessageEntities">
    <template #custom-button>
      <div class="w-full flex flex-row items-center">
        <div class="w-36 mr-4">
          <button-outline
            is-width-full
            font-bold
            title="Kembali"
            @click="
              () => {
                showModalFailed = false;
              }
            "
          />
        </div>
        <div class="w-36">
          <lp-button
            class="text-white"
            is-width-full
            font-bold
            title="Ulangi"
            @click="onSubmit"
          />
        </div>
      </div>
    </template>
  </Modal>
  <!-- END MODAL FAILED -->

  <!-- MODAL CONFIRM -->
  <Modal v-if="showModalConfirm" v-bind="modalConfirmEntities">
    <template #custom-button>
      <div class="w-full flex flex-row items-center">
        <div class="w-36 mr-4">
          <button-outline
            is-width-full
            font-bold
            title="Kembali"
            @click="
              () => {
                showModalConfirm = false;
              }
            "
          />
        </div>
        <div class="w-36">
          <lp-button
            class="text-white"
            is-width-full
            font-bold
            title="Ya, batal"
            @click="onSubmit"
          />
        </div>
      </div>
    </template>
  </Modal>
  <ImagePreview
    v-model="photoPreview"
    :data="photoPreviews"
    :image="photo"
    :isTerm="false"
  />
  <SnackbarCopy
    :model-value="info"
    :message="wordingCopied"
    @update:modelValue="closeInfo"
  />
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ListPickupController } from "@/app/ui/controllers/ListPickupController";
import {
  CancelPickupApiRequest,
  ListPickupDetail,
  ListStt,
} from "@/domain/entities/ListPickupDetail";
import { ApiStateData } from "@/domain/entities/Api";
import {
  ErrorMessageEntities,
  ModalMessageEntities,
} from "@/domain/entities/MainApp";
import { CLIENT_ERROR } from "@/app/infrastructures/misc/Constants";
import copy from "copy-text-to-clipboard";
import { AccountController } from "@/app/ui/controllers/AccountController";
import CardAddress from "../../components/card-address/index.vue";

@Options({
  components: {
    CardAddress,
  },
})
export default class DetailPickup extends Vue {
  accountController = AccountController;
  controller = ListPickupController;
  apiDetailData = new ApiStateData();
  detailData = new ListPickupDetail();
  photoPreview = false;
  photo = "";
  showModalSuccess = false;
  showModalFailed = false;
  showModalConfirm = false;
  isLoadingSubmit = false;
  isLoadingSubmitCancelData = false;
  modalMessageEntities = new ModalMessageEntities();
  modalErrorMessageEntities = new ErrorMessageEntities();
  modalConfirmEntities = new ModalMessageEntities({
    image: "badge-confirmation-general",
    title: "Batalkan Pick Up?",
    message:
      "Permintaan Pick Up tidak akan diproses jika membatalkan Pick Up ini.",
  });
  info = false;
  status = "";
  wordingCopied = "";

  goBack() {
    this.$router.push("/pickup/list-pickup");
  }

  mounted() {
    this.fetchDetail();
  }

  get id() {
    return this.$route.params.id;
  }

  get isAdminTransport() {
    return this.accountController.accountData.isAdminTransport;
  }

  get isPcaEmpty() {
    return this.detailData.isPcaEmpty;
  }

  async fetchDetail() {
    try {
      MainAppController.showLoading();
      this.apiDetailData.loading = true;
      const resp = await this.controller.getListPickupDetail(this.id);
      this.detailData = new ListPickupDetail(resp);
      this.apiDetailData.errorType = "";
    } catch (error) {
      this.apiDetailData.errorType =
        parsingErrorResponse(error).type === "internet-error"
          ? "internet"
          : parsingErrorResponse(error).type;
    } finally {
      this.apiDetailData.loading = false;
      MainAppController.closeLoading();
    }
  }

  getFormattedPickupDate(dateString: string) {
    const months = [
      "Januari",
      "Februari",
      "Maret",
      "April",
      "Mei",
      "Juni",
      "Juli",
      "Agustus",
      "September",
      "Oktober",
      "November",
      "Desember",
    ];
    const date = new Date(dateString);
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }

  onButtonCancelPressed() {
    this.showModalConfirm = true;
  }

  async onSubmit(): Promise<void> {
    this.showModalFailed = false;
    this.showModalSuccess = false;
    this.showModalConfirm = false;

    const payload = new CancelPickupApiRequest({
      shipmentId: this.detailData.shipmentId,
    });

    try {
      MainAppController.showLoading();
      this.isLoadingSubmitCancelData = true;
      await this.controller.cancelPickup(payload);
      this.modalMessageEntities = {
        ...this.modalMessageEntities,
        image: "badge-success",
      };
      this.showModalSuccess = true;
    } catch (error) {
      const message = error.message;
      this.modalErrorMessageEntities = new ErrorMessageEntities({
        type: CLIENT_ERROR,
        title: `"${this.detailData.shipmentId}" gagal dibatalkan`,
        message:
          typeof message === "string"
            ? "Pembatalan Pick Up gagal. Cek & coba kembali."
            : message.id,
        onTryAgain: this.onSubmit,
        isFailed: true,
        buttonSuccessText: "Ulangi",
      });
      this.showModalFailed = true;
    } finally {
      this.isLoadingSubmit = false;
      MainAppController.closeLoading();
    }
  }

  get isSttEmpty() {
    return (
      this.detailData.listStt === null || this.detailData.listStt.length === 0
    );
  }

  onPreview(photo: string) {
    this.photo = photo;
    this.photoPreview = true;
  }

  get photoPreviews() {
    return this.detailData.pickupProof.map((item: any) => {
      return {
        image: item,
        url: item,
      };
    });
  }

  onCloseModalSucces(): void {
    this.showModalSuccess = false;
    this.$router.push("/pickup/list-pickup");
  }

  copyShipmentId() {
    if (this.detailData.shipmentId && this.detailData.shipmentId !== "") {
      this.setInfo("copied");
      this.wordingCopied = "Shipment ID successfully copied";
      copy(this.detailData.shipmentId);
    }
  }

  setInfo(status: string) {
    this.info = true;
    this.status = status;
  }

  closeInfo() {
    this.info = false;
  }

  // Table
  get columns() {
    return [
      {
        name: "No.",
        styleHead: "w-12 text-left whitespace-nowrap",
        render: (_: ListStt, i: number) =>
          `<span class="font-normal text-black-lp-300 whitespace-nowrap">${i +
            1}</span>`,
      },
      {
        name: "No. STT",
        styleHead: "w-40 text-left whitespace-nowrap",
        render: (item: ListStt) => {
          return `<div class="text-black-lp-300 whitespace-nowrap">
                  ${item.sttNo || "-"}
                </div>`;
        },
      },
      {
        name: this.$t("Jenis Pengiriman"),
        styleHead: "w-40 text-left whitespace-nowrap",
        render: (item: ListStt) =>
          `<span class="font-normal text-black-lp-300 whitespace-nowrap">${item.serviceCode}</span>`,
      },
      {
        name: this.$t("Tanggal booking"),
        styleHead: "w-40 text-left whitespace-nowrap",
        render: (item: ListStt) =>
          `<span class="font-normal text-black-lp-300 whitespace-nowrap">${this.getFormattedPickupDate(
            item.bookingDate
          )}</span>`,
      },
      {
        name: this.$t("Total koli"),
        styleHead: "w-40 text-left whitespace-nowrap",
        render: (item: ListStt) =>
          `<span class="font-normal text-black-lp-300 whitespace-nowrap">${item.totalKoli}</span>`,
      },
      {
        name: this.$t("Berat kotor"),
        styleHead: "w-40 text-left whitespace-nowrap",
        render: (item: ListStt) =>
          `<span class="font-normal text-black-lp-300 whitespace-nowrap">${item.grossWeight} kg</span>`,
      },
    ];
  }

  pagination = {
    page: 1,
    limit: 100,
  };
}
</script>
