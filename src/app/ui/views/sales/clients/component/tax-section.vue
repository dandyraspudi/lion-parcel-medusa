<template>
  <div class="py-3">
    <div class="border-b-2"></div>
  </div>
  <Title label="Informasi Pajak" />
  <DataWrapper class="w-1/2">
    <div :class="`p-field-checkbox ml-2 ${styleWrapper}`">
      <Checkbox
        id="taxPayer"
        v-model="form.isTaxPayer"
        @change="onChangeCheckbox"
        :binary="true"
      />
      <label class="ml-2.5 font-semibold" for="taxPayer"
        >Wajib Pajak Menggunakan KTP</label
      >
    </div>
  </DataWrapper>
  <template v-if="form.isTaxPayer">
    <div :class="`flex justify-between gap-x-8 ${styleWrapper}`">
      <DataWrapper label="No. NIK" class="w-1/2" asterisk>
        <lp-input
          :format="formatNumber"
          @change="validateNIK"
          :error="error.NIKNumber"
          errorCaption="Masukan No. NIK dengan benar"
          v-model="form.NIK"
          placeholder="Masukan No. NIK"
          maxLength="16"
          show-max-length
        />
      </DataWrapper>
      <DataWrapper label="Nama NIK" class="w-1/2" asterisk>
        <lp-input v-model="form.NIKName" placeholder="Masukan nama NIK" />
      </DataWrapper>
    </div>
    <DataWrapper label="Alamat NIK" :class="styleWrapper" asterisk>
      <lp-input
        type="textarea"
        v-model="form.NIKAddress"
        placeholder="Masukan alamat NIK"
      />
    </DataWrapper>
  </template>

  <div :class="`flex justify-between gap-x-8 ${styleWrapper}`">
    <DataWrapper label="No. Registrasi Pajak (NPWP)" class="w-1/2" asterisk>
      <lp-input
        :format="formatted"
        @change="validateTaxNumber"
        :error="error.taxNumber"
        errorCaption="Masukan No. Registrasi Pajak (NPWP) dengan benar"
        v-model="form.taxNumber"
        placeholder="00.000.000.0-000.000"
        maxLength="20"
        show-max-length
      />
    </DataWrapper>
    <DataWrapper label="Nama Wajib Pajak" class="w-1/2" asterisk>
      <lp-input
        v-model="form.NIKName"
        placeholder="Masukan nama wajib pajak"
        :disabled="form.isTaxPayer"
      />
    </DataWrapper>
  </div>
  <DataWrapper label="Alamat Wajib Pajak" :class="styleWrapper" asterisk>
    <lp-input
      type="textarea"
      v-model="form.NIKAddress"
      placeholder="Masukan alamat wajib pajak"
      :disabled="form.isTaxPayer"
    />
  </DataWrapper>
  <div :class="`flex justify-between gap-x-8 ${styleWrapper}`">
    <DataWrapper label="Kode Transaksi" class="w-1/2" asterisk>
      <lp-input
        v-model="form.transactionCode"
        placeholder="Masukan kode transaksi"
        disabled
      />
    </DataWrapper>
    <div class="w-1/2" />
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import Checkbox from "primevue/checkbox";
import formattedNPWP from "@/app/infrastructures/misc/common-library/FormattedNPWP";
class Props {
  form = prop<any>({
    type: Object,
    default: true
  });
  type = prop<string>({
    type: String,
    default: "create"
  });
  error = prop<any>({
    type: Object,
    default: {}
  });
  styleWrapper = prop<string>({
    type: String,
    default: "w-10/12"
  });
}
@Options({
  components: {
    Title,
    Checkbox
  }
})
export default class TaxSection extends Vue.with(Props) {
  mounted() {
    this.setTaxInfo();
  }
  formatted(value: string) {
    return formattedNPWP(value.replace(/\D+/g, ""));
  }

  validateTaxNumber(value: string) {
    this.error.taxNumber = !/[0-9-.]+/.test(value) || value.length < 20;
  }

  validateNIK(value: string) {
    this.error.NIKNumber = !/^\d+$/.test(value) || value.length < 16;
  }

  onChangeCheckbox() {
    this.form.NIK = this.type === "edit" ? this.form?.NIK : "";

    if (this.form.isTaxPayer) {
      this.form.taxNumber = "00.000.000.0-000.000";
    }
    if (!this.form.isTaxPayer) {
      this.error.NIKNumber = false;
    }
  }

  setTaxInfo() {
    if (
      !this.form.isTaxPayer &&
      this.form.taxPayerName &&
      this.form.taxPayerAddress
    ) {
      this.form.NIKName = this.form.taxPayerName;
      this.form.NIKAddress = this.form.taxPayerAddress;
    }
  }

  formatNumber(str: string) {
    return str.replace(/\D+/g, "");
  }
}
</script>

<style>
.p-hidden-accessible {
  position: relative;
}
.p-checkbox .p-checkbox-box.p-highlight {
  background-color: #b82025 !important;
  border-color: #b82025 !important;
}
.p-focus {
  border-color: #b82025 !important;
  box-shadow: 0 0 0 0.2rem #f9bdc8 !important;
}
.p-checkbox:hover {
  border-color: #f9bdc8 !important;
}
</style>
