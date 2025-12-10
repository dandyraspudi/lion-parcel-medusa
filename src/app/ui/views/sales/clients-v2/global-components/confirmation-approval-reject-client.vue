<template>
  <div
    v-if="!errorMessage"
    class="flex flex-row justify-between rounded-md border border-yellow-lp-100 bg-yellow-lp-400 px-4 py-3"
  >
    <div class="flex flex-col">
      <p class="text-16px font-semibold font-montserrat text-black">
        Konfirmasi pengajuan klien {{ clientType.toLowerCase() }}?
      </p>
      <p class="text-12px font-normal text-gray-lp-800">
        Pastikan seluruh data klien & pengajuan harga sudah benar dan sesuai.
      </p>
    </div>
    <div class="flex gap-x-2">
      <LpButton
        outline
        isWidthFull
        title="Tolak"
        textColor="red-lp-300"
        @click="openRejectConfirmation"
      />
      <LpButton
        @click="openApprovalConfirmation"
        isWidthFull
        title="Setujui"
        textColor="white"
      />
    </div>
  </div>

  <div
    v-else
    class="flex flex-row items-center gap-x-4 rounded-md border bg-gray-lp-1500 px-4 py-3"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M5.63604 5.63616C7.32387 3.94833 9.61305 3.00012 12 3.00012C14.3869 3.00012 16.6761 3.94833 18.364 5.63616C20.0518 7.32399 21 9.61317 21 12.0001C21 13.182 20.7672 14.3523 20.3149 15.4443C19.8626 16.5362 19.1997 17.5284 18.364 18.3641C17.5282 19.1998 16.5361 19.8627 15.4442 20.315C14.3522 20.7673 13.1819 21.0001 12 21.0001C10.8181 21.0001 9.64778 20.7673 8.55585 20.315C7.46392 19.8627 6.47177 19.1998 5.63604 18.3641C4.80031 17.5284 4.13738 16.5362 3.68508 15.4443C3.23279 14.3523 3 13.182 3 12.0001C3 9.61317 3.94821 7.32399 5.63604 5.63616ZM8.85 8.85012C9.20147 8.49865 9.77132 8.49865 10.1228 8.85012L12 10.7273L13.8772 8.85012C14.2287 8.49865 14.7985 8.49865 15.15 8.85012C15.5015 9.20159 15.5015 9.77144 15.15 10.1229L13.2728 12.0001L15.15 13.8773C15.5015 14.2288 15.5015 14.7986 15.15 15.1501C14.7985 15.5016 14.2287 15.5016 13.8772 15.1501L12 13.2729L10.1228 15.1501C9.77132 15.5016 9.20147 15.5016 8.85 15.1501C8.49853 14.7986 8.49853 14.2288 8.85 13.8773L10.7272 12.0001L8.85 10.1229C8.49853 9.77144 8.49853 9.20159 8.85 8.85012Z"
        fill="#B82025"
      />
    </svg>
    <div class="text-14px font-montserrat font-semibold text-gray-lp-300">
      {{ errorMessage }}
    </div>
  </div>
  <!-- Reject Confirmation -->
  <Modal
    v-show="rejectConfirmation"
    :onSubmit="onRejected"
    :onClose="closeRejectConfirmation"
    :title="`Tolak pengajuan klien ${clientType.toLowerCase()}?`"
    :message="
      `Pilih alasan penolakan untuk mempermudah proses perbaikan pengajuan harga klien.`
    "
    image="warning"
    :isDisabled="isDisableReject"
    textSuccess="Ya, Tolak"
    textCancel="Kembali"
    class="px-8"
  >
    <template #custom>
      <div class="pt-3">
        <lp-input
          v-if="clientType.toLowerCase() === 'cabang'"
          type="textarea"
          text-area-rows="1"
          v-model="selectedReason"
          placeholder="Masukan alasan penolakan"
        />
        <Select
          v-else
          class="w-full text-left"
          :dataSelect="rejectedReasons"
          :value="selectedReason"
          :isOpenMenu="openSelect"
          :onOpenSelect="() => (openSelect = true)"
          :onCloseSelect="() => (openSelect = false)"
          :onChooseSelect="onSelectReason"
        />
      </div>
    </template>
  </Modal>
</template>
<script lang="ts">
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { Options, prop, Vue } from "vue-class-component";
class Props {
  approvalType = prop<string>({
    type: String,
    default: "", //renewal|current
  });
  id = prop<number>({
    type: Number,
    default: 0, //renewal id atau client id
  });
  clientName = prop<string>({
    type: String,
    default: "",
  });
  clientType = prop<string>({
    type: String,
    default: "", // Induk atau Cabang
  });
  errorMessage = prop<string>({
    type: String,
    default: "", // error message
  });
}
@Options({
  emits: ["onGetDetail"],
  components: {},
})
export default class ConfirmationApprovalRejectClient extends Vue.with(Props) {
  openRejectConfirmation() {
    this.rejectConfirmation = true;
  }
  openApprovalConfirmation() {
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        image: "badge-confirmation-general",
        title: `Terima pengajuan klien ${this.clientType.toLowerCase()}?`,
        message:
          this.clientType.toLowerCase() === "induk"
            ? "Pastikan seluruh detail klien & pengajuan harga sudah benar dan sesuai."
            : "Sebelum menyetujui permintaan ini, pastikan seluruh detail klien sudah benar dan sesuai.",
        textCancel: "Kembali",
        textSuccess: "Ya, Terima",
        onClose: () => {
          MainAppController.closeMessageModal();
        },
        onSubmit: () => {
          this.onSubmitApproval();
        },
      })
    );
  }

  rejectConfirmation = false;

  messageSuccess = "";
  titleSuccess = "";
  openSelect = false;

  rejectedReasons = [
    {
      name: "Pilih alasan penolakan",
      value: "",
    },
    {
      name: "Diskon Tidak Disetujui",
      value: "Diskon Tidak Disetujui",
    },
    {
      name: "Custom Rates Tidak Disetujui",
      value: "Custom Rates Tidak Disetujui",
    },
    {
      name: "Diskon & Custom Rate Tidak Disetujui",
      value: "Diskon & Custom Rate Tidak Disetujui",
    },
    {
      name: "Asuransi Ditolak",
      value: "Asuransi Ditolak",
    }
  ];
  selectedReason = "";

  async onSubmitApproval() {
    let resp = false;
    MainAppController.closeMessageModal();
    if (this.approvalType === "renewal") {
      resp = await ClientManagementController.approveRenewRates({
        id: this.id,
      });
      this.$emit("success-approve");
    } else {
      await ClientRegistrationController.approveClientRegistration({
        id: this.id,
      });
      this.$emit("success-approve");
    }
    if (resp) {
      this.onShowSnackbarSuccess();
      this.$emit("onGetDetail"); // please call get detail
    }
  }

  onShowSnackbarSuccess() {
    if (this.approvalType === "renewal") {
      MainAppController.setSnackbarMessage(
        `Persetujuan pembaruan harga ${this.clientType.toLowerCase()} “${
          this.clientName
        }” berhasil diterima!`
      );
    } else {
      MainAppController.setSnackbarMessage(
        `Pengajuan klien ${this.clientType.toLowerCase()} “${
          this.clientName
        }” berhasil diterima!`
      );
    }
    MainAppController.setSnackbarPositivity(true);
    MainAppController.setSnackbar(true);
  }

  async onRejected() {
    let resp = false;
    MainAppController.closeMessageModal();
    this.rejectConfirmation = false;
    if (this.approvalType === "renewal") {
      resp = await ClientManagementController.rejectRenewRates({
        id: this.id,
        rejectReason: this.selectedReason,
      });
      this.$emit("success-reject");
    } else {
      await ClientRegistrationController.rejectClientRegistration({
        id: this.id,
        rejectReason: this.selectedReason,
      }).then(this.onShowSnackbarError);
      this.$emit("success-reject");
    }
    if (resp) {
      this.onShowSnackbarError();
    }
  }

  onShowSnackbarError() {
    MainAppController.setSnackbar(false);
    if (this.approvalType === "renewal") {
      MainAppController.setSnackbarMessage(
        `Penolakan pembaruan harga klien ${this.clientType.toLowerCase()} “${
          this.clientName
        }” berhasil ditolak!`
      );
    } else {
      MainAppController.setSnackbarMessage(
        `Permintaan klien ${this.clientType.toLowerCase()} “${
          this.clientName
        }” berhasil ditolak!`
      );
    }
    MainAppController.setSnackbarTimeout(4000);
    MainAppController.setSnackbarPositivity(false);
    MainAppController.setSnackbar(true);
  }

  closeRejectConfirmation() {
    this.rejectConfirmation = false;
    this.selectedReason = "";
  }

  onSelectReason(_: string, val: string) {
    this.selectedReason = val;
    this.openSelect = false;
  }

  get isDisableReject() {
    return this.selectedReason === "";
  }
}
</script>
