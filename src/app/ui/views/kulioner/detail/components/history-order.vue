<template>
  <Card rounded="2xl">
    <div class="p-4 flex flex-col gap-y-4">
      <Skeleton v-if="loading" height="1.25rem" width="20%" />
      <Title
        v-else
        label="Status Pesanan"
        fontColor="text-gray-lp-2300"
        :fontSize="18"
        bold="medium"
      />

      <div :class="`grid grid-cols-${steps.length}`">
        <!-- Loop each step -->
        <div
          v-for="(step, index) in steps"
          :key="index"
          class="flex flex-col items-center text-center flex-1"
        >
          <div class="flex items-center w-full">
            <!-- Left line (except first) -->
            <Skeleton
              v-if="loading && index"
              height="0.125rem"
              width="45%"
              class="mr-2"
            />
            <div
              v-else
              class="h-1px w-1/2 mr-2"
              :class="getLineClass(index, 'left')"
            />

            <!-- Icon -->
            <Skeleton v-if="loading" height="1.5rem" width="1.5rem" />
            <div
              v-else
              class="flex h-5 w-5 items-center justify-center rounded-full bg-white flex-shrink-0 border"
              :class="
                isCancelled(step)
                  ? 'border-red-lp-100 text-red-lp-100'
                  : index <= lastActiveIndex
                  ? 'border-green-lp-100 text-green-lp-100'
                  : 'border-gray-lp-600 text-gray-lp-600'
              "
              style="border-width: 1.5px;"
            >
              <Icons
                :name="isCancelled(step) ? 'close' : 'check'"
                class="w-3"
              />
            </div>

            <!-- Right line (except last) -->
            <Skeleton
              v-if="loading && index !== steps.length - 1"
              height="0.125rem"
              width="45%"
              class="ml-2"
            />
            <div
              v-else-if="!loading"
              class="h-1px w-1/2 ml-2"
              :class="getLineClass(index, 'right')"
            />
          </div>

          <!-- Label -->
          <div
            class="mt-3 px-2 text-sm font-medium w-full flex flex-col justify-center items-center"
            :class="{ 'gap-y-1': loading }"
          >
            <Skeleton v-if="loading" height="1rem" width="70%" />
            <p v-else class="text-black-lp-100">
              {{ step.label }}
            </p>

            <Skeleton v-if="loading" height="1rem" width="90%" />
            <p v-else-if="step.createdAt" class="text-sm text-gray-lp-2400">
              {{ formatDate(step.createdAt) }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </Card>
</template>

<script lang="ts">
import { formatDateTrackingHistory } from "@/app/infrastructures/misc/Utils";
import { KulionerHistory, KulionerOrder } from "@/domain/entities/Kulioner";
import { prop, Vue } from "vue-class-component";
import { ORDER_STATUS, ORDER_STATUS_DATA } from "../../utils";

class Props {
  detail = prop<KulionerOrder>({
    default: () => new KulionerOrder()
  });
  loading = prop<boolean>({
    default: true
  });
}
export default class HistoryOrder extends Vue.with(Props) {
  get steps(): KulionerHistory[] {
    if (this.loading) return Array(5).fill(new KulionerHistory());

    const { histories } = this.detail;

    const mappingData = Object.keys(ORDER_STATUS_DATA).map(
      (key) =>
        new KulionerHistory({
          ...histories.find((item) => item.status === key),
          status: key,
          label: ORDER_STATUS(key).label
        })
    );

    const hasCancelled = histories.some(this.isCancelled);

    return mappingData.filter((item) =>
      hasCancelled
        ? histories.some((h) => h.status === item.status)
        : !this.isCancelled(item)
    );
  }
  isLastIndex(index: number) {
    return index === this.steps.length - 1;
  }

  get lastActiveIndex(): number {
    return this.steps.filter((e) => e.createdAt).length - 1;
  }
  get cancelledIndex(): number {
    return this.steps.findIndex((e) => this.isCancelled(e));
  }

  formatDate(date: string) {
    return formatDateTrackingHistory(date, "");
  }

  isCancelled(step: KulionerHistory): boolean {
    return step.status?.toUpperCase() === "CNCWRF";
  }
  getLineClass(index: number, side: "left" | "right"): string {
    const isLeft = side === "left";

    if (isLeft && !index) return "bg-transparent";
    if (!isLeft && index === this.steps.length - 1) return "bg-transparent";

    const cancelIndex = isLeft ? this.cancelledIndex : this.cancelledIndex - 1;
    const activeIndex = isLeft
      ? this.lastActiveIndex
      : this.lastActiveIndex - 1;

    if (index === cancelIndex) return "bg-red-lp-100 text-red-lp-100";
    if (index <= activeIndex) return "bg-green-lp-100 text-green-lp-100";

    return "bg-gray-lp-600 text-gray-lp-600";
  }
}
</script>
