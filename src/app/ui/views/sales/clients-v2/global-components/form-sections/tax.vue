<template>
  <section>
    <Title class="mb-4" :fontSize="20" label="Informasi pajak" />

    <div class="flex flex-row my-5">
      <Checkbox
        :id="routeTypeName === 'edit-client-parent' ? 'checkbox_tax_nik_edit_client_parent' : 'checkbox_tax_nik_create_client_parent'"
        v-model="formModel.isEfakturWithNik"
        :value="formModel.isEfakturWithNik"
        @update:value="onKTPCheckChange"
        :binary="true"
      />
      <label
        :class="
          `ml-2 text-px xxl:text-18px text-black-lp-100 font-semibold`
        "
      >
        {{ "Wajib pajak menggunakan KTP" }}
      </label>
    </div>
    
    <div class="flex flex-row gap-4">
      <!-- With KTP -->
      <div v-if="formModel.isEfakturWithNik" class="flex flex-col flex-1 gap-4">
        <DataWrapper
          label="Nomor KTP (NIK)"
          asterisk
          :fontSize="14"
        >
          <LpInput
            placeholder="Masukan nomor KTP"
            maxLength="16"
            errorCaption="Masukan nomor KTP"
            :format="formatNumber"
            v-model="formModel.NIK"
            :error="formErrorModel.NIKNumber"
            @change="validateNIKOrNpwp"
            :id="routeTypeName === 'edit-client-parent' ? 'input_nik_id_edit_client_parent' : 'input_nik_id_create_client_parent'"
            showMaxLength
          />
        </DataWrapper>
        <DataWrapper
          label="Nama sesuai KTP"
          asterisk
          :fontSize="14"
        >
          <LpInput
            placeholder="Masukan nama sesuai KTP"
            maxLength="100"
            errorCaption="Masukan nama sesuai KTP"
            v-model="formModel.NIKName"
            :id="routeTypeName === 'edit-client-parent' ? 'input_nik_name_edit_client_parent' : 'input_nik_name_create_client_parent'"
            @change="changeKtpOrNpwpName"
          />
        </DataWrapper>
        <DataWrapper
          label="Alamat sesuai KTP"
          asterisk
          :fontSize="14"
          class="mt-2"
        >
          <LpInput
            placeholder="Masukkan alamat sesuai KTP"
            type="textarea"
            maxLength="200"
            v-model="formModel.NIKAddress"
            @change="changeNikOrNpwpAddress"
            :id="routeTypeName === 'edit-client-parent' ? 'input_nik_address_edit_client_parent' : 'input_nik_address_create_client_parent'"
          />
        </DataWrapper>
      </div>
      <!-- With KTP -->
      <div v-if="formModel.isEfakturWithNik" class="flex flex-col gap-4 flex-1">
        <DataWrapper
          label="No. registrasi pajak (NPWP)"
          asterisk
          :fontSize="14"
        >
          <LpInput
            placeholder="Masukan Nomor NPWP"
            v-model="formModel.taxNumber"
            disabled
            disableBackground
          />
        </DataWrapper>
        <DataWrapper
          label="Nama sesuai NPWP"
          asterisk
          :fontSize="14"
        >
          <LpInput
            placeholder="Masukkan nama sesuai NPWP"
            v-model="formModel.taxName"
            disabled
            disableBackground
          />
        </DataWrapper>
        <DataWrapper
          label="Alamat sesuai NPWP"
          asterisk
          :fontSize="14"
          class="mt-2"
        >
          <LpInput
            placeholder="Masukkan alamat sesuai NPWP"
            type="textarea"
            v-model="formModel.taxAddress"
            disabled
            disableBackground
          />
        </DataWrapper>
      </div>
      <!-- Non KTP -->
      <div v-if="!formModel.isEfakturWithNik" class="flex flex-col flex-1 gap-4">
        <DataWrapper
          label="No. registrasi pajak (NPWP)"
          asterisk
          :fontSize="14"
        >
          <LpInput
            placeholder="Masukan Nomor NPWP"
            showMaxLength
            maxLength="16"
            v-model="formModel.taxNumber"
            :error="formErrorModel.NIKNumber"
            errorCaption="Masukan Nomor NPWP"
            :format="formatNumber"
            @change="validateNIKOrNpwp"
          />
        </DataWrapper>
        <DataWrapper
          label="Nama sesuai NPWP"
          asterisk
          :fontSize="14"
        >
          <LpInput
            placeholder="Masukkan nama sesuai NPWP"
            v-model="formModel.taxName"
            maxLength="100"
            @change="changeKtpOrNpwpName"
          />
        </DataWrapper>
        <DataWrapper
          label="Kode transaksi faktur pajak"
          asterisk
          :fontSize="14"
        >
          <CustomDropdown
            class="mt-2"
            placeholder="Pilih kode transaksi"
            customValueStyle="text-sm"
            customOptionStyle="text-sm"
            :options="transactionCodeList"
            :selectedItem="formModel.transactionCode"
            v-model="formModel.transactionCode"
          />
        </DataWrapper>
      </div>
      <!-- Non KTP -->
      <div v-if="!formModel.isEfakturWithNik" class="flex-1">
        <DataWrapper
          label="Alamat sesuai NPWP"
          asterisk
          :fontSize="14"
        >
          <LpInput
            placeholder="Masukkan alamat sesuai NPWP"
            type="textarea"
            class="w-full"
            textAreaRows="10"
            maxLength="200"
            v-model="formModel.taxAddress"
            @change="changeNikOrNpwpAddress"
          />
        </DataWrapper>
      </div>
      <div class="flex flex-col flex-1 gap-4">
        <DataWrapper
          v-if="formModel.isEfakturWithNik"
          label="Kode transaksi faktur pajak"
          asterisk
          :fontSize="14"
        >
          <CustomDropdown
            class="mt-2"
            placeholder="Pilih kode transaksi"
            customValueStyle="text-sm"
            customOptionStyle="text-sm"
            :options="transactionCodeList"
            :selectedItem="formModel.transactionCode"
            v-model="formModel.transactionCode"
          />
        </DataWrapper>
        <DataWrapper
          label="Foto NPWP/KTP"
          asterisk
          :fontSize="14"
          :class="formModel.isEfakturWithNik ? 'mt-2' : ''"
        >
          <UploadFile
            :id="routeTypeName === 'edit-client-parent' ? 'input_upload_tax_image_edit_client_parent' : 'input_upload_tax_image_create_client_parent'"
            titleChange="Ubah Berkas"
            type=""
            caption=".pdf up to 5 MB"
            allowed=".pdf, image/jpeg, image/jpg, image/png"
            :maxSize="5"
            :isDraggable="false"
            v-model:modelValue="formModel.attachment"
            :url="formModel.attachmentUrl"
            :name="formModel.fileNameAttachment"
            :longName="40"
            @error="
              (error: boolean) => {
                formErrorModel.taxFile = error
              }
            "
            @update-filename="() => {
              formModel.attachmentUrl = '';
              formModel.fileNameAttachment = '';
            }"
            isClearable
          />
        </DataWrapper>
      </div>
    </div>
  </section>
</template>
<script lang="ts">
import { optionTaxTransactionCode } from "@/app/infrastructures/misc/Utils";
import { OptionsClass } from "@/domain/entities/MainApp";
import { Options, prop, Vue } from "vue-class-component";
import UploadFile from "@/app/ui/components/upload-file/index.vue";
import Checkbox from "primevue/checkbox";

export type TaxSectionProp = {
  taxNumber: string;
  NIK: string;
  NIKName: string;
  NIKAddress: string;
  transactionCode: OptionsClass;
  isEfakturWithNik: boolean;
  attachment: string;
  attachmentUrl: string;
  fileNameAttachment: string;
  taxName: string;
  taxAddress: string;
};

export type TaxSectionErrorProp = {
  NIKNumber: boolean;
  taxFile: boolean;
};

class Props {
  modelValue = prop<TaxSectionProp>({
    default: {
      NIK: "",
      NIKAddress: "",
      NIKName: "",
      taxNumber: "",
      taxName: "",
      taxAddress: "",
      attachment: "",
      attachmentUrl: "",
      fileNameAttachment: "",
      transactionCode: new OptionsClass(),
      isEfakturWithNik: false,
    },
    required: true,
    type: Object
  });
  error = prop<TaxSectionErrorProp>({
    default: {
      taxNumber: false
    },
    required: true,
    type: Object
  });
}

@Options({
  components: {
    UploadFile,
    Checkbox
  }
})
export default class TaxSection extends Vue.with(Props) {
  transactionCodeList = optionTaxTransactionCode;

  get formModel() {
    return this.modelValue;
  }

  set formModel(val) {
    this.$emit("update:modelValue", val);
  }

  get formErrorModel() {
    return this.error;
  }

  set formErrorModel(val) {
    this.$emit("update:error", val);
  }

  get routeTypeName() {
    return this.$route.meta.form;
  }

  onKTPCheckChange(value: any) {
    this.formModel.isEfakturWithNik = value;
  }

  validateNIKOrNpwp(value: string) {
    this.formErrorModel.NIKNumber =
      !/^\d+$/.test(value) || value.length > 16 || value.length < 15;
    this.modelValue.taxNumber = value;
    this.modelValue.NIK = value;
  }

  changeKtpOrNpwpName(value: string) {
    this.modelValue.taxName = value;
    this.modelValue.NIKName = value;
  }
  
  changeNikOrNpwpAddress(value: string) {
    this.modelValue.taxAddress = value;
    this.modelValue.NIKAddress = value;
  }

  formatNumber(str: string) {
    return str.replace(/\D+/g, "");
  }
}
</script>
