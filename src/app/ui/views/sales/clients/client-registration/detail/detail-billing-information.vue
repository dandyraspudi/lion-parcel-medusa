<template>
  <Title label="Informasi Billing" />
  <div class="flex">
    <DataWrapper
      class="w-6/12"
      label="No. WhatsApp"
      :value="detailData.clientBilling.formattedWhatsappNumber"
    />
    <DataWrapper
      class="w-6/12 capitalize"
      label="Jadwal Penagihan"
      :value="detailData.clientBilling.billingSchedule"
    />
  </div>
  <DataWrapper
    class="w-7/12"
    label="Jangka Waktu Pembayaran"
    :value="`${detailData.clientBilling.timeRangePayment} Hari`"
  />
  <DataWrapper
    class="w-7/12"
    label="Email"
    :value="detailData.clientBilling.formattedEmail"
  />
  <div class="py-3">
    <div class="border-b-2" />
  </div>
  <Title label="Perjanjian Kerjasama" />
  <div class="flex">
    <DataWrapper
      class="w-6/12"
      label="Dimulai Dari"
      :value="detailData.clientBilling.formattedStartDate"
    />
    <DataWrapper
      class="w-6/12"
      label="Sampai"
      :value="detailData.clientBilling.formattedEndDate"
    />
  </div>
  <DataWrapper class="w-7/12" label="Berkas Lampiran">
    <div class="my-2">
      <DownloadAttachment
        v-if="detailData.clientBilling.attachmentUrl"
        :dash="false"
        :name="detailData.clientBilling.fileNameAttachment"
        :url="detailData.clientBilling.attachmentUrl"
        :maxLength="100"
      />
      <p v-else>-</p>
    </div>
  </DataWrapper>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { ClientRegistrationDetail } from "@/domain/entities/ClientRegistration";
class Props {
  detailData = prop<ClientRegistrationDetail>({
    required: true,
    default: new ClientRegistrationDetail()
  });
}
@Options({
  components: {
    Title
  }
})
export default class DetailBillingInformation extends Vue.with(Props) {}
</script>
