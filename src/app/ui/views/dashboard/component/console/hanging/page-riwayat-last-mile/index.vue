<template>
  <div id="hub-tab-container-last-mile" class="w-full h-full">
    <div class="w-full">
      <div class="w-full border-t border-gray-lp-400" :class="isSidebarAndBreadcrumbV2 ? '' : 'mt-3'" />
      <div class="px-6 py-3 flex items-center">
        <img
          src="@/app/ui/assets/svg/arrow-left.svg"
          @click="$router.push({ path: '/dashboard', query: { activeMenu: 'hanging-last-mile' }})"
          class="w-5 mr-3 cursor-pointer"
          alt="back"
        />
        <h1 class="text-xl text-black-lp-300 font-semibold">
          Riwayat Hanging Last Mile
        </h1>
      </div>
      <div
        class="px-5 w-full border-b border-t border-gray-lp-2100 pb-2"
        style="padding-top: 8px; height: 36px;"
      >
        <div
          class="flex flex-row items-center font-semibold gap-6  text-gray-lp-600"
          ref="tab-link-container"
        >
          <template v-for="tab of tabs">
            <router-link
              v-if="tab.permission"
              :key="tab.name"
              :to="tab.path"
              class="px-4 h-5"
              :ref="tab.refName"
              exactActiveClass="text-red-lp-100"
              activeClass="text-red-lp-100"
              style="line-height: 100%;"
            >
              {{ tab.name }}
            </router-link>
          </template>
        </div>
        <Teleport to="body">
          <div
            class="absolute bottom-0 border border-red-lp-100 w-full transition-all"
            :style="{
              height: '2px',
              width: tabRect.width + 'px',
              left: tabRect.left + 'px',
              top: tabRect.top + 20 + 'px',
              zIndex: '-1',
            }"
          ></div>
        </Teleport>
      </div>
    </div>
    <div id="tab-content" class="w-full h-full pb-10">
      <router-view />
    </div>
  </div>
</template>
<script lang="ts">
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { Vue, Options } from "vue-class-component";

@Options({
  watch: {
    "$route.fullPath": {
      handler() {
        this.getActiveTabRect();
      },
      immediate: true,
    },
    loading: {
      handler() {
        this.getActiveTabRect();
      },
      immediate: true,
    },
  },
})
export default class TabRiwayatLastMile extends Vue {
  tabs = [
    {
      name: "Riwayat Hanging",
      path: "/dashboard/history-hanging-lastmile",
      refName: "historyHangingLastmile",
      permission: true,
    },
    {
      name: "Riwayat Follow Up",
      path: "/dashboard/history-follow-up-lastmile",
      refName: "historyFollowUpLastmile",
      permission: true,
    },
  ];

  tabRect = new DOMRect();
  resizeObserver: any = null;

  get loading() {
    return MainAppController.loadingModal;
  }

  async mounted() {
    await this.$nextTick();
    this.getActiveTabRect();
  }

  unmounted() {
    if (this.resizeObserver) this.resizeObserver.disconnect();
  }

  async getActiveTabRect() {
    await this.$nextTick();
    const $tabElementRef = this.$refs[
      this.tabs.find((tab) => tab.path === this.$route.fullPath)
        ?.refName as keyof TabRiwayatLastMile
    ] as any;
    if (!$tabElementRef) return new DOMRect();
    const $tabElement = $tabElementRef.$el as HTMLElement;
    this.tabRect = $tabElement.getBoundingClientRect();
  }

  get isSidebarAndBreadcrumbV2() {
    return MainAppController.isSidebarAndBreadcrumbV2;
  }
}
</script>
