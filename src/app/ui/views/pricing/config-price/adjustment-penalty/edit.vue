<template>
  <PageDetailLazyLoad v-if="isLoading" :onBack="goBack" />
  <div v-else class="overflow-y-auto h-screen">
    <div
      class="flex flex-row justify-between items-center border-b border-gray-lp-400"
    >
      <div class="flex flex-row my-4">
        <img
          src="@/app/ui/assets/svg/arrow-left.svg"
          class="w-5 mr-3 cursor-pointer"
          @click="goBack"
          alt="back"
        />
        <div class="font-semibold text-20px mr-4 text-black-lp-200">
          Edit Configurable Price
        </div>
      </div>

      <div class="inline-flex" v-if="isValidate">
        <button-fill
          title="Simpan"
          class="px-8 bg-red-lp-300"
          @click="onOpenConfirmation"
        />
      </div>
      <div class="inline-flex" v-else>
        <button
          class="cursor-not-allowed text-white bg-gray-lp-600 px-8 text-12px xxl:text-14px py-2 xxl:py-3 font-bold rounded-md focus:outline-none"
        >
          Simpan
        </button>
      </div>
    </div>

    <div class="flex flex-row py-6">
      <div class="w-2/3 pr-8 pl-4 text-12px xxl:text-14px">
        <div class="w-3/4">
          <div class="py-3">
            <div class="font-semibold text-black-lp-300">
              Nama Harga
            </div>
            <input
              type="text"
              v-model="dataDetail.configurablePriceName"
              :class="
                `text-gray-lp-600 py-1.5 xxl:py-3 px-3 rounded border opacity-50 border-gray-lp-400 focus:outline-none my-2 w-full ${isDisabled &&
                  'bg-white'}`
              "
              :disabled="isDisabled"
            />
          </div>

          <div class="py-3">
            <div class="font-semibold text-black-lp-300 py-3">
              Adjusted by
            </div>
            <MultipleSelectSearch
              :options="penaltyAdjustedBys"
              v-model="
                dataDetail.configurableSttAdjustment.mapPenaltyAdjustedBy
              "
              keyName="name"
              keyValue="value"
              placeholder="Pilih peran"
            />
          </div>
        </div>

        <div
          class="flex flex-col text-12px xxl:text-14px border-t border-gray-lp-400 mt-6"
        >
          <div class="py-3">
            <div
              class="font-semibold mt-2 text-12px xxl:text-14px text-black-lp-300"
            >
              Status Harga
            </div>
            <div class="my-1 text-gray-lp-500 max-w-md">
              Klik tombol dibawah untuk mengaktifkan harga.
            </div>
            <div
              class="flex flex-row text-12px xxl:text-14px items-center text-black-lp-300 my-4"
            >
              <div
                @click="() => onOpenStatusConfigurablePrice()"
                :class="
                  `toggle-switch inline-block cursor-pointer ${
                    dataDetail.configurablePriceStatus === 'Active'
                      ? 'toggle-active bg-red-lp-100'
                      : 'bg-gray-lp-200'
                  }`
                "
              >
                <div class="toggle-knob bg-white inline-block"></div>
              </div>
              <div class="ml-4">
                {{
                  dataDetail.configurablePriceStatus === "Active"
                    ? "Aktif"
                    : "Tidak Aktif"
                }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">
            Status Harga
          </div>
          <div class="text-gray-lp-300 my-1">
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    dataDetail.configurablePriceStatus === 'Active'
                      ? 'bg-green-lp-300'
                      : 'bg-red-lp-600'
                  } ${
                    dataDetail.configurablePriceStatus === 'Active'
                      ? 'text-green-lp-200'
                      : 'text-red-lp-500'
                  }`
                "
              >
                <span>
                  {{
                    dataDetail.configurablePriceStatus === "Active"
                      ? "Active"
                      : "Inactive"
                  }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Tanggal Dibuat</div>
          <div class="text-gray-lp-300 my-1">
            {{ formatDate(dataDetail.configurablePriceCreatedAt) }}
          </div>
          <div class="text-gray-lp-500">
            {{ dataDetail.configurablePriceCreatedBy }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Terakhir Diubah</div>
          <div class="text-gray-lp-300 my-1">
            {{ formatDate(dataDetail.configurablePriceUpdatedAt) }}
          </div>
          <div class="text-gray-lp-500">
            {{ dataDetail.configurablePriceUpdatedBy }}
          </div>
        </div>
      </div>
    </div>
  </div>
  <Modal
    v-show="isEditTerminated"
    :onClose="handlerCancelClose"
    :onSubmit="handlerClose"
    title="Yakin ingin keluar?"
    message="Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar halaman ini."
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
    class="px-8"
  />

  <Modal
    v-show="openStatusConfigurableAktif"
    :onClose="onCloseStatusConfigurableAktif"
    :onSubmit="changeStatusConfigurableAktif"
    title="Konfirmasi Pengaktifan"
    message="Anda yakin ingin mengaktifkan Harga “STT Adjustment Penalty” ?"
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />

  <Modal
    v-show="openStatusConfigurableNonAktif"
    :onClose="onCloseStatusConfigurableNonAktif"
    :onSubmit="changeStatusConfigurableNonAktif"
    title="Konfirmasi Penonaktifan"
    message="Anda yakin ingin menonaktifkan Harga “STT Adjustment Penalty” ? "
    image="warning"
    textSuccess="Non-aktifkan"
    textCancel="Kembali"
    class="px-8"
  />

  <Modal
    v-show="confirmation()"
    :onSubmit="update"
    :onClose="onCloseConfirmation"
    title="Konfirmasi Perubahan"
    :message="
      `Anda yakin ingin menyimpan perubahan detail Harga “STT Adjustment Penalty” ?`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />

  <Modal
    v-show="modalSuccess"
    :onSubmit="onCloseSuccess"
    title="Perubahan Disimpan"
    :message="`Detail Harga “STT Adjustment Penalty” berhasil diubah.`"
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Options, Vue } from "vue-class-component";
import { dateToDateString, dateToTime } from "@/app/infrastructures/misc/Utils";
import { AdjustmentPenaltyController } from "@/app/ui/controllers/AdjustmentPenaltyController";
import router from "@/app/ui/router";
import snakeCase from "lodash/snakeCase";

@Options({
  components: {},
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.modalSuccess) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      AdjustmentPenaltyController.setOpenModalSuccess(false);
      next();
    }
  }
})
export default class Edit extends Vue {
  isDisabled = true;
  isEditTerminated = false;
  answer = false;
  newPath = "";
  modalSave = false;

  mounted() {
    this.getDetailAdjustment();
  }

  getDetailAdjustment() {
    AdjustmentPenaltyController.getDetailAdjustmentPenalty({
      id: Number(this.$route.params.id)
    });
  }

  get dataDetail() {
    return AdjustmentPenaltyController.adjustmentPenaltyDetail;
  }

  get isLoading() {
    return AdjustmentPenaltyController.isLoading;
  }

  onOpenClosePage(to: any) {
    this.isEditTerminated = true;
    this.newPath = to.path;
  }

  handlerCancelClose() {
    this.answer = false;
    this.isEditTerminated = false;
  }

  handlerClose() {
    this.isEditTerminated = false;
    this.answer = true;
    this.$router.push(this.newPath);
  }

  goBack() {
    this.$router.push(
      `/tarif/configurable-price/adjustment-penalty/${this.$route.params.id}`
    );
  }

  get isValidate() {
    return !!(
      this.dataDetail.configurableSttAdjustment.mapPenaltyAdjustedBy.length >
        0 &&
      this.dataDetail.configurableSttAdjustment.penaltyApplyFor &&
      this.dataDetail.configurablePriceStatus
    );
  }

  get penaltyAdjustedBys() {
    return [
      {
        name: "Internal",
        value: "internal"
      },
      {
        name: "Consolidator Origin",
        value: "consolidator-origin"
      }
    ];
  }

  penaltyApplyList = [
    {
      name: "Pilih penalty apply for",
      value: ""
    },
    {
      name: "POS",
      value: "pos"
    }
  ];

  isOpenPenaltyApply = false;
  onOpenSelectPenaltyApply() {
    this.isOpenPenaltyApply = true;
  }

  onCloseSelectPenaltyApply() {
    this.isOpenPenaltyApply = false;
  }

  openStatusConfigurableNonAktif = false;
  openStatusConfigurableAktif = false;
  onOpenStatusConfigurablePrice() {
    if (this.dataDetail.configurablePriceStatus === "Active") {
      this.openStatusConfigurableNonAktif = true;
      this.openStatusConfigurableAktif = false;
    } else {
      this.openStatusConfigurableNonAktif = false;
      this.openStatusConfigurableAktif = !this.openStatusConfigurableAktif;
      this.dataDetail.configurablePriceStatus = "Inactive";
    }
  }

  onCloseStatusConfigurableNonAktif() {
    this.openStatusConfigurableNonAktif = false;
  }

  onCloseStatusConfigurableAktif() {
    this.openStatusConfigurableAktif = false;
  }

  changeStatusConfigurableNonAktif() {
    this.openStatusConfigurableNonAktif = false;
    this.onCloseStatusConfigurableNonAktif();
    this.dataDetail.configurablePriceStatus = "Inactive";
  }

  changeStatusConfigurableAktif() {
    this.openStatusConfigurableAktif = false;
    this.onCloseStatusConfigurableAktif();
    this.dataDetail.configurablePriceStatus = "Active";
  }

  formatDate(date: string) {
    return `${dateToDateString(new Date(date))}, ${dateToTime(
      new Date(date)
    )} WIB`;
  }

  confirmation() {
    return AdjustmentPenaltyController.openModal;
  }

  onOpenConfirmation() {
    AdjustmentPenaltyController.setOpenModal(true);
  }

  onCloseConfirmation() {
    AdjustmentPenaltyController.setOpenModal(false);
  }

  update() {
    const mapAdjustedBy = this.dataDetail.configurableSttAdjustment.mapPenaltyAdjustedBy.map(
      (item: any) => {
        return item.value;
      }
    );
    AdjustmentPenaltyController.updateAdjustmentPenalty({
      configurablePriceId: this.dataDetail.configurablePriceId,
      configurablePriceType: snakeCase(this.dataDetail.configurablePriceType),
      configurablePriceDescription: this.dataDetail
        .configurablePriceDescription,
      configurablePriceStatus: this.dataDetail.configurablePriceStatus.toLowerCase(),
      configurableSttAdjustment: {
        stt_adjustment_id: this.dataDetail.configurableSttAdjustment
          .sttAdjustmentId,
        stt_adjustment_stt_adjusted_by: mapAdjustedBy.join(","),
        stt_adjustment_penalty_apply_for: this.dataDetail
          .configurableSttAdjustment.penaltyApplyFor
      }
    });
  }

  get modalSuccess() {
    return AdjustmentPenaltyController.openModalSuccess;
  }

  onCloseSuccess() {
    router.push(
      `/tarif/configurable-price/adjustment-penalty/${this.$route.params.id}`
    );
  }
}
</script>

<style scoped>
/* Toggle */
.toggle-switch,
.toggle-switch .toggle-knob {
  -moz-transition: all 0.2s ease-in;
  -webkit-transition: all 0.2s ease-in;
  -o-transition: all 0.2s ease-in;
  transition: all 0.2s ease-in;
}

.toggle-switch {
  height: 30px;
  width: 55px;
  margin: 2px;
  margin-bottom: 5px;
  border-radius: 30px;
  border: solid 1px #d2d6de;
  box-shadow: inset 1px 1px 9px -3px rgba(4, 4, 4, 0.08),
    1px 2px 6px -2px rgba(0, 0, 0, 0.01);
}

.toggle-switch .toggle-knob {
  width: 28px;
  height: 26px;
  border: solid 1px rgba(126, 126, 126, 0.07);
  box-shadow: 0 1px 3px rgba(107, 106, 106, 0.26),
    0 5px 1px rgba(107, 106, 106, 0.13);
  border-radius: 26px;
  margin: 1px 1px;
}

.toggle-switch.toggle-active {
  border: solid 1px transparent;
}

.toggle-switch.toggle-active .toggle-knob {
  margin-left: 24px;
}
</style>
