<template>
  <div
    class="relative bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen w-full"
  >
    <div class="flex gap-x-6 text-20px border-b border-gray-lp-400 pt-6">
      <div v-for="tab in tabs" :key="tab.name">
        <div
          v-if="tab.permission"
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
    </div>
    <router-view />
  </div>
</template>

<script lang="ts">
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { RequestListBooking } from "@/data/payload/api/BookingRequest";
import { FlagsPermissionCbp } from "@/feature-flags/flags-cbp";
import { Options, Vue } from "vue-class-component";

@Options({
  components: {},
  computed: {},
})
export default class Booking extends Vue {
  tabs = [
    {
      name: "booking-list",
      title: "Daftar booking",
      permission: true
    },
    { 
      name: "booking-client-cbp-list", 
      title: "Daftar booking klien CBP",
      permission: FlagsPermissionCbp.cbp_enable.isEnabled()
    },
  ];
  changeTabs(value: string) {
    this.$router.push({
      name: value,
    });
  }

  isTabActive(name: string) {
    return name === this.$route.name;
  }

  beforeMount() {
    this.handleTab();
  }

  async getListBookingClientCBP() {
    MainAppController.showLoading();
    try {
      const resp = await ShipmentBookingController.getBookingListCBP(
        new RequestListBooking({
          pmcClientId: 0,
          pmcStatus: "",
          limit: 20,
          paymentStatus: "",
          isPaidUnpaid: false,
          cache: true,
          isTotalData: true,
        })
      );
      return { data: resp.data };
    } catch (error) {
      return { data: [] };
    } finally {
      MainAppController.closeLoading();
    }
  }

  async handleTab() {
    const resp = await this.getListBookingClientCBP();
    // response no data show only one tab;
    if (!resp.data.length) {
      const query = this.$route.query.phoneNumber != null ? `?phoneNumber=${this.$route.query.phoneNumber}` : ""
      this.$router.push(`/booking/booking-list${query}`);
      this.tabs = [
        {
          name: "booking-list",
          title: "Daftar booking",
          permission: true
        },
      ];
    }
  }
}
</script>
