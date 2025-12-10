<template>
  <div
    class="w-full inline-block relative bottom-0 left-0 text-12px xxl:text-14px"
    v-click-outside="
      () => {
        if (isChevron) {
          $refs.selectSearch.focus();
          isChevron = false;
        } else if (isOpenMenu) {
          closeSelect();
        }
      }
    "
  >
    <div class="flex flex-row items-center">
      <div
        :class="
          `w-full ${
            isOpenMenu && !isDisabled && isShowErrorMessage
              ? 'border-l border-t rounded-t'
              : 'border-l border-t border-b rounded-l-md'
          } ${
            !isLoading && isShowErrorIndicator
              ? 'border-red-lp-1000'
              : 'border-gray-lp-400'
          } text-black-lp-300 py-1.5`
        "
      >
        <div class="px-3">
          <span v-if="titleInside" class="text-12px text-gray-lp-600">{{
            titleInside
          }}</span>
          <div class="inline-block relative w-full pr-8">
            <input
              :maxlength="maxLength"
              ref="selectSearch"
              :value="filterSearch"
              @input="onSearch"
              @focus="onFocus"
              :placeholder="placeholder"
              :class="
                `w-full bg-white leading-tight py-1 font-normal focus:outline-none ${
                  isDisabled
                    ? 'text-gray-lp-600 cursor-not-allowed'
                    : 'text-black-lp-300'
                }`
              "
              :disabled="isDisabled"
              autocomplete="nope"
            />
          </div>
        </div>
      </div>
      <div
        @click="onSearchFilter"
        :class="
          `bg-gray-lp-700 rounded-r-md ${
            isDisabled
              ? 'text-gray-lp-600 cursor-not-allowed'
              : 'text-black-lp-300 cursor-pointer'
          } text-center my-1.5 border outline-none focus:shadow items-center py-2 xxl:py-3 text-14px px-3`
        "
      >
        CARI
      </div>
    </div>
    <div
      class="w-full z-30 bg-white absolute border border-t-0 border-gray-lp-400 pr-1 rounded-b-md"
      v-show="isOpenMenu && !isDisabled"
    >
      <div v-if="isLoading" class="p-2">
        <Skeleton height="1.3rem" width="88%" class="my-2" />
        <Skeleton height="1.3rem" width="94%" class="my-2" />
        <Skeleton height="1.3rem" width="83%" class="my-2" />
        <Skeleton height="1.3rem" width="97%" class="my-2" />
      </div>
      <div
        v-else-if="dataOptions.length === 0 && isShowErrorMessage"
        class="py-4 mb-2 text-gray-lp-300 text-center items-center"
      >
        Apa yang Anda cari tidak ditemukan atau tidak ada.
      </div>
      <div v-else class="select overflow-auto" style="max-height: 100px;">
        <div
          v-for="(item, index) in dataOptions"
          :key="index"
          :class="
            `cursor-pointer flex flex-row items-center px-4 py-1 hover:bg-gray-lp-700 ${index ===
              dataOptions.length - 1 && 'pb-2'} ${
              isSelected(item) ? 'text-red-lp-100' : 'text-black-lp-200'
            }`
          "
          @mousedown="onChooseSelect(item)"
        >
          <span :class="`flex-grow ${secondKeyName && `truncate pr-1`}`">{{
            item[keyName] || item
          }}</span>
          <span
            v-if="secondKeyName && item[secondKeyName]"
            class="flex-grow-0"
            >{{ item[secondKeyName] }}</span
          >
        </div>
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
              {{ addDriver ? "Tambah Driver" : "Tambah No. Seri Kendaraan" }}
            </span>
          </button>
        </div>
        <div v-show="openPlus">
          <template v-if="addDriver">
            <div class="flex items-center">
              <div class="w-3/12">Nama Driver</div>
              <input
                @input="filterInputDriverName"
                v-model="driver.name"
                class="text-gray-lp-500 w-7/12 p-1.5 bg-white border border-gray-lp-400 rounded shadow-xs leading-tight focus:outline-none"
                placeholder="Masukan nama driver"
                type="text"
              />
              <div class="flex w-2/12">
                <img
                  @click="clearDriverForm"
                  class="cursor-pointer mx-3"
                  style="height: 20px; width: 20px"
                  src="@/app/ui/assets/svg/x-circle-outline.svg"
                  alt="x"
                />
                <img
                  @click="submitDriver"
                  class="cursor-pointer"
                  style="height: 20px; width: 20px"
                  src="@/app/ui/assets/svg/check-circle-border-green.svg"
                  alt="ok"
                />
              </div>
            </div>
            <div class="flex items-center mt-2">
              <div class="w-3/12">No. Telp Driver</div>
              <input
                @input="filterInputDriverPhone"
                v-model="driver.phone"
                class="text-gray-lp-500 w-7/12 p-1.5 bg-white border border-gray-lp-400 rounded shadow-xs leading-tight focus:outline-none"
                placeholder="Masukan no. telp driver"
                type="text"
              />
              <div class="w-1/12" />
            </div>
          </template>
          <template v-if="addLicensePlate">
            <div class="flex items-center justify-between">
              <span class="w-2/12">No. Seri</span>
              <input
                @input="filterInputLicensePlate"
                v-model="licensePlate"
                class="text-gray-lp-500 w-8/12 p-1.5 bg-white border border-gray-lp-400 rounded shadow-xs leading-tight focus:outline-none"
                placeholder="Masukan No. seri kendaraan"
                type="text"
              />
              <div class="inline-flex gap-x-2 ml-2 w-1/12">
                <img
                  @click="clearLicensePlateForm"
                  class="cursor-pointer"
                  style="height: 20px; width: 20px"
                  src="@/app/ui/assets/svg/x-circle-outline.svg"
                  alt="x"
                />
                <img
                  @click="submitLicensePlate"
                  class="cursor-pointer"
                  style="height: 20px; width: 20px"
                  src="@/app/ui/assets/svg/check-circle-border-green.svg"
                  alt="ok"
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
            <img src="@/app/ui/assets/svg/pencil-alt.svg" alt="edit" />
            Edit No. Rekening
          </span>
        </button>
      </div>
      <slot name="footer-select" />
    </div>
    <p
      v-if="dataOptions.length === 0 && !isShowErrorMessage && filterSearch"
      class="text-12px text-red-lp-1000 mt-2"
    >
      Data tidak ditemukan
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
        v-if="!!errorCaption"
        src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
        class="w-4.5 max-w-none"
        alt="warning"
      />
      {{ errorCaption }}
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
import { Options, Vue } from "vue-class-component";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import { PickupManifestController } from "@/app/ui/controllers/PickupManifestController";

@Options({
  emits: [
    "change",
    "update:modelValue",
    "focus",
    "filter",
    "close",
    "chevron",
    "submit:driver",
    "submit:licensePlate",
    "inputFilter"
  ],
  components: {
    Skeleton
  },
  props: {
    options: {
      default: [],
      type: Array
    },
    modelValue: {
      required: true
    },
    isDisabled: {
      default: false,
      type: Boolean
    },
    isLoading: {
      default: false,
      type: Boolean
    },
    isShowErrorMessage: {
      default: true,
      type: Boolean
    },
    isShowErrorIndicator: {
      default: false,
      type: Boolean
    },
    placeholder: {
      default: "",
      type: String
    },
    keyName: {
      default: "name",
      type: String
    },
    keyValue: {
      default: "value",
      type: String
    },
    longTrim: {
      default: 50,
      type: Number
    },
    secondKeyName: {
      default: "",
      type: String
    },
    addDriver: {
      default: false,
      type: Boolean
    },
    addLicensePlate: {
      default: false,
      type: Boolean
    },
    serverSide: {
      default: true,
      type: Boolean
    },
    errorCaption: {
      default: "",
      type: String
    },
    addAccountNumber: {
      default: false,
      type: Boolean
    },
    titleInside: {
      default: "",
      type: String
    },
    openIcon: {
      default: "chevron-up",
      type: String
    },
    closeIcon: {
      default: "chevron-down",
      type: String
    },
    maxLength: {
      type: Number
    }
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
    }
  },
  watch: {
    modelValue() {
      this.filterSearch =
        this.modelValue[this.props.keyName] || this.modelValue;
    }
  }
})
export default class LpInputSearch extends Vue {
  props: any = this.$props;

  // logic open close menu
  isChevron = false;
  isOpenMenu = false;
  onFilter = false;
  onOpenSelect(value: boolean) {
    if (!value) {
      this.$emit("close", "");
    }
    this.isOpenMenu = value;
  }
  closeSelect() {
    this.onOpenSelect(false);
    if (!this.filterSearch) {
      this.$emit("update:modelValue", "");
      this.$emit("change", "");
      this.filterSearch = "";
    } else
      this.filterSearch =
        this.props.modelValue[this.props.keyName] || this.props.modelValue;
  }
  //logic filter search
  filterSearch =
    this.props.modelValue[this.props.keyName] || this.props.modelValue;
  get dataOptions() {
    if (this.props.serverSide || !this.onFilter) {
      return this.props.options;
    }
    const tempOptions = this.props.options.filter((option: any) => {
      return option[this.props.keyName]
        ? option[this.props.keyName]
            .toLowerCase()
            .includes(this.filterSearch.toLowerCase())
        : option.toLowerCase().includes(this.filterSearch);
    });
    if (this.props.allEnabled && !this.filterSearch) {
      const allObject: any = {};
      allObject[this.props.keyName] = "All";
      allObject[this.props.keyValue] = "all";
      tempOptions.unshift(allObject);
    }
    return tempOptions;
  }
  onSearch(e: any) {
    this.filterSearch = e.target.value;
    this.$emit("inputFilter", e.target.value);
    this.isOpenMenu = false;
  }
  onFocus() {
    if (!this.props.isDisabled) {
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
    return this.props.modelValue[this.props.keyValue]
      ? this.props.modelValue[this.props.keyValue] === item[this.props.keyValue]
      : this.props.modelValue === item;
  }
  onChooseSelect(item: any) {
    if (this.isSelected(item)) {
      this.$emit("update:modelValue", "");
      this.$emit("change", "");
      this.filterSearch = "";
    } else {
      this.$emit("update:modelValue", item);
      this.$emit("change", item);
      this.filterSearch = item[this.props.keyName] || item;
    }
    this.onOpenSelect(false);
  }
  ellipsisValue(value: string) {
    return ellipsisString(value, this.props.longTrim);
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
    e.target.value = e.target.value.replace(/[\D]+/g, "");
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

  onSearchFilter() {
    if (this.props.isDisabled || !this.filterSearch) {
      return;
    }
    this.onFilter = true;
    this.$emit("filter", this.filterSearch);
    this.isOpenMenu = true;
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
