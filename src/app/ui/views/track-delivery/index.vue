<template>
  <div class="flex flex-col overflow-hidden pt-4 w-full bg-white">
    <Title
      class="track-delivery-title"
      label="Pengiriman"
      :fontSize="24"
      fontColor="text-gray-lp-300"
    />
    <div class="flex gap-x-6 text-20px border-b border-gray-lp-400 tab-container">
      <button
        v-for="tab in tabs"
        :key="tab.name"
        @click="changeTabs(tab.name)"
        :class="`tab-item ${isTabActive(tab.name) ? 'tab-active' : ''}`"
      >
        {{ tab.title }}
      </button>
    </div>
    <router-view :key="tabKey" />
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { TrackDeliveryController } from "@/app/ui/controllers/TrackDeliveryController";
import { IS_SENDER_ACCOUNT } from "@/app/infrastructures/misc/Constants";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";

@Options({
  components: {}
})
export default class TrackDelivery extends Vue {
  // Tabs
  tabs = [
    { name: "lacak-stt", title: "Lacak STT" },
    { name: "pengiriman-aktif", title: "Pengiriman Aktif" },
    { name: "riwayat-pengiriman", title: "Riwayat Pengiriman" }
  ];

  changeTabs(value: string) {
    TrackDeliveryController.setIsFromMe(true);
    TrackDeliveryController.setPath("");
    TrackDeliveryController.setDefaultFilter();
    TrackDeliveryController.setStatusCategory(value);
    this.tabKey++;

    this.$router.push({
      name: value
    });

    if (IS_SENDER_ACCOUNT) {
      const tab: any = {
        "lacak-stt": "lacak_stt",
        "pengiriman-aktif": "pengiriman_aktif",
        "riwayat-pengiriman": "riwayat_pengiriman"
      }
      const eventName = tab[value];
      GTMCommonEvent(`sender_${eventName}`);
    }
  }

  isTabActive(name: string) {
    return name === this.$route.name;
  }

  tabKey = 0;
}
</script>
<style scoped>
.tab-item {
  @apply pb-4 font-semibold hover:text-red-lp-100 focus:outline-none text-gray-lp-600;

  @media (max-width: 599px) {
    @apply text-sm flex-1;
  }
}

.tab-item.tab-active {
  @apply text-red-lp-100 border-b-2 border-red-lp-100; 
}

.track-delivery-title {
  @apply hidden;

  @media (max-width: 599px) {
    @apply block mb-8;
  }
}

.tab-container {
  @media (max-width: 975px) {
    justify-content: center; 
  }
}
</style>
