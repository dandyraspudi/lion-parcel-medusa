<template>
  <Card color="gray-lp-700" rounded="xl" class="relative">
    <div class="flex flex-col px-8 py-6 space-y-3">
      <div class="flex flex-row text-gray-lp-300 text-14px">
        <div class="w-1/4 flex flex-col space-y-2">
          <h3 class="font-semibold">
            {{ data.rcSttNo ? `STT - ${data.rcSttNo}` : `Shipment - ${data.rcShipmentNo}` }}
          </h3>
          <p class="text-gray-lp-300 text-14px font-medium">No. Kendala</p>
          <p>{{ data.rcCaseNumber ? data.rcCaseNumber : data.rcTicketNo }}</p>
        </div>
        <div
          class="flex flex-col space-y-2"
          :class="ableToViewDetail ? 'w-1/5' : 'w-1/4'"
        >
          <h3 class="text-gray-lp-300 text-14px font-semibold">Tanggal Dibuat</h3>
          <p class="font-normal">{{ data.createdAt }}</p>
          <p class="font-normal text-gray-lp-500">{{ data.rcCreatedName }} - {{ data.rcCreatedActorName }}</p>
        </div>
        <div
          class="flex flex-col space-y-2"
          :class="ableToViewDetail ? 'w-1/5' : 'w-1/4'"
        >
          <h3 class="text-gray-lp-300 text-14px font-semibold">Tanggal Diperbarui</h3>
          <p class="font-normal">{{ data.updatedAt }}</p>
          <p class="font-normal text-gray-lp-500">{{ data.rcUpdatedName }} - {{ data.rcUpdatedActorName }}</p>
        </div>
        <div
          class="flex flex-col space-y-2"
          :class="ableToViewDetail ? 'w-1/5' : 'w-1/4'"
        >
          <h3 class="text-gray-lp-300 text-14px font-semibold">Status</h3>
          <Chips
            :label="statusData?.label"
            :textColor="statusData?.textColor"
            :color="statusData?.backgroundColor"
            :fontsize="14"
            weight="medium"
            rounded
          />
        </div>
        <div
          v-if="ableToViewDetail"
          class="w-3/20 flex justify-end items-center mt-5"
        >
          <LpButton
            @click="toDetail"
            title="Lihat Detail"
            textColor="red-lp-100"
            outline
          />
        </div>
      </div>
      <div class="w-12/12">
        <Chips
          :label="data.rcCategory"
          textColor="text-gray-lp-300"
          :fontsize="14"
          weight="medium"
        />
       </div>
    </div>
    <div class="message-tag" v-if="data.newMessage">
      <img src="@/app/ui/assets/svg/new-message.svg" alt="new-message"  />
    </div>
  </Card>
</template>

<script lang="ts">
import { prop, Vue } from "vue-class-component";
import {
  checkRolePermission,
  formatDate
} from "@/app/infrastructures/misc/Utils";
import { PusatResolusiListData } from "@/domain/entities/PusatResolusi";
import { FlagsPermissionPusatResolusi } from "@/feature-flags/flags-pusat-resolusi";
import { statusData } from "./modules";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";

class Props {
  data = prop<PusatResolusiListData>({
    default: new PusatResolusiListData(),
    type: Object
  });
}

export default class PusatResolusiCard extends Vue.with(Props) {
  // permission
  get ableToViewDetail() {
    return FlagsPermissionPusatResolusi.permission_pusat_resolusi_v1_detail.isEnabled();
  }

  formatDate(date: string): string {
    return formatDate(date);
  }

  get statusData() {
    return statusData(this.data.rcStatus);
  }

  toDetail() {
    dataLayer("pusat_resolusi_lihat_detail", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
    this.$router.push(`/pusat-resolusi/detail?params=${this.data.rcTicketNoGenesis}`);
  }
}
</script>
<style scoped>
.message-tag {
  position: absolute;
  top: 8px;
  right: -5px;
}
</style>
