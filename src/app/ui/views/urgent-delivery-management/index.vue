<template>
  <div
    class="relative bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen w-full"
  >
    <div class="flex gap-x-6 text-20px border-b border-gray-lp-400 pt-6">
      <div v-for="tab in availableTabs" :key="tab.name">
        <div
          v-if="tab.permission"
          :class="
            `flex flex-row items-center justify-center self-center
            ${
              isTabActive(tab.name)
                ? 'text-red-lp-100 border-b-2 border-red-lp-100'
                : 'text-gray-lp-600'
            }`
          "
        >
          <button
            @click="changeTabs(tab.name)"
            :class="
              `pb-4 font-semibold hover:text-red-lp-100 focus:outline-none`
            "
          >
            {{ tab.title }}
          </button>
        </div>
      </div>
    </div>
    <router-view />
  </div>
</template>

<script lang="ts">
import { FlagPermissionUrgentDeliveryManagement } from "@/feature-flags/flag-permission-urgent-management";
import { Options, Vue } from "vue-class-component";

@Options({
  components: {},
  computed: {},
})
export default class UrgentDeliveryManagement extends Vue {
  tabs = [
    {
      name: "urgent-pod",
      title: "Segera POD",
      permission: FlagPermissionUrgentDeliveryManagement.permission_urgent_delivery_management_pod_enable.isEnabled(),
    },
    {
      name: "urgent-rts",
      title: "Segera RTS",
      permission: FlagPermissionUrgentDeliveryManagement.permission_urgent_delivery_management_rts_enable.isEnabled(),
    },
    {
      name: "urgent-hal",
      title: "Segera HAL",
      permission: FlagPermissionUrgentDeliveryManagement.permission_urgent_delivery_management_hal_enable.isEnabled(),
    },
    {
      name: "taken-by-recipient",
      title: "Diambil Penerima",
      permission: true,
    },
  ];
  changeTabs(value: string) {
    this.$router.push({
      name: value,
    });
  }

  get availableTabs() {
    return this.tabs.filter((tab) => tab.permission);
  }

  isTabActive(name: string) {
    return name === this.$route.name;
  }

  mounted() {
    // to do
  }
}
</script>
