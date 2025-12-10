<template>
  <section>
    <Title class="mb-4" label="Informasi pembayaran" :fontSize="20" />
    <div class="flex flex-row gap-4">
      <DataWrapper
        label="Metode Pembayaran"
        asterisk
        :fontSize="14"
        style="flex: 1;"
      >
        <CustomDropdown
          class="mt-2"
          placeholder="Pilih metode pembayaran"
          customValueStyle="text-sm"
          customOptionStyle="text-sm"
          :selectedItem="formModel.paymentMethod"
          :options="paymentMethodList"
          v-model="formModel.paymentMethod"
        />
      </DataWrapper>
      <div style="flex: 1;" />
      <div style="flex: 1;" />
    </div>
  </section>
</template>
<script lang="ts">
import { OptionsClass } from "@/domain/entities/MainApp";
import { prop, Vue } from "vue-class-component";

export type PaymentInformationSectionProp = {
  paymentMethod: OptionsClass;
};

class Props {
  modelValue = prop<PaymentInformationSectionProp>({
    default: {
      paymentMethod: new OptionsClass()
    },
    required: true,
    type: Object
  });
}

export default class PaymentInformationSection extends Vue.with(Props) {
  paymentMethodList = [
    {
      name: "Invoice",
      value: "invoice"
    },
    {
      name: "Split Bill",
      value: "split_bill"
    }
  ];

  get formModel() {
    return this.modelValue;
  }

  set formModel(val) {
    this.$emit("update:modelValue", val);
  }
}
</script>
