<template>
    <div class="relative flex flex-col" v-click-outside="() => onCloseAnywhere(false)">
      <div class="text-12px xxl:text-14px text-gray-lp-300 font-semibold">{{ $t('bookingShipment.column.chargeableWeight') }}</div>
      <div class="flex">
        <div class="text-20px flex items-center cursor-pointer ml-2 text-red-lp-100 font-semibold">
            {{ chargeableWeight }} Kg
        </div>
  
        <div 
          class="flex items-center ml-2"
          @click="toggleTooltip($event)"
          v-click-outside="() => onCloseAnywhere(false)"
        >
          <img
            alt="up"
            :class="`cursor-pointer ${isShow ? '' : 'hidden'}`"
            src="@/app/ui/assets/svg/chevron-up-light.svg"
          />
          <img
            alt="down"
            :class="`cursor-pointer ${isShow ? 'hidden' : ''}`"
            src="@/app/ui/assets/svg/chevron-down-light.svg"
          />
        </div>
      </div>

      <!-- POPUP -->
      <OverlayPanel ref="opTooltip" appendTo="body" class="w-auto" :unstyled="true">
        <div style="margin-left: -14px; margin-right: -14px; width: 300px;">
            <div class="border-b border-gray-lp-400 px-4 py-2">
                <div class="inline-flex justify-between">
                    <div class="font-semibold text-16px">Detail berat barang</div>
                </div>
            </div>
            <div class="flex flex-col pb-2 gap-1 p-4 text-14px xxl:text-14px text-black-lp-100">
                <div class="flex flex-row gap-1">
                    <div class="flex flex-grow">
                        Total barang
                    </div>
                    <div class="text-1px text-right">
                        {{ totalItem }}
                    </div>
                </div>
                <div :class="`flex flex-row gap-1 ${isGrossWeight && !isCampaign ? 'text-black-lp-100' : 'text-gray-lp-600'}`">
                    <div class="flex flex-grow">
                        Total berat kotor
                    </div>
                    <div class="text-1px text-right">
                        {{ totalGrossWeight }} kg
                    </div>
                </div>
                <div :class="`flex flex-row gap-1 text-gray-lp-600 ${
                  isVolumeWeight && !isCampaign
                        ? 'text-black-lp-100'
                        : 'text-gray-lp-600'
                    }`">
                    <div class="flex flex-grow">
                        Total berat dimensi
                    </div>
                    <div class="text-1px text-right">
                        {{ totalDimensionWeight }} kg
                    </div>
                </div>
            </div>
            <div class="px-4"><hr></div>
            <div class="flex flex-row pb-2">
                <div class="flex flex-grow text-black-lp-100 text-14px xxl:text-14px float-left pl-4 pt-2">
                    Berat dikenakan biaya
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
    chargeableWeight = prop<any>({
      default: "0",
    });
    isVolumeWeight = prop<boolean>({
      required: true,
    });
    isCampaign = prop<boolean>({
      required: true,
    });
    isGrossWeight = prop<boolean>({
      required: true,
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

    updateData() {
        //
    }

    showDownloadChoice() {
        this.isShow = !this.isShow;
    }

    onCloseAnywhere(value: boolean) {
        this.isShow = value;
    }

    toggleTooltip(event: any) {
        this.showDownloadChoice();
        const refs: any = this.$refs;
        refs["opTooltip"].toggle(event);
    }

    hideToggle(event: any) {
        const refs: any = this.$refs;
        refs["opTooltip"].hide(event);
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
  