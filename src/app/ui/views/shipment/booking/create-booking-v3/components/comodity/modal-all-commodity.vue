<template>
  <ModalV2
    isCustomTitle
    :showFooter="false"
    contentPadding=""
    :onClose="closeModal"
    :scrollable="false"
    titlePadding="px-8 py-2"
    :ref="onModalRef"
  >
    <template #custom-title>
      <div class="flex gap-8 items-center">
        <div class="text-xl font-semibold">
          {{ $t("bookingV3.commodity") }}
        </div>
        <div class="inline-block relative mr-4 text-12px xxl:text-14px w-full">
          <input
            @input="onSearch"
            @focus="onFocus"
            @blur="onBlur"
            :value="search"
            :placeholder="$t('bookingV3.commodityPlaceholder')"
            :class="
              `${
                search ? 'text-black-lp-200' : 'text-gray-lp-500'
              } block appearance-none w-full bg-white border border-gray-lp-400 px-3 py-2.5 xxl:py-2.5 pl-10 rounded leading-tight focus:outline-none`
            "
          />
          <div class="absolute inset-y-0 left-0 ml-2 items-center px-2 py-2">
            <svg
              class="w-4"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M10 4C8.4087 4 6.88258 4.63214 5.75736 5.75736C4.63214 6.88258 4 8.4087 4 10C4 10.7879 4.15519 11.5681 4.45672 12.2961C4.75825 13.0241 5.20021 13.6855 5.75736 14.2426C6.31451 14.7998 6.97595 15.2417 7.7039 15.5433C8.43185 15.8448 9.21207 16 10 16C10.7879 16 11.5681 15.8448 12.2961 15.5433C13.0241 15.2417 13.6855 14.7998 14.2426 14.2426C14.7998 13.6855 15.2417 13.0241 15.5433 12.2961C15.8448 11.5681 16 10.7879 16 10C16 8.4087 15.3679 6.88258 14.2426 5.75736C13.1174 4.63214 11.5913 4 10 4ZM4.34315 4.34315C5.84344 2.84285 7.87827 2 10 2C12.1217 2 14.1566 2.84285 15.6569 4.34315C17.1571 5.84344 18 7.87827 18 10C18 11.0506 17.7931 12.0909 17.391 13.0615C17.1172 13.7226 16.7565 14.3425 16.3196 14.9054L21.7071 20.2929C22.0976 20.6834 22.0976 21.3166 21.7071 21.7071C21.3166 22.0976 20.6834 22.0976 20.2929 21.7071L14.9054 16.3196C14.3425 16.7565 13.7226 17.1172 13.0615 17.391C12.0909 17.7931 11.0506 18 10 18C8.94943 18 7.90914 17.7931 6.93853 17.391C5.96793 16.989 5.08601 16.3997 4.34315 15.6569C3.60028 14.914 3.011 14.0321 2.60896 13.0615C2.20693 12.0909 2 11.0506 2 10C2 7.87827 2.84285 5.84344 4.34315 4.34315Z"
                fill="#000"
              />
            </svg>
          </div>
          <div
            @click="() => onInput('')"
            class="absolute inset-y-0 right-0 mr-2 items-center px-2 py-2"
          >
            <svg
              v-if="search"
              class="w-4"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M5.29289 5.29289C5.68342 4.90237 6.31658 4.90237 6.70711 5.29289L12 10.5858L17.2929 5.29289C17.6834 4.90237 18.3166 4.90237 18.7071 5.29289C19.0976 5.68342 19.0976 6.31658 18.7071 6.70711L13.4142 12L18.7071 17.2929C19.0976 17.6834 19.0976 18.3166 18.7071 18.7071C18.3166 19.0976 17.6834 19.0976 17.2929 18.7071L12 13.4142L6.70711 18.7071C6.31658 19.0976 5.68342 19.0976 5.29289 18.7071C4.90237 18.3166 4.90237 17.6834 5.29289 17.2929L10.5858 12L5.29289 6.70711C4.90237 6.31658 4.90237 5.68342 5.29289 5.29289Z"
                fill="#000"
              />
            </svg>
          </div>
        </div>
      </div>
    </template>
    <template #content>
      <div class="flex flex-col" v-if="isFocused && search.length" style="height: 70vh;">
        <div
          v-if="isLoadingCommodity"
          class="px-4 py-2 border-b overflow-auto"
          style="max-height: 9rem;"
        >
          <div class="text-base font-bold">
            {{ $t("bookingV3.commoditySearchResult") }}
          </div>
          <div class="grid gap-2 mt-2">
            <Skeleton width="100%" height="2.5rem" />
          </div>
        </div>
        <div
          v-else-if="!isLoadingCommodity && dataSearchCommodities.length"
          class="px-4 py-2"
        >
          <div class="text-base font-bold pb-4">
            {{ $t("bookingV3.commoditySearchResult") }}
          </div>
          <div class="grid grid-cols-4 gap-4 py-2 border-b recommendation-container">
            <label
              v-for="item in dataSearchCommodities"
              :key="item.commodity_id"
              :class="[
                'cursor-pointer relative block overflow-hidden',
                selectedSearchItem === item.commodity_code ? 'bg-gray-lp-1000' : 'hover:bg-gray-lp-1000'
              ]"
              @mousedown="onChoooseCommodity(item)"
            >
              <input
                type="radio"
                :name="`commodity-search-modal`"
                :value="item.commodity_code"
                :id="`search-commodity-${item.commodity_id}`"
                @change="selectedSearchItem = item.commodity_code"
                @keydown.space.prevent="onChoooseCommodity(item)"
                @focus="selectedSearchItem = item.commodity_code"
                class="z-10 absolute opacity-0"
              />
              <div class="break-all text-sm px-2">
                {{
                  ellipsisText(
                    accountIsNonForeign
                      ? item.commodity_name
                      : item.commodity_name_en,
                    40
                  )
                }}
              </div>
            </label>
          </div>
        </div>
        <div v-else class="px-4 py-2">
          <div class="text-base font-bold">
            {{ $t("bookingV3.commoditySearchResult") }}
          </div>
          <div
            class="flex flex-col items-center justify-center"
            style="height: 40vh"
          >
            <img
              src="@/app/ui/assets/svg/noData_filter.svg"
              class="w-20 h-18 mr-1 max-w-none"
              alt="no-data-icon"
            />
            <p class="font-normal text-gray-lp-600">
              {{ $t("bookingV3.commodityEmptySearch") }}
            </p>
          </div>
        </div>
      </div>
      <div class="flex flex-col" v-else style="height: 70vh;">
        <div
          v-if="loadingRecommendedList"
          class="px-4 pb-2 border-b overflow-auto"
          style="max-height: 9rem;"
        >
          <div class="text-base font-bold">
            {{ $t("bookingV3.commodityMostUsed") }}
          </div>
          <div class="grid gap-2 mt-2">
            <Skeleton width="100%" />
            <Skeleton width="100%" />
          </div>
        </div>
        <div
          v-else-if="!loadingRecommendedList && errorRecommendedList"
          class="px-4 py-2 border-b overflow-auto"
          style="max-height: 9rem;"
        >
          <div class="text-base font-bold">
            {{ $t("bookingV3.commodityMostUsed") }}
          </div>
          <div class="flex flex-col items-center justify-center p-4">
            <div class="flex justify-center flex-col items-center">
              <div class="text-12px">
                {{ $t("bookingV3.commodityRecommendationErrorTitle") }}
              </div>
              <div
                class="text-10px text-gray-lp-800 flex items-center space-x-2 pt-2"
              >
                <p>{{ $t("bookingV3.commodityRecommendationErrorMessage") }}</p>
                <LpButton
                  title="Muat ulang"
                  textColor="white"
                  iconLeft="reload-white"
                  sizeIcon="3"
                  @click="getCommodityRecommendedList"
                />
              </div>
            </div>
          </div>
        </div>
        <div
          v-else
          class="px-4 py-2 border-b flex-shrink-0 overflow-auto"
          style="max-height: 9rem;"
        >
          <div class="text-base font-bold">
            {{ $t("bookingV3.commodityMostUsed") }}
          </div>
          <div class="grid grid-cols-4 gap-4 mt-2 recommendation-container">
            <label
              v-for="recommend in dataRecommendedCommodities"
              :key="recommend.commodity_id"
              :class="[
                'cursor-pointer relative block overflow-hidden',
                selectedRecommendedItem === recommend.commodity_code ? 'bg-gray-lp-1000' : 'hover:bg-gray-lp-1000'
              ]"
              @mousedown="onChoooseCommodity(recommend)"
            >
              <input
                type="radio"
                :name="`commodity-recommended-modal`"
                :value="recommend.commodity_code"
                :id="`recommended-commodity-${recommend.commodity_id}`"
                @change="selectedRecommendedItem = recommend.commodity_code"
                @keydown.space.prevent="onChoooseCommodity(recommend)"
                @focus="selectedRecommendedItem = recommend.commodity_code"
                class="z-10 absolute opacity-0"
              />
              <div class="break-all text-sm px-2">
                {{
                  ellipsisText(
                    accountIsNonForeign
                      ? recommend.commodity_name
                      : recommend.commodity_name_en,
                    40
                  )
                }}
              </div>
            </label>
          </div>
        </div>

        <div class="flex" style="height: 70%;">
          <div
            v-if="isLoadingCommodityCategory"
            class="w-2/5 bg-gray-lp-1000 p-4 grid gap-2 overflow-auto"
          >
            <Skeleton width="100%" height="2.5rem" />
            <Skeleton width="100%" height="2.5rem" />
            <Skeleton width="100%" height="2.5rem" />
            <Skeleton width="100%" height="2.5rem" />
            <Skeleton width="100%" height="2.5rem" />
            <Skeleton width="100%" height="2.5rem" />
            <Skeleton width="100%" height="2.5rem" />
            <Skeleton width="100%" height="2.5rem" />
            <Skeleton width="100%" height="2.5rem" />
            <Skeleton width="100%" height="2.5rem" />
            <Skeleton width="100%" height="2.5rem" />
            <Skeleton width="100%" height="2.5rem" />
            <Skeleton width="100%" height="2.5rem" />
          </div>
          <div
            v-else-if="!isLoadingCommodityCategory && errorCategory"
            class="w-2/5 p-4 overflow-auto bg-gray-lp-1000"
          >
            <div class="flex flex-col items-center justify-center p-4">
              <div class="flex justify-center flex-col items-center">
                <div class="text-12px">
                  {{ $t("bookingV3.commodityRecommendationErrorTitle") }}
                </div>
                <div
                  class="text-10px text-gray-lp-800 flex items-center space-x-2 pb-2"
                >
                  {{ $t("bookingV3.commodityRecommendationErrorMessage") }}
                </div>
                <LpButton
                  title="Muat ulang"
                  textColor="white"
                  iconLeft="reload-white"
                  sizeIcon="3"
                  @click="getCommodityCategoryList"
                />
              </div>
            </div>
          </div>
          <div v-else tabIndex="-1" class="w-2/5 bg-gray-lp-1000 p-4 overflow-auto recommendation-container" >
            <label
              v-for="category in dataCommodityCategory"
              :key="category.commodityCategoryCode"
              :class="[
                'flex justify-between py-2 cursor-pointer relative overflow-hidden',
                isCategorySelected(category.commodityCategoryCode) ? 'bg-gray-lp-1600' : 'hover:bg-gray-lp-1600'
              ]"
              @click="getCommodityByCategoryList(category.commodityCategoryCode)"
            >
              <input
                type="radio"
                :name="'commodity-category-selection'"
                :value="category.commodityCategoryCode"
                :id="`category-selection-${category.commodityCategoryCode}`"
                :checked="isCategorySelected(category.commodityCategoryCode)"
                @change="getCommodityByCategoryList(category.commodityCategoryCode)"
                class="z-10 absolute opacity-0"
              />
              <div class="pl-2 text-sm">
                {{
                  accountIsNonForeign
                    ? category.commodityCategoryNameId
                    : category.commodityCategoryNameEn
                }}
              </div>
              <img
                src="@/app/ui/assets/svg/chevron-right.svg"
                class="w-6 h-6 mr-1 max-w-none"
                alt="chevron-icon"
              />
            </label>
          </div>

          <div
            v-if="isLoadingCommodity"
            class="w-3/5 p-4 flex flex-col space-y-4"
          >
            <Skeleton width="100%" height="2.5rem" class="p-2" />
            <Skeleton width="100%" height="2.5rem" class="p-2" />
            <Skeleton width="100%" height="2.5rem" class="p-2" />
          </div>

          <div
            v-else-if="dataCommoditiesByCategory.length && !isLoadingCommodity"
            class="w-3/5 p-2 flex flex-col items-center overflow-scroll mb-32 list-commodity recommendation-container"
          >
            <label
              v-for="item in dataCommoditiesByCategory"
              :key="item.commodity_id"
              :class="[
                'w-full flex flex-row justify-between items-center p-2 text-sm cursor-pointer relative overflow-hidden',
                selectedCategoryItem === item.commodity_code ? 'bg-gray-lp-1000' : 'hover:bg-gray-lp-1000'
              ]"
              @mousedown="onChoooseCommodity(item)"
            >
              <input
                type="radio"
                :name="`commodity-category-modal`"
                :value="item.commodity_code"
                :id="`category-commodity-${item.commodity_id}`"
                @change="selectedCategoryItem = item.commodity_code"
                @keydown.space.prevent="onChoooseCommodity(item)"
                @focus="selectedCategoryItem = item.commodity_code"
                class="z-10 absolute opacity-0"
              />
              <div>
                {{
                  accountIsNonForeign
                    ? item.commodity_name
                    : item.commodity_name_en
                }}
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
            </label>
          </div>

          <div
            v-else
            class="w-3/5 p-4 flex flex-col items-center mt-32"
          >
            <img
              src="@/app/ui/assets/svg/ill_spot_search.svg"
              class="w-20 h-18 mr-1 max-w-none"
              alt="reload-icon"
            />
            <p class="font-normal text-gray-lp-600">
              {{ $t("bookingV3.commodityEmptyByCategory") }}
            </p>
          </div>
        </div>
      </div>
    </template>
  </ModalV2>
</template>

<script lang="ts">
import { ellipsisString } from "@/app/infrastructures/misc/Utils";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { CommodityController } from "@/app/ui/controllers/CommodityController";
import { RequestListCommodity } from "@/data/payload/api/CommodityApiRequest";
import { Commodity, CommodityCategoryData } from "@/domain/entities/Commodity";
import { debounce } from "lodash";
import { Options, prop, Vue } from "vue-class-component";
import { createFocusTrap } from "focus-trap";

class Props {
  modelValue = prop<any>({
    required: true
  });
}

@Options({
  emits: ["close", "update:modelValue", "change"]
})
export default class CommodityModalAll extends Vue.with(Props) {
  dataRecommendedCommodities: Commodity[] = [];
  dataCommoditiesByCategory: Commodity[] = [];
  dataCommodityCategory: CommodityCategoryData[] = [];
  categorySelected = "";
  loadingRecommendedList = false;
  errorRecommendedList = false;
  dataSearchCommodities: Commodity[] = [];
  isFocused = false;
  selectedSearchItem = "";
  selectedRecommendedItem = "";
  selectedCategoryItem = "";
  focusTrap: any = null;

  mounted() {
    this.getCommodityRecommendedList();
    this.getCommodityCategoryList();
  }
  closeModal() {
    if (this.focusTrap) {
      this.focusTrap.deactivate();
      this.focusTrap = null;
    }
    this.$emit("close", false);
  }

  beforeDestroy() {
    if (this.focusTrap) {
      this.focusTrap.deactivate();
    }
  }

  onModalRef(event: any) {
    if (this.focusTrap || !event?.$el) return;
    this.initFocusTrap(event.$el)
  }

  async initFocusTrap(el: any) {
    await this.$nextTick();
    this.focusTrap = createFocusTrap(el, {
      escapeDeactivates: true,
      allowOutsideClick: true,
      returnFocusOnDeactivate: true,
      clickOutsideDeactivates: false,
      onDeactivate: this.closeModal,
    });

    this.focusTrap.activate();
  }

  search = "";
  onSearch = debounce((event) => {
    const value = event.target.value;
    if (value.length >= 3 || !value) {
      this.onInput(value);
    }
  }, 500);
  async onInput(val: string) {
    this.search = val;
    this.selectedSearchItem = ""; // Clear selection when searching
    if (!val.length) {
      this.dataSearchCommodities = [];
    } else {
      const commodities = await CommodityController.getCommodityList(
        new RequestListCommodity({
          page: 1,
          limit: 100,
          commodityStatus: "active",
          search: val
        })
      );
      this.dataSearchCommodities = commodities.data;
    }
  }
  onFocus() {
    this.isFocused = true;
  }
  onBlur() {
    if (!this.dataSearchCommodities.length) {
      this.isFocused = false;
    }
  }
  async getCommodityRecommendedList() {
    try {
      this.loadingRecommendedList = true;
      const commodities = await CommodityController.getCommodityList(
        new RequestListCommodity({
          page: 1,
          limit: 100,
          commodityStatus: "active",
          isRecommendedOnly: true
        })
      );
      this.dataRecommendedCommodities = commodities.data;
    } catch {
      this.errorRecommendedList = true;
    } finally {
      this.loadingRecommendedList = false;
    }
  }
  async getCommodityCategoryList() {
    const commodityCategory: any = await CommodityController.getCommodityCategory();
    this.dataCommodityCategory = commodityCategory;
  }
  async getCommodityByCategoryList(categoryCode: string) {
    this.categorySelected = categoryCode;
    this.selectedCategoryItem = ""; // Clear selection when switching category
    const commodities = await CommodityController.getCommodityList(
      new RequestListCommodity({
        page: 1,
        limit: 100,
        commodityStatus: "active",
        commodityCategoryCode: categoryCode
      })
    );
    this.dataCommoditiesByCategory = commodities.data;
  }
  ellipsisText(val: string, length: number) {
    return ellipsisString(val, length);
  }
  isCategorySelected(val: string) {
    return val === this.categorySelected;
  }
  setChangeCommodity(val: any) {
    this.$emit("change", val);
  }
  onChoooseCommodity(val: any) {
    this.setChangeCommodity(val);
    this.closeModal();
  }
  get isLoadingCommodity() {
    return CommodityController.isLoading;
  }
  get isLoadingCommodityCategory() {
    return CommodityController.isLoadingCategory;
  }
  get errorCategory() {
    return CommodityController.errorCategory;
  }
  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
  }
}
</script>

<style scoped>
.list-commodity::-webkit-scrollbar {
  background: transparent;
  width: 4px;
  left: -10px;
}
.list-commodity::-webkit-scrollbar-track {
  background: transparent;
}
.list-commodity::-webkit-scrollbar-thumb {
  width: 3px;
  background: #d4d5d8;
  border-radius: 0.5rem;
}
.list-commodity::-webkit-scrollbar-corner {
  background-color: transparent;
}
.recommendation-container:has(input:focus-visible) {
  outline: 2px solid currentColor;
  outline: 2px solid Highlight;
  outline: 2px solid -webkit-focus-ring-color;
}
</style>
