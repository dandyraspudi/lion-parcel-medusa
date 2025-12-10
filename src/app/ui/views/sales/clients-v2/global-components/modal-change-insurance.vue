<template>
  <ModalV2
    width="w-10/20"
    title="Ubah asuransi klien induk"
    :onClose="() => onHidePopup()"
    :scrollable="false"
    :isRounded="false"
    titlePadding="px-6 py-3"
    contentPadding="px-3 py-3"
    footerPadding="px-6 py-3"
  >
    <template #content>
      <div class="border-gray-lp-1400 border rounded-xl p-3">
        <div
          class="items-center mb-1 text-gray-lp-300 text-20px font-bold"
        >
        Asuransi
        </div>
        <p class="text-14px font-normal font-montserrat text-gray-lp-600">
          Periode asuransi akan berlaku sesuai tanggal periode harga yang telah disimpan.
        </p>
        <div style="width: 100.6%;">
          <Select
            id="select_insurance_modal_update_insurance_client_parent"
            :onOpenSelect="onOpenSelectInsurance"
            :onCloseSelect="onCloseSelectInsurance"
            :isOpenMenu="isOpenSelectInsurance"
            :value="modelValue.insurance"
            :onChooseSelect="onSelectInsurance"
            :dataSelect="insurances"
            class="whitespace-no-wrap my-3 z-10"
            placeholder="Pilih tipe asuransi"
            :isShowDefault="false"
          />
        </div>
        <div class="w-full">
          <lp-input
            v-if="modelValue.insurance === 'custom'"
            v-model="modelValue.customRates"
            :error="error.customRates"
            @change="validateCustomRates"
            :errorCaption="errorCaptionCustomRates"
            placeholder="e.g 20"
            min="2"
            max="99"
            suffix="%"
            :isErrorIconInput="false"
            type="number"
            isFloatingPrefixNumber
          />
        </div>
      </div>
    </template>
    <template #footer>
      <div class="flex flex-row justify-end">
        <LpButton
          title="Simpan"
          textColor="white"
          :disabled="!isValidChangeInsurance"
          @click="onSaveInsurance"
          customClass="px-4 py-2"
        />
      </div>
    </template>
  </ModalV2>
</template>

<script lang="ts">
import { CLIENT_ERROR, parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { EditInsuranceRateApiRequest } from "@/data/payload/api/ClientRegistrationApiRequest";
import { ErrorMessageEntities } from "@/domain/entities/MainApp";
import { Options, prop, Vue } from "vue-class-component";

class Props {
  modelValue = prop<any>({
    required: true,
    type: Object
  });
  error = prop<any>({
    required: true,
  });
  clientId = prop<number>({
    required: true,
    type: Object
  });
  clientName = prop<string>({
    required: true,
    type: Object
  });
}

@Options({
  emits: ["onClosePopup", "onSuccessEdit"]
})

export default class ModalChangeInsurance extends Vue.with(Props) {
  

  onHidePopup() {
    this.$emit("onClosePopup", false);
    this.modelValue.insurance = "";
  }


  get isValidChangeInsurance() {
    return (this.modelValue.insurance &&
    !this.error.customRates);
  }

  isOpenSelectInsurance = false;

  insurances = [
    {
      name: "Pilih tipe asuransi",
      value: "",
    },
    {
      name: "Custom Rates",
      value: "custom",
    },
    {
      name: "Bundling (No Insurance Fee)",
      value: "bundling",
    },
    {
      name: "Tiering retail",
      value: "tiering",
    },
  ];
  onOpenSelectInsurance() {
    this.isOpenSelectInsurance = true;
  }
  onCloseSelectInsurance() {
    this.isOpenSelectInsurance = false;
  }
  async onSelectInsurance(_: string, value: string) {
    this.onCloseSelectInsurance();
    this.modelValue.insurance = value;
    this.modelValue.customRates = 2;
    await this.$emit("update:modelValue", {
      ...this.modelValue,
      insurance: value,
      customRates: 2,
    });
    this.error.customRates = false;
    await this.$emit("update:error", { ...this.error, customRates: false });
  }

  errorCaptionCustomRates = "";
  validateCustomRates(value: string) {
    value = `0,${value}`.replace(/,/g, ".");
    if (Number(value) < 0.2) {
      this.error.customRates = true;
      this.errorCaptionCustomRates =
        "Custom rates minimum 0,2%, cek & ubah lagi.";
      this.$emit("update:error", { ...this.error, customRates: true });
      return;
    } else if (Number(value) > 0.99) {
      this.error.customRates = true;
      this.errorCaptionCustomRates =
        "Custom rates maximum 0,99%, cek & ubah lagi.";
      this.$emit("update:error", { ...this.error, customRates: true });
      return;
    } else {
      this.error.customRates = false;
      this.$emit("update:error", { ...this.error, customRates: false });
      return;
    }
  }

  get insurancePercentage() {
    return this.modelValue.insurance === "custom"
      ? Number(Number("0." + this.modelValue.customRates).toFixed(2))
      : 0;
  }

  async onSaveInsurance() {
    const payload = new EditInsuranceRateApiRequest(
      this.clientId,
      this.modelValue.insurance !== 'tiering' ? this.modelValue.insurance : '',
      this.insurancePercentage
    )
    MainAppController.showLoading();
    await ClientRegistrationController.editClientInsuranceRate(payload)
      .then(() => {
        this.onHidePopup();
        MainAppController.setSnackbarMessage(
          `Perubahan harga klien induk “${this.clientName}” berhasil!`
        );
        MainAppController.setSnackbarTimeout(2000);
        MainAppController.setSnackbar(true);
        this.$emit("onSuccessEdit");
      })
      .catch(err => {
        const message = err.response.data.message;
        MainAppController.showErrorMessage(
        typeof message === "string"
          ? new ErrorMessageEntities({
              message: message,
              title: "Server Error",
              type: CLIENT_ERROR
            })
          : parsingErrorResponse(
            err,
            `Perubahan harga klien induk “${this.clientName}” gagal!`
          )
        );
      })
      .finally(() => {
        MainAppController.closeLoading();
      });
  }

}
</script>
<style scoped>
::v-deep(.content){
  overflow: unset !important;
}
</style>