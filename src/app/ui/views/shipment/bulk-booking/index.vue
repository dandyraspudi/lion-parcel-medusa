<template>
  <div class="flex flex-col overflow-hidden pt-4 w-full bg-white">
    <Breadcrumb class="mb-4" />
    <div class="flex justify-between border-b border-gray-lp-400">
      <div class="flex gap-x-6 text-20px">
        <button
          v-for="tab in tabs"
          :key="tab.name"
          @click="changeTabs(tab.name)"
          :class="
            `pb-4 font-semibold hover:text-red-lp-100 focus:outline-none ${
              isTabActive(tab.name)
                ? 'text-red-lp-100 border-b-2 border-red-lp-100'
                : 'text-gray-lp-600'
            }`
          "
        >
          {{ tab.title }}
        </button>
      </div>
      <div v-if="isShowButtonSave" class="pb-4 justify-self-end">
        <lp-button
          custom-class="px-8"
          @click="submitEdit"
          title="Simpan"
          text-color="white"
        />
      </div>
    </div>
    <router-view />
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { checkRolePermission } from "@/app/infrastructures/misc/Utils";
import {
  BULK_BOOKING,
  BULK_BOOKING_CLIENT_TEMPLATE
} from "@/app/infrastructures/misc/RolePermission";
import { BulkBookingController } from "@/app/ui/controllers/BulkBookingController";

@Options({
  components: {}
})
export default class BulkBooking extends Vue {
  // Tabs
  allTabs = [
    {
      name: "bulk-book",
      title: "Bulk Booking",
      permission: checkRolePermission(BULK_BOOKING.ENABLE)
    },
    {
      name: "klien-book",
      title: "Client Booking Template",
      permission: checkRolePermission(BULK_BOOKING_CLIENT_TEMPLATE.ENABLE)
    }
  ];
  get tabs() {
    return this.allTabs.filter((tab: any) => tab.permission);
  }

  changeTabs(value: string) {
    this.$router.push({
      name: value
    });
  }

  isTabActive(name: string) {
    return name === this.$route.meta?.tab;
  }

  get isShowButtonSave() {
    return this.$route.name === "klien-book-detail-edit";
  }

  submitEdit() {
    BulkBookingController.editClientTemplateConfiguration({
      id: Number(this.$route.params.id),
      headerMapping: BulkBookingController.detailClientBookingData.headerMapping
    });
  }
}
</script>
