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
      :is="isMobile ? 'BottomSheet' : 'div'"
      title="Filter"
      :class="
        `select w-full bg-white absolute border border-t-0 border-gray-lp-400 rounded-b-md px-4 z-50 overflow-auto`
      "
      style="max-height: 60vh"
      :maxSheetHeight="70"
      v-model="openFilter"
      v-show="isMobile ? true : openFilter && !isDisabled"
    >
      <div class="relative advance-filter-container">
        <div
          v-if="sumFilter > 0"
          @click="resetFilter"
          class="relative cursor-pointer w-full mb-4"
        >
          <span class="text-red-lp-100 text-sm font-semibold md:font-normal md:text-12px absolute top-0 right-0 mt-2 mr-2"
            >Reset</span
          >
        </div>

        <!-- product -->
        <div class="px-1 py-4 border-b border-gray-lp-400">
          <div
            class="font-bold text-base lg:font-normal text-gray-lp-300 lg:text-12px xxl:text-14px mb-4"
          >
            Produk
          </div>
          <div class="w-2/2">
            <div
              v-for="(product, index) in productOptions"
              :key="index"
              class="p-field-checkbox mb-3 text-gray-lp-300 checkbox-style"
            >
              <Checkbox
                name="product"
                :id="product"
                :value="product"
                v-model="filterData.product"
                @click="() => isMobile ? () => null : onChange()"
              />
              <label :for="product" class="ml-2.5 font-semibold md:font-normal text-gray-lp-300">{{
                product
              }}</label>
            </div>
          </div>
        </div>

        <!-- status -->
        <div class="px-1 py-4 border-b border-gray-lp-400">
          <div
            class="font-bold text-base lg:font-normal text-gray-lp-300 md:text-12px xxl:text-14px mb-4"
          >
            Status Pengiriman
          </div>
          <div class="w-2/2">
            <div
              v-for="(status, index) in deliveryStatuses"
              :key="index"
              class="p-field-checkbox mb-3 text-gray-lp-300 checkbox-style"
            >
              <Checkbox
                name="status"
                :id="status"
                :value="status"
                v-model="filterData.status"
                @click="() => isMobile ? () => null : onChange()"
              />
              <label :for="status" class="ml-2.5 font-semibold md:font-normal text-gray-lp-300">{{
                status
              }}</label>
            </div>
          </div>
        </div>

        <div class="px-1 py-4 border-b border-gray-lp-400">
          <div
            class="font-bold text-base lg:font-normal text-gray-lp-300 md:text-12px xxl:text-14px mb-4"
          >
            Tipe Pengiriman
          </div>
          <lp-radio
            customClass="radio-style"
            name="cod"
            :options="codOptions"
            :labels="codLabels"
            v-model="filterData.codType"
            @onClick="() => isMobile ? () => null : onChange()"
          ></lp-radio>
        </div>

        <!-- performa pengiriman -->
        <div
          v-if="isPerformaPengiriman"
          class="px-1 py-4 border-b border-gray-lp-400"
        >
          <div
            class="font-bold text-base lg:font-normal text-gray-lp-300 md:text-12px xxl:text-14px mb-4"
          >
            Performa Pengiriman
          </div>
          <lp-radio
            name="performance"
            :options="performanceOptions"
            :labels="performanceLabels"
            v-model="filterData.statusPerformance"
            @onClick="() => isMobile ? () => null : onChange()"
          ></lp-radio>
        </div>
        <div v-if="isMobile" class="sticky bottom-0">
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
import { TrackDeliveryController } from "@/app/ui/controllers/TrackDeliveryController";
import LpRadio from "@/app/ui/components/lp-radio/index.vue";
import {
  codOptions,
  codLabels,
  performanceOptions,
  performanceLabels,
  deliveryStatusesPerformanceDelivery,
  deliveryStatusesActiveDelivery,
  deliveryStatusesHistoryDelivery
} from "../modules/index";
import { ProductSender } from "@/domain/entities/Product";
import { ProductController } from "@/app/ui/controllers/ProductController";
import { ApiRequestList } from "@/domain/entities/MainApp";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import BottomSheet from "@/app/ui/components/bottom-sheet/index.vue";

class Prop {
  isDisabled = prop<boolean>({
    type: Boolean,
    default: false
  });
  routerName = prop<string>({
    type: String,
    default: "pengiriman-aktif"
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
    this.getProductSenderList();

    window.addEventListener("resize", () => {
      this.setMobileSize();
    });
  }
  isChevron = false;
  openFilter = false;
  productOptions: string[] = [];
  async getProductSenderList(): Promise<void> {
    const res: ResponsePayloadV2 = await ProductController.getProductSenderList(
      new ApiRequestList({
        page: 1,
        limit: 100,
        isNoLimit: true,
        status: "active"
      })
    );
    if (res.data.length) {
      this.productOptions = res.data.map(
        (item: ProductSender) => item.productTypeCode
      );
    }
  }
  codOptions = codOptions;
  codLabels = codLabels;
  performanceOptions = performanceOptions;
  performanceLabels = performanceLabels;

  get filterData() {
    return TrackDeliveryController.advanceFilterData;
  }

  async resetFilter() {
    TrackDeliveryController.setDefaultAdvanceFilter();
    await TrackDeliveryController.initDataTrackingList();
  }

  get sumFilter() {
    return (
      TrackDeliveryController.advanceFilterData.status.length +
      TrackDeliveryController.advanceFilterData.product.length +
      (TrackDeliveryController.advanceFilterData.codType.length > 0 ? 1 : 0) +
      (TrackDeliveryController.advanceFilterData.statusPerformance.length > 0 &&
      this.isPerformaPengiriman
        ? 1
        : 0)
    );
  }

  onChange() {
    this.$emit("change", this.filterData);
    this.$emit("update:modelValue", this.filterData);

    if (this.isMobile) {
      this.openFilter = false;
    }
  }

  get deliveryStatuses() {
    const status: any = {
      "pengiriman-aktif": deliveryStatusesActiveDelivery,
      "riwayat-pengiriman": deliveryStatusesHistoryDelivery,
      "performa-pengiriman": deliveryStatusesPerformanceDelivery
    };

    return status[this.routerName];
  }

  get isPerformaPengiriman() {
    return this.routerName === "performa-pengiriman";
  }

  setMobileSize() {
    this.isMobile = window.innerWidth <= 1270;
  }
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

@media (min-width: 600px) and (max-width: 975px) {
  .advance-filter-container {
    width: 500px;
  } 
}
</style>
