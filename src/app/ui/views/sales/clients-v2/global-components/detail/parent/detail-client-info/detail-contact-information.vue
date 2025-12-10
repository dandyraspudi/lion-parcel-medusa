<template>
  <Title label="Informasi kontak" />
  <div class="text-gray-lp-800 text-10px italic mb-6">{{newestUpdated.updatedAt}}  oleh {{newestUpdated.updatedByName}}</div>
  <div class="flex flex-col gap-6">
    <div class="flex">
      <DataWrapper
        :fontSize="14"
        class="w-6/12"
        label="Nama"
        :value="clientContact.name || '-'"
      />
      <DataWrapper
        :fontSize="14"
        class="w-6/12"
        label="Jabatan"
        :value="clientContact.jobTitle || '-'"
      />
    </div>
    <div class="flex">
      <DataWrapper
        :fontSize="14"
        class="w-6/12"
        label="Email"
        :value="clientContact.email || '-'"
      />
      <DataWrapper
        :fontSize="14"
        class="w-6/12"
        label="No. Telepon"
        :value="formatPhoneNumber(clientContact.phone)"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import FormatPhoneNumber from "@/app/infrastructures/misc/common-library/FormatPhoneNumber";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import { DetailClientManagement, ClientDetailUpdateItem } from "@/domain/entities/ClientManagement";
import { convertPhoneNumber, formatDate } from "@/app/infrastructures/misc/Utils";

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
export default class DetailContactInformation extends Vue.with(Props) {
  get detailDataManagement() {
    return ClientManagementController.detailClientManagement;
  }

  get detailDataRegistration() {
    return ClientRegistrationController.clientRegistrationDetail;
  }

  get detailData() {
    if (this.isManagement) {
      return this.detailDataManagement;
    }

    return this.detailDataRegistration;
  }

  formatPhoneNumber(val: any) {
    return `+${convertPhoneNumber(val)}`;
  }

  get clientContact() {
    if (this.isManagement) {
      return {
        name: this.detailDataManagement.clientContactName,
        jobTitle: this.detailDataManagement.clientContactJobTitle,
        email: this.detailDataManagement.clientContactEmail,
        phone: this.detailDataManagement.clientContactPhone
      }
    }

    return {
      name: this.detailDataRegistration.clientContact.clientContactName,
      jobTitle: this.detailDataRegistration.clientContact.clientContactJobTitle,
      email: this.detailDataRegistration.clientContact.clientContactEmail,
      phone: this.detailDataRegistration.clientContact.clientContactPhone,
    }

  }

  get newestUpdated() {
    if (this.detailData.detailUpdate.newestUpdatedContactInfo.length) {
      return this.detailData.detailUpdate.newestUpdatedContactInfo[0]
    }

    return new ClientDetailUpdateItem({
      updatedByName: this.detailData.clientCreatedBy,
      updatedAt: formatDate(this.detailData.clientCreatedAt)
    })
  }
}
</script>
