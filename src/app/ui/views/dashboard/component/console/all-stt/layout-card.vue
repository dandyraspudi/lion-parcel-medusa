<template>
  <div class="grid grid-cols-4 border rounded-lg">
    <div
      v-if="data.length"
      class="flex flex-col p-4 row-span-2 space-y-2 border-r"
    >
      <div
        :class="
          `${
            sttData(true).totalStt ? styles.backgroundColor : 'bg-gray-lp-700'
          } rounded-md p-3 flex max-w-max mb-2`
        "
      >
        <Icons
          :name="sttData(true).icon"
          :class="
            `${
              sttData(true).totalStt ? styles.iconColor : 'text-gray-lp-600'
            } h-5`
          "
        />
      </div>
      <TooltipV2
        :text="sttData(true).title"
        :description="sttData(true).description"
      />
      <div v-if="sttData(true).loading" class="flex justify-start max-w-max">
        <Spinner class="loader" style="height: 30px;" color="#EBECF0" />
      </div>
      <p v-else class="font-semibold text-24px text-black-lp-300">
        {{ formatDecimal(sttData(true).totalStt) }}
      </p>
    </div>
    <div v-if="data.length" class="grid grid-cols-3 col-span-3 ml-4">
      <template v-for="(e, i) in sttData(false)" :key="i">
        <div
          :class="
            `p-4 flex flex-row space-x-3 w-full
             ${i < (data.length > 7 ? 6 : 3) ? 'border-b' : ''} ${
              i % 3 === 2 ? '' : 'border-r'
            }`
          "
        >
          <div
            v-if="e.error && !e.loading"
            class="flex flex-row justify-between space-x-3 items-center"
          >
            <div class="text-red-lp-100 text-14px">
              Gagal Menampilkan Data {{ e.title }}
            </div>
            <LpButton
              iconV2
              iconLeft="reload"
              :textSize="12"
              textColor="red-lp-100"
              color="red-lp-100"
              outline
              small
              @click="() => fetchConsoleData(e)"
            />
          </div>
          <template v-else>
            <div class="h-full items-center flex">
              <div
                :class="
                  `${
                    e.totalStt ? styles.backgroundColor : 'bg-gray-lp-700'
                  } rounded-md p-3 flex max-w-max`
                "
              >
                <Icons
                  :name="e.icon"
                  :class="
                    `${e.totalStt ? styles.iconColor : 'text-gray-lp-600'} h-5`
                  "
                />
              </div>
            </div>
            <div class="flex flex-col justify-start w-full space-y-1">
              <TooltipV2 :text="e.title" :description="e.description" />
              <div v-if="e.loading" class="flex justify-start max-w-max">
                <Spinner class="loader" style="height: 30px;" color="#EBECF0" />
              </div>
              <p v-else class="font-semibold text-20px text-black-lp-300">
                {{ formatDecimal(e.totalStt) }}
              </p>
            </div>
            <div class="h-full w-full max-w-max flex justify-end">
              <TooltipV2 icon="ellipsis" width="180" :disabled="!e.totalStt">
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
                      @click="toDetail(e, tooltip)"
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
                      @click="toDownload(e, tooltip)"
                    />
                  </div>
                </template>
              </TooltipV2>
            </div>
          </template>
        </div>
      </template>
    </div>
  </div>
</template>

<script lang="ts">
import { prop, Vue } from "vue-class-component";
import {
  formatDecimal,
  formatPriceWithoutCurrency
} from "@/app/infrastructures/misc/Utils";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import { DashboardConsoleRequest } from "@/data/payload/api/DashboardRequests";
import { DashboardData } from "@/domain/entities/Dashboard";

class Props {
  data = prop<Array<any>>({
    default: [],
    type: Array
  });
  active = prop<boolean>({
    default: false,
    type: Boolean
  });
  backgroundColor = prop<string>({
    default: "",
    type: String
  });
  iconColor = prop<string>({
    default: "",
    type: String
  });
}
export default class LayoutCard extends Vue.with(Props) {
  sttData(isFirst: boolean) {
    if (isFirst) return this.data[0];
    else return this.data.slice(1);
  }
  fetchConsoleData(data: DashboardData) {
    DashboardController.getDashboardConsoleData(
      new DashboardConsoleRequest({
        type: data?.type,
        lastStatus: data?.status,
        attempt: 2
      })
    );
  }
  formatDecimal(value: number) {
    return formatDecimal(formatPriceWithoutCurrency(value));
  }
  toDetail(cardData: any, tooltip: any) {
    tooltip?.hide();
    DashboardController.onToDetail(cardData);
  }
  toDownload(cardData: any, tooltip: any) {
    tooltip?.hide();
    DashboardController.onDownloadXlsx(cardData);
  }
  get styles() {
    return {
      backgroundColor: this.backgroundColor.includes("bg")
        ? this.backgroundColor
        : `bg-${this.backgroundColor}`,
      iconColor: this.iconColor.includes("text")
        ? this.iconColor
        : `text-${this.iconColor}`
    };
  }
}
</script>
