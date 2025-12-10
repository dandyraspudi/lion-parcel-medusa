<template>
  <div
    class="flex flex-col pb-6 px-0 bg-lp-white"
    style="border-radius: 25px; box-shadow: 2px 4px 8px 2px rgba(0, 0, 0, 0.07); max-width: 364px;"
  >
    <div
      class="relative flex flex-col py-8 px-6 overflow-hidden"
      :class="{
        'bg-red-lp-100': isClientParent,
        'bg-purple-lp-900': !isClientParent
      }"
      style="border-radius: 25px"
    >
      <img
        class="absolute bottom-0 right-0 opacity-25 size-full"
        src="@/app/ui/assets/svg/bg-dot-pattern.svg"
      />
      <div class="flex flex-row justify-between mb-6">
        <div class="flex flex-row gap-2">
          <div
            class="rounded-md bg-yellow-lp-300"
            style="min-width: 6px; min-height: 1px"
          ></div>
          <Icons name="icon-partner" />
          <div
            class="flex-grow text-xl text-left content-center text-white font-semibold"
          >
            {{ isClientParent === true ? "Klien induk" : "Klien cabang" }}
          </div>
        </div>
        <div
          v-if="clientFreeze"
          class="px-10 rounded-2xl content-center font-bold"
          :style="
            `max-height: 28px; min-height: 28px; color: #B82025; background-color: #F8E9E9;`
          "
        >
          Freeze
        </div>
        <div
          v-else
          class="px-10 rounded-2xl content-center font-bold"
          :style="
            `max-height: 28px; min-height: 28px; color: ${statusTextColor}; background-color: ${statusBgColor};`
          "
        >
          {{ statusString }}
        </div>
      </div>
      <div
        class="text-left content-center text-white font-semibold text-4xl"
      >
        {{ clientName }}
      </div>
      <div class="mt-6 text-white" v-if="showBalance">
        <p class="text-xs">Saldo tersedia</p>
        <p class="font-semibold text-xl">{{ balance }}</p>
      </div>
    </div>
    <div class="px-6">
      <div v-if="clientFreeze" class="relative w-full py-2 px-3 rounded-xl bg-gray-lp-1000 aspect-auto mt-3">
        <p class="text-base font-semibold pr-16 text-gray-lp-300">Alasan freeze</p>
        <p class="text-sm text-black-lp-100 my-2">
          {{ freezeReason }}
        </p>
        <p class="text-xs text-black-lp-100">
          {{ freezeUpdatedAt }}
        </p>
        <p class="text-xs text-gray-lp-800">{{ freezeUpdatedBy }}</p>
      </div>
      <div class="flex mt-3 gap-1">
        <div
          class="relative w-full py-2 px-3 rounded-xl bg-gray-lp-1000 aspect-auto"
        >
          <img
            class="absolute bottom-0 right-0 size-full"
            src="@/app/ui/assets/svg/bg-client-circle.svg"
          />
          <p class="text-base font-semibold mb-2 pr-16 text-gray-lp-300">Tanggal dibuat</p>
          <p class="text-xs text-black-lp-100">
            {{ createdAt }}
          </p>
          <p class="text-xs text-gray-lp-800">{{ createdBy }}</p>
        </div>
        <div
          class="relative w-full py-2 px-3 rounded-xl bg-gray-lp-1000 aspect-auto"
        >
          <img
            class="absolute bottom-0 right-0 size-full"
            src="@/app/ui/assets/svg/bg-client-circle.svg"
          />
          <p class="text-base font-semibold mb-2 pr-8 text-gray-lp-300">Tanggal diperbarui</p>
          <template v-if="isClientParent">
            <p class="text-xs text-black-lp-100">
              <strong class="text-gray-lp-800">Harga : </strong> {{ rateUpdatedAt }}
            </p>
            <p class="text-xs text-gray-lp-800">{{ rateUpdatedBy }}</p>
            <p class="text-xs text-black-lp-100 mt-2">
              <strong class="text-gray-lp-800">Detail : </strong> {{ detailUpdatedAt }}
            </p>
            <p class="text-xs text-gray-lp-800">{{ detailUpdatedBy }}</p>
          </template>
          <template v-else>
            <p class="text-xs text-black-lp-100 mt-2">
              {{ updatedAt }}
            </p>
            <p class="text-xs text-gray-lp-800">{{ updatedBy }}</p>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { prop, Vue } from "vue-class-component";

class Props {
  isClientParent = prop<boolean>({
    default: true
  });
  showBalance = prop<boolean>({
    default: true
  });
  balance = prop<string>({
    default: "-"
  });
  clientName = prop<string>({
    default: "-"
  });
  clientStatus = prop<string>({
    default: "-"
  });
  walletBalance = prop<string>({
    default: "-"
  });
  createdAt = prop<string>({
    default: "-"
  });
  createdBy = prop<string>({
    default: "-"
  });
  updatedAt = prop<string>({
    default: "-"
  });
  updatedBy = prop<string>({
    default: "-"
  });
  clientFreeze = prop<boolean>({
    default: false
  });
  rateUpdatedBy = prop<string>({
    default: "-"
  });
  rateUpdatedAt = prop<string>({
    default: "-"
  });
  detailUpdatedBy = prop<string>({
    default: "-"
  });
  detailUpdatedAt = prop<string>({
    default: "-"
  });
  freezeUpdatedAt = prop<string>({
    default: "-"
  });
  freezeUpdatedBy = prop<string>({
    default: "-"
  });
  freezeReason = prop<string>({
    default: "-"
  });
}

export default class InfoDetailClient extends Vue.with(Props) {
  get statusString() {
    switch (this.clientStatus.toLowerCase()) {
      case "waiting":
        return "Menunggu";
      case "rejected":
        return "Ditolak";
      case "approved":
        return "Aktif";
      default:
        return "-";
    }
  }

  get statusBgColor() {
    switch (this.clientStatus.toLowerCase()) {
      case "waiting":
        return "#FEFAE8";
      case "rejected":
        return "#F8E9E9";
      case "approved":
        return "#EBF8FF";
      default:
        return "#AEAEAE";
    }
  }

  get statusTextColor() {
    switch (this.clientStatus.toLowerCase()) {
      case "waiting":
        return "#F09035";
      case "rejected":
        return "#B82025";
      case "approved":
        return "#006644";
      default:
        return "-";
    }
  }
}
</script>
