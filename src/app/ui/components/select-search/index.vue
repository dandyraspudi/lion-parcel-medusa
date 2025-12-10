<template>
  <div
    :id="`dropdown-input-${idInput}`"
    :class="
      `${customWidth} inline-block relative bottom-0 left-0 text-12px xxl:text-14px`
    "
    v-click-outside="
      () => {
        if (isChevron) {
          $refs.selectSearch?.focus();
          isChevron = false;
        } else if (isOpenMenu) {
          closeSelect();
        }
      }
    "
  >
    <input
      v-if="isFirstInput"
      ref="pseudoInput"
      class="absolute pointer-events-none"
      style="opacity: 0"
    />
    <div
      :class="
        `w-full ${
          isOpenMenu && !isDisabled && isShowErrorMessage
            ? 'border-l border-t border-r rounded-t'
            : 'border rounded-md'
        } ${
          !isLoading && isShowErrorIndicator
            ? 'border-red-lp-1000'
            : 'border-gray-lp-400'
        } text-black-lp-300 py-2.5 ${
          disabledBackground ? 'bg-gray-lp-1500' : ''
        }`
      "
    >
      <div class="pl-3 pr-2">
        <span v-if="titleInside" class="text-12px text-gray-lp-600">{{
          titleInside
        }}</span>
        <div
          :class="
            `flex flex-row flex-nowrap relative w-full ${
              isViewAll ? '' : 'pr-5'
            }`
          "
        >
          <img
            v-if="isSearchIcon"
            src="@/app/ui/assets/svg/ics_o_search_gray.svg"
            class="w-4.5 h-4.5 max-w-none mr-2"
            alt="search-icon"
          />
          <input
            :id="id"
            ref="selectSearch"
            :value="filterSearch"
            @focus="onFocus"
            @input="onSearch"
            :placeholder="placeholder"
            :class="
              `flex-shrink w-full bg-white rounded-md leading-tight font-normal focus:outline-none ${
                isDisabled
                  ? 'text-gray-lp-600 cursor-not-allowed'
                  : 'text-black-lp-300'
              } ${disabledBackground ? 'bg-gray-lp-1500' : ''} ${inputStyling}`
            "
            :disabled="isDisabled"
            autocomplete="nope"
            @keydown="onKeyDown"
          />
          <div class="flex" v-if="$slots['selected-info']">
            <slot name="selected-info" :selected="modelValue" />
          </div>
          <button
            v-if="isViewAll"
            type="button"
            class="text-14px text-red-lp-100 cursor-pointer whitespace-nowrap pl-2"
            @click="clickViewAll"
          >
            {{ $t("bookingV3.commodityViewAll") }}
          </button>
          <div
            v-if="!isDisabled && openIcon && closeIcon && !isViewAll"
            class="absolute inset-y-0 right-0 flex items-center"
            style="cursor: pointer"
            @click="
              () => (isOpenMenu ? closeSelect() : $refs.selectSearch.focus())
            "
          >
            <Icons
              v-if="filterSearch"
              name="icon-x"
              width="24"
              height="24"
              class="w-4 text-gray-lp-600"
              @click="clearSelect"
            />
            <div v-else>
              <img
                v-if="isOpenMenu"
                :src="require(`@/app/ui/assets/svg/${openIcon}.svg`)"
                class="w-4"
                alt="open"
                @click="() => $emit('chevron', true)"
              />
              <img
                v-else
                :src="require(`@/app/ui/assets/svg/${closeIcon}.svg`)"
                class="w-4"
                alt="close"
                @click="
                  () => {
                    $emit('chevron', true);
                    isChevron = true;
                  }
                "
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      id="dropdown-content"
      :style="styleDropDown"
      class="w-full z-30 bg-white absolute border border-t-0 border-gray-lp-400 pr-1 rounded-b-md"
      v-show="isOpenMenu && !isDisabled"
    >
      <div
        id="infinite-list"
        ref="container"
        v-on:scrollend.prevent="fetchNew"
        class="select overflow-auto"
        :style="{ maxHeight: maxHeight }"
      >
        <div
          v-for="(item, index) in dataOptions"
          :key="index"
          :ref="`option${index}`"
          :class="
            `cursor-pointer flex flex-row items-center px-4 py-1 hover:bg-gray-lp-700 ${index ===
              dataOptions.length - 1 && 'pb-2'} ${
              isSelected(item) ? 'text-red-lp-100' : 'text-black-lp-200'
            }`
          "
          @mousedown="onChooseSelect(item)"
        >
          <slot v-if="$slots['custom-option']" name="custom-option" :item="item" />
          <template v-else>
            <span :class="`flex-grow ${secondKeyName && `truncate pr-1`}`">{{
              item[keyName] || item
            }}</span>
            <span
              v-if="secondKeyName && item[secondKeyName]"
              class="flex-grow-0"
              >{{ item[secondKeyName] }}</span
            >
          </template>
        </div>
        <div v-show="isLoading" class="px-4 flex flex-col space-y-2">
          <Skeleton height="1.3rem" width="88%" class="my-2" />
          <Skeleton height="1.3rem" width="94%" class="my-2" />
          <Skeleton height="1.3rem" width="83%" class="my-2" />
          <Skeleton height="1.3rem" width="97%" class="my-2" />
        </div>
      </div>
      <div
        v-if="dataOptions.length === 0 && isShowErrorMessage && !isLoading"
        class="py-4 px-2 mb-2 text-gray-lp-300 flex justify-center text-center items-center"
      >
        <img
          v-if="isShowIconEmpty"
          src="@/app/ui/assets/svg/x-circle-outline-gray.svg"
          class="w-8"
          alt="x-circle-outline-gray"
        />
        <p v-else>
          {{ $t(errorMessage) }}
        </p>
      </div>
      <div class="px-4 py-3 border-t" v-if="addDriver || addLicensePlate">
        <div v-show="!openPlus">
          <button
            @click="handleOpenPlus(true)"
            style="border-color: #d4d5d8"
            class="border rounded-lg py-2 px-3 text-black-lp-300 cursor-pointer focus:outline-none"
          >
            <span class="gap-x-2 justify-center items-center flex">
              <img src="@/app/ui/assets/svg/plus.svg" alt="plus" />
              {{
                addDriver
                  ? $t("Tambah Driver")
                  : $t("Tambah No. Seri Kendaraan")
              }}
            </span>
          </button>
        </div>
        <div v-show="openPlus">
          <template v-if="addDriver">
            <div class="flex items-center">
              <div class="w-4/12">{{ $t("Nama Driver") }}</div>
              <input
                @input="filterInputDriverName"
                v-model="driver.name"
                class="text-gray-lp-500 w-6/12 p-1.5 bg-white border border-gray-lp-400 rounded shadow-xs leading-tight focus:outline-none"
                :placeholder="$t('Masukan nama driver')"
                type="text"
              />
              <div class="flex w-2/12">
                <img
                  @click="clearDriverForm"
                  class="cursor-pointer mx-3"
                  style="height: 20px; width: 20px"
                  src="@/app/ui/assets/svg/x-circle-outline.svg"
                  alt="x-circle-outline"
                />
                <img
                  @click="submitDriver"
                  class="cursor-pointer"
                  style="height: 20px; width: 20px"
                  src="@/app/ui/assets/svg/check-circle-border-green.svg"
                  alt="check-circle-border-green"
                />
              </div>
            </div>
            <div class="flex items-center mt-2">
              <div class="w-4/12">{{ $t("No. Telp Driver") }}</div>
              <input
                @input="filterInputDriverPhone"
                v-model="driver.phone"
                class="text-gray-lp-500 w-6/12 p-1.5 bg-white border border-gray-lp-400 rounded shadow-xs leading-tight focus:outline-none"
                :placeholder="$t('Masukan no. telp driver')"
                type="text"
              />
              <div class="w-1/12" />
            </div>
          </template>
          <template v-if="addLicensePlate">
            <div class="flex items-center justify-between">
              <span class="w-3/12">{{ $t("No. Seri") }}</span>
              <input
                @input="filterInputLicensePlate"
                v-model="licensePlate"
                class="text-gray-lp-500 w-7/12 p-1.5 bg-white border border-gray-lp-400 rounded shadow-xs leading-tight focus:outline-none"
                :placeholder="$t('Masukan No. seri kendaraan')"
                type="text"
              />
              <div class="inline-flex gap-x-2 ml-2 w-1/12">
                <img
                  @click="clearLicensePlateForm"
                  class="cursor-pointer"
                  style="height: 20px; width: 20px"
                  src="@/app/ui/assets/svg/x-circle-outline.svg"
                  alt="x-circle-outline"
                />
                <img
                  @click="submitLicensePlate"
                  class="cursor-pointer"
                  style="height: 20px; width: 20px"
                  src="@/app/ui/assets/svg/check-circle-border-green.svg"
                  alt="check-circle-border-green"
                />
              </div>
            </div>
          </template>
        </div>
      </div>
      <div class="px-4 py-3 border-t" v-if="addAccountNumber">
        <button
          v-if="dataOptions.length === 0"
          @click="handleOpenEditBeneficiaryAccount"
          style="border-color: #d4d5d8"
          class="border rounded-lg py-2 px-3 text-black-lp-300 cursor-pointer focus:outline-none"
        >
          <span class="gap-x-2 justify-center items-center flex">
            <img src="@/app/ui/assets/svg/plus.svg" alt="plus" />
            Tambah Rekening Bank
          </span>
        </button>
        <button
          v-else
          @click="handleOpenEditBeneficiaryAccount"
          style="border-color: #d4d5d8"
          class="border rounded-lg py-2 px-3 text-black-lp-300 cursor-pointer focus:outline-none"
        >
          <span class="gap-x-2 justify-center items-center flex">
            <img src="@/app/ui/assets/svg/pencil-alt.svg" alt="pencil-alt" />
            Edit No. Rekening
          </span>
        </button>
      </div>
      <slot name="footer-select" />
    </div>
    <p
      v-if="
        dataOptions.length === 0 &&
          !isShowErrorMessage &&
          filterSearch &&
          !isDisabled &&
          !isFirstLanding
      "
      class="text-12px text-red-lp-1000 mt-2"
    >
      {{ $t("Data tidak ditemukan") }}
    </p>
    <div
      v-show="isShowErrorIndicator"
      :class="
        !!errorCaption
          ? 'text-red-lp-100 text-12px xxl:text-14px pl-1 py-2 flex gap-x-2'
          : ''
      "
    >
      <img
        v-if="!hideErrorIcon && !!errorCaption"
        src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
        class="w-4.5 max-w-none"
        alt="exclamation-triangle-red"
      />
      {{ $t(errorCaption) }}
    </div>
    <ErrorMessage
      v-if="isError"
      :onCancel="handleErrorClose"
      :errorType="errorCause"
      modal
    />
  </div>
</template>

<script lang="ts">
import { ellipsisString } from "@/app/infrastructures/misc/Utils";
import { Options, Vue, prop } from "vue-class-component";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import { PickupManifestController } from "@/app/ui/controllers/PickupManifestController";

class Props {
  id = prop<string>({
    default: "",
    type: String
  });
  options = prop<any[]>({
    default: [],
    type: Array
  });
  modelValue = prop<any>({
    required: true
  });
  isDisabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  isLoading = prop<boolean>({
    default: false,
    type: Boolean
  });
  isShowErrorMessage = prop<boolean>({
    default: true,
    type: Boolean
  });
  isShowIconEmpty = prop<boolean>({
    default: false,
    type: Boolean
  });
  isShowErrorIndicator = prop<boolean>({
    default: false,
    type: Boolean
  });
  placeholder = prop<string>({
    default: "",
    type: String
  });
  keyName = prop<string>({
    default: "name",
    type: String
  });
  keyValue = prop<string>({
    default: "value",
    type: String
  });
  longTrim = prop<number>({
    default: 50,
    type: Number
  });
  secondKeyName = prop<string>({
    default: "",
    type: String
  });
  addDriver = prop<boolean>({
    default: false,
    type: Boolean
  });
  addLicensePlate = prop<boolean>({
    default: false,
    type: Boolean
  });
  serverSide = prop<boolean>({
    default: true,
    type: Boolean
  });
  errorCaption = prop<string>({
    default: "",
    type: String
  });
  hideErrorIcon = prop<boolean>({
    default: false,
    type: Boolean
  });
  addAccountNumber = prop<boolean>({
    default: false,
    type: Boolean
  });
  titleInside = prop<string>({
    default: "",
    type: String
  });
  openIcon = prop<string>({
    default: "chevron-up",
    type: String
  });
  closeIcon = prop<string>({
    default: "chevron-down",
    type: String
  });
  allEnabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  isFirstInput = prop<boolean>({
    default: false,
    type: Boolean
  });
  errorMessage = prop<string>({
    default: "Apa yang Anda cari tidak ditemukan atau tidak ada.",
    type: String
  });
  customWidth = prop<string>({
    default: "w-full",
    type: String
  });
  disabledBackground = prop<boolean>({
    default: false,
    type: Boolean
  });
  isFirstLanding = prop<boolean>({
    default: false,
    type: Boolean
  });
  maxHeight = prop<string>({
    default: "100px",
    type: String
  });
  useInfiniteScroll = prop<boolean>({
    default: false,
    type: Boolean
  });
  idInput = prop<string>({
    default: "",
    type: String
  });
  autoUpDown = prop<boolean>({
    default: false,
    type: Boolean
  });
  inputStyling = prop<string>({
    default: "",
    type: String
  });
  isSearchIcon = prop<boolean>({
    default: false,
    type: Boolean
  });
  isViewAll = prop<boolean>({
    default: false,
    type: Boolean
  });
  isSelectedNotReset = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  emits: [
    "change",
    "update:modelValue",
    "focus",
    "blur",
    "filter",
    "close",
    "chevron",
    "submit:driver",
    "submit:licensePlate",
    "scrolled",
    "clickViewAll",
    "clear"
  ],
  components: {
    Skeleton
  },
  directives: {
    "click-outside": {
      beforeMount: function(el, binding) {
        const ourClickEventHandler = (event: any) => {
          if (!el.contains(event.target) && el !== event.target) {
            binding.value(event);
          }
        };
        el.__vueClickEventHandler__ = ourClickEventHandler;
        document.addEventListener("click", ourClickEventHandler);
      },
      unmounted: function(el) {
        document.removeEventListener("click", el.__vueClickEventHandler__);
      }
    },
  },
  watch: {
    modelValue() {
      if (!this.modelValue[this.keyName] && typeof this.modelValue[this.keyName] === "string") this.filterSearch = "" // to fix [Object Object] bug
      else this.filterSearch = this.modelValue[this.keyName] || this.modelValue;
    },
    isOpenMenu(value) {
      if (value) {
        this.styleDropDown = this.styleDownwardsOrUpwardsDropDown();
      } else {
        this.styleDropDown = {
          bottom: "auto"
        };
      }
    }
  }
})
export default class SelectSearch extends Vue.with(Props) {
  mounted() {
    if (this.isFirstInput) {
      const pseudoInput: any = this.$refs.pseudoInput;
      pseudoInput?.focus();
    }
  }

  // logic open close menu
  isChevron = false;
  isOpenMenu = false;
  onFilter = false;
  onOpenSelect(value: boolean) {
    if (!value) {
      this.$emit("close", "");
      this.$emit("blur", "");
    }
    this.isOpenMenu = value;
  }
  closeSelect() {
    this.onOpenSelect(false);
    this.$emit("blur", "");
    if (!this.filterSearch) {
      this.$emit("update:modelValue", "");
      this.$emit("change", "");
      this.filterSearch = "";
    } else {
      this.filterSearch =
        !this.modelValue[this.keyName] &&
        typeof this.modelValue[this.keyName] === "string"
          ? ""
          : this.modelValue[this.keyName] || this.modelValue;
    }
  }
  clearSelect() {
    this.$emit("update:modelValue", "");
    this.$emit("clear");
  }
  //logic filter search
  filterSearch =
    typeof this.modelValue === "object"
      ? this.modelValue[this.keyName]
      : this.modelValue;
  get dataOptions() {
    this.selectedIndex = this.options.findIndex((item: any) =>
      this.isSelected(item)
    );
    if (this.serverSide || !this.onFilter) {
      return this.options;
    }
    const tempOptions = this.options.filter((option: any) => {
      return option[this.keyName]
        ? option[this.keyName]
            .toLowerCase()
            .includes(this.filterSearch.toLowerCase())
        : option.toLowerCase().includes(this.filterSearch);
    });
    if (this.allEnabled && !this.filterSearch) {
      const allObject: any = {};
      allObject[this.keyName] = "All";
      allObject[this.keyValue] = "all";
      tempOptions.unshift(allObject);
    }
    this.selectedIndex = tempOptions.findIndex((item: any) =>
      this.isSelected(item)
    );
    return tempOptions;
  }
  onSearch(e: any) {
    this.filterSearch = e.target.value;
    this.onFilter = true;
    this.$emit("filter", e.target.value);
    this.isOpenMenu = true;
  }
  onFocus() {
    if (!this.isDisabled) {
      this.onOpenSelect(true);
      this.$emit("focus", "");
      this.openPlus = false;
      this.onFilter = false;
      this.driver = {
        name: "",
        phone: ""
      };
      this.licensePlate = "";
    }
  }

  // logic for selected item
  isSelected(item: any) {
    return this.modelValue?.[this.keyValue]
      ? this.modelValue?.[this.keyValue] === item?.[this.keyValue]
      : this.modelValue === item ||
          this.modelValue === item?.[this.keyValue] ||
          this.modelValue?.[this.keyValue] === item?.[this.keyValue];
  }
  onChooseSelect(item: any) {
    if (this.isSelected(item)) {
      this.$emit("update:modelValue", "");
      this.$emit("change", "");
      this.filterSearch = "";
    } else {
      this.$emit("update:modelValue", item);
      this.$emit("change", item);
      this.filterSearch = item[this.keyName] || item;
    }
    this.onOpenSelect(false);

    if (this.isSelectedNotReset) {
      this.$emit("update:modelValue", item);
      this.$emit("change", item);
      this.filterSearch = item[this.keyName] || item; 
      this.onOpenSelect(false);
    }
  }
  ellipsisValue(value: string) {
    return ellipsisString(value, this.longTrim);
  }

  // handle add driver and add license plate
  openPlus = false;
  driver = {
    name: "",
    phone: ""
  };
  licensePlate = "";
  handleOpenPlus(value: boolean) {
    this.openPlus = value;
  }
  clearDriverForm() {
    this.driver.name = "";
    this.driver.phone = "";
  }
  clearLicensePlateForm() {
    this.licensePlate = "";
  }
  async submitDriver() {
    if (this.driver.name && this.driver.phone) {
      const resp = await PickupManifestController.addDriver(this.driver);
      if (resp) {
        this.$emit("submit:driver", this.driver);
        this.clearDriverForm();
        this.handleOpenPlus(false);
      }
    }
  }
  submitLicensePlate() {
    if (this.licensePlate) {
      this.$emit("submit:licensePlate", this.licensePlate);
      this.clearLicensePlateForm();
      this.handleOpenPlus(false);
    }
  }
  get isError() {
    return PickupManifestController.errorModal;
  }
  get errorCause() {
    return PickupManifestController.errorCause;
  }
  handleErrorClose() {
    PickupManifestController.setErrorModal(false);
  }
  filterInputDriverPhone(e: any) {
    e.target.value = e.target.value.replace(/\D+/g, "");
  }
  filterInputDriverName(e: any) {
    e.target.value = e.target.value.replace(/[^a-zA-Z ]/g, "");
  }
  filterInputLicensePlate(e: any) {
    e.target.value = e.target.value.replace(/[^a-zA-Z0-9 ]/g, "");
  }

  handleOpenEditBeneficiaryAccount() {
    this.$router.push("/cod-income/beneficiary-account");
  }

  selectedIndex = -1;
  onKeyUpAndDown(e: any) {
    if (e.key === "ArrowDown") {
      this.selectedIndex += 1;
    }
    if (e.key === "ArrowUp") {
      this.selectedIndex -= 1;
    }
    if (this.selectedIndex === this.dataOptions?.length) {
      this.selectedIndex = 0;
    }
    if (this.selectedIndex < 0) {
      this.selectedIndex = this.dataOptions?.length - 1;
    }
    if (!this.dataOptions[this.selectedIndex]) {
      return;
    }
    this.onChoose(this.dataOptions[this.selectedIndex]);
    const container: any = this.$refs.container;
    if (container) {
      const option: any = this.$refs[`option${this.selectedIndex}`];
      if (container.scroll) {
        container.scroll({
          top: option.offsetTop - option.offsetHeight
        });
      }
    }
  }
  onKeyDown(e: any) {
    if (e.key === "Escape") {
      this.closeSelect();
      e.stopPropagation();
      return;
    }

    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      this.onKeyUpAndDown(e);
    }
    if (e.key === "Tab") {
      this.$emit("tab", e);
      this.closeSelect();
    }
    if (e.key === "Enter") {
      this.closeSelect();
      const inputRef: any = this.$refs.selectSearch;
      inputRef.blur();
    }
  }
  onChoose(item: any) {
    if (this.isSelected(item)) {
      this.$emit("update:modelValue", "");
      this.$emit("change", "");
      this.filterSearch = "";
    } else {
      this.$emit("update:modelValue", item);
      this.$emit("change", item);
      this.filterSearch = item[this.keyName] || item;
    }
  }

  onClickSelect() {
    if (this.isOpenMenu) this.closeSelect();
    else this.focus();
  }

  refs: any = "";

  onSetRefs() {
    this.refs = this.$refs;
  }

  focus() {
    const selectSearch: any = this.$refs.selectSearch;
    selectSearch?.focus();
  }

  styleDropDown = {
    bottom: "auto"
  };
  styleDownwardsOrUpwardsDropDown() {
    if (!this.autoUpDown) return;
    const dropDownInput = document.getElementById(
      `dropdown-input-${this.idInput}`
    );
    if (!dropDownInput)
      return {
        bottom: "auto"
      };
    const dropdownRect = dropDownInput.getBoundingClientRect();
    const dropDownHeight = parseInt(this.maxHeight);
    const spaceBelow = window.innerHeight - dropdownRect.bottom;


    if (dropDownHeight - spaceBelow > -100) {
      return {
        bottom: "100%",
        borderTopWidth: "1px",
        borderBottomRightRadius: "0px",
        borderBottomLeftRadius: "0px",
        borderTopLeftRadius: "0.375rem",
        borderTopRightRadius: "0.375rem"
      };
    }
    return {
      bottom: "auto"
    };
  }

  fetchNew({ target: { scrollTop } }: any) {
    if (scrollTop > 0 && this.useInfiniteScroll) {
      this.$emit("scrolled", this.filterSearch);
    }
  }

  clickViewAll() {
    this.$emit("clickViewAll");
  }
}
</script>

<style scoped>
.select::-webkit-scrollbar {
  background: transparent;
  width: 4px;
  left: -10px;
}
.select::-webkit-scrollbar-track {
  background: transparent;
}
.select::-webkit-scrollbar-thumb {
  width: 3px;
  background: #d4d5d8;
  @apply rounded-lg;
}
.select::-webkit-scrollbar-corner {
  background-color: transparent;
}
</style>
