<template>
  <ErrorMessage v-if="error" :errorType="errorType" :onTryAgain="onTryAgain" />
  <div v-else class="flex flex-col overflow-hidden w-full bg-white">
    <div class="flex flex-row h-screen pb-4 overflow-y-auto">
      <div class="w-2/3 px-4 text-12px xxl:text-14px">
        <DataWrapper label="Config ID" class="py-4">
          {{ detailData.id }}
        </DataWrapper>
        <DataWrapper label="Client Name" class="py-4">
          {{ detailData.accountRefName }}
        </DataWrapper>
        <hr />
        <Title label="Data Client Booking Template" class="py-6 text-20px" />
        <hr />
        <div class="flex flex-row py-4">
          <DataWrapper label="Header Client" class="w-full">
            <div class="mt-4 bg-gray-lp-700 w-3/4" v-sanitize-html="headerClient" />
          </DataWrapper>
          <DataWrapper label="Header Genesis" class="w-full">
            <div class="mt-4 bg-gray-lp-700 w-3/4" v-sanitize-html="headerGenesis" />
          </DataWrapper>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="py-3">
            <div class="font-bold text-gray-lp-300 text-12px mb-2">
              Tanggal Dibuat
            </div>
            <div class="my-1 text-black-lp-300">
              {{ createdAt }}
            </div>
            <div class="text-gray-lp-500">{{ detailData.createdBy }}</div>
          </div>
          <div class="font-bold text-gray-lp-300 text-12px mb-2">
            Tanggal Diubah
          </div>
          <div class="my-1 text-black-lp-300">
            {{ updatedAt }}
          </div>
          <div class="text-gray-lp-500">{{ detailData.updatedBy }}</div>
        </div>
        <div class="py-4 flex">
          <lp-button
            v-if="isEditAble"
            custom-class="px-8"
            title="Ubah"
            text-color="white"
            @click="goToEdit(detailData)"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import {
  checkRolePermission,
  formatDate
} from "@/app/infrastructures/misc/Utils";
import { BULK_BOOKING_CLIENT_TEMPLATE } from "@/app/infrastructures/misc/RolePermission";
import { BulkBookingController } from "@/app/ui/controllers/BulkBookingController";

@Options({
  components: {}
})
export default class ClientBookingDetail extends Vue {
  mounted() {
    this.fetchDetail();
  }

  fetchDetail() {
    BulkBookingController.getDetailClientBooking(Number(this.$route.params.id));
  }
  // Tabs
  tabs = [
    { name: "bulk-book", title: "Bulk Booking" },
    { name: "klien-booking", title: "Client Booking" }
  ];

  changeTabs(value: string) {
    this.$router.push({
      name: value
    });
  }

  isTabActive(name: string) {
    return name === this.$route.name;
  }

  get headerClient() {
    if (this.detailData.headerMapping.length === 0) {
      return "-";
    }
    return this.detailData.headerMapping
      .map((item: any) => {
        if (item) {
          return `<div class="px-2 py-1 text-gray-lp-300 font-semibold">${item.sourceHeader}</div>`;
        }
        return "-";
      })
      .join("<br>");
  }

  get headerGenesis() {
    if (this.detailData.headerMapping.length === 0) {
      return "-";
    }
    return this.detailData.headerMapping
      .map((item: any) => {
        if (item) {
          return `<div class="px-2 py-1 text-gray-lp-300 font-semibold">${item.genesisHeader}</div>`;
        }
        return "-";
      })
      .join("<br>");
  }
  get detailData() {
    return BulkBookingController.detailClientBookingData;
  }

  get createdAt() {
    return formatDate(this.detailData.createdAt);
  }
  get updatedAt() {
    return formatDate(this.detailData.updatedAt);
  }

  get isEditAble() {
    return checkRolePermission(BULK_BOOKING_CLIENT_TEMPLATE.EDIT);
  }
  goToEdit(item: any) {
    this.$router.push(`/shipment/bulks/klien-book/${item.id}/edit`);
  }

  get error() {
    return BulkBookingController.isError;
  }
  get errorCause() {
    return BulkBookingController.errorCause;
  }
  onTryAgain() {
    this.fetchDetail();
  }
}
</script>
