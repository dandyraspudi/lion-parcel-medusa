<template>
  <section>
    <CardTabDetail :tabs="tabModels" :title="title" @action="$emit('action')"  :detailClient="detailData">
      <template #klien>
        <DetailBranchClient :isManagement="isManagement" />
      </template>
      <template #pajak>
        <DetailTaxInfo :isManagement="isManagement" />
      </template>
      <template #kontak>
        <DetailContactInfo :isManagement="isManagement" />
      </template>
      <template #pembayaran>
        <Title label="Informasi Pembayaran" />
        <div class="text-gray-lp-800 text-10px italic mb-6">
          {{newestUpdatedPayment.updatedAt}}  oleh {{newestUpdatedPayment.updatedByName}}
        </div>
        <div class="flex">
          <DataWrapper
            :fontSize="14"
            class="w-1/2"
            label="Metode Pembayaran"
            :value="clientPaymentMethod"
          />
        </div>
      </template>
      <template #billing>
        <DetailBillingInfo :isManagement="isManagement" />
      </template>
      <template #perjanjian-kerjasama>
        <DetailCoopAgreement :isManagement="isManagement" />
      </template>
      <template #bank>
        <DetailBankInfo :isManagement="isManagement" />
      </template>
      <template #bank-settlement>
        <DetailBankSettlement :isManagement="isManagement" />
      </template>
    </CardTabDetail>
  </section>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import DetailBranchClient from "./detail-client-info/detail-branch.client.vue";
import DetailTaxInfo from "./detail-client-info/detail-tax-information.vue";
import DetailContactInfo from "./detail-client-info/detail-contact-information.vue";
import DetailBillingInfo from "./detail-client-info/detail-billing-info.vue";
import DetailCoopAgreement from "./detail-client-info/detail-coop-agreement.vue";
import DetailBankInfo from "./detail-client-info/detail-bank-info.vue";
import DetailBankSettlement from "./detail-client-info/detail-bank-settlement.vue";
import CardTabDetail from "../../card-tab-detail.vue";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import { ClientDetailUpdateItem } from '@/domain/entities/ClientManagement';
import { formatDate } from '@/app/infrastructures/misc/Utils';

class Props {
  title = prop<string>({
    default: "Detail",
    required: true,
    type: String
  });
  isManagement = prop<boolean>({
    default: false,
    required: false,
    type: Boolean
  });
  detailData = prop<any>({
    default: "",
    type: Object
  })
}

@Options({
  emits: ["action"],
  components: {
    DetailBranchClient,
    DetailTaxInfo,
    DetailContactInfo,
    DetailBillingInfo,
    DetailCoopAgreement,
    DetailBankInfo,
    DetailBankSettlement,
    CardTabDetail
  }
})
export default class ClientDetailCard extends Vue.with(Props) {
  tabModels = [
    { slotName: "klien", name: "Klien" },
    { slotName: "pajak", name: "Pajak" },
    { slotName: "kontak", name: "Kontak" },
    { slotName: "pembayaran", name: "Pembayaran" },
    { slotName: "billing", name: "Billing" },
    {
      slotName: "perjanjian-kerjasama",
      name: "Perjanjian kerjasama"
    },
    { slotName: "bank", name: "Bank" },
    { slotName: "bank-settlement", name: "Bank settlement" }
  ];

  get clientPaymentMethod() {
    if (this.isManagement) {
      return ClientManagementController.detailClientManagement
        .clientPaymentMethod.name;
    } else {
      return ClientRegistrationController.clientRegistrationDetail
        .clientPaymentMethod.name;
    }
  }

  get detailData() {
    if (this.isManagement) {
      return ClientManagementController.detailClientManagement;
    }

    return ClientRegistrationController.clientRegistrationDetail;
  }

  get newestUpdatedPayment() {
    if (this.detailData.detailUpdate.newestUpdatedPayment.length) {
      return this.detailData.detailUpdate.newestUpdatedPayment[0]
    }

    return new ClientDetailUpdateItem({
      updatedByName: this.detailData.clientCreatedBy,
      updatedAt: formatDate(this.detailData.clientCreatedAt)
    })
  }
}
</script>
