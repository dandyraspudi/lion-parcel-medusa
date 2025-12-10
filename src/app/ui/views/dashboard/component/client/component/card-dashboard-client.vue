<template>
  <div class="border border-gray-lp-1300 rounded-lg p-4 overflow-hidden">
    <div class="text-gray-lp-300 font-semibold text-16px">
      <div class="flex justify-between">
        <div class="flex flex-nowrap items-center">
          {{ title }}
          <TooltipV2 v-if="tooltipTitle" :description="tooltipTitle" />
        </div>
        <slot name="top-right" />
      </div>
    </div>
    <template v-if="loading">
      <Skeleton class="mt-2" height="20%" />
      <Skeleton class="mt-2" height="20%" />
      <Skeleton class="mt-2" height="20%" />
    </template>
    <template v-else>
      <slot />
    </template>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
class Props {
  title = prop<string>({
    default: "",
    type: String
  });
  tooltipTitle = prop<string>({
    default: "",
    type: String
  });
  loading = prop<boolean>({
    default: false,
    type: Boolean
  });
}
@Options({})
export default class CardDashboardClient extends Vue.with(Props) {}
</script>
