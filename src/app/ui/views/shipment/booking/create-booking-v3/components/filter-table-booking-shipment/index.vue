<template>
  <div
    class="flex items-center gap-2 flex-wrap bg-white rounded-lg font-montserrat"
  >
    <!-- Total Shipment -->
    <div
      class="bg-blue-lp-700 border-blue-lp-500 text-white rounded-lg px-4 py-1 flex items-center font-semibold shadow text-sm"
      :style="{
        backgroundImage: `url(${require('@/app/ui/assets/svg/bg-scan-shipment.svg')})`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'top right',
        backgroundSize: 'contain'
      }"
    >
      Total Shipment/STT
      <span class="ml-2 text-white text-xl"
        >{{ shipmentAndSttCounts.totalShipment }}/{{
          shipmentAndSttCounts.totalStt
        }}</span
      >
    </div>

    <!-- Status Filters -->
    <button
      id="button_toggle_filter_success_create_shipment"
      @click="onToggleStatus('success')"
      :class="[
        'border rounded-lg px-4 py-2 flex items-center text-sm font-medium border-green-500 text-green-700',
        !isSuccessBooking ? 'bg-white' : 'bg-green-lp-500'
      ]"
    >
      <img
        src="@/app/ui/assets/svg/check-circle.svg"
        alt=""
        class="w-5 h-5 mr-1"
      />
      Berhasil dibooking ({{ statusCounts.success }})
    </button>

    <button
      id="button_toggle_filter_not_booked_create_shipment"
      @click="onToggleStatus('notBooked')"
      :class="[
        'border rounded-lg px-4 py-2 flex items-center text-sm font-medium border-gray-500',
        !isNotBooked ? 'bg-white text-gray-700' : 'bg-gray-lp-300 text-white'
      ]"
    >
      <img src="@/app/ui/assets/svg/info.svg" alt="" class="w-5 h-5 mr-1" />
      Belum dibooking ({{ statusCounts.notBooked }})
    </button>

    <button
      id="button_toggle_filter_failed_create_shipment"
      @click="onToggleStatus('failed')"
      :class="[
        'border rounded-lg px-4 py-2 flex items-center text-sm font-medium border-red-500 text-red-700',
        !isFailedBooking ? 'bg-white' : 'bg-red-lp-50'
      ]"
    >
      <img
        src="@/app/ui/assets/svg/close-icon-notif.svg"
        alt=""
        class="w-5 h-5 mr-1"
      />
      Gagal dibooking ({{ statusCounts.failed }})
    </button>

    <!-- Spacer -->
    <div class="flex-1"></div>

    <!-- Sort Button -->
    <button
      id="button_toggle_filter_sort_create_shipment"
      @click="toggleSort()"
      class="border border-red-lp-100 text-red-lp-100 px-3 py-2 rounded-md text-sm font-medium flex bg-red-100 transition"
    >
      {{ isAscendingSort ? "Terlama" : "Terbaru" }}
      <img
        v-if="isAscendingSort"
        src="@/app/ui/assets/svg/ics_o_arrow_down.svg"
        alt=""
        class="w-5 h-5 ml-1"
      />
      <img
        v-else
        src="@/app/ui/assets/svg/ics_o_arrow_up.svg"
        alt=""
        class="w-5 h-5 ml-1"
      />
    </button>

    <!-- Print Dropdown -->
    <div class="relative">
      <button
        id="button_print_all_create_shipment"
        @click="
          (event) => {
            togglePanel(event);
          }
        "
        class="border border-red-lp-100 text-red-lp-100 px-3 py-2 rounded-md text-sm font-medium transition flex items-center"
      >
        Print semua
        <img
          v-if="!showPrintDropdown"
          src="@/app/ui/assets/svg/chevron-down-red.svg"
          alt=""
          class="w-5 h-5 ml-1"
        />
        <img
          v-else
          src="@/app/ui/assets/svg/chevron-up-red.svg"
          alt=""
          class="w-5 h-5 ml-1"
        />
      </button>
      <OverlayPanel
        ref="op"
        appendTo="body"
        style="font-family: Montserrat; padding: 0px;"
        class="shipment-booking-overlay"
      >
        <ul class="text-sm text-gray-700 divide-y divide-gray-200">
          <li
            v-for="option in printOptions"
            :key="option.value"
            class="flex items-center p-4 hover:bg-gray-100 cursor-pointer"
            @click="emitPrint(option.value)"
          >
            <img
              :src="require(`@/app/ui/assets/svg/${option.icon}.svg`)"
              alt=""
              class="w-5 h-5 mr-1"
            />
            <span class="whitespace-nowrap">{{ option.label }}</span>
          </li>
        </ul>
      </OverlayPanel>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import OverlayPanel from "primevue/overlaypanel";

class Props {
  data = prop<any[]>({ required: true });

  isSuccessBooking = prop<boolean>({ required: true });
  isNotBooked = prop<boolean>({ required: true });
  isFailedBooking = prop<boolean>({ required: true });
  isAscendingSort = prop<boolean>({ required: true });
}

@Options({
  emits: [
    "update:isSuccessBooking",
    "update:isNotBooked",
    "update:isFailedBooking",
    "update:isAscendingSort",
    "printAll"
  ],
  components: {
    OverlayPanel
  },
})
export default class ShipmentStatusHeader extends Vue.with(Props) {
  showPrintDropdown = false;

  printOptions = [
    {
      label: "Print thermal resi PRN",
      value: "thermal-resi",
      icon: "printer-red"
    },
    {
      label: "Print thermal resi PDF",
      value: "thermal-pdf",
      icon: "document-download-red"
    },
    {
      label: "Print resi A4 PDF",
      value: "print-basic",
      icon: "document-download-red"
    }
  ];

  get shipmentAndSttCounts() {
    let totalStt = 0;
    let totalShipment = 0;

    for (const group of this.data) {
      for (const item of group.data) {
        totalShipment++
        if (item.STT?.sttNo) {
          totalStt++;
        }
      }
    }

    return {
      totalShipment,
      totalStt
    };
  }

  get statusCounts() {
    let total = 0;
    let success = 0;
    let failed = 0;

    for (const group of this.data) {
      for (const item of group.data) {
        total++;
        if (item.STT?.sttNo) {
          success++;
        } else if (item.error !== null && item.error !== undefined) {
          failed++;
        }
      }
    }

    const notBooked = total - success - failed;

    return { total, success, failed, notBooked };
  }

  onToggleStatus(status: "success" | "notBooked" | "failed") {
    const isAlreadyActive =
      (status === "success" && this.isSuccessBooking) ||
      (status === "notBooked" && this.isNotBooked) ||
      (status === "failed" && this.isFailedBooking);

    if (isAlreadyActive) {
      this.$emit("update:isSuccessBooking", false);
      this.$emit("update:isNotBooked", false);
      this.$emit("update:isFailedBooking", false);
    } else {
      this.$emit("update:isSuccessBooking", status === "success");
      this.$emit("update:isNotBooked", status === "notBooked");
      this.$emit("update:isFailedBooking", status === "failed");
    }
  }

  toggleSort() {
    this.$emit("update:isAscendingSort", !this.isAscendingSort);
  }

  emitPrint(value: string) {
    this.showPrintDropdown = false;
    this.$emit("printAll", value);
  }
  refs: any = {};
  onSetRefs() {
    this.refs = this.$refs;
  }
  togglePanel(event: any) {
    this.onSetRefs();
    const refs: any = this.refs;
    refs["op"]?.toggle(event);
  }

  isShipmentAPAS(shipmentId: string) {
    return (
      shipmentId.slice(0, 2) === "AP" || shipmentId.slice(0, 2) === "AS"
    );
  }
}
</script>

<style scoped>
.shipment-booking-overlay .p-overlaypanel-content {
  padding: 0 !important;
}
</style>
