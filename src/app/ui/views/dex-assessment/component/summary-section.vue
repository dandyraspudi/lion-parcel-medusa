<template>
  <div class="py-4 grid grid-cols-4 gap-4">
    <Card>
      <div class="flex flex-row p-4">
        <img
          src="@/app/ui/assets/svg/summary-total-dex.svg"
          class="max-w-none w-20"
          alt="total-dex"
        />
        <div class="pl-8 flex flex-col">
          <div class="font-semibold text-14px text-gray-lp-600">
            Total Tiket
          </div>
          <div class="flex flex-col">
            <span class="text-24px font-semibold"
              >{{ data.daTicketTotal }}/{{ data.daTicketQuota }}</span
            >
            <span class="text-10px">Tiket/Kuota</span>
          </div>
        </div>
      </div>
    </Card>
    <Card>
      <div class="flex flex-row p-4">
        <img
          src="@/app/ui/assets/svg/summary-dispute-accept.svg"
          class="max-w-none w-20"
          alt="total-dex"
        />
        <div class="pl-8 flex flex-col pt-3">
          <div class="font-semibold text-14px text-gray-lp-600">
            Tiket Selesai
          </div>
          <div class="text-24px font-semibold">{{ data.daTicketFinished }}</div>
        </div>
      </div>
    </Card>
    <Card v-if="isAgentDexL1">
      <div class="flex flex-row p-4">
        <img
          src="@/app/ui/assets/svg/summary-dex-not-match.svg"
          class="max-w-none w-20"
          alt="total-dex"
        />
        <div class="pl-8 flex flex-col pt-3">
          <div class="font-semibold text-14px text-gray-lp-600">
            Tiket Tidak Sesuai
          </div>
          <div class="text-24px font-semibold">
            {{ data.daTicketInvalidToday }}/{{ data.daTicketFinished }}
          </div>
        </div>
      </div>
    </Card>
    <Card v-if="isAgentDexL1">
      <div class="flex flex-row p-4">
        <img
          src="@/app/ui/assets/svg/summary-dex-complete.svg"
          class="max-w-none w-20"
          alt="total-dex"
        />
        <div class="pl-8 flex flex-col pt-3">
          <div class="font-semibold text-14px text-gray-lp-600">
            Tiket Sesuai
          </div>
          <div class="text-24px font-semibold">
            {{ data.daTicketValidToday }}/{{ data.daTicketFinished}}
          </div>
        </div>
      </div>
    </Card>
    <Card v-if="isAgentDexL2">
      <div class="flex flex-row p-4">
        <img
          src="@/app/ui/assets/svg/summary-dispute-accept.svg"
          class="max-w-none w-20"
          alt="total-dex"
        />
        <div class="pl-8 flex flex-col pt-3">
          <div class="font-semibold text-14px text-gray-lp-600">
            Tiket L1 Selesai
          </div>
          <div class="text-24px font-semibold">
            {{ data.daTicketInvalidToday }}/{{ data.daTicketFinished }}
          </div>
        </div>
      </div>
    </Card>
    <Card v-if="isAgentDexL2">
      <div class="flex flex-row p-4">
        <img
          src="@/app/ui/assets/svg/summary-dispute-accept.svg"
          class="max-w-none w-20"
          alt="total-dex"
        />
        <div class="pl-8 flex flex-col pt-3">
          <div class="font-semibold text-14px text-gray-lp-600">
            Tiket Sanggah Selesai
          </div>
          <div class="text-24px font-semibold">
            {{ data.daTicketDisputeToday }}/{{ data.daTicketFinished }}
          </div>
        </div>
      </div>
    </Card>
  </div>
</template>

<script lang="ts">
import { Vue, prop } from "vue-class-component";
class Props {
  data = prop<any>({
    default: []
  });
  roleType = prop<string>({
    default: ""
  });
}
export default class Summary extends Vue.with(Props) {
  get isAgentDexL1() {
    return this.roleType === "Agent DEX L1";
  }
  get isAgentDexL2() {
    return this.roleType === "Agent DEX L2";
  }
}
</script>
