<template>
  <div>
    <div
      :class="`py-6 flex flex-col lg:flex-row justify-between lg:items-center ${isBorderBottom ? 'border-b' : ''} border-gray-lp-900 gap-2 lg:gap-0`"
    >
      <slot>
        <div
          class="flex flex-col md:flex-row flex-wrap lg:flex-nowrap text-12px xxl:text-14px items-start lg:items-center gap-2 md:gap-0 w-full md:w-auto"
        >
          <div
            class="font-semibold text-20px mb-2 mr-4 lg:mb-0 whitespace-nowrap text-black-lp-200 capitalize w-full lg:w-auto"
          >
            {{ currentRoutes }}
          </div>
          <div v-if="isSelectSearch">
            <SelectSearch
              :placeholder="placeholderOrigin"
              :value="searchValueOrigin"
              :dataSearch="selectSearchDataOrigin"
              :onSearch="onSelectSearchOrigin"
              :onOpenSearch="onOpenSelectSearchOrigin"
              :onCloseSearch="onCloseSelectSearchOrigin"
              :onChooseSearch="onChooseSelectSearchOrigin"
              :isOpenSearch="statusSelectSearchOrigin"
              :notFound="selectSearchOriginNotFound"
              :noSpaceLeft="false"
              :noSpaceRight="true"
              class="w-56"
            />
          </div>
          <div v-if="isSelectSearch">
            <SelectSearch
              :placeholder="placeholderDestination"
              :value="searchValueDestination"
              :dataSearch="selectSearchDataDestination"
              :onSearch="onSelectSearchDestination"
              :onOpenSearch="onOpenSelectSearchDestination"
              :onCloseSearch="onCloseSelectSearchDestination"
              :onChooseSearch="onChooseSelectSearchDestination"
              :isOpenSearch="statusSelectSearchDestination"
              :notFound="selectSearchDestinationNotFound"
              :noSpaceLeft="true"
              :noSpaceRight="false"
              class="w-56"
            />
          </div>
          <div v-if="isSearchable">
            <Search
              :onInput="searchAction"
              :onClear="clearSearch"
              :value="searchValue"
              :placeholder="placeholder"
              :class="isSelectReference ? `w-48` : 'w-56'"
            />
          </div>
          <div v-if="isAdvancedFilter">
            <advanced-filter
              v-model="advancedFilterData"
              :isPeriode="isFilterPeriode"
              :isOriginDestination="isFilterOriginDestination"
              :isClientPartner="isFilterClientPartner"
              :isStatus="isFilterStatus"
              :isProduct="isFilterProduct"
              :isCOD="isFilterCOD"
              :isAsuransi="isFilterAsuransi"
              :isDisabled="isFilterDisabled"
              :addSumFilter="addSumFilter"
              @change="onChangeAdvancedFilter"
              @opened="onOpenedAdvancedFilter"
              @reset="onResetAdvancedFilter"
            />
          </div>
          <div v-if="isSelectType">
            <Select
              :dataSelect="typeData"
              :onOpenSelect="onOpenTypeSelect"
              :onCloseSelect="onCloseTypeSelect"
              :onChooseSelect="onSelectType"
              :value="valueType"
              :isOpenMenu="typeSelect"
              :class="isSelectReference ? `w-40 whitespace-no-wrap` : 'w-56 lg:w-50'"
              :longTrim="17"
              :isDisabled="isSelectTypeDisable"
            />
          </div>
          <div v-if="isSelectReference">
            <Select
              :dataSelect="referenceData"
              :onOpenSelect="onOpenReferenceSelect"
              :onCloseSelect="onCloseReferenceSelect"
              :onChooseSelect="onSelectReference"
              :value="valueReference"
              :isOpenMenu="referenceSelect"
              :isDisabled="isDisable"
              :class="isSelectReference ? `w-40 whitespace-no-wrap` : 'w-50'"
            />
          </div>
          <template v-if="isSelectKurs">
            <Select
              :dataSelect="kursAwalData"
              :onOpenSelect="onOpenKursAwalSelect"
              :onCloseSelect="onCloseKursAwalSelect"
              :onChooseSelect="onSelectKursAwal"
              :value="valueKursAwal"
              :isOpenMenu="kursAwalSelect"
              :isDisabled="isDisable"
              :class="'w-48'"
            />
            <Select
              :dataSelect="kursTukarData"
              :onOpenSelect="onOpenKursTukarSelect"
              :onCloseSelect="onCloseKursTukarSelect"
              :onChooseSelect="onSelectKursTukar"
              :value="valueKursTukar"
              :isOpenMenu="kursTukarSelect"
              :isDisabled="isDisable"
              :class="'w-48'"
            />
          </template>
          <div v-if="isSelectStatus">
            <Select
              :dataSelect="statusData"
              :onOpenSelect="onOpenStatusSelect"
              :onCloseSelect="onCloseStatusSelect"
              :onChooseSelect="onSelectStatus"
              :value="valueStatus"
              :isOpenMenu="statusSelect"
              :class="isSelectReference ? `w-40 whitespace-no-wrap` : 'w-56 lg:w-48'"
            />
          </div>
          <div v-if="isSelectSearchSingle">
            <SelectSearch
              :placeholder="placeholderSelectSearchSingle"
              :value="searchValueSelectSearchSingle"
              :dataSearch="selectSearchSingleData"
              :onSearch="onSelectSearchSingle"
              :onOpenSearch="onOpenSelectSearchSingle"
              :onCloseSearch="onCloseSelectSearchSingle"
              :onChooseSearch="onChooseSelectSearchSingle"
              :isOpenSearch="statusSelectSearchSingle"
              :notFound="selectSelectSearchSingle"
              :noSpaceLeft="false"
              :noSpaceRight="false"
              :class="'w-56'"
            />
          </div>
          <div v-if="isSelectRenewal">
            <Select
              :dataSelect="statusDataRenewal"
              :onOpenSelect="onOpenStatusSelectRenewal"
              :onCloseSelect="onCloseStatusSelectRenewal"
              :onChooseSelect="onSelectStatusRenewal"
              :value="valueStatusRenewal"
              :isOpenMenu="statusSelectRenewal"
              :class="isSelectReference ? `w-40 whitespace-no-wrap` : 'w-48'"
            />
          </div>
        </div>
        <div class="flex flex-row lg:space-x-4 w-full lg:w-auto justify-end">
          <div class="ml-1 relative">
            <Tooltip
              v-if="isOpenTooltip"
              title=""
              message="Download STT"
              footer=""
              :isArrowBottom="false"
              isArrowRight
              style="width: 150px; margin-top: -0.5em; margin-left: -11em;"
            />
            <lp-button
              v-if="isButtonDownload"
              @click="buttonDownloadAction"
              text-color="red-lp-300"
              outline
              small
              icon="document-download-outline"
              @mouseenter="onOpenTooltip(true)"
              @mouseleave="onOpenTooltip(false)"
            />
          </div>
          <div class="inline-flex">
            <button-fill
              v-if="isButtonAction"
              :title="buttonText"
              :isLoading="isLoading"
              :onClick="buttonAction"
              :class="'px-2 md:px-8 whitespace-nowrap bg-red-lp-300'"
            />
          </div>
        </div>
      </slot>
    </div>
    <div
      v-if="isFilterShow"
      class="flex flex-col py-6 transition duration-1000 ease-linear"
    >
      <slot name="filter" />
    </div>
    <div
      v-if="ableToFilter"
      class="flex flex-row justify-end border-t border-gray-lp-400"
    >
      <button
        class="focus:outline-none flex flex-row items-center text-black-lp-200 text-12px px-4 py-2 mr-6 border-l border-b border-r border-gray-lp-400 rounded-b shadow"
        @click="() => setFilterShow(!isFilterShow)"
      >
        <div>{{ isFilterShow ? $t("hideFilter") : $t("showFilter") }} Filter</div>
        <svg
          v-if="isFilterShow"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          class="w-4 ml-2"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M11.9646 9.07133L8.5946 5.75533C8.26527 5.43133 7.7326 5.43133 7.40326 5.75533L4.0346 9.07133C3.70526 9.39466 3.70526 9.91933 4.0346 10.2433C4.3626 10.5673 4.8966 10.5673 5.2246 10.2433L7.99993 7.514L10.7733 10.2433C11.1026 10.5673 11.6353 10.5673 11.9646 10.2433C12.1286 10.082 12.2106 9.86933 12.2106 9.65733C12.2106 9.44533 12.1286 9.23266 11.9646 9.07133Z"
            fill="currentColor"
          />
        </svg>
        <svg
          v-else
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          class="w-4 ml-2"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M11.9639 5.75466C11.6359 5.43066 11.1019 5.43066 10.7739 5.75466L7.99924 8.48399L5.22591 5.75466C4.89657 5.43066 4.36391 5.43066 4.03457 5.75466C3.87057 5.91666 3.78857 6.12866 3.78857 6.34066C3.78857 6.55266 3.87057 6.76532 4.03457 6.92666L7.40457 10.2427C7.73391 10.5667 8.26657 10.5667 8.59591 10.2427L11.9646 6.92666C12.2932 6.60332 12.2932 6.07866 11.9639 5.75466Z"
            fill="currentColor"
          />
        </svg>
      </button>
    </div>
  </div>
</template>

<script lang="ts">
import { PropType } from "vue";
import { Options, Vue } from "vue-class-component";
import SelectSearch from "@/app/ui/components/select-search-origin-destination/index.vue";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import AdvancedFilter from "@/app/ui/components/advanced-filter/index.vue";

@Options({
  inheritAttrs: false,
  props: {
    isSelectTypeDisable: {
      default: false,
      type: Boolean
    },
    currentRoutes: {
      default: "",
      type: String
    },
    selectSearchOriginNotFound: {
      default: false,
      type: Boolean
    },
    selectSearchDestinationNotFound: {
      default: false,
      type: Boolean
    },
    isSelectSearch: {
      default: false,
      type: Boolean
    },
    placeholderOrigin: {
      default: "",
      type: String
    },
    searchValueOrigin: {
      default: "",
      type: String
    },
    selectSearchDataOrigin: {
      default: [],
      type: Array
    },
    onSelectSearchOrigin: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onOpenSelectSearchOrigin: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onCloseSelectSearchOrigin: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onChooseSelectSearchOrigin: {
      default: Function as PropType<() => void>,
      type: Function
    },
    statusSelectSearchOrigin: {
      default: false,
      type: Boolean
    },
    placeholderDestination: {
      default: "",
      type: String
    },
    searchValueDestination: {
      default: "",
      type: String
    },
    selectSearchDataDestination: {
      default: [],
      type: Array
    },
    onSelectSearchDestination: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onOpenSelectSearchDestination: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onCloseSelectSearchDestination: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onChooseSelectSearchDestination: {
      default: Function as PropType<() => void>,
      type: Function
    },
    statusSelectSearchDestination: {
      default: false,
      type: Boolean
    },
    isSearchable: {
      default: false,
      type: Boolean
    },
    isSelectType: {
      default: false,
      type: Boolean
    },
    isSelectStatus: {
      default: false,
      type: Boolean
    },
    isSelectReference: {
      default: false,
      type: Boolean
    },
    isSelectKurs: {
      default: false,
      type: Boolean
    },
    isButtonAction: {
      default: false,
      type: Boolean
    },
    searchAction: {
      default: Function as PropType<() => void>,
      type: Function
    },
    placeholder: {
      default: "",
      type: String
    },
    clearSearch: {
      default: Function as PropType<() => void>,
      type: Function
    },
    searchValue: {
      default: "",
      type: String
    },
    typeData: {
      default: [{ name: "", value: "" }],
      type: Array
    },
    onOpenTypeSelect: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onCloseTypeSelect: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onSelectType: {
      default: Function as PropType<() => void>,
      type: Function
    },
    valueType: {
      default: "",
      type: String
    },
    typeSelect: {
      default: false,
      type: Boolean
    },
    statusSelect: {
      default: false,
      type: Boolean
    },
    statusData: {
      default: [{ name: "", value: "" }],
      type: Array
    },
    onOpenStatusSelect: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onCloseStatusSelect: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onSelectStatus: {
      default: Function as PropType<() => void>,
      type: Function
    },
    valueStatus: {
      default: "",
      type: String
    },
    referenceSelect: {
      default: false,
      type: Boolean
    },
    isDisable: {
      default: false,
      type: Boolean
    },
    referenceData: {
      default: [{ name: "", value: "" }],
      type: Array
    },
    onOpenReferenceSelect: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onCloseReferenceSelect: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onSelectReference: {
      default: Function as PropType<() => void>,
      type: Function
    },
    valueReference: {
      default: "",
      type: String
    },
    kursAwalSelect: {
      default: false,
      type: Boolean
    },
    kursAwalData: {
      default: [{ name: "", value: "" }],
      type: Array
    },
    onOpenKursAwalSelect: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onCloseKursAwalSelect: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onSelectKursAwal: {
      default: Function as PropType<() => void>,
      type: Function
    },
    valueKursAwal: {
      default: "",
      type: String
    },
    kursTukarSelect: {
      default: false,
      type: Boolean
    },
    kursTukarData: {
      default: [{ name: "", value: "" }],
      type: Array
    },
    onOpenKursTukarSelect: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onCloseKursTukarSelect: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onSelectKursTukar: {
      default: Function as PropType<() => void>,
      type: Function
    },
    valueKursTukar: {
      default: "",
      type: String
    },
    buttonAction: {
      default: Function as PropType<() => void>,
      type: Function
    },
    buttonText: {
      default: "",
      type: String
    },
    isLoading: {
      default: false,
      type: Boolean
    },
    isSelectRenewal: {
      default: false,
      type: Boolean
    },
    statusSelectRenewal: {
      default: false,
      type: Boolean
    },
    statusDataRenewal: {
      default: [{ name: "", value: "" }],
      type: Array
    },
    onOpenStatusSelectRenewal: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onCloseStatusSelectRenewal: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onSelectStatusRenewal: {
      default: Function as PropType<() => void>,
      type: Function
    },
    valueStatusRenewal: {
      default: "",
      type: String
    },
    isButtonDownload: {
      default: false,
      type: Boolean
    },
    buttonDownloadAction: {
      default: Function as PropType<() => void>,
      type: Function
    },
    isSelectSearchSingle: {
      default: false,
      type: Boolean
    },
    placeholderSelectSearchSingle: {
      default: "",
      type: String
    },
    searchValueSelectSearchSingle: {
      default: "",
      type: String
    },
    selectSearchSingleData: {
      default: [],
      type: Array
    },
    onSelectSearchSingle: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onOpenSelectSearchSingle: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onCloseSelectSearchSingle: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onChooseSelectSearchSingle: {
      default: Function as PropType<() => void>,
      type: Function
    },
    statusSelectSearchSingle: {
      default: false,
      type: Boolean
    },
    isAdvancedFilter: {
      default: false,
      type: Boolean
    },
    isFilterPeriode: {
      default: true,
      type: Boolean
    },
    isFilterOriginDestination: {
      default: false,
      type: Boolean
    },
    isFilterClientPartner: {
      default: false,
      type: Boolean
    },
    isFilterStatus: {
      default: true,
      type: Boolean
    },
    isFilterProduct: {
      default: true,
      type: Boolean
    },
    isFilterCOD: {
      default: true,
      type: Boolean
    },
    isFilterAsuransi: {
      default: true,
      type: Boolean
    },
    isFilterDisabled: {
      default: false,
      type: Boolean
    },
    advancedFilterData: {
      type: Object
    },
    onChangeAdvancedFilter: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onOpenedAdvancedFilter: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onResetAdvancedFilter: {
      default: Function as PropType<() => void>,
      type: Function
    },
    addSumFilter: {
      default: 0,
      type: Number
    },
    ableToFilter: {
      default: false,
      type: Boolean
    },
    selectSelectSearchSingle: {
      default: false,
      type: Boolean
    },
    isBorderBottom: {
      default: true,
      type: Boolean
    }
  },
  components: {
    SelectSearch,
    Tooltip,
    AdvancedFilter
  }
})
export default class Header extends Vue {
  isOpenTooltip = false;
  onOpenTooltip(value: boolean) {
    this.isOpenTooltip = value;
  }

  // show filter
  isFilterShow = false;
  setFilterShow(value: boolean) {
    this.isFilterShow = value;
    this.$emit("onToggleShowFilter", value);
  }
}
</script>
