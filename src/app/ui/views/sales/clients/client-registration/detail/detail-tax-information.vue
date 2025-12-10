<template>
  <Title label="Informasi Pajak" />
  <div class="flex">
    <DataWrapper
      class="w-6/12"
      label="No. NIK"
      :value="detailData.clientTax.NIK"
    />
    <DataWrapper
      class="w-6/12"
      label="Nama NIK"
      :value="detailData.clientTax.NIKName"
    />
  </div>
  <DataWrapper
    class="w-7/12"
    label="Alamat"
    :value="detailData.clientTax.NIKAddress"
  />
  <div class="flex">
    <DataWrapper
      class="w-6/12"
      label="No. Registrasi Pajak (NPWP)"
      :value="detailData.clientTax.taxNumber"
    />
    <DataWrapper
      class="w-6/12"
      label="Nama Wajib Pajak"
      :value="detailData.clientTax.taxPayerName"
    />
  </div>
  <DataWrapper
    class="w-7/12"
    label="Alamat Wajib Pajak"
    :value="detailData.clientTax.taxPayerAddress"
  />
  <DataWrapper
    class="w-7/12"
    label="Kode Transaksi"
    :value="detailData.clientTax.transactionCode"
  />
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
export default class DetailTaxInformation extends Vue.with(Props) {}
</script>
