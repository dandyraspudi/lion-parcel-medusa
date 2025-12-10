<template>
  <div class="space-y-6">
    <Title label="Digunakan Untuk" />
    <div class="pl-5">
      <div v-for="(source, index) in detailData.programUsedFor" :key="index">
        <div class="mt-1 mb-5" v-if="source === 'shipment'">
          <div
            class="
            font-semibold 
            text-black-lp-300 text-12px 
            xxl:text-14px"
          >
            {{ startCase(source) }}
          </div>
          <div class="text-gray-lp-300 text-12px xxl:text-14px pt-1">
            {{ programPrefix }}
          </div>
        </div>
        <div
          v-else
          class="
            mt-1
            mb-5
            font-semibold
            text-black-lp-300 text-12px
            xxl:text-14px
          "
        >
          {{ startCase(source) }}
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import startCase from "lodash/startCase";

class Props {
  detailData = prop<any>({
    default: {},
    type: Object
  });
}

@Options({
  components: {
    Title
  }
})
export default class ProgressiveCommissionConfigurationAppliedFor extends Vue.with(
  Props
) {
  startCase(str: string) {
    return startCase(str);
  }

  get programPrefix() {
    return this.detailData.programPrefix.join(", ");
  }
}
</script>
