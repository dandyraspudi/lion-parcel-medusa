<template>
  <div
    class="w-11/12 py-4 mt-6 bg-white rounded-lg border border-gray-lp-1400 flex-col justify-start gap-2 inline-flex"
  >
    <div
      class="w-[752px] justify-between items-center inline-flex border-b pb-4 px-6"
    >
      <div
        class="grow shrink basis-0 text-gray-lp-300 text-base font-semibold font-montserrat"
      >
        Alamat Pick Up
      </div>
    </div>
    <div class="w-[755px] justify-start items-center gap-2 inline-flex px-6">
      <div
        class="grow shrink basis-0 flex-col justify-start items-start gap-2 inline-flex"
      >
        <div class="self-stretch justify-between items-center inline-flex">
          <div class="justify-start items-center gap-2 flex">
            <div
                v-if="data.pickupCorporateAddress.pcaIsDefault"
              class="px-2 bg-gray-lp-200 rounded justify-center items-center gap-2 flex"
            >
              <div
                class="text-center text-gray-lp-300 text-sm font-medium font-montserrat"
              >
                Utama
              </div>
            </div>
            <div
              class="text-center text-gray-lp-300 text-sm font-bold font-montserrat"
            >
              {{ data.pickupCorporateAddress.pcaName }}
            </div>
          </div>
        </div>
        <div class="flex-col justify-start items-start gap-4 flex">
          <div class="flex-col justify-start items-start gap-1 flex">
            <div class="text-left">
              <span
                class="w-[755px] text-gray-lp-300 text-sm font-semibold font-montserrat"
                >{{ data.pickupCorporateAddress.pcaPicName }}</span
              >
              <span
                class="w-[755px] text-gray-lp-300 text-sm font-normal font-montserrat"
              >
                - {{ data.pickupCorporateAddress.pcaPhoneNumber }}</span
              >
            </div>
            <div class="flex-col justify-start items-start gap-1 flex">
              <div
                class="w-[755px] text-gray-lp-1800 text-sm font-medium font-montserrat"
              >
                {{ data.pickupCorporateAddress.pcaDistrictName }}
              </div>
              <div
                class="w-[755px] text-gray-lp-1800 text-sm font-medium font-montserrat"
              >
               {{ data.pickupCorporateAddress.pcaAddress }}
              </div>
            </div>
          </div>
          <div class="w-[755px] justify-start items-end gap-1 inline-flex">
            <img
              src="@/app/ui/assets/svg/pin-location.svg"
              class="w-4 h-4"
              alt="up"
            />
            <div class="w-[755px] text-gray-lp-300 text-sm font-normal font-montserrat">
              Titik koordinat : {{ data.pickupCorporateAddress.pcaLatlon }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { ListPickupDetail } from "@/domain/entities/ListPickupDetail";
import { Vue, prop } from "vue-class-component";

class Props {
  data = prop<ListPickupDetail>({
    default: new ListPickupDetail()
  });
}


export default class CardAddress extends Vue.with(Props)  {

}
</script>