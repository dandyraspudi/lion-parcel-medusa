<template>
  <div class="space-y-3">
    <div class="rounded-md p-2 flex max-w-max" :class="`bg-${backgroundColor}`">
      <Icons :name="iconName" class="h-5" :class="`text-${iconColor}`" />
    </div>
    <div class="text-gray-lp-300 text-14px">
      <div class="flex flex-nowrap">
        {{ statusName }}
        <TooltipV2 :description="toolTipDescription" />
      </div>
      {{ statusSubName }}
    </div>
    <template v-if="!loading">
      <template v-if="!swapDisplay">
        <div class="flex items-end flex-nowrap gap-x-2">
          <div style="font-size: 18px" class="font-semibold text-gray-lp-300">
            {{ sttDisplay }} STT
          </div>
          <div class="text-12px text-red-lp-100">
            ({{ percentageSttDisplay }}%)
          </div>
        </div>
        <div
          v-if="totalAmountSttDisplay"
          class="text-14px font-semibold text-green-lp-400"
        >
          {{ totalAmountSttDisplay }}
        </div>
      </template>
      <div v-else-if="detail.length" class="grid grid-cols-2 gap-2">
        <div
          v-for="item in detail"
          :key="item.statusName"
          class="flex flex-col"
        >
          <div class="text-gray-lp-300 text-14px font-semibold">
            {{ item.statusName }}
          </div>
          <div
            v-if="item.totalAmountSttDisplay"
            class="text-18px font-semibold text-green-lp-400"
          >
            {{ item.totalAmountSttDisplay }}
          </div>
          <div class="flex items-end flex-nowrap gap-x-2">
            <div
              :class="
                `${item.totalAmountSttDisplay ? 'text-12px' : 'text-18px'}`
              "
              class="font-semibold text-gray-lp-300"
            >
              {{ item.sttDisplay }} STT
            </div>
            <div class="text-12px text-red-lp-100">
              ({{ item.percentageSttDisplay }}%)
            </div>
          </div>
        </div>
      </div>
      <template v-else>
        <div
          v-if="totalAmountSttDisplay"
          class="text-18px font-semibold text-green-lp-400"
        >
          {{ totalAmountSttDisplay }}
        </div>
        <div class="flex items-end flex-nowrap gap-x-2">
          <div
            :class="`${totalAmountSttDisplay ? 'text-12px' : 'text-18px'}`"
            class="font-semibold text-gray-lp-300"
          >
            {{ sttDisplay }} STT
          </div>
          <div class="text-12px text-red-lp-100">
            ({{ percentageSttDisplay }}%)
          </div>
        </div>
      </template>
    </template>
    <template v-else>
      <skeleton height="1rem" />
      <skeleton height="1rem" />
    </template>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Skeleton from "@/app/ui/components/skeleton/index.vue";

class Props {
  statusName = prop<string>({
    default: "",
    type: String
  });
  statusSubName = prop<string>({
    default: "",
    type: String
  });
  toolTipDescription = prop<string>({
    default: "",
    type: String
  });
  sttDisplay = prop<string>({
    default: "",
    type: String
  });
  percentageSttDisplay = prop<string>({
    default: "",
    type: String
  });
  totalAmountSttDisplay = prop<string>({
    default: "",
    type: String
  });
  backgroundColor = prop<string>({
    default: "",
    type: String
  });
  iconName = prop<string>({
    default: "",
    type: String
  });
  iconColor = prop<string>({
    default: "",
    type: String
  });
  swapDisplay = prop<boolean>({
    default: false,
    type: Boolean
  });
  loading = prop<boolean>({
    default: false,
    type: Boolean
  });
  detail = prop<any[]>({
    default: [],
    type: Array
  });
}
@Options({
  components: {
    Skeleton
  }
})
export default class DetailStatusSection extends Vue.with(Props) {}
</script>
