<template>
  <!-- Confirmation -->
  <ModalForm
    v-show="showRejectModal && !isSuccessSubmit"
    modalWidth="w-377px"
    customRound="rounded-2xl"
    :isFooter="false"
    :isHeader="false"
    :isScroll="false"
  >
    <template #content>
      <div class="text-12px xxl:text-14px py-6 space-y-2">
        <img
          src="@/app/ui/assets/svg/warning.svg"
          class="w-36 mx-auto"
          alt="warning"
        />
        <div class="pb-2 space-y-2">
          <div class="font-semibold text-center text-black-lp-200">
            Konfirmasi Penolakan
          </div>
          <div class="text-center text-black-lp-300 text-12px">
            Masukan alasan penolakan transaksi top up.
          </div>
        </div>
        <lp-input
          type="textarea"
          v-model="rejectReason"
          placeholder="Masukan alasan penolakan"
        />
        <div class="flex flex-row justify-center space-x-4 pt-6">
          <LpButton
            @click="onBack"
            customClass="px-10 py-2"
            textColor="red-lp-100"
            title="Kembali"
            outline
          />
          <LpButton
            :disabled="isDisableConfirm"
            @click="() => (!isDisableConfirm && !isLoading ? onReject() : {})"
            customClass="px-10 py-2 w-32"
            textColor="white"
            title="Update"
            v-if="!isLoading"
          />
          <button-fill
            v-else
            custom="bg-gray-lp-600 border border-gray-lp-600 text-white px-10 py-2"
            title="Update"
            :isLoading="true"
          />
        </div>
      </div>
    </template>
  </ModalForm>
  <!-- modal Confirmation -->
  <Modal
    v-show="showConfirmModal"
    :onSubmit="() => onSubmit()"
    :onClose="
      () => {
        showModalFormTopupRejection(true);
        showConfirmModal = false;
      }
    "
    title="Konfirmasi Penolakan"
    :message="
      `Anda yakin akan menolak transaksi top up ${
        selectedTopupApprovalList.partnerName
      } dengan jumlah ${formatPrice(
        selectedTopupApprovalList.verifiedAmount
      )} ?`
    "
    image="are-you-sure"
    textSuccess="Reject"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Modal Success -->
  <Modal
    v-show="isSuccessSubmit"
    :onSubmit="
      () => {
        setSuccessSubmit(false);
      }
    "
    title="Penolakan Berhasil !"
    :message="`Permintaan top up berhasil ditolak.`"
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />

  <!-- handle close edit -->
  <Modal
    v-show="showCloseConfirmModal"
    :onSubmit="showDetail"
    :onClose="
      () => {
        showCloseConfirmModal = false;
        showModalFormTopupRejection(true);
      }
    "
    title="Yakin ingin keluar?"
    message="Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar halaman ini."
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
    class="px-8"
  />
</template>
<script lang="ts">
import { Vue, Options } from "vue-class-component";
import ModalForm from "@/app/ui/components/modal-form/index.vue";
import { TopupApprovalController } from "@/app/ui/controllers/TopupApprovalController";
import { formatPrice } from "@/app/infrastructures/misc/Utils";

@Options({
  components: {
    ModalForm
  }
})
export default class TopupRejectModal extends Vue {
  get selectedTopupApprovalList() {
    return TopupApprovalController.detailData;
  }
  get showRejectModal() {
    return TopupApprovalController.showTopupRejectionForm;
  }
  get isDisableConfirm() {
    return !this.rejectReason;
  }

  showModalFormTopupRejection(val: boolean) {
    return TopupApprovalController.setShowTopupRejectionForm(val);
  }

  onBack() {
    this.showModalFormTopupRejection(false);
    this.showCloseConfirmModal = true;
  }

  rejectReason = "";

  formatPrice(val: number) {
    return formatPrice(val);
  }

  // confirmation
  showConfirmModal = false;
  get isSuccessSubmit() {
    return TopupApprovalController.isSuccessReject;
  }
  showCloseConfirmModal = false;
  get isLoading() {
    return TopupApprovalController.isLoadingReject;
  }

  setSuccessSubmit(val: boolean) {
    TopupApprovalController.setSuccessReject(val);
  }

  onReject() {
    this.showConfirmModal = true;
    this.showModalFormTopupRejection(false);
  }

  //save
  onSubmit() {
    this.showConfirmModal = false;
    TopupApprovalController.rejectTopupApproval({
      id: this.selectedTopupApprovalList.tumId,
      reason: this.rejectReason
    });
  }

  showDetail() {
    this.showCloseConfirmModal = false;
    TopupApprovalController.setShowDetail(true);
  }
}
</script>
