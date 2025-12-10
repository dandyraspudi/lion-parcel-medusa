<template>
  <div id="hub-tab-container" class="w-full h-full">
    <div class="w-full">
      <h1 class="text-xl text-black-lp-200 font-bold px-6 py-1 mt-1">
        Hub to Hub
      </h1>
      <div
        class="px-5 w-full border-b border-t border-gray-lp-2100 pb-2"
        style="padding-top: 8px; margin-top: 6px; height: 36px;"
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
              zIndex: '-1'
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
import { FlagsPermissionHubToHub } from "@/feature-flags/flags-permission-hub-to-hub";
import { Vue, Options } from "vue-class-component";

@Options({
  watch: {
    "$route.fullPath": {
      handler() {
        this.getActiveTabRect();
      },
      immediate: true
    },
    loading: {
      handler() {
        this.getActiveTabRect();
      },
      immediate: true
    }
  }
})
export default class HubToHub extends Vue {
  tabs = [
    {
      name: "In hub",
      path: "/hub-to-hub/in-hub",
      refName: "inHub",
      permission: FlagsPermissionHubToHub.in_hub_list.isEnabled()
    },
    {
      name: "Out hub",
      path: "/hub-to-hub/out-hub",
      refName: "outHub",
      permission: FlagsPermissionHubToHub.out_hub_list.isEnabled()
    }
  ];

  tabRect = new DOMRect();
  resizeObserver: any = null;

  get loading() {
    return MainAppController.loadingModal;
  }

  async mounted() {
    await this.$nextTick();
    this.getActiveTabRect();
    const containerElement = document.getElementById(
      "booking-v2-tab-container"
    );
    if (!containerElement) return;
    this.resizeObserver = new (window as any).ResizeObserver(() => {
      this.getActiveTabRect();
    });
    this.resizeObserver.observe(containerElement);
  }

  unmounted() {
    if (this.resizeObserver) this.resizeObserver.disconnect();
  }

  async getActiveTabRect() {
    await this.$nextTick();
    const $tabElementRef = this.$refs[
      this.tabs.find((tab) => tab.path === this.$route.fullPath)
        ?.refName as keyof HubToHub
    ] as any;
    if (!$tabElementRef) return new DOMRect();
    const $tabElement = $tabElementRef.$el as HTMLElement;
    this.tabRect = $tabElement.getBoundingClientRect();
  }
}
</script>
