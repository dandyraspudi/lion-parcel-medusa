<template>
  <div
    class="relative bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen w-full"
  >
    <div class="flex gap-x-6 text-20px border-b border-gray-lp-400 pt-6">
      <div
        v-for="tab in tabs"
        :key="tab.name"
        :class="`flex flex-row items-center justify-center self-center
        ${
          isTabActive(tab.name)
            ? 'text-red-lp-100 border-b-2 border-red-lp-100'
            : 'text-gray-lp-600'
        }`"
      >
        <button
          @click="changeTabs(tab.name)"
          :class="`pb-4 font-semibold hover:text-red-lp-100 focus:outline-none`"
        >
          {{ tab.title }}
        </button>
      </div>
    </div>
    <router-view />
  </div>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import EmptyState from "@/app/ui/components/empty-list/index.vue";
import OverlayPanel from "primevue/overlaypanel";
import { Options, Vue } from "vue-class-component";
@Options({
  components: {
    EmptyState,
    OverlayPanel,
  },
})
export default class Cargo extends Vue {
  // Tabs
  tabs = [
    {
      name: "proses-siap-kargo",
      title: "Dalam Proses Siap Dikargo",
    },
    { name: "list-siap-kargo", title: "Daftar Siap Dikargo" },
  ];

  changeTabs(value: string) {
    this.$router.push({
      name: value,
    });
  }

  isTabActive(name: string) {
    return name === this.$route.name;
  }
}
</script>
