<template>
  <Title label="Pengembalian Delivery Order" />
  <div class="w-10/12 grid grid-cols-2 gap-6">
    <DataWrapper
      label="Tipe Pembayaran Delivery Order"
      :value="deliveryOrderPaymentType"
      :asterisk="isForm"
    >
      <CustomDropdown
        v-if="isForm"
        :selectedItem="detailData.clientBranchDoPaymentType"
        :options="dOOptions"
        @select="onSelectDO"
        placeholder="Pilih Tipe DO"
        class="w-full my-2"
      />
    </DataWrapper>
  </div>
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
  isForm = prop<boolean>({
    default: false,
    type: Boolean
  })
}
@Options({
  components: {
    Title
  }
})
export default class DetailDeliveryOrder extends Vue.with(Props) {
  get deliveryOrderPaymentType() {
    return new RegExp(/free/).exec(this.detailData.clientBranchDoPaymentType)
      ? "Gratis"
      : "Berbayar";
  }

  // delivery order
  dOOptions = [
    {
      name: "Gratis",
      value: "free",
    },
    {
      name: "Berbayar",
      value: "paid",
    },
  ];
  onSelectDO(option: any) {
    this.detailData.clientBranchDoPaymentType = option.value;
  }
}
</script>
