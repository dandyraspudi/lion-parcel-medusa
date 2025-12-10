<template>
  <Title label="Informasi Bank Settlement" />
  <div class="flex">
    <DataWrapper
      class="w-6/12"
      label="Nama Rekening"
      :value="detailData.bankSettlement.accountName"
    />
    <DataWrapper
      class="w-6/12 capitalize"
      label="Nama Bank"
      :value="detailData.bankSettlement.bankName"
    />
  </div>
  <DataWrapper
    class="w-7/12"
    label="Nomor Rekening Virtual Account"
    :value="detailData.bankSettlement.accountNo"
  />
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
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
export default class DetailBankSettlementInformation extends Vue.with(Props) {}
</script>
