<template>
  <TooltipV2 icon="ellipsis" width="180" :disabled="disabled">
    <template #default="tooltip">
      <div class="flex flex-col justify-start space-y-1">
        <LpButton
          title="View Detail"
          iconV2
          iconLeft="file-chart"
          textColor="black-lp-300"
          :textSize="14"
          flat
          dense
          @click="toDetail(data, tooltip)"
        />
        <hr class="bg-gray-lp-600" />
        <LpButton
          title="Download .xlsx"
          iconV2
          iconLeft="file-download"
          textColor="black-lp-300"
          :textSize="14"
          flat
          dense
          @click="toDownload(data, tooltip)"
        />
      </div>
    </template>
  </TooltipV2>
</template>

<script lang="ts">
import { GTMDashboardEvent } from "@/app/infrastructures/misc/gtm-event/custom-events/dashboard-events";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import { prop, Vue } from "vue-class-component";

class Props {
  data = prop<any>({
    default: {},
    type: Object
  });
  disabled = prop<boolean>({
    default: false,
    type: Boolean
  });
}
export default class DashboardOptions extends Vue.with(Props) {
  toDetail(cardData: any, tooltip: any) {
    GTMDashboardEvent(cardData?.gtmEventName, undefined, ["timestamp"]);
    tooltip?.hide();
    DashboardController.onToDetail(cardData);
  }
  toDownload(cardData: any, tooltip: any) {
    tooltip?.hide();
    DashboardController.onDownloadXlsx(cardData);
  }
}
</script>
