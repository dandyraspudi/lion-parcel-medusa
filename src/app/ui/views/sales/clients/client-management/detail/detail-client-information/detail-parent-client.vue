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
      class="w-full"
      label="Kode Client Elexys"
      :value="detailData.clientElexysCode"
    />
  </div>
  <div class="flex">
    <DataWrapper
      class="w-6/12"
      label="Nama Induk Client"
      :value="detailData.clientName"
    />
    <DataWrapper
      class="w-6/12"
      label="Kategori Client"
      :value="detailData.clientCategory"
    />
  </div>
  <DataWrapper
    class="w-7/12 capitalize"
    label="Company Size"
    :value="detailData.clientCompanySize"
  />
  <DataWrapper
    class="w-7/12"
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
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import formatPhoneNumber from "@/app/infrastructures/misc/common-library/FormatPhoneNumber";
import { DetailClientManagement } from "@/domain/entities/ClientManagement";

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
export default class DetailParentClient extends Vue.with(Props) {
  get idClient() {
    return String(this.detailData.id);
  }
  formatPhoneNumber(value: string) {
    return formatPhoneNumber(value);
  }
}
</script>
