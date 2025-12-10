<template>
  <div :id="id" class="relative flex flex-col py-1 px-2 rounded-lg bg-gray-lp-1000 border border-gray-lp-1400" v-click-outside="() => onCloseAnywhere(false)">
    <div class="text-12px text-gray-lp-300 font-semibold">{{ $t('bookingV3.shipment.chargeableWeight.label') }}</div>
    <div class="flex mt-1">
      <div class="text-16px flex items-center cursor-pointer text-gray-lp-300 font-semibold">
          {{ chargeableWeight }} kg
      </div>
      <button 
        class="flex items-center ml-0.5"
        @mousedown="isMouseDown = true"
        @mouseup="isMouseDown = false"
        @click="toggleTooltip($event)"
        @focus="onFocusTrigger($event)"
        @blur="hideToggle"
        @keydown="onKeydownTrigger($event)"
        v-click-outside="() => onCloseAnywhere(false)"
      >
        <img
          alt="up"
          :class="`cursor-pointer w-4 ${isShow ? '' : 'hidden'}`"
          src="@/app/ui/assets/svg/chevron-up-new.svg"
        />
        <img
          alt="down"
          :class="`cursor-pointer w-4 ${isShow ? 'hidden' : ''}`"
          src="@/app/ui/assets/svg/chevron-down-new.svg"
        />
      </button>
    </div>

    <!-- POPUP -->
    <OverlayPanel ref="opTooltipWeightCost" appendTo="body" class="w-auto" :unstyled="true">
      <div style="margin-left: -14px; margin-right: -14px; width: 300px;">
          <div class="border-b border-gray-lp-400 px-4 py-2">
              <div class="inline-flex justify-between">
                  <div class="font-semibold text-14px text-gray-lp-300">{{ $t('bookingV3.shipment.chargeableWeight.detail') }}</div>
              </div>
          </div>
          <div class="flex flex-col pb-2 gap-1 p-4 text-14px xxl:text-14px text-black-lp-100">
              <div class="flex flex-row gap-1">
                  <div class="flex flex-grow">
                      {{ $t('bookingV3.shipment.chargeableWeight.totalItem') }}
                  </div>
                  <div class="text-1px text-right">
                      {{ totalItem }}
                  </div>
              </div>
              <div :class="`flex flex-row gap-1 ${isGrossWeight && !isCampaign ? 'text-black-lp-100' : 'text-gray-lp-600'}`">
                  <div class="flex flex-grow">
                      {{ $t('bookingV3.shipment.chargeableWeight.totalGrossWeight') }}
                  </div>
                  <div class="text-1px text-right">
                      {{ String(totalGrossWeight).replaceAll(".", ",") }} kg
                  </div>
              </div>
              <div :class="`flex flex-row gap-1 text-gray-lp-600 ${
                isVolumeWeight && !isCampaign
                      ? 'text-black-lp-100'
                      : 'text-gray-lp-600'
                  }`">
                  <div class="flex flex-grow">
                      {{ $t('bookingV3.shipment.chargeableWeight.totalDimensionWeight') }}
                  </div>
                  <div class="text-1px text-right">
                      {{ String(totalDimensionWeight).replaceAll(".", ",") }} kg
                  </div>
              </div>
          </div>
          <div class="px-4"><hr></div>
          <div class="flex flex-row pb-2">
              <div class="flex flex-grow text-black-lp-100 text-14px xxl:text-14px float-left pl-4 pt-2">
                  {{ $t('bookingV3.shipment.chargeableWeight.label') }}
              </div>
              <div class="text-black-lp-100 text-1px xxl:text-14px pr-4 float-right text-right pt-2">
                  {{ chargeableWeight }} kg
              </div>
          </div>
      </div>
    </OverlayPanel>
  </div>
</template>
  
<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import { AccountController } from "@/app/ui/controllers/AccountController";
import OverlayPanel from "primevue/overlaypanel";
import { on } from "events";

class Props {
  formType = prop<any>({
    default: "",
    type: String
  });
  totalItem = prop<any>({
    default: "0",
  });
  totalGrossWeight = prop<any>({
    default: "0",
  });
  totalDimensionWeight = prop<any>({
    default: "0",
  });
  totalVolumeWeight = prop<any>({
    default: "0",
  });
  chargeableWeight = prop<any>({
    default: "0",
  });
  isCampaign = prop<boolean>({
    required: true,
  });
  id = prop<string>({
    default: "",
    type: String
  });
}
  
@Options({
  emits: ["updateStatusErrorEmbargo"],
  components: { OverlayPanel },
})
export default class WeightCost extends Vue.with(Props) {
  isShow = false;
  
  get dataProfile() {
      return AccountController.accountData;
  }

  showDownloadChoice() {
      this.isShow = !this.isShow;
  }

  onCloseAnywhere(value: boolean) {
      this.isShow = value;
  }

  isMouseDown = false;
  onFocusTrigger(event: any) {
    if (this.isMouseDown) return;

    this.toggleTooltip(event);
  }
  onKeydownTrigger(e: KeyboardEvent) {
    const refs: any = this.$refs;
    const tooltip = refs["opTooltipWeightCost"];

    if (e.key === "Escape" || e.key === "ArrowDown") {
      this.isShow = false;
      tooltip?.hide(e);
      e.preventDefault();
      return;
    }

    if (e.key === "ArrowUp") {
      this.isShow = true;
      tooltip?.show(e);
      e.preventDefault();
      return;
    }
  }

  toggleTooltip(event: any) {
      this.showDownloadChoice();
      const refs: any = this.$refs;
      refs["opTooltipWeightCost"].toggle(event);
  }

  hideToggle(event: any) {
      const refs: any = this.$refs;
      refs["opTooltipWeightCost"].hide(event);
  }

  get isGrossWeight() {
    const x = Number(this.totalGrossWeight);
    const y = Number(this.totalVolumeWeight);
    return x > y;
  }

  get isVolumeWeight() {
    const x = Number(this.totalGrossWeight);
    const y = Number(this.totalVolumeWeight);
    return x < y;
  }
}
</script>

<style scoped>
  .line-through {
    text-decoration: line-through;
  }

  div.top-parent {
    position: absolute;
    bottom: 100%;
  }
</style>
  
