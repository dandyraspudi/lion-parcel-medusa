<template>
  <DataWrapper
    class="w-10/12"
    label="Tipe Client"
    :value="detailData.clientType"
  />
  <div class="flex">
    <DataWrapper class="w-6/12" label="ID Client" :value="idClient" />
    <DataWrapper
      class="w-6/12"
      label="Kode Client"
      :value="detailData.clientCode"
    />
  </div>
  <div class="flex">
    <DataWrapper
      class="w-6/12"
      label="Nama Cabang Client"
      :value="detailData.clientName"
    />
  </div>
  <DataWrapper
    class="w-10/12"
    label="Alamat"
    :value="detailData.clientAddress"
  />
  <DataWrapper
    class="w-7/12"
    label="Kecamatan, Kota"
    :value="detailData.clientDistrict?.name"
  />
  <div class="flex">
    <DataWrapper class="w-6/12" label="Email" :value="detailData.clientEmail" />
    <DataWrapper
      class="w-6/12"
      label="No. Telepon"
      :value="formatPhoneNumber(detailData.clientPhone)"
    />
  </div>
  <DataWrapper
    label="No. Registrasi Pajak (NPWP)"
    :value="detailData.clientTaxNumber"
  />
  <div class="flex">
    <DataWrapper
      class="w-6/12"
      label="COD"
      :value="detailData.clientIsCod ? 'Ya' : 'Tidak'"
    />
    <DataWrapper
      class="w-6/12"
      label="Delivery Order"
      :value="detailData.clientIsDo ? 'Ya' : 'Tidak'"
    />
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { DetailClientManagement } from "@/domain/entities/ClientManagement";
import FormatPhoneNumber from "@/app/infrastructures/misc/common-library/FormatPhoneNumber";
class Props {
  detailData = prop<DetailClientManagement>({
    required: true,
    default: new DetailClientManagement()
  });
}
@Options({
  components: {
    Title
  }
})
export default class DetailBranchClient extends Vue.with(Props) {
  get idClient() {
    return String(this.detailData.id);
  }

  formatPhoneNumber(val: any) {
    return FormatPhoneNumber(val);
  }
}
</script>
