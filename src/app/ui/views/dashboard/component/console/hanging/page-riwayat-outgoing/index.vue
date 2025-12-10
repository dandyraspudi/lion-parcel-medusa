<template>
  <div class="h-screen flex flex-col bg-gray-lp-1000">
    <div
      v-if="!isSidebarAndBreadcrumbV2"
      class="border-b border-gray-lp-2100 pt-3 bg-white"
    />

    <div
      class="px-6 py-3 flex items-center gap-x-4 border-b border-gray-lp-2100 bg-white"
    >
      <button
        id="button_back_history_hanging"
        @click="
          $router.push({
            path: '/dashboard',
            query: { activeMenu: 'hanging-outgoing' }
          })
        "
      >
        <img
          src="@/app/ui/assets/svg/arrow-left.svg"
          class="w-5 cursor-pointer"
          alt="back"
        />
      </button>

      <h1 class="text-xl text-black-lp-300 font-semibold">
        Riwayat hanging Outgoing
      </h1>
    </div>

    <Tabs
      :modelValue="activeMenu"
      @update:modelValue="onChangeTabs"
      :data="tabs"
      :rounded="false"
      :marginTop="0"
      :marginBottom="0"
      :titleSize="16"
      :gap="8"
      class="px-4 flex"
      customClass="px-4"
    />

    <div
      class="flex-grow p-4 flex flex-col"
      style="height: calc(calc(100vh / var(--viewport-scale)) - 170px)"
    >
      <component :is="activeTabComponent" />
    </div>
  </div>
</template>

<script lang="ts">
import router from "@/app/ui/router";
import { computed, defineComponent, onMounted, ref } from "vue";
import TabRiwayatFollowUp from "./tab-riwayat-follow-up.vue";
import TabRiwayatHanging from "./tab-riwayat-hanging.vue";
import { MainAppController } from "@/app/ui/controllers/MainAppController";

export default defineComponent({
  name: "PageHistoryHangingOutgoing",

  setup() {
    const tabs = [
      {
        title: "Riwayat Hanging",
        value: "history-hanging-outgoing",
        component: TabRiwayatHanging
      },
      {
        title: "Riwayat Follow Up",
        value: "history-follow-up-outgoing",
        component: TabRiwayatFollowUp
      }
    ];

    const activeMenu = ref(tabs[0].value);

    const onChangeTabs = (value: string) => {
      activeMenu.value = value;
      router.push({ name: value });
    };

    const activeTabComponent = computed(() => {
      const current = tabs.find((tab) => tab.value === activeMenu.value);
      return current?.component || null;
    });

    onMounted(() => {
      const currentName = router.currentRoute.value.name as string;
      if (tabs.some((tab) => tab.value === currentName)) {
        activeMenu.value = currentName;
      }
    });

    return {
      activeMenu,
      activeTabComponent,
      tabs,
      onChangeTabs,
      isSidebarAndBreadcrumbV2: computed(
        () => MainAppController.isSidebarAndBreadcrumbV2
      )
    };
  }
});
</script>
