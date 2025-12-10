<template>
  <section v-if="isLoadingCycles" class="h-full">
    <div
      class="px-5 w-full border-b border-t border-gray-lp-2100 pb-2"
      style="padding-top: 8px; margin-top: 6px; height: 36px;"
    >
      <h1
        class="text-xl font-semibold text-gray-lp-300 align-middle"
        style="line-height: 100%;"
      >
        <Skeleton width="250px" height="24px" />
      </h1>
    </div>
    <div
      class="px-5 w-full border-b border-t border-gray-lp-2100"
      style="padding-top: 8px;"
    >
      <div
        class="flex flex-row items-center font-semibold gap-6 text-gray-lp-600"
        ref="tab-link-container"
      >
        <div class="flex flex-row gap-6 py-2">
          <Skeleton v-for="i in 8" :key="i" width="143px" height="32px" />
        </div>
      </div>
    </div>
  </section>
  <section v-else-if="cycles.length" class="h-full flex flex-col">
    <div
      class="px-5 w-full border-b border-t border-gray-lp-2100 pb-2"
      style="padding-top: 8px; margin-top: 6px; height: 36px;"
    >
      <h1
        class="text-xl font-semibold text-gray-lp-300 align-middle"
        style="line-height: 100%;"
      >
        Daftar pesanan merchant
      </h1>
    </div>
    <div
      class="px-5 w-full border-b border-t border-gray-lp-2100"
      style="padding-top: 8px;"
    >
      <div
        class="flex flex-row items-center font-semibold gap-6 text-gray-lp-600"
        ref="tab-link-container"
      >
        <router-link
          v-for="cycle in cycles"
          :key="cycle.id"
          :to="{
            name: 'kulioner-merchant-tab-cycle',
            params: { id: cycle.id }
          }"
          v-slot="{
            isActive
          }"
        >
          <button
            class="font-semibold py-2 px-4"
            :class="[
              {
                'text-red-lp-100 border-b-2 border-red-lp-100': isActive
              },
              {
                'text-gray-lp-600 border-b-2 border-transparent hover:text-gray-lp-300': !isActive
              }
            ]"
          >
            {{ cycle.name }}
          </button>
        </router-link>
      </div>
    </div>
    <div class="flex-1 min-h-0 overflow-hidden">
      <router-view :key="$route.params.id" />
    </div>
  </section>
  <section v-else class="h-full flex flex-col">
    <div
      class="px-5 w-full border-b border-t border-gray-lp-2100 pb-2"
      style="padding-top: 8px; margin-top: 6px; height: 36px;"
    >
      <h1
        class="text-xl font-semibold text-gray-lp-300 align-middle"
        style="line-height: 100%;"
      >
        Daftar pesanan merchant
      </h1>
    </div>
    <div 
      class="bg-gray-lp-1000 p-2.5 h-full"
    >
      <EmptyState
        class="bg-white h-full rounded-xl"
        icon="noData_empty"
        customHeaderMessage="Belum ada pesanan"
        customMessage="Jika sudah ada pesanan, maka akan muncul di sini secara otomatis."
      />
    </div>
  </section>
</template>
<script lang="ts">
import { KulionerController } from "@/app/ui/controllers/KulionerController";
import { Options, Vue } from "vue-class-component";

@Options({
  watch: {
    "$route.name": {
      handler(routeName: string) {
        if (routeName === "kulioner-merchant" || !this.cycles.length) {
          this.getCycleList();
        }
      },
      immediate: true
    }
  }
})
export default class MerchantView extends Vue {
  cycles: any[] = [];
  isLoadingCycles = true;

  get cycleTriggers() {
    return {
      routerName: this.$route.name,
      cycles: this.cycles
    };
  }

  async getCycleList() {
    try {
      this.isLoadingCycles = true;
      const resp = await KulionerController.getCycleList();
      this.cycles = resp.map((cycle, index) => {
        const hour = cycle.cutOffTime.split(":")[0];
        const minute = cycle.cutOffTime.split(":")[1];
        const second = cycle.cutOffTime.split(":")[2] || "00";

        const time = new Date(
          new Date().setHours(Number(hour), Number(minute), Number(second), 0)
        );
        return {
          ...cycle,
          name: `Cycle ${index + 1} - ${this.$moment(time).format("HH:mm")}`,
          id: cycle.cutOffTime,
          ids: cycle.id.join(","),
          time: time
        };
      });
      let currentCycleId = this.cycles[0].id
      
      if (this.cycles.length > 1) {
        // match current time with cycle time
        const now = new Date();
        const currentCycle = this.cycles.find(cycle => cycle.time >= now);
        if (currentCycle) {
          currentCycleId = currentCycle.id;
        }
      }
      this.$router.replace({
        name: "kulioner-merchant-tab-cycle",
        params: { id: currentCycleId },
      });
    } catch (error) {
      console.error("Error fetching cycle list:", error);
    } finally {
      this.isLoadingCycles = false;
    }
  }
}
</script>
