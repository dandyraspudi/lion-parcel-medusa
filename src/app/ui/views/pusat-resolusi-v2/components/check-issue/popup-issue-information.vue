<template>
  <div class="font-montserrat">
    <div
      class="justify-center items-center flex overflow-hidden fixed inset-0 z-60 outline-none focus:outline-none"
    >
      <div class="relative" style="width: 700px;">
        <div
          class="rounded-xl xxl:rounded-2xl shadow-lg p-6 relative flex flex-col bg-white outline-none focus:outline-none"
        >
          <div class="absolute right-0 top-0 pr-2 pt-2">
            <img
              :src="require(`@/app/ui/assets/svg/x-gray-24.svg`)"
              class="w-6 cursor-pointer"
              @click="forceCloseDialog"
              alt="close"
            />
          </div>
          <div class="inline-flex justify-center">
            <div>
              <img
                :src="require(`@/app/ui/assets/svg/badge-exit-confirmation.svg`)"
                alt=""
                class="w-32 h-32"
              />
            </div>
          </div>
          <div class="popup-message text-center pt-2">
            <div
              v-if="isEligibleCategory"
              class="font-semibold text-gray-lp-300 mb-2 text-16px xxl:text-16px text-center"
            >
              Kendala sudah dilaporkan, sebelum pusat resolusi terbaru.
            </div>
            <div
              v-else
              class="font-semibold text-gray-lp-300 mb-2 text-16px xxl:text-16px text-center"
            >
              Kendala sudah dilaporkan, <br/>tapi belum terdaftar di kategori kendala Genesis.
            </div>
          </div>
          <div class="flex flex-row w-full text-center rounded-xl border border-gray-lp-1600 p-2.5">
            <div class="flex flex-col w-1/3 gap-1 pr-2.5 border-r border-gray-lp-1600">
              <div class="text-xs text-gray-lp-800">No. kendala</div>
              <div class="flex flex-row justify-center gap-1">
                <div class="font-semibold text-gray-lp-300"> {{ modelValue.caseNumber }} </div>
                <div class="text-xs font-medium rounded-2xl px-2 text-center content-center" :class="mapStatusTicket.style">{{ mapStatusTicket.label }}</div>
              </div>
            </div>
            <div class="flex flex-col w-1/3 gap-1 px-2.5 border-r border-gray-lp-1600">
              <div class="text-xs text-gray-lp-800">No STT / shipment id</div>
              <div class="font-semibold text-gray-lp-300">{{ modelValue.refNo }}</div>
            </div>
            <div class="flex flex-col w-1/3 gap-1 pl-2.5">
              <div class="text-xs text-gray-lp-800">Kategori kendala</div>
              <div class="font-semibold text-gray-lp-300">{{ modelValue.categoryName }}</div>
            </div>
          </div>
          <div class="flex flex-col bg-blue-lp-600 rounded-md mt-6 items-center px-2 py-1.5">
            <div 
              v-if="isClaimInformation"
              class="flex flex-row text-sm text-blue-lp-500 items-center"
            >
              <img
                :src="require(`@/app/ui/assets/svg/ics_f_info_circle_blue.svg`)"
                alt=""
                class="w-6 h-6 mr-1"
              />
              Khusus informasi klaim Anda bisa melacak &nbsp;<a href="https://lionparcel.com/klaim/track" target="_blank" class="font-bold underline">di sini</a>.
            </div>
            <div class="flex flex-col text-sm text-blue-lp-500 w-full items-center"> 
              <div class="inline-flex items-center">
                <img
                  v-if="isCsInformation"
                  :src="require(`@/app/ui/assets/svg/ics_f_info_circle_blue.svg`)"
                  alt=""
                  class="w-6 h-6 mr-1"
                />
                Hubungi CS untuk melaporkan kendala baru
              </div>
              <div class="flex flex-row">Telepon: &nbsp;<a href="tel:+622180820072" target="_blank" class="font-bold underline">+62-21-80820072</a>&nbsp; | &nbsp; 
                <div class="flex flex-row items-center gap-x-1">
                  <img
                    src="@/app/ui/assets/svg/ics_f_whatsapp.svg"
                    width="17"
                    height="17"
                  />
                  <a
                    class="underline target-blank font-bold"
                    target="_blank"
                    href="https://wa.me/6281119561000"
                    >+62811-1956-1000</a
                  >
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="opacity-50 fixed inset-0 z-50 bg-black"></div>
  </div>
</template>

<script lang="ts">

import { Options, Vue, prop } from 'vue-class-component';
import { CheckIssuePusatResolusi } from '@/domain/entities/PusatResolusiV2';

class Props {
  modelValue = prop<CheckIssuePusatResolusi>({
    default: () => new CheckIssuePusatResolusi(),
    type: Object
  });
}

@Options({
  emits: ["close"],
  components: { }
})

export default class PopupIssueInformation extends Vue.with(Props) {

  forceCloseDialog() {
    this.$emit("close");
  }

  get mapStatusTicket(): any {
    const status = this.modelValue.statusTicket;
    const statusLabel: any = () => {
      const obj = {
        NEW: "Baru",
        WORKING: "Dalam proses",
        ESCALATED: "Dalam eskalasi",
        "ON HOLD": "Ditunda sementara",
        SOLVED: "Selesai",
        CLOSED: "Ditutup"
      } as any
      return obj[status] ?? status
    }
    const style: any = () => {
      const obj = {
        NEW: "bg-blue-lp-200 text-blue-lp-300",
        WORKING: "bg-yellow-lp-200 text-yellow-lp-100",
        ESCALATED: "bg-purple-lp-100 text-purple-lp-800",
        "ON HOLD": "bg-gray-lp-200 text-gray-lp-300",
        SOLVED: "bg-green-lp-300 text-green-lp-400",
        CLOSED: "bg-chocolate-lp-200 text-chocolate-lp-100"
      } as any
      return obj[status] ?? "bg-gray-lp-200 text-gray-lp-300"
    }
    return {
      label: statusLabel(),
      style: style()
    }
  }

  get isClaimInformation() {
    const action = this.modelValue.action.toUpperCase()
    return action === "CLAIM";
  }
  
  get isCsInformation() {
    const action = this.modelValue.action.toUpperCase()
    return action === "CS";
  }
  
  get isEligibleCategory() {
    return this.modelValue.isEligibleCategory;
  }
}
</script>