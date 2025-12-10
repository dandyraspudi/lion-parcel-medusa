<template>
  <div
    :class="
      `${
        isCollapsed ? '' : 'pb-2'
      } pt-2 bg-white rounded-lg shadow border border-gray-lp-1400 mt-2`
    "
  >
    <div
      :class="
        `${
          isCollapsed ? '' : 'mb-4'
        } pb-2 flex items-center justify-between border-b px-4`
      "
    >
      <div v-if="isSummary" class="pb-2">
        <h3 class="text-sm font-medium text-gray-lp-300">
          {{ detailData.lastStatus }}{{ detailData.rejectReason ? ' - ' + detailData.rejectReason : ''  }}
        </h3>
        <p class="text-gray-600 text-xs">
          {{ lastStatusAt }}
          {{ detailData.lastDelivPartnerName ? " - " + detailData.lastDelivPartnerName : '' }}
        </p>
      </div>
      <h2 v-else class="text-base font-semibold">Ringkasan DEX/CODREJ/DEL</h2>
      <button
        class="p-2 hover:bg-gray-100 rounded-full"
        @click="toggleCollapse"
      >
        <img
          src="@/app/ui/assets/svg/chevron-down-black.svg"
          class="w-6 h-6 transition-transform duration-200"
          :class="{ 'transform rotate-180': !isCollapsed }"
          alt="chevron"
        />
      </button>
    </div>

    <div v-show="!isCollapsed" class="space-y-1 px-4">
      <!-- Status Section -->
      <div v-if="!isSummary" class="pb-4">
        <h3 class="text-sm font-medium text-gray-lp-300">
          {{ detailData.lastStatus }}{{ detailData.rejectReason ? ' - ' + detailData.rejectReason : ''  }}
        </h3>
        <p class="text-gray-600 text-xs">
          {{ lastStatusAt }}
          {{ detailData.lastDelivPartnerName ? " - " + detailData.lastDelivPartnerName : '' }}
        </p>
      </div>

      <!-- Attempts Section -->
      <div :class="`${isSummary ? '' : 'pb-4'} text-sm`">
        <h4 v-if="!isSummary" class="text-gray-700 mb-2">Percobaan</h4>
        <div class="grid grid-cols-3 gap-4">
          <div>
            <p class="font-medium">DEL</p>
            <p>{{detailData.delAttemps ? `${detailData.delAttemps}x` : decideEmptyAttempts}}</p>
          </div>
          <div>
            <p class="font-medium">DEX</p>
            <p>{{detailData.dexAttemps ? `${detailData.dexAttemps}x` : decideEmptyAttempts}}</p>
          </div>
          <div>
            <p class="font-medium">CODREJ</p>
            <p>{{detailData.codRejAttemps ? `${detailData.codRejAttemps}x` : decideEmptyAttempts}}</p>
          </div>
        </div>
      </div>

      <!-- Last Courier Section -->
      <div v-if="!isSummary">
        <h4 class="text-gray-700 text-sm mb-2">Kurir terakhir</h4>
        <p class="text-base">{{ detailData.courierName || "-" }}</p>
      </div>
    </div>
    <div v-show="!isCollapsed" class="border-t px-4 pt-2 mt-4 flex justify-center items-center">
      <button class="text-red-lp-100 font-semibold underline text-14px" @click="handleShowDexModal">
        Lihat detail DEX
      </button>
    </div>
  </div>
  <ModalDexAssessment
    v-model="showModalDex"
    :dexData="dexAssessmentData"
  />
</template>
<script lang="ts">
import { formatDate } from "@/app/infrastructures/misc/Utils";
import { DexAssessment, SummarySTTData } from "@/domain/entities/PusatResolusiV2";
import { prop, Vue, Options } from "vue-class-component";
import ModalDexAssessment from "../components/modal-dex-assessment.vue"

class Props {
  isSummary = prop<boolean>({
    type: Boolean,
    default: false
  });
  detailData = prop<SummarySTTData>({
    type: SummarySTTData,
    required: true
  });
  dexAssessmentData = prop<DexAssessment[]>({
    type: Array,
    required: true
  })
}

@Options({
  components: {
    ModalDexAssessment
  }
})
export default class DelDexCodrej extends Vue.with(Props) {
  private isCollapsed = false;
  private showModalDex = false;

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
  formatDateTime(date: any): string {
    return formatDate(date);
  }

  get lastStatusAt() {
    return this.formatDateTime(
      this.detailData.rejectReason ?
        this.detailData.lastDelivAt :
        this.detailData.updatedAt
    )
  }

  get isSttNumber(): boolean {
    return /^\d{1,2}LP\w+$/g.test(this.detailData.sttNo);
  }

  get decideEmptyAttempts() {
    return this.isSttNumber ? '0' : '-';
  }

  handleShowDexModal() {
    this.showModalDex = !this.showModalDex;
  }
}
</script>
