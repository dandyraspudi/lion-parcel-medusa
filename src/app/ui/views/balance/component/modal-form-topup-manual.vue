<template>
  <Dialog
    :modelValue="showTopupUploadForm"
    :persistent="true"
    title="Upload Bukti Transfer"
    class="topup-manual-form"
    @update:modelValue="
      () => {
        showModalFormTopup(false);
        showCloseConfirmModal = true;
      }
    "
  >
    <div
      style="width: 42rem; max-width: 80vw;"
      class="relative pt-6 edit-body overflow-y-auto"
    >
      <div
        class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 text-black-lp-300"
      >
        <div class="flex flex-col gap-y-2 md:gap-y-6">
          <p class="text-16px font-semibold">Detail Rekening Pengirim</p>
          <data-wrapper label="Nama Bank">
            <lp-input
              placeholder="Masukan nama bank"
              v-model="form.fromBankName"
            />
          </data-wrapper>
          <data-wrapper label="Nama Rekening">
            <lp-input
              placeholder="Masukan nama rekening"
              v-model="form.fromBankAccountName"
            />
          </data-wrapper>
          <data-wrapper label="No. Rekening">
            <lp-input
              placeholder="Masukan No. rekening "
              v-model="form.fromBankNumber"
              :format="formatNumber"
            />
          </data-wrapper>
          <data-wrapper label="Jumlah Topup" class="col-span-1">
            <lp-input
              placeholder="e.g 100.000"
              prefix="Rp"
              v-model="form.amount"
              :format="formatInputMoneyWithDecimal"
            />
          </data-wrapper>
        </div>
        <div class="flex flex-col gap-y-2 md:gap-y-6">
          <p class="text-16px font-semibold">Detail Rekening Penerima</p>
          <data-wrapper label="Nama Bank" class="mb-2.5">
            <CustomDropdown
              :options="optionBankTo"
              @select="selectBankTo"
              v-model:selectedItem="form.toBankName"
              placeholder="Pilih bank"
              class="w-full mt-1.5"
              ><div
                class="text-gray-lp-500 text-center w-full"
                v-if="optionBankTo.length === 0"
              >
                Data tidak ditemukan
              </div>
            </CustomDropdown>
          </data-wrapper>
          <data-wrapper label="Nama Rekening">
            <lp-input
              placeholder="Masukan nama rekening"
              v-model="form.toBankAccountName"
            />
          </data-wrapper>
          <data-wrapper label="No. Rekening">
            <lp-input
              placeholder="Masukan No. rekening "
              v-model="form.toBankNumber"
              :format="formatNumber"
            />
          </data-wrapper>
        </div>
        <data-wrapper label="Bukti Transfer" class="md:col-span-2">
          <upload-file
            v-model="form.attachment"
            type=""
            allowed=".pdf, image/jpeg, image/jpg, image/png"
            caption=".jpg/.jpeg/.png/.pdf"
            showPreviewImage
            :maxSize="2"
          />
        </data-wrapper>
      </div>
      <div class="w-full flex flex-row justify-center md:justify-end pt-12">
        <button-fill
          @click="
            () => {
              showModalFormTopup(false);
              showCloseConfirmModal = true;
            }
          "
          title="Kembali"
          class="text-red-lp-300 border border-red-lp-300 mr-5"
          style="background-color:#fff;width:135px;"
        />
        <button-fill
          :isDisabled="!isFormValid"
          @click="
            () => {
              if (!isLoading && isFormValid) {
                showModalFormTopup(false);
                showConfirmModal = true;
              }
            }
          "
          title="Upload"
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
        showModalFormTopup(true);
        showConfirmModal = false;
      }
    "
    title="Konfirmasi Pengunggahan"
    :message="
      `Anda yakin ingin mengunggah bukti transfer dengan jumlah Rp. ${form?.amount} ?`
    "
    image="are-you-sure"
    textSuccess="Upload"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Modal Success -->
  <Modal
    v-show="isSuccessSubmit"
    :onSubmit="
      () => {
        resetForm();
        setSuccessSubmit(false);
      }
    "
    title="Pengunggahan Berhasil !"
    :message="
      `Bukti transfer berhasil diunggah. Mohon<br />menunggu sampai transaksi top up diverifikasi &<br />disetujui oleh Internal. `
    "
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />

  <!-- handle close edit -->
  <Modal
    v-show="showCloseConfirmModal"
    :onSubmit="resetForm"
    :onClose="
      () => {
        showCloseConfirmModal = false;
        showModalFormTopup(true);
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
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import commaDecimalToDecimal from "@/app/infrastructures/misc/common-library/CommaDecimalToDecimal";
import formatInputMoneyWithDecimal from "@/app/infrastructures/misc/common-library/FormatInputMoneyWithDecimal";

@Options({
  components: {
    UploadFile
  }
})
export default class ModalFormTopupManual extends Vue {
  created() {
    this.resetForm();
    BalanceController.getListBankManual();
  }
  get form() {
    return BalanceController.formTopupManual;
  }

  get payload() {
    return {
      ...this.form,
      amount: commaDecimalToDecimal(this.form.amount.replace(/\./g, ""))
    };
  }

  get isFormValid() {
    return (
      this.payload.fromBankName &&
      this.payload.fromBankAccountName &&
      this.payload.fromBankNumber &&
      this.payload.toBankName.name &&
      this.payload.toBankAccountName &&
      this.payload.toBankNumber &&
      this.payload.amount &&
      this.payload.attachment
    );
  }

  get showTopupUploadForm() {
    return BalanceController.showTopupUploadForm;
  }
  showModalFormTopup(val: boolean) {
    BalanceController.setShowTopupUploadForm(val);
  }

  // select bank to
  get optionBankTo() {
    if (BalanceController.listBankManual?.data.length === 0) {
      return [
        {
          name: "Pilih Bank",
          value: 0
        }
      ];
    }
    return BalanceController.listBankManual?.data.map(e => {
      return {
        ...e,
        name: e.internalBankAccountName,
        value: e.internalBankAccountId
      };
    });
  }

  formatNumber(value: string) {
    return value.replace(/\D+/g, "");
  }

  formatInputMoneyWithDecimal(val: string) {
    return formatInputMoneyWithDecimal(val);
  }

  selectBankTo(item: any) {
    this.form.toBankAccountName = item.internalBankAccountAccountName;
    this.form.toBankNumber = item.internalBankAccountAccountNumber;
  }

  // confirmation
  showConfirmModal = false;
  get isSuccessSubmit() {
    return BalanceController.isSuccessSubmit;
  }
  showCloseConfirmModal = false;
  get isLoading() {
    return BalanceController.isLoading;
  }
  get errorCause() {
    return BalanceController.errorCause;
  }

  setSuccessSubmit(val: boolean) {
    BalanceController.setSuccessSubmit(val);
  }

  setErrorSubmit(val: boolean) {
    BalanceController.setError(val);
  }

  //save
  onSubmit() {
    this.showConfirmModal = false;
    BalanceController.addTopupManual({
      amount: this.payload.amount,
      senderBankName: this.payload.fromBankName,
      senderBankAccountName: this.payload.fromBankAccountName,
      senderBankAccountNumber: this.payload.fromBankNumber,
      recepientBankName: this.payload.toBankName.name,
      recepientBankAccountName: this.payload.toBankAccountName,
      recepientBankAccountNumber: this.payload.toBankNumber,
      attachment: this.payload.attachment
    });
  }

  //reset form
  resetForm() {
    this.showCloseConfirmModal = false;
    BalanceController.resetFormTopupManual();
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
.topup-manual-form ::v-deep(.p-checkbox .p-checkbox-box.p-highlight) {
  background-color: #b82025 !important;
  border-color: #b82025 !important;
}
.topup-manual-form ::v-deep(.p-focus) {
  border-color: #b82025 !important;
  box-shadow: 0 0 0 0.2rem #f9bdc8 !important;
}
.topup-manual-form ::v-deep(.p-checkbox:hover) {
  border-color: #f9bdc8 !important;
}
</style>
