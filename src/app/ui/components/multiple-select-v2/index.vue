<template>
  <div
    class="w-full inline-block relative bottom-0 left-0 text-12px xxl:text-14px"
    v-click-outside="
      e => {
        if (isChevron) {
          $refs.selectSearch.focus();
          isChevron = false;
        } else if (isOpenMenu) {
          e.preventDefault();
          onOpenSelect(false);
        }
      }
    "
  >
    <div
      :class="
        `w-full ${
          isOpenMenu && !isDisabled
            ? 'border-l border-t border-r rounded-t'
            : !modelValue.length
            ? 'border rounded-md'
            : 'border rounded-t-md'
        } ${
          error ? 'border-red-lp-100' : 'border-gray-lp-400'
        } text-black-lp-300`
      "
      :style="`${disableBackground ? 'background-color: #F0F0F0' : ''}`"
      v-if="!hideInput"
    >
      <div class="inline-block relative w-full z-10">
        <input
          v-show="modelValue.length > 0 && showSelectedInInput && !isOpenMenu"
          :style="
            `padding-top: 11px; padding-bottom: 11px; ${
              disableBackground ? 'background-color: #F0F0F0' : ''
            }`
          "
          :class="
            `w-full truncate cursor-pointer bg-white rounded-md leading-tight px-3 text-12px xxl:text-14px pr-8 font-normal focus:outline-none ${
              isDisabled
                ? 'text-gray-lp-600 cursor-not-allowed'
                : 'text-black-lp-300 cursor-pointer'
            }`
          "
          :disabled="isDisabled"
          autocomplete="nope"
          v-model="selectedItemsName"
          @focus="
            () => {
              if (!isDisabled) {
                onOpenSelect(true);
                $refs.selectSearch.focus();
              }
            }
          "
        />
        <input
          v-show="
            showSelectedInInput ? modelValue.length === 0 || isOpenMenu : true
          "
          style="padding-top: 11px; padding-bottom: 11px;"
          :style="
            `${
              !modelValue.length
                ? 'border-top-left-radius:0.375rem; border-top-right-radius:0.375rem;'
                : 'border-top-left-radius:0.75rem; border-top-right-radius:0.75rem;'
            } ${disableBackground ? 'background-color: #F0F0F0' : ''}`
          "
          ref="selectSearch"
          v-model="filterSearch"
          @focus="() => (!isDisabled ? onOpenSelect(true) : {})"
          @input="onSearch"
          :placeholder="placeholder"
          :class="
            `w-full bg-white ${
              !modelValue.length ? 'rounded-md' : 'rounded-t-md'
            } leading-tight px-3 text-12px xxl:text-14px pr-8 font-normal focus:outline-none ${
              isDisabled
                ? 'text-gray-lp-600 cursor-not-allowed'
                : 'text-black-lp-300 cursor-pointer'
            }`
          "
          :disabled="isDisabled"
          autocomplete="nope"
        />
        <div
          v-show="!isDisabled"
          class="cursor-pointer absolute inset-y-0 right-0 flex items-center px-2"
          @click="
            () =>
              isOpenMenu ? onOpenSelect(false) : $refs.selectSearch.focus()
          "
        >
          <img
            v-if="isOpenMenu"
            src="@/app/ui/assets/svg/chevron-up.svg"
            class="w-4"
            alt="up"
          />
          <img
            v-else
            src="@/app/ui/assets/svg/chevron-down.svg"
            class="w-4"
            @click="() => (isChevron = true)"
            alt="down"
          />
        </div>
      </div>
    </div>
    <div
      :class="
        `w-full bg-white absolute border border-t-0 ${
          error ? 'border-red-lp-100' : 'border-gray-lp-400'
        } rounded-b-md z-20`
      "
      v-show="isOpenMenu && !isDisabled"
    >
      <div
        v-on:scrollend.prevent="fetchNew"
        class="overflow-y-auto scroll border-t pt-2"
        style="max-height: 155px"
      >
        <div
          v-if="dataOptions.length > 0 && !isLoading && showReset"
          class="text-red-lp-400 w-full flex flex-row justify-end mb-2 pr-3"
        >
          <span class="cursor-pointer" @click="onReset">reset</span>
        </div>
        <div v-show="error" class="text-red-lp-100 text-12px xxl:text-14px p-2">
          {{ errorCaption }}
        </div>
        <div v-if="isLoading" class="p-2">
          <Skeleton height="1.3rem" width="60%" class="my-2" />
          <Skeleton height="1.3rem" width="80%" class="my-2" />
          <Skeleton height="1.3rem" width="40%" class="my-2" />
          <Skeleton height="1.3rem" width="70%" class="my-2" />
        </div>
        <div
          v-else-if="dataOptions.length === 0"
          class="py-4 mb-2 text-gray-lp-300 text-center items-center"
        >
          Apa yang Anda cari tidak ditemukan atau tidak ada.
        </div>
        <div
          v-else
          v-for="(item, index) in dataOptions"
          :key="index"
          :class="index === dataOptions.length - 1 && 'pb-2'"
        >
          <div
            :class="
              `w-full cursor-pointer flex flex-row items-center px-4 py-1 hover:bg-gray-lp-700 ${index ===
                dataOptions.length - 1 && 'pb-2'} ${
                isSelected(item) ? 'text-red-lp-100' : disabledBosspack && item.toLowerCase().includes('bosspack') ? 'text-gray-lp-600 cursor-not-allowed' : 'text-black-lp-200'
              }`
            "
            @click="disabledBosspack && item.toLowerCase().includes('bosspack') ? '' : onChooseSelect(item, index)"
          >
            <div class="w-4 mr-3">
              <svg
                v-if="isSelected(item)"
                class="w-4"
                role="img"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 448 512"
              >
                <path
                  fill="#B82025"
                  d="M400 480H48c-26.51 0-48-21.49-48-48V80c0-26.51 21.49-48 48-48h352c26.51 0 48 21.49 48 48v352c0 26.51-21.49 48-48 48zm-204.686-98.059l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.248-16.379-6.249-22.628 0L184 302.745l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.25 16.379 6.25 22.628.001z"
                ></path>
              </svg>
              <svg 
                v-else-if="disabledBosspack && item.toLowerCase().includes('bosspack')"
                width="16"
                height="17"
                viewBox="0 0 16 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g opacity="0.5">
                  <rect x="0.5" y="1" width="15" height="15" rx="2.5" fill="#A7A8AA" stroke="#E0E0E0"/>
                </g>
              </svg>
              <svg
                v-else
                class="w-4"
                role="img"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 448 512"
              >
                <path
                  fill="#e0e0e0"
                  d="M400 32H48C21.5 32 0 53.5 0 80v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48zm-6 400H54c-3.3 0-6-2.7-6-6V86c0-3.3 2.7-6 6-6h340c3.3 0 6 2.7 6 6v340c0 3.3-2.7 6-6 6z"
                ></path>
              </svg>
            </div>
            <div class="w-auto">
              <span v-if="String(item[keyValue])?.toLowerCase() === 'all'">
                {{customDisplayAll}}
              </span>
              <span v-else>
                {{ noteForBosspack && (item[keyName] || item) === 'BOSSPACK' ? 'BOSSPACK (Maksimal jam Pick Up 14:00)' : item[keyName] || item }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      v-if="modelValue.length > 0 && showSelected"
      class="py-1 px-3 text-gray-lp-300 border-b border-l border-r rounded-b-md overflow-y-auto scroll"
      :class="`${isDisabled ? 'bg-gray-lp-1500' : ''}`"
      style="max-height: 85px;"
    >
      <div class="flex pt-2">
        <div v-if="!isAll()">
          <div class="items-center w-full flex flex-wrap">
            <div v-for="(item, index) in filterShowValue" :key="index">
              <div
                :class="
                  `${
                    item.isError
                      ? 'bg-red-lp-1300 text-red-lp-100'
                      : 'bg-gray-lp-1300'
                  } flex flex-row items-center rounded px-1 py-0.5 mr-1 mb-2 whitespace-no-wrap`
                "
              >
                {{ (displayValue ? item[keyValue] : item[keyName]) || item }}
                <Icons
                  v-if="!isDisabled"
                  @click="() => (isDisabled ? {} : onChooseSelect(item, index))"
                  name="icon-x"
                  :class="
                    `ml-2 w-4 ${
                      item.isError ? 'text-red-lp-100' : 'text-gray-lp-600'
                    } ${!isDisabled && 'cursor-pointer'}`
                  "
                />
              </div>
            </div>
          </div>
        </div>
        <div v-else class="items-center w-full flex flex-wrap">
          <div
            class="flex flex-row bg-gray-lp-1300 rounded px-1 py-0.5 mr-1 mb-2 whitespace-no-wrap"
          >
            {{ modelValue[0].name || "Semua" }}
            <svg
              v-if="!isDisabled"
              @click="onChooseAll()"
              class="w-4 ml-2 cursor-pointer"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M5.29289 5.29289C5.68342 4.90237 6.31658 4.90237 6.70711 5.29289L12 10.5858L17.2929 5.29289C17.6834 4.90237 18.3166 4.90237 18.7071 5.29289C19.0976 5.68342 19.0976 6.31658 18.7071 6.70711L13.4142 12L18.7071 17.2929C19.0976 17.6834 19.0976 18.3166 18.7071 18.7071C18.3166 19.0976 17.6834 19.0976 17.2929 18.7071L12 13.4142L6.70711 18.7071C6.31658 19.0976 5.68342 19.0976 5.29289 18.7071C4.90237 18.3166 4.90237 17.6834 5.29289 17.2929L10.5858 12L5.29289 6.70711C4.90237 6.31658 4.90237 5.68342 5.29289 5.29289Z"
                fill="#ABACAE"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import CheckBox from "@/app/ui/components/check-box/index.vue";

class Props {
  options = prop<Array<any>>({
    default: [],
    type: Array
  });
  errorDataShow = prop<Array<any>>({
    default: [],
    type: Array
  });
  optionName = prop<string>({
    default: "Item",
    type: String
  });
  modelValue = prop<Array<any>>({
    default: [],
    type: Array
  });
  isDisabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  disableBackground = prop<boolean>({
    default: false,
    type: Boolean
  });
  allEnabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  isLoading = prop<boolean>({
    default: false,
    type: Boolean
  });
  isError = prop<boolean>({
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
  modalTitle = prop<string>({
    default: "",
    type: String
  });
  maxItemDisplayed = prop<number>({
    default: 999,
    type: Number
  });
  closeOnSelecting = prop<boolean>({
    default: false,
    type: Boolean
  });
  error = prop<boolean>({
    default: false,
    type: Boolean
  });
  errorCaption = prop<string>({
    default: "",
    type: String
  });
  serverSide = prop<boolean>({
    default: true,
    type: Boolean
  });
  showReset = prop<boolean>({
    default: false,
    type: Boolean
  });
  showSelected = prop<boolean>({
    default: true,
    type: Boolean
  });
  showSelectedInInput = prop<boolean>({
    default: false,
    type: Boolean
  });
  hideInput = prop<boolean>({
    default: false,
    type: Boolean
  });
  ableToDeleteInModal = prop<boolean>({
    default: false,
    type: Boolean
  });
  displayValue = prop<boolean>({
    default: false,
    type: Boolean
  });
  customDisplayAll = prop<string>({
    default: "Pilih Semua",
    type: String
  });
  noteForBosspack = prop<boolean>({
    default: false,
    type: Boolean
  });
  disabledBosspack = prop<boolean>({
    default: false,
    type: Boolean
  });
  customSelectedItem = prop<boolean>({
    default: false,
    type: Boolean
  });
  useInfiniteScroll = prop<boolean>({
   default: false,
   type: Boolean
  });
}

@Options({
  emits: [
    "focus",
    "blur",
    "change",
    "filter",
    "reset",
    "update:modelValue",
    "update:isError",
    "remove",
    "scrolled"
  ],
  components: {
    Skeleton,
    CheckBox
  },
  directives: {
    "click-outside": {
      beforeMount: function(el: any, binding: any) {
        const ourClickEventHandler = (event: any) => {
          if (!el.contains(event.target) && el !== event.target) {
            binding.value(event);
          }
        };
        el.__vueClickEventHandler__ = ourClickEventHandler;
        document.addEventListener("click", ourClickEventHandler);
      },
      unmounted: function(el: any) {
        document.removeEventListener("click", el.__vueClickEventHandler__);
      }
    }
  },
  watch: {
    modelValue() {
      this.$emit("update:isError", !this.modelValue.length);
    }
  }
})
export default class Select extends Vue.with(Props) {
  // logic open close menu
  isChevron = false;
  isOpenMenu = false;
  onOpenSelect(value: boolean) {
    if (value) {
      this.$emit("focus", "");
    }
    if (!value) {
      this.filterSearch = "";
      this.$emit("blur", "");
    }
    this.isOpenMenu = value;
  }

  modelDialog = false;

  //logic filter search
  get selectedItemsName() {
    return this.modelValue.length > 0
      ? this.customSelectedItem ? `${this.modelValue.length} Status` :  this.modelValue.map((item: any) => item[this.keyName]).join(", ")
      : "";
  }
  filterSearch = "";
  get dataOptions() {
    if (this.serverSide) {
      return this.options;
    }
    const tempOptions = this.options.filter((option: any) => {
      return option[this.keyName]
        ? option[this.keyName]
            .toLowerCase()
            .includes(this.filterSearch.toLowerCase())
        : option.toLowerCase().includes(this.filterSearch.toLowerCase());
    });
    if (this.allEnabled && !this.filterSearch) {
      const allObject: any = {};
      allObject[this.keyName] = "All";
      allObject[this.keyValue] = "all";
      tempOptions.unshift(allObject);
    }
    return tempOptions;
  }
  onSearch() {
    this.$emit("filter", this.filterSearch);
  }

  // logic for selected item
  isSelected(item: any) {
    if (`${item[this.keyValue]}`.toLowerCase() === "all" && this.allEnabled) {
      return this.isAll();
    }
    return this.modelValue.find((data: any) => {
      return data[this.keyValue]
        ? data[this.keyValue] === item[this.keyValue]
        : data === item;
    });
  }
  isAll() {
    return (
      (this.modelValue.length === this.options.length && this.allEnabled) ||
      !!this.modelValue?.find(
        (item: any) => `${item[this.keyValue]}`.toLowerCase() === "all"
      )
    );
  }
  onChooseSelect(item: any, index: number) {
    if (
      ((this.isAll() && `${item[this.keyValue]}`.toLowerCase() !== "all") ||
        (!this.isAll() &&
          this.modelValue.length > 0 &&
          `${item[this.keyValue]}`.toLowerCase() === "all")) &&
      !this.allEnabled
    ) {
      this.modelValue.splice(0, this.modelValue.length);
      this.modelValue.push(item);
      this.$emit("change", [item]);
      this.$emit("update:modelValue", [item]);
      return;
    }
    if (`${item[this.keyValue]}` === "all" && this.allEnabled) {
      this.onChooseAll();
      return;
    }
    if (this.isSelected(item)) {
      const indexItemSelected = this.modelValue.findIndex((data: any) =>
        data[this.keyValue]
          ? data[this.keyValue] === item[this.keyValue]
          : data === item
      );
      this.$emit("remove", item, index);
      this.modelValue.splice(indexItemSelected, 1);
    } else {
      this.modelValue.push(item);
    }
    this.$emit("change", this.modelValue);
    this.$emit("update:isError", !this.modelValue.length);
  }
  onChooseAll() {
    if (this.isAll()) {
      this.modelValue.splice(0, this.modelValue.length);
    } else {
      this.modelValue.splice(0, this.modelValue.length);
      for (const option of this.options) {
        this.modelValue.push(option);
      }
    }
    this.$emit("change", this.modelValue);
  }

  get filterShowValue(): any[] {
    const data = this.modelValue.slice(0, this.maxItemDisplayed);
    if (this.errorDataShow.length) {
      return data.map((item: any) => {
        const find = this.errorDataShow.find(
          (el: any) => el[this.keyValue] === item[this.keyValue]
        );
        if (find) {
          return { ...item, isError: true };
        }
        return item;
      });
    }
    return data;
  }

  onReset() {
    this.$emit("change", []);
    this.$emit("update:modelValue", []);
    this.$emit("reset", "");
  }

  fetchNew({ target: { scrollTop } }: any) {
    if (scrollTop > 0 && this.useInfiniteScroll) {
      this.$emit("scrolled", this.filterSearch);
    }
  }
}
</script>
<style scoped>
.scroll::-webkit-scrollbar {
  background: transparent;
  width: 4px;
  left: -10px;
}
.scroll::-webkit-scrollbar-track {
  background: transparent;
}
.scroll::-webkit-scrollbar-thumb {
  width: 3px;
  background: #d4d5d8;
  @apply rounded-lg;
}
.scroll::-webkit-scrollbar-corner {
  background-color: transparent;
}
</style>
