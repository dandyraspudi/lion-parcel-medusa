<template>
  <div class="space-y-6">
    <Title label="Kalkulasi Perhitungan" />
    <div class="pl-5">
      <div class="mt-1 mb-5">
        <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
          Paremeter Perhitungan
        </div>
        <div class="text-gray-lp-300 text-12px xxl:text-14px pt-1">
          {{ parameterCalculation }}
        </div>
      </div>
    </div>
    <div class="pr-6">
      <hr />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import startCase from "lodash/startCase";

class Props {
  detailData = prop<any>({
    default: [],
    type: Array
  });
}

@Options({
  components: {
    Title
  }
})
export default class ProgressiveCommissionConfigurationCalculation extends Vue.with(
  Props
) {
  get parameterCalculation() {
    const items = this.detailData.parameterCalculation?.map((item: string) => {
      return startCase(item);
    });

    return items?.join(", ");
  }
}
</script>
