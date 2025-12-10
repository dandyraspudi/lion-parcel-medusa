<template>
  <Title label="Detail Induk Client" />
  <div class="flex">
    <DataWrapper
      class="w-6/12"
      label="Nama Induk Client"
      :value="detailData.clientParentName"
    />
    <DataWrapper
      class="w-6/12"
      label="Nama Partner POS"
      :value="detailData.clientPartnerName"
    />
  </div>
  <div class="flex">
    <DataWrapper
      class="w-6/12"
      label="Komisi POS"
      :value="`${detailData.clientPartnerCommissionAmount} %`"
    />
    <DataWrapper
      class="w-6/12 capitalize"
      label="Tipe Komisi"
      :value="
        detailData.clientPartnerQuantifierCommission ===
        'publish_rate_shipping_surcharge'
          ? 'Publish Rate + Shipping Surcharge'
          : startCase(
              detailData.clientPartnerQuantifierCommission.replace(/_/g, ' ')
            )
      "
    />
  </div>
  <div class="flex">
    <DataWrapper
      class="w-6/12"
      label="Pembilang Komisi"
      :value="
        detailData.clientPartnerNumeratorCommission === 'client-rate'
          ? 'Harga Client'
          : 'Harga Retail'
      "
    />
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import startCase from "lodash/startCase";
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
export default class DetailParentBranch extends Vue.with(Props) {
  startCase(str: string) {
    return startCase(str);
  }
}
</script>
