<template>
  <Dialog
    :modelValue="showTopupApprovalForm && !isSuccessSubmit"
    :persistent="true"
    title="Persetujuan Top Up"
    class="topup-approval-form"
    @update:modelValue="
      () => {
        showModalFormTopupApproval(false);
        showCloseConfirmModal = true;
      }
    "
  >
    <div style="width: 42rem;" class="relative pt-6 edit-body overflow-y-auto">
      <div class="flex flex-col w-full pr-16">
        <p class="text-12px text-gray-lp-500 mb-6">
          Masukan jumlah top up yang akan disetujui. Pastikan bukti transfer
          sudah benar dan sesuai<br />dengan jumlah permintaan.
        </p>
        <div class="grid grid-cols-3 gap-x-16text-black-lp-300">
          <data-wrapper label="Jumlah Permintaan">
            <div class="mt-4">
              {{ formatPrice(detailData.tumAmount) }}
            </div>
          </data-wrapper>
          <data-wrapper label="Jumlah Terverifikasi">
            <div class="mt-4">
              {{ formatPrice(detailData.tumVerifiedAmount) }}
            </div>
          </data-wrapper>
          <data-wrapper label="Jumlah Disetujui">
            <lp-input
              class="mt-2"
              placeholder="e.g 100.000"
              v-model="approvedAmount"
              :format="formatMoney"
              @blur="onAmountBlur"
              prefix="IDR"
              :error="errorAmountToBeApprove"
            />
          </data-wrapper>
        </div>
      </div>
      <div class="flex flex-row justify-end pt-12">
        <button-fill
          @click="
            () => {
              showModalFormTopupApproval(false);
              showCloseConfirmModal = true;
            }
          "
          title="Batal"
          class="text-red-lp-300 border border-red-lp-300 mr-5"
          style="background-color:#fff;width:135px;"
        />
        <button-fill
          v-if="permissionCheck"
          :isDisabled="!isFormValid"
          @click="
            () => {
              if (!isLoading && isFormValid) {
                showModalFormTopupApproval(false);
                showConfirmModal = true;
              }
            }
          "
          title="Approve"
          class="bg-red-lp-300"
          style="width:135px;"
          :isLoading="isLoading"
        />
      </div>
    </div>
  </Dialog>

  <!-- modal Confirmation -->
  <Modal
    v-show="showConfirmModal"
    :onSubmit="() => onSubmit()"
    :onClose="
      () => {
        showModalFormTopupApproval(true);
        showConfirmModal = false;
      }
    "
    title="Konfirmasi Persetujuan"
    :message="
      `Sebelum menyetujui permintaan ini, pastikan bukti transfer sudah benar dan sesuai dengan jumlah permintaan.`
    "
    image="are-you-sure"
    textSuccess="Approve"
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
    title="Persetujuan Berhasil !"
    :message="`Permintaan top up berhasil disetujui. `"
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />

  <!-- handle close edit -->
  <Modal
    v-show="showCloseConfirmModal"
    :onSubmit="goToDetail"
    :onClose="
      () => {
        showCloseConfirmModal = false;
        showModalFormTopupApproval(true);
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
import { Options, Vue } from "vue-class-component";
import UploadFile from "@/app/ui/components/upload-file/index.vue";
import { TopupApprovalController } from "@/app/ui/controllers/TopupApprovalController";
import {
  formatPrice,
  formatInputMoneyWithDecimal,
  commaDecimalToDecimal,
  parseInputFloatToFloat
} from "@/app/infrastructures/misc/Utils";
import { TopupApprovalData } from "@/domain/entities/TopupApproval";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { ROLE_ADMIN_FINANCE } from "@/app/infrastructures/misc/RolePermission";

@Options({
  components: {
    UploadFile
  }
})
export default class ModalFormReject extends Vue {
  approvedAmount = "0";

  get payload() {
    return {
      ...this.detailData,
      approvedAmount: commaDecimalToDecimal(
        this.approvedAmount.replace(/\./g, "")
      )
    };
  }

  get isFormValid() {
    return this.payload.approvedAmount && !this.errorAmountToBeApprove;
  }

  onAmountBlur(value: string) {
    this.approvedAmount = this.approvedAmount
      ? commaDecimalToDecimal(value.replace(/\./g, "")).toLocaleString("id")
      : "0";
  }

  get showTopupApprovalForm() {
    return TopupApprovalController.showTopupApprovalForm;
  }
  showModalFormTopupApproval(val: boolean) {
    TopupApprovalController.setShowTopupApprovalForm(val);
  }

  formatMoney(value: string) {
    return formatInputMoneyWithDecimal(value);
  }

  formatPrice(value: number) {
    return formatPrice(value);
  }

  // validate amount to be verified
  get errorAmountToBeApprove() {
    return (
      parseInputFloatToFloat(this.approvedAmount) >
      Number(this.detailData.tumVerifiedAmount)
    );
  }

  // confirmation
  showConfirmModal = false;
  get isSuccessSubmit() {
    return TopupApprovalController.isSuccessApprove;
  }
  showCloseConfirmModal = false;
  get isLoading() {
    return TopupApprovalController.isLoadingApprove;
  }

  setSuccessSubmit(val: boolean) {
    TopupApprovalController.setSuccessApprove(val);
  }

  //save
  onSubmit() {
    this.showConfirmModal = false;
    TopupApprovalController.approveTopupApproval({
      id: this.detailData.tumId,
      amount: this.payload.approvedAmount
    });
  }

  //reset form
  goToDetail() {
    this.showCloseConfirmModal = false;
    TopupApprovalController.setShowDetail(true);
  }

  get detailData(): TopupApprovalData {
    return TopupApprovalController.detailData;
  }

  get permissionCheck(): boolean {
    const role = AccountController.accountData.role_type;
    return (
      role === ROLE_ADMIN_FINANCE.ADMIN_FINANCE ||
      role === ROLE_ADMIN_FINANCE.ADMIN_FINANCE_APPROVAL
    );
  }
}
</script>
<style scoped>
.topup-manual-form > ::v-deep(div) {
  height: auto !important;
}
.topup-manual-form > ::v-deep(div > div:last-child) {
  height: auto !important;
}
input:disabled {
  background-color: white;
  color: #9e9e9e;
}
.edit-body {
  max-height: 80vh;
}
</style>
