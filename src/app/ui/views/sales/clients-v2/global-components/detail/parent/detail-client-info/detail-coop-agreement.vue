<template>
  <Title label="Perjanjian kerjasama" />
  <div class="text-gray-lp-800 text-10px italic mb-6">
    {{newestUpdated.updatedAt}}  oleh {{newestUpdated.updatedByName}}
  </div>
  <div class="flex flex-col gap-6">
    <div class="flex">
      <DataWrapper
        :fontSize="14"
        class="w-6/12"
        label="Dimulai dari"
        :value="detailData.clientBilling.formattedStartDate"
      />
      <DataWrapper
        :fontSize="14"
        class="w-6/12"
        label="Sampai"
        :value="detailData.clientBilling.formattedEndDate"
      />
    </div>
    <DataWrapper
      :fontSize="14"
      class="w-full"
      label="Dokumen FRP (Form Registrasi Pelanggan)"
    >
      <div class="my-2">
        <template v-if="detailData.clientBilling.attachmentUrl">
          <DownloadAttachment
            :dash="false"
            :name="detailData.clientBilling.fileNameAttachment"
            :url="detailData.clientBilling.attachmentUrl"
            :maxLength="100"
          />
          <div class="text-gray-lp-800 text-10px italic mt-0.5">
            {{formatDate(newestUpdatedContractAttachment.updatedAt)}}  oleh {{this.newestUpdatedContractAttachment.updatedByName}}
          </div>
        </template>
        <p v-else>-</p>
      </div>
    </DataWrapper>
    <DataWrapper
      :fontSize="14"
      class="w-full"
      label="Dokumen PKS (Perjanjian Kerjasama)"
    >
      <div class="my-2">
        <template v-if="this.detailData.clientBilling.pksAttachment">
          <DownloadAttachment
            attachmentClassName="break-all"
            :dash="false"
            :name="detailData.clientBilling.fileNamePKSAttachment"
            :url="detailData.clientBilling.pksAttachment"
            :maxLength="10000"
          />
          <div class="text-gray-lp-800 text-10px italic mt-0.5">
            {{formatDate(newestUpdatedPksAttachment.updatedAt)}}  oleh {{this.newestUpdatedPksAttachment.updatedByName}}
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
export default class DetailBillingInformation extends Vue.with(Props) {
  formatDate = formatDate;
  get detailData() {
    if (this.isManagement) {
      return ClientManagementController.detailClientManagement;
    }

    return ClientRegistrationController.clientRegistrationDetail;
  }

  get newestUpdated() {
    if (this.detailData.detailUpdate.newestUpdatedContractInfo.length) {
      return this.detailData.detailUpdate.newestUpdatedContractInfo[0]
    }

    return new ClientDetailUpdateItem({
      updatedByName: this.detailData.clientCreatedBy,
      updatedAt: formatDate(this.detailData.clientCreatedAt)
    })
  }

  get newestUpdatedContractAttachment() {
    return this.detailData.detailUpdate.contractInfo?.is_reupload_contract ?? new ClientDetailUpdateItem({
      updatedByName: this.detailData.clientCreatedBy,
      updatedAt: formatDate(this.detailData.clientCreatedAt)
    })
  }

  get newestUpdatedPksAttachment() {
    return this.detailData.detailUpdate.contractInfo?.is_reupload_pks ?? new ClientDetailUpdateItem({
      updatedByName: this.detailData.clientCreatedBy,
      updatedAt: formatDate(this.detailData.clientCreatedAt)
    })
  }
}
</script>
