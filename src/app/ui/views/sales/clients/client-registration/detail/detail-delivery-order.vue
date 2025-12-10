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
import { ClientRegistrationDetail } from "@/domain/entities/ClientRegistration";

class Props {
  detailData = prop<ClientRegistrationDetail>({
    required: true,
    default: new ClientRegistrationDetail()
  });
  isForm = prop<boolean>({
    default: false,
    type: Boolean
  });
}
@Options({
  components: {
    Title
  }
})
export default class DetailDeliveryOrder extends Vue.with(Props) {
  get deliveryOrderPaymentType() {
    return this.detailData.clientBranchDoPaymentType?.match(/free/g)
      ? "Gratis"
      : "Berbayar";
  }

  dOOptions = [
    {
      name: "Gratis",
      value: "free"
    },
    {
      name: "Berbayar",
      value: "paid"
    }
  ];
  onSelectDO(option: any) {
    this.detailData.clientBranchDoPaymentType = option.value;
  }
}
</script>
