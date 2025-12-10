<template>
  <div class="border border-gray-lp-100 bg-white rounded-xl shadow-lg p-3 w-full">
    <div class="flex items-center">
      <img
        src="@/app/ui/assets/svg/ics_o_commodity.svg"
        class="w-4.5 max-w-none"
        alt="commodity-icon"
      />
      <div class="text-14px font-semibold pl-2">
        {{ $t("bookingV3.commodity") }}
      </div>
      <div
        class="flex bg-green-lp-500 rounded-lg text-green-lp-200 px-2 text-12px items-center ml-2"
      >
        <img
          src="@/app/ui/assets/svg/ics_f_announce_green.svg"
          class="w-5 h-5 max-w-none"
          alt="announce-fill"
        />
        <div class="pl-2">{{ $t("bookingV3.commodityNote") }}</div>
        <a
          tabIndex="-1"
          class="font-semibold underline cursor-pointer pl-1"
          href="https://lionparcel.com/sk"
          target="_blank"
          >{{ $t("bookingV3.commodityTnC") }}</a
        >
      </div>
    </div>
    <SelectSearch
      :id="`select_search_komoditas_${id}`"
      class="mt-1.5"
      :options="commodities"
      :isLoading="isLoadingCommodity"
      @filter="fetchCommodityList"
      keyName="name"
      keyValue="code"
      :placeholder="$t('bookingV3.commodityPlaceholder')"
      v-model="modelValue.commodity"
      :isShowErrorMessage="true"
      :isShowErrorIndicator="errorIndicator"
      :errorCaption="errorMessage"
      @change="changeCommodities"
      @focus="onFocusCommodityList"
      maxHeight="270px"
      useInfiniteScroll
      @scrolled="fetchCommodityListInfiniteScroll"
      idInput="commodity-booking"
      autoUpDown
      isSearchIcon
      isViewAll
      @clickViewAll="disabled ? {} : clickViewAll()"
      :isDisabled="disabled"
      :disabledBackground="disabled"
      :isFirstLanding="true"
      :errorMessage="$t('bookingV3.commodityNotFound')"
    >
      <template v-slot:custom-option="{ item }">
        <div class="w-full flex flex-row justify-between items-center">
          <div>
            {{ item.name }}
          </div>
          <div class="flex flex-row ml-1 items-center">
            <span
              v-if="item.isQuarantine"
              class="bg-yellow-lp-200 rounded text-center text-yellow-lp-100 font-medium text-xs px-1"
            >
              K
            </span>
            <span
              v-if="item.isDangerousGoods"
              class="ml-1 bg-red-lp-600 rounded text-center text-red-lp-1600 font-medium text-xs px-1"
            >
              DG
            </span>
          </div>
        </div>
      </template>
      <template v-slot:selected-info="{ selected }">
        <div class="flex flex-row ml-1 items-center">
          <span
            v-if="selected && selected.isQuarantine"
            class="bg-yellow-lp-200 rounded text-center text-yellow-lp-100 font-medium text-xs px-1"
          >
            K
          </span>
          <span
            v-if="selected && selected.isDangerousGoods"
            class="ml-1 bg-red-lp-600 rounded text-center text-red-lp-1600 font-medium text-xs px-1"
          >
            DG
          </span>
        </div>
      </template>
    </SelectSearch>
    <div v-if="isLoadingCommodity" class="grid grid-cols-3 gap-2 mt-2">
      <div>
        <Skeleton width="100%" height="1.5rem" />
      </div>
      <div>
        <Skeleton width="100%" height="1.5rem" />
      </div>
      <div>
        <Skeleton width="100%" height="1.5rem" />
      </div>
    </div>
    <div
      v-else-if="!isLoadingCommodity && isErrorCommodity"
      class="flex justify-between items-center pt-2"
    >
      <div>
        <div class="text-12px">
          {{ $t("bookingV3.commodityRecommendationErrorTitle") }}
        </div>
        <div class="text-10px text-gray-lp-800">
          {{ $t("bookingV3.commodityRecommendationErrorMessage") }}
        </div>
      </div>
      <div
        class="flex flex-row cursor-pointer"
        @click="getCommodityRecommendedList"
      >
        <img
          src="@/app/ui/assets/svg/reload-red.svg"
          class="w-4 h-4 mr-1 max-w-none"
          alt="reload-icon"
        />
        <div class="text-10px text-red-lp-100">
          {{ $t("bookingV3.commodityRecommendationErrorButton") }}
        </div>
      </div>
    </div>
    <div v-else class="grid grid-cols-3 gap-2 mt-2 recommendation-container">
      <div
        v-for="recommend in dataRecommendedCommodities"
        :key="recommend.commodity_id"
      >
        <label
          :class="
            `border rounded-lg px-2 py-1 flex justify-between cursor-pointer ${
              isSelectedRecommendation(recommend.commodity_code)
                ? 'border-red-lp-100 bg-pink-lp-200 text-red-lp-1600'
                : 'border-gray-lp-400 hover:bg-gray-lp-1800 hover:text-gray-lp-300'
            } ${disabled ? 'cursor-not-allowed opacity-50' : ''}`
          "
          @mouseenter="toggleTooltip($event, recommend.commodity_code)"
          @mouseleave="toggleTooltip($event, recommend.commodity_code)"
          class="relative block overflow-hidden"
        >
          <input
            type="radio"
            :name="`commodity-recommendation-${id}`"
            :value="recommend.commodity_code"
            :checked="isSelectedRecommendation(recommend.commodity_code)"
            :id="`commodity-${recommend.commodity_code}-${id}`"
            @change="() => disabled ? {} : onChoose(recommend)"
            class="z-10 absolute opacity-0"
            :disabled="disabled"
          />
          <div class="flex justify-between items-center w-full">
            <div class="text-12px overflow-ellipsis whitespace-nowrap overflow-hidden">
              {{
                ellipsisText(
                  accountIsNonForeign
                    ? recommend.commodity_name
                    : recommend.commodity_name_en,
                  16
                )
              }}
            </div>
            <div class="flex flex-row ml-1 items-center">
              <span
                v-if="recommend.isQuarantine"
                class="bg-yellow-lp-200 rounded text-center text-yellow-lp-100 font-medium text-xs px-1"
              >
                K
              </span>
              <span
                v-if="recommend.isDangerousGoods"
                class="ml-1 bg-red-lp-600 rounded text-center text-red-lp-1600 font-medium text-xs px-1"
              >
                DG
              </span>
            </div>
          </div>
        </label>
        <OverlayPanel
          :ref="recommend.commodity_code"
          appendTo="body"
          style="width: 190px;font-weight: 400;"
          :style="{
            backgroundColor: '#ffffff',
            color: '#4D4D4D'
          }"
        >
          <div class="w-full flex flex-col text-12px">
            <div>
              {{
                accountIsNonForeign
                  ? recommend.commodity_name
                  : recommend.commodity_name_en
              }}
            </div>
          </div>
        </OverlayPanel>
      </div>
    </div>
  </div>

  <CommodityModalAll
    v-if="isModalViewAll"
    @close="isModalViewAll = $event"
    v-model="modelValue.commodity"
    @change="onChoose"
  />
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import { Commodity, CommodityList } from "@/domain/entities/Commodity";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { CommodityController } from "@/app/ui/controllers/CommodityController";
import { debounce } from "lodash";
import { RequestListCommodity } from "@/data/payload/api/CommodityApiRequest";
import { ellipsisString } from "@/app/infrastructures/misc/Utils";
import OverlayPanel from "primevue/overlaypanel";
import CommodityModalAll from "./modal-all-commodity.vue";
import { commoditySchema } from "./validation-commodity";
import { parseZodError, validationCurrentIndex } from "../../utils";
import { CommodityData } from "@/domain/entities/BulkBooking";
import { ErrorBookingV3, ConfigValidationForm } from '@/domain/entities/CreateBookingV3';
import { SttAdjustmentRule } from "@/domain/entities/ShipmentBooking";

class Props {
  modelValue = prop<any>({
    required: true
  });
  id = prop<string>({
    required: true,
    default: ""
  });
  commodityIndex = prop<number>({
    required: true,
    default: 0
  });
  currentIndex = prop<number>({
    required: true,
    default: 0
  });
  error = prop<ErrorBookingV3>({
    required: true
  });
  configCommodity = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object,
  });
  isEditForm = prop<boolean>({
    default: false
  });
}

@Options({
  components: {
    OverlayPanel,
    CommodityModalAll
  },
  watch: {
    currentIndex(index: number) {
      if (index === 0) this.isFocused = false;
      if (!this.isEditForm) {
        if (validationCurrentIndex(this.commodityIndex, index)) {
          this.isFocused = true;
        }
      }
    },
    "modelValue.commodity.name"() {
      if (!this.isEditForm) {
        this.isFocused = true;
      }
    }
  }
})
export default class CommoditySection extends Vue.with(Props) {
  dataListCommodities: Commodity[] = [];
  dataRecommendedCommodities: Commodity[] = [];
  errorCommodity = false;
  isCommodityNotFound = false;
  isModalViewAll = false;
  isFocused = false;

  mounted() {
    if (this.isEditForm) {
      this.fetchCommodityList("");
    }
    this.getCommodityRecommendedList();
  }

  get disabled() {
    return this.configCommodity.rule.includes(ConfigValidationForm.NON_EDITABLE)
  }

  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
  }
  get isLoadingCommodity() {
    return CommodityController.isLoading;
  }
  get isErrorCommodity() {
    return CommodityController.isError;
  }
  get commodities() {
    if (this.isCommodityNotFound) return []
    const commodityList =
      this.dataListCommodities instanceof CommodityList
        ? this.dataListCommodities.data
        : this.dataListCommodities;
    return commodityList.map((item) => {
      return {
        id: item.commodity_id,
        name: this.accountIsNonForeign
          ? item.commodity_name
          : item.commodity_name_en,
        code: item.commodity_code,
        status: item.commodity_status,
        isDangerousGoods: item.isDangerousGoods,
        isQuarantine: item.isQuarantine
      };
    });
  }

  fetchCommodityList = debounce(async (search: string) => {
    const commodities = await CommodityController.getCommodityList(
      new RequestListCommodity({
        search: search,
        page: 1,
        limit: 20,
        commodityStatus: "active"
      })
    );
    this.isCommodityNotFound = !commodities.data.length;
    this.dataListCommodities = commodities.data;
  }, 250);
  async fetchCommodityListInfiniteScroll(search = "") {
    CommodityController.commodities.pagination.page++;
    const commodities = await CommodityController.getCommodityList(
      new RequestListCommodity({
        search,
        page: CommodityController.commodities.pagination.page,
        limit: 20,
        commodityStatus: "active"
      })
    );
    this.isCommodityNotFound = false;
    this.dataListCommodities.push(...commodities.data);
  }
  changeCommodities() {
    this.errorCommodity = !this.modelValue.commodity;
    this.isCommodityNotFound = false;
    this.$emit("onChangeCommodities");
    this.$emit("select-commodity");
  }
  onFocusCommodityList() {
    // this.setFieldIndex(11);
    this.$emit("update:currentIndex", this.commodityIndex);
    if (!this.isEditForm) {
      this.isFocused = true;
      this.getCommodityList();
    }
  }

  async getCommodities(options: {
    limit: number;
    isRecommendedOnly?: boolean;
    page?: number;
    commodityStatus?: string;
  }) {
    const commodities = await CommodityController.getCommodityList(
      new RequestListCommodity({
        page: options.page || 1,
        limit: options.limit,
        commodityStatus: options.commodityStatus || "active",
        ...(options.isRecommendedOnly && {
          isRecommendedOnly: options.isRecommendedOnly
        })
      })
    );
    return commodities.data;
  }

  async getCommodityList() {
    this.dataListCommodities = await this.getCommodities({ limit: 20 });
    this.isCommodityNotFound = false;
  }

  async getCommodityRecommendedList() {
    this.dataRecommendedCommodities = await this.getCommodities({
      limit: 3,
      isRecommendedOnly: true
    });
    this.isCommodityNotFound = false;
  }
  ellipsisText(val: string, length: number) {
    return ellipsisString(val, length);
  }
  toggleTooltip(event: any, code: string) {
    const refs: any = this.$refs;
    refs[code].toggle(event);
  }
  onChoose(val: any) {
    const selectedValue: any = {
      id: val.commodity_id,
      name: this.accountIsNonForeign
        ? val.commodity_name
        : val.commodity_name_en,
      code: val.commodity_code,
      status: val.commodity_status,
      isDangerousGoods: val.isDangerousGoods,
      isQuarantine: val.isQuarantine
    };
    this.modelValue.commodity = selectedValue;
    this.dataListCommodities = [val];

    this.$emit("select-commodity");
  }
  isSelectedRecommendation(val: any) {
    if (this.modelValue) {
      return val === this.modelValue.commodity?.code;
    }
    return false;
  }
  clickViewAll() {
    this.isModalViewAll = !this.isModalViewAll;
  }
  get errorIndicator() {
    const value = this.modelValue.commodity
      ? this.modelValue.commodity
      : new CommodityData();
    if (this.isFocused) {
      return !!parseZodError(commoditySchema, value);
    }
    return false;
  }
  get errorMessage() {
    const value = this.modelValue.commodity
      ? this.modelValue.commodity
      : new CommodityData();
    if (this.isFocused) {
      const message = parseZodError(commoditySchema, value);
      this.error.commodity = message;
      return message
    }
    this.error.commodity = "";
    return "";
  }
}
</script>

<style scoped>
.recommendation-container:has(input:focus-visible) {
  outline: 2px solid currentColor;
  outline: 2px solid Highlight;
  outline: 2px solid -webkit-focus-ring-color;
}
</style>
