<template>
  <section>
    <div class="px-3 py-5 rounded-xl border border-gray-lp-1300">
      <Title class="mb-4" :fontSize="20" label="Pengembalian Delivery Order" />
      <div class="w-3/12">
        <DataWrapper
          label="Tipe Pembayaran Delivery Order"
          :value="deliveryOrderPaymentType"
          asterisk
        >
          <CustomDropdown
            :selectedItem="modelValue"
            :options="dOOptions"
            @select="onSelectDO"
            placeholder="Pilih Tipe DO"
            class="w-full my-2"
          />
        </DataWrapper>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";

class Props {
  modelValue = prop<any>({
    required: true,
  });
}
@Options({
  emits: ["update:modelValue"],
})
export default class ClientBranchSection extends Vue.with(Props) {
  get deliveryOrderPaymentType() {
    return this.modelValue?.match(/free/g) ? "Gratis" : "Berbayar";
  }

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
    this.$emit("update:modelValue", option.value);
  }
}
</script>