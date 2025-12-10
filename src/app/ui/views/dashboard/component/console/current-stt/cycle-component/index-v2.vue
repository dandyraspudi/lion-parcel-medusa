<template>
  <div class="w-full flex flex-row">
    <div
      class="px-6 py-3 flex flex-col h-full justify-center text-center space-y-2"
    >
      <TooltipV2
        :text="data.title"
        :fontSize="16"
        fontWeight="bold"
        :description="data.description"
        class="whitespace-nowrap"
      />
      <div v-if="!loading && isShowTotal" class="text-black-lp-300 text-12px">
        <p>Total :</p>
        <p class="font-semibold">
          {{ formatPriceWithoutCurrency(data.totalStt) }} STT
        </p>
      </div>
      <div class="flex justify-center">
        <Icons
          :name="data.icon"
          class="text-aqua-lp-300 h-16"
          :status="data.iconStatus"
        />
      </div>
      <div v-if="loading" class="w-full flex justify-center">
        <Spinner class="loader" style="height: 45px;" color="#EBECF0" />
      </div>
    </div>
    <div
      class="flex flex-col rounded-lg w-full rounded-tr-lg border border-aqua-lp-400
      "
    >
      <template v-for="(item, index) of data.sttData" :key="index">
        <Card
          :loading="loading"
          :title="item.title"
          border-color="border-aqua-lp-400"
          :totalStt="item.totalStt"
          :startDate="item.start"
          :endDate="item.end"
          :data="item"
          :border="`${index !== 0 ? 'border-t' : ''}`"
          :rounded="
            `${index === 0 ? 'rounded-t-xl' : ''} ${
              index === data.length - 1 ? 'rounded-b-lg' : ''
            }`
          "
          :styleTimer="`${index === 0 ? 'rounded-tr-lg' : ''}`"
        />
      </template>
    </div>
  </div>
</template>

<script lang="ts">
import { formatPriceWithoutCurrency } from "@/app/infrastructures/misc/Utils";
import { Options, prop, Vue } from "vue-class-component";
import Card from "../../card/index.vue";

class Props {
  data = prop<object>({
    default: null,
    type: Object
  });
  loading = prop<boolean>({
    default: false,
    type: Boolean
  });
  isShowTotal = prop<boolean>({
    default: true,
    type: Boolean
  });
  backgroundColor = prop<string>({
    default: "",
    type: String
  });
}
@Options({ components: { Card } })
export default class IndexV2 extends Vue.with(Props) {
  formatPriceWithoutCurrency(value: number) {
    return formatPriceWithoutCurrency(value);
  }
}
</script>
