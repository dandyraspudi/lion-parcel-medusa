<template>
  <div id="booking-v2-tab-container" class="w-full h-full">
    <div class="w-full">
      <div
        class="px-5 w-full border-b border-gray-lp-2100 pb-2"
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
import { FlagsPermissionCbp } from "@/feature-flags/flags-cbp";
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
export default class BookingList extends Vue {
  tabs = [
    {
      name: "Daftar booking",
      path: "/booking-v2/booking-list",
      refName: "bookingList",
      permission: true
    },
    {
      name: "Daftar booking client CBP",
      path: "/booking-v2/booking-client-cbp-list",
      refName: "bookingListCBP",
      permission: FlagsPermissionCbp.cbp_enable_v2.isEnabled()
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
        ?.refName as keyof BookingList
    ] as any;
    if (!$tabElementRef) return new DOMRect();
    const $tabElement = $tabElementRef.$el as HTMLElement;
    this.tabRect = $tabElement.getBoundingClientRect();
  }
}
</script>
