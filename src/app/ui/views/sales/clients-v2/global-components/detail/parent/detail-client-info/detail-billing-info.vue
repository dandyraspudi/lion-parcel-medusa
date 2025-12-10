<template>
  <Title label="Informasi billing" />
  <div class="text-gray-lp-800 text-10px italic mb-6">{{newestUpdated.updatedAt}}  oleh {{newestUpdated.updatedByName}}</div>
  <div class="flex flex-col gap-6">
    <div class="flex">
      <DataWrapper
        :fontSize="14"
        class="w-6/12"
        label="No. WhatsApp"
        :value="detailData.clientBilling.formattedWhatsappNumber"
      />
      <DataWrapper
        :fontSize="14"
        class="w-6/12 capitalize"
        label="Jadwal Penagihan"
        :value="detailData.clientBilling.billingSchedule"
      />
    </div>
    <div class="flex">
      <DataWrapper
        :fontSize="14"
        class="w-7/12"
        label="Jangka Waktu Pembayaran"
        :value="`${detailData.clientBilling.timeRangePayment} Hari`"
      />
      <DataWrapper
        :fontSize="14"
        class="w-7/12"
        label="Email"
        :value="detailData.clientBilling.formattedEmail"
      />
    </div>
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
  get detailData() {
    if (this.isManagement) {
      return ClientManagementController.detailClientManagement;
    }

    return ClientRegistrationController.clientRegistrationDetail;
  }

  get newestUpdated() {
    if (this.detailData.detailUpdate.newestUpdatedBillingInfo.length) {
      return this.detailData.detailUpdate.newestUpdatedBillingInfo[0]
    }

    return new ClientDetailUpdateItem({
      updatedByName: this.detailData.clientCreatedBy,
      updatedAt: formatDate(this.detailData.clientCreatedAt)
    })
  }
}
</script>
