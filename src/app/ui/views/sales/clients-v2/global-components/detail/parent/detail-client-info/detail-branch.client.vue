<template>
  <Title :fontSize="16" label="Informasi klien" />
  <div class="text-gray-lp-800 text-10px italic mb-6">{{newestUpdated.updatedAt}}  oleh {{newestUpdated.updatedByName}}</div>
  <div class="flex flex-col gap-6">
    <DataWrapper
      :fontSize="14"
      class="w-10/12"
      label="Tipe klien"
      :value="detailData.clientType"
    />
    <div class="flex">
      <DataWrapper
        :fontSize="14"
        class="w-6/12"
        label="Klien ID"
        :value="idClient"
      />
      <DataWrapper
        class="w-6/12"
        :fontSize="14"
        label="Kode klien"
        :value="detailData.clientCode"
      />
    </div>
    <div class="flex">
      <DataWrapper
        :fontSize="14"
        class="w-6/12"
        label="Nama induk klien"
        :value="detailData.clientName"
      />
      <DataWrapper
        :fontSize="14"
        class="w-6/12 break-all"
        label="Alias"
        :value="detailData.clientAlias"
      />
    </div>
    <div class="flex">
      <DataWrapper
        :fontSize="14"
        class="w-6/12"
        label="Kategori klien"
        :value="detailData.clientCategory"
      />
      <DataWrapper
        :fontSize="14"
        class="w-6/12"
        label="Ukuran perusahaan"
        :value="detailData.clientCompanySize"
      />
    </div>
    <div class="flex">
      <DataWrapper
        :fontSize="14"
        class="w-6/12"
        label="Alamat"
        :value="detailData.clientAddress"
      />
      <DataWrapper
        :fontSize="14"
        class="w-6/12"
        label="Kecamatan, Kota"
        :value="detailData.clientDistrict?.name"
      />
    </div>
    <div class="flex">
      <DataWrapper
        :fontSize="14"
        class="w-6/12"
        label="Email"
        :value="detailData.clientEmail"
      />
      <DataWrapper
        :fontSize="14"
        class="w-6/12"
        label="No. Telepon"
        :value="formatPhoneNumber(detailData.clientPhone)"
      />
    </div>
    <DataWrapper
      :fontSize="14"
      label="Perlu assessment perubahan?"
      :value="detailData.clientIsNeedAssessment ? 'Ya' : 'Tidak'"
    />
  </div>
</template>

<script lang="ts">
import { Vue, prop } from "vue-class-component";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import convertPhoneNumber from "@/app/infrastructures/misc/common-library/ConvertPhoneNumber";
import { ClientDetailUpdateItem } from '@/domain/entities/ClientManagement';
import { formatDate } from '@/app/infrastructures/misc/Utils';
class Props {
  isManagement = prop<boolean>({
    required: false,
    default: false,
    type: Boolean
  });
}

export default class DetailBranchClient extends Vue.with(Props) {
  get detailData() {
    if (this.isManagement) {
      return ClientManagementController.detailClientManagement;
    }

    return ClientRegistrationController.clientRegistrationDetail;
  }

  get idClient() {
    return String(this.detailData.id);
  }

  formatPhoneNumber(val: any) {
    return `+${convertPhoneNumber(val)}`;
  }

  get newestUpdated() {
    if (this.detailData.detailUpdate.newestUpdatedClientInfo.length) {
      return this.detailData.detailUpdate.newestUpdatedClientInfo[0]
    }

    return new ClientDetailUpdateItem({
      updatedByName: this.detailData.clientCreatedBy,
      updatedAt: formatDate(this.detailData.clientCreatedAt)
    })
  }
}
</script>
