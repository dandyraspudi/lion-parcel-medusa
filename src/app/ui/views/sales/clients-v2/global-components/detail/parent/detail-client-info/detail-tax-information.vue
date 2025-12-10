<template>
  <Title label="Informasi Pajak" />
  <div class="text-gray-lp-800 text-10px italic mb-6">{{newestUpdated.updatedAt}}  oleh {{newestUpdated.updatedByName}}</div>
  <div class="flex flex-col gap-6">
    <template v-if="!detailData.clientTax.isEfakturWithNik">
      <div class="flex">
        <DataWrapper
          :fontSize="14"
          class="w-6/12"
          label="No. registrasi pajak (NPWP)"
          :value="detailData.clientTaxNumber || '-'"
        />
        <DataWrapper
          :fontSize="14"
          class="w-6/12"
          label="Nama wajib pajak"
          :value="detailData.clientTax.taxPayerName || '-'"
        />
      </div>
      <div class="flex">
        <DataWrapper
          :fontSize="14"
          class="w-7/12"
          label="Alamat sesuai NPWP"
          :value="detailData.clientTax.taxPayerAddress || '-'"
        />
        <DataWrapper
          :fontSize="14"
          class="w-7/12"
          label="Kode transaksi faktur pajak"
          :value="taxTransactionCode"
        />
      </div>
    </template>
    <template v-else>
      <div class="flex">
        <DataWrapper
          :fontSize="14"
          class="w-6/12"
          label="Nomor KTP (NIK)"
          :value="detailData.clientTax.clientNikId || '-'"
        />
        <DataWrapper
          :fontSize="14"
          class="w-6/12"
          label="Nama sesuai KTP"
          :value="detailData.clientTax.clientNikName || '-'"
        />
      </div>
      <div class="flex">
        <DataWrapper
          :fontSize="14"
          class="w-7/12"
          label="Alamat sesuai KTP "
          :value="detailData.clientTax.clientNikAddress || '-'"
        />
        <DataWrapper
          :fontSize="14"
          class="w-7/12"
          label="Kode transaksi faktur pajak"
          :value="taxTransactionCode"
        />
      </div>
    </template>
    <DataWrapper
      class="w-full"
      label="Foto NPWP/KTP"
      :fontSize="14"
    >
      <div class="my-2">
        <template v-if="detailData.clientTax.taxAttachment">
          <DownloadAttachment
            :dash="false"
            :name="detailData.clientTax.fileNameTaxAttachment"
            :url="detailData.clientTax.taxAttachment"
            :maxLength="100000"
          />
          <div class="text-gray-lp-800 text-10px italic mt-0.5">
            {{formatDate(newestUpdatedTaxAttachment.updatedAt)}}  oleh {{newestUpdatedTaxAttachment.updatedByName}}
          </div>
        </template>
        <p v-else>-</p>
      </div>
    </DataWrapper>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import { optionTaxTransactionCode } from "@/app/infrastructures/misc/Constants";
import { ClientDetailUpdateItem } from '@/domain/entities/ClientManagement';
import { formatDate } from '@/app/infrastructures/misc/Utils';
class Props {
  isManagement = prop<boolean>({
    required: false,
    default: false,
    type: Boolean
  });
}
@Options({
  components: {
    Title
  }
})
export default class DetailTaxInformation extends Vue.with(Props) {
  formatDate = formatDate;
  get detailData() {
    if (this.isManagement) {
      return ClientManagementController.detailClientManagement;
    }

    return ClientRegistrationController.clientRegistrationDetail;
  }

  get taxTransactionCode() {
    const transactionCode = this.detailData.clientTax.transactionCode.substr(
      0,
      2
    );

    return (
      optionTaxTransactionCode.find(tc => {
        return tc.value.substr(0, 2) === transactionCode;
      })?.name || this.detailData.clientTax.transactionCode
    );
  }

  get newestUpdated() {
    if (this.detailData.detailUpdate.newestUpdatedTaxInfo.length) {
      return this.detailData.detailUpdate.newestUpdatedTaxInfo[0]
    }

    return new ClientDetailUpdateItem({
      updatedByName: this.detailData.clientCreatedBy,
      updatedAt: formatDate(this.detailData.clientCreatedAt)
    })
  }

  get newestUpdatedTaxAttachment() {
    return this.detailData.detailUpdate.taxInfo?.is_reupload_tax ?? new ClientDetailUpdateItem({
      updatedByName: this.detailData.clientCreatedBy,
      updatedAt: formatDate(this.detailData.clientCreatedAt)
    })
  }
}
</script>
<style scoped>
::v-deep(#attachment-name) {
  word-break: break-all;
}
</style>
