<template>
  <section>
    <div
      class="relative flex flex-col gap-x-3 px-3 py-5 rounded-xl border border-gray-lp-1300"
    >
      <div class="flex flex-row gap-x-3">
        <div class="flex-1">
        <Title :fontSize="20" label="Layanan pengiriman " />
        <p class="text-gray-lp-500 text-sm">
          Setiap barang yang dibooking oleh klien akan menyesuaikan dengan
          layanan yang telah dipilih.
        </p>
      </div>
      <div
        class="flex-1 px-3 py-5 rounded-xl border border-gray-lp-1300 content-center"
      >
        <CheckboxV2
          label="Cash on Delivery"
          :textSize="14"
          keyName="cod"
          :key="modelValue.isCod"
          :value="modelValue.isCod"
          @update:value="onCodCheckChange"
        />
      </div>
      <div
        class="flex-1 px-3 py-5 rounded-xl border border-gray-lp-1300 font-semibold content-center"
      >
        <CheckboxV2
          label="Delivery Order"
          :textSize="14"
          @click="onClickDO"
          :key="modelValue.isDo"
          keyName="do"
          :value="modelValue.isDo"
          @update:value="onDoCheckChange"
        />
      </div>
      </div>
      <div v-if="modelValue.isCod">
        <CodType v-model="modelValue" v-model:error="error"></CodType>
      </div>
    </div>
  </section>
</template>
<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import CodType from "./cod-type.vue";

class Props {
  modelValue = prop<any>({
    required: true
  });
  error = prop<any>({
    required: true
  });
}

@Options({
  emits:["onCheckDO", "onCheckCOD"],
  components: {
    CodType: CodType,
  },
})
export default class DeliveryService extends Vue.with(Props) {
  onCodCheckChange(value: any) {
    this.modelValue.isCod = value;
    this.$emit("onCheckCOD");
  }

  onClickDO() {
    this.$emit("onCheckDO");
  }

  onDoCheckChange(value: any) {
    this.modelValue.isDo = value;
  }
}
</script>
    