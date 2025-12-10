<template>
  <div :class="`grid grid-cols-${column} gap-6 mt-4`">
    <template v-for="(item, index) in dashboardDeliveryData" :key="index">
      <Card
        :title="item.title"
        :tooltipDescription="item.description"
        :iconRight="item.icon"
        isTooltip
        :isArrowRight="(index + 1) % column !== 0"
      >
        <div class="font-semibold text-24px text-black-lp-300">
          {{ item.totalStt }}
        </div>
        <div class="font-normal text-12px xxl:text-14px text-gray-lp-600">
          30 hari terakhir
        </div>
      </Card>
    </template>
  </div>
</template>

<script lang="ts">
import { AccountController } from "@/app/ui/controllers/AccountController";
import { Vue, Options, prop } from "vue-class-component";
import Card from "./card.vue";

class Props {
  column = prop<number>({
    default: 3,
    type: Number
  });
}
@Options({
  components: {
    Card
  }
})
export default class Dashboard extends Vue.with(Props) {
  get dashboardDeliveryData() {
    return AccountController.dashboardDeliveryData;
  }
}
</script>
