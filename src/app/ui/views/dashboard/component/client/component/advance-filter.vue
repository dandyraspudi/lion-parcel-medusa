<template>
    <div
      :class="
        `advanced-filter inline-block relative bottom-0 left-0 text-12px xxl:text-14px mr-2 w-250px`
      "
      v-click-outside="
        () => {
          if (isChevron) {
            openFilter = true;
            isChevron = false;
          } else if (openFilter) {
            openFilter = false;
          }
        }
      "
    >
      <div
        :class="
          `bg-white ${
            openFilter && !isDisabled ? 'rounded-t' : 'rounded'
          } border text-black-lp-300 leading-tight px-3 py-2.5 xxl:py-2.5 pr-8 font-normal`
        "
        style="cursor: pointer"
        @click="
          () => {
            openFilter = !openFilter;
          }
        "
      >
        <div class="flex flex-row">
          <span :class="isDisabled && 'opacity-50'">
            Filter
            <span class="text-red-lp-100"
              >{{ sumFilter !== 0 ? `(${sumFilter})` : "" }}
            </span>
          </span>
        </div>
        <div
          class="absolute inset-y-0 right-0 flex items-center px-2"
          style="cursor: pointer"
        >
          <img
            v-if="openFilter"
            src="@/app/ui/assets/svg/chevron-up.svg"
            :class="`w-4  ${sumFilter > 0 ? 'arrow-red' : ''}`"
            alt="up"
          />
          <img
            v-else
            src="@/app/ui/assets/svg/chevron-down.svg"
            :class="`w-4  ${sumFilter > 0 ? 'arrow-red' : ''}`"
            @click="
              () => {
                isChevron = true;
              }
            "
            alt="down"
          />
        </div>
      </div>
      <component
        :is="'BottomSheet'"
        title="Filter"
        :class="
          `select w-full bg-white absolute border border-t-0 border-gray-lp-400 rounded-b-md px-4 z-50 overflow-auto`
        "
        style="max-height: 60vh"
        :maxSheetHeight="70"
        v-model="openFilter"
        v-show="isMobile ? true : openFilter && !isDisabled"
      >
        <div class="relative filter-container-client">
          <div
            v-if="sumFilter > 0"
            @click="resetFilter"
            class="relative cursor-pointer w-full mb-4"
          >
            <span class="text-red-lp-100 text-sm font-semibold md:font-normal md:text-12px absolute top-0 right-0 mt-2 mr-2"
              >Reset</span
            >
          </div>

  
          <div class="px-1 py-4 border-b border-gray-lp-400">
            <div
              class="font-bold text-base lg:font-normal text-gray-lp-300 md:text-12px xxl:text-14px mb-4"
            >
              Jenis layanan
            </div>
            <lp-radio
              customClass="radio-style"
              name="product"
              :options="optionProduct"
              :labels="labelProduct"
              v-model="filterClientDashboard.product"
            ></lp-radio>
          </div>
  
          <div class="px-1 py-4 border-b border-gray-lp-400">
            <div
              class="font-bold text-base lg:font-normal text-gray-lp-300 md:text-12px xxl:text-14px mb-4"
            >
              Jenis pengiriman
            </div>
            <lp-radio
              customClass="radio-style"
              name="delivery"
              :options="optionsDeliveryType"
              :labels="labelDeliveryType"
              v-model="filterData.deliveryType"
              @onClick="setDeliveryType"
            ></lp-radio>
          </div>

          <div class="sticky bottom-0">
            <div
              class="absolute w-screen bg-white"
              style="bottom: -20px; margin-left: -20px; height: 70px; z-index: -1;"
            ></div>
            <LpButton
              isWidthFull
              title="Terapkan"
              textColor="white"
              fontBold
              @click="onChange"
            />
          </div>
        </div>
      </component>
    </div>
  </template>
  <script lang="ts">
  import { Options, Vue, prop } from "vue-class-component";
  import Checkbox from "primevue/checkbox";
  import LpRadio from "@/app/ui/components/lp-radio/index.vue";
  import BottomSheet from "@/app/ui/components/bottom-sheet/index.vue";
  import { DashboardController } from "@/app/ui/controllers/DashboardController";
  
  class Prop {
    isDisabled = prop<boolean>({
      type: Boolean,
      default: false
    });
    optionDeliveryType = prop<any>({
        required: true
    });
    optionProduct = prop<any>({
        required: true
    });
    labelProduct = prop<any>({
        required: true
    });
  }
  
  @Options({
    emits: ["change", "update:modelValue"],
    components: {
      Checkbox,
      LpRadio,
      BottomSheet
    }
  })
  export default class AdvanceFilter extends Vue.with(Prop) {
    isMobile = false;
  
    mounted(): void {
      this.setMobileSize();
  
      window.addEventListener("resize", () => {
        this.setMobileSize();
      });
      this.filterData.product = this.filterClientDashboard.product.value
      this.filterData.deliveryType = this.filterClientDashboard.deliveryType.value
    }
    isChevron = false;
    openFilter = false;
    filterData: any = {
        product: "",
        deliveryType: "",
    };
    get optionsDeliveryType() {
        return this.optionDeliveryType.map((opt:any) => opt.value)
    }
    get labelDeliveryType() {
        return this.optionDeliveryType.map((opt:any) => opt.name)
    }
  
    get filterClientDashboard() {
        return DashboardController.filterCorporateDashboard;
    }
  
    async resetFilter() {
        DashboardController.filterCorporateDashboard.product = {name: 'Semua Layanan', value: 'all'}
        DashboardController.filterCorporateDashboard.deliveryType = {name: "Semua Pengiriman", value: "all"}
        this.onChange();
    }
  
    get sumFilter() {
      return (
        (DashboardController.filterCorporateDashboard.product.value !== "all" ? 1 : 0) +
        (DashboardController.filterCorporateDashboard.deliveryType.value !== "all" ? 1 : 0)
      );
    }
  
    onChange() {
      this.$emit("change", this.filterClientDashboard);
      this.$emit("update:modelValue", this.filterClientDashboard);
  
      if (this.isMobile) {
        this.openFilter = false;
      }
    }
  
    setMobileSize() {
      this.isMobile = window.innerWidth <= 599;
    }

    setDeliveryType() {
        DashboardController.filterCorporateDashboard.deliveryType = this.optionDeliveryType.find((item:any) => item.value === this.filterData.deliveryType);
    };
  }
  </script>
  <style scoped>
  .advanced-filter ::v-deep(.select) {
    padding: 0 0 0 5px;
  }
  .advanced-filter ::v-deep(.custom-select .select) {
    padding: 8px 12px;
  }
  .advanced-filter ::v-deep(.select::-webkit-scrollbar) {
    background: transparent;
    width: 4px;
    left: -10px;
  }
  .advanced-filter ::v-deep(.select::-webkit-scrollbar-track) {
    background: transparent;
  }
  .advanced-filter ::v-deep(.select::-webkit-scrollbar-thumb) {
    width: 3px;
    background: #d4d5d8;
    @apply rounded-lg;
  }
  .advanced-filter ::v-deep(.select::-webkit-scrollbar-corner) {
    background-color: transparent;
  }
  </style>
  <style>
  .advanced-filter .p-checkbox .p-checkbox-box.p-highlight {
    background-color: #b82025 !important;
    border-color: #b82025 !important;
  }
  .advanced-filter .p-focus {
    border-color: #b82025 !important;
    box-shadow: 0 0 0 0.2rem #f9bdc8 !important;
  }
  .advanced-filter .p-checkbox:hover {
    border-color: #f9bdc8 !important;
  }
  
  @media (max-width: 768px) {
    .radio-style, .checkbox-style {
      @apply border-b border-gray-lp-200 py-3 font-medium mt-0 mb-0;
    }
  
    .radio-label-style {
      @apply font-medium;
    }
  }

  .filter-container-client {
    @media (min-width: 600px) {
      width: 300px; 
    };
  }
  </style>
  