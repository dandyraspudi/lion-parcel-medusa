<template>
  <Card class="p-4">
    <Title label="Informasi Detail STT" />
    <div class="grid grid-cols-8 my-4 gap-y-5 gap-x-4">
      <DataWrapper class="col-span-2" label="No. STT" :value="data.daSttNo" />
      <DataWrapper
        class="col-span-2"
        label="Tipe Alamat"
        :value="addressType[data.daSttRecipientAddressType]"
      />
      <DataWrapper
        class="col-span-2"
        label="Waktu DEX"
        :value="formatDate(data.daDeliveryDexDateLocal)"
      />
      <DataWrapper
        class="col-span-2"
        label="Rute"
        :value="`${data.daOriginId} - ${data.daDestinationId}`"
      />
      <DataWrapper
        class="col-span-2"
        label="Jenis Pengiriman"
        :value="data.daProductType"
      />
      <DataWrapper
        class="col-span-2"
        label="Percobaan DEX "
        :value="data.daDeliveryDexAttempt"
      />
      <DataWrapper
        class="col-span-2"
        label="Batas SLA"
        :value="data.daSttSla"
      />
      <DataWrapper
        class="col-span-2"
        label="Sanggah Cutomer"
        :value="data.daDisputeCustomer"
      />
    </div>
  </Card>
</template>
<script lang="ts">
import { DexAssessmentData } from "@/domain/entities/DexAssessment";
import { Options, prop, Vue } from "vue-class-component";
import formatDateBasedTimezoneValue from "@/app/infrastructures/misc/common-library/FormatDateBasedTimezoneValue";

class Props {
  data = prop<any>({
    default: new DexAssessmentData()
  });
}
@Options({
  components: {}
})
export default class DetailSTTInformationSection extends Vue.with(Props) {
  formatDate(date: string): string {
    return formatDateBasedTimezoneValue(date, "HH:mm");
  }
  addressType: any = {
    home: "Rumah",
    office: "Kantor"
  };
}
</script>
