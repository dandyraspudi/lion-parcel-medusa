<template>
  <div 
    v-click-outside="
      () => {
        onCloseSearch();
      }"
  >
    <div class="relative">
      <div class="flex flex-row">
        <div
          v-if="!searchCustomerNameMode"
          :class="
            `inline-block relative bottom-0 left-0 text-12px xxl:text-14px ${prefixWidth}`
          "
        >
          <div
            :tabindex="disabled ? '-1' : '0'"
            :id="countryCodeButtonId"
            :class="
              `flex rounded-l border item-center ${
                error ? 'border-red-lp-800' : 'border-gray-lp-400'
              } leading-tight px-2 py-2.5 xxl:py-2.5 font-normal ${
                disabled
                  ? 'bg-gray-lp-1500 cursor-not-allowed text-gray-lp-600'
                  : 'bg-gray-lp-700 text-black-lp-300'
              }`
            "
            @click="onOpenSearch"
            @keydown="onKeyDownCountryCode"
          >
            <button 
              tabindex="-1"
              class="w-full truncate self-center align-middle focus:outline-none pl-1"
            >
            {{ codeProp }}
            </button>
            <div class="content-center">
              <img
                v-if="isOpenSearch"
                src="@/app/ui/assets/svg/chevron-up.svg"
                class="w-5"
                alt="chevron"
              />
              <img
                v-else
                src="@/app/ui/assets/svg/chevron-down.svg"
                class="w-5"
                alt="chevron"
              />
            </div>
          </div>
        </div>
        <div
          :class="
            `inline-block relative bottom-0 left-0 text-12px xxl:text-14px w-full`
          "
        >
          <div
            :class="
              `${
                disabled
                  ? 'bg-gray-lp-1500 cursor-not-allowed text-gray-lp-600'
                  : 'bg-white text-black-lp-300'
              } rounded-r border-t border-r border-b ${
                searchCustomerNameMode ? 'rounded-l border-l' : ''
              } ${
                error ? 'border-red-lp-800' : 'border-gray-lp-400'
              } leading-tight px-3 py-2.5 xxl:py-2.5 pr-8 font-normal`
            "
          >
            <input
              v-if="!searchCustomerNameMode"
              ref="searchCustomer"
              :id="phoneNumberFieldId"
              type="text"
              @input="formatText($event)"
              :maxlength="maxLength"
              :placeholder="$t(placeholder)"
              :value="phone"
              @focus="onFocus"
              :disabled="disabled"
              :class="
                `w-full truncate self-center focus:outline-none`
              "
              autocomplete="off"
              @keydown="onKeyDown"
            />
            <input
              v-if="searchCustomerNameMode"
              ref="searchCustomer"
              :id="phoneNumberFieldId"
              type="text"
              @input="formatText($event)"
              :maxlength="maxLength"
              :placeholder="$t(placeholder)"
              v-model="customerNameModel"
              @focus="onFocus"
              :disabled="disabled"
              :class="
                `w-full truncate self-center focus:outline-none`
              "
              autocomplete="off"
              @keydown="onKeyDown"
            />
          </div>
        </div>
      </div>

      <!-- Select phone number country code -->
      <div class="absolute z-30 top-full bg-white w-full pr-4">
        <SelectSearch
          ref="searchCountryRef"
          v-if="isOpenSearch"
          placeholder="Cari nama negara"
          customValueStyle="text-sm"
          keyValue="code"
          keyName="name"
          secondKeyName="code"
          :options="dataSearch"
          :close="onCloseSearch"
          v-model="searchCountryModel"
          @filter="onSearch"
          @blur="onCloseSearch"
          :errorMessage="$t('bookingV3.errorCountryNotFound')"
          @tab="onTabSearchCountry"
        />
      </div>

      <!-- Select User Phone number -->
      <template v-if="!disabledUserDropdown">
        <div
          class="w-full top-full z-30 bg-white absolute border border-gray-lp-400 rounded-b-md"
          v-if="isCustomerMenuOpen"
        >
          <div v-if="isLoading" class="p-2">
            <Skeleton height="1.3rem" width="88%" class="my-2" />
            <Skeleton height="1.3rem" width="94%" class="my-2" />
            <Skeleton height="1.3rem" width="83%" class="my-2" />
            <Skeleton height="1.3rem" width="97%" class="my-2" />
          </div>
          <div
            v-else-if="dataOptions.length === 0 && isShowErrorMessage"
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
          <div
            v-else
            ref="container"
            class="select overflow-auto"
            style="max-height:200px;"
            v-on:scrollend.prevent="fetchNew"
          >
            <div
              v-for="(item, index) in dataOptions"
              :key="index"
              :ref="`option${index}`"
              :class="[
                `cursor-pointer flex flex-row items-center justify-between px-4 py-3 hover:bg-gray-lp-700 'text-black-lp-200' ${index ===
                  dataOptions.length - 1 && 'pb-2'}`,
                { 'bg-gray-lp-700 text-black-lp-200': selectedIndex === index },
              ]"
              @click="onChooseSelect(item)"
            >
              <slot name="option" :item="item">
                <span
                  class="flex-grow truncate pr-1"
                  v-html="
                    highlightMatch(
                      '+' +
                        item['customerPhoneNumber'] +
                        ' - ' +
                        item['customerName']
                    )
                  "
                ></span>
              </slot>

              <button
                v-if="isEditItem"
                :ref="`edit-button-${index}`"
                tabindex="-1"
                class="flex-grow-0 text-red-lp-300 font-semibold p-1"
                :class="[
                  {'ring-2 ring-blue': selectedEditIndex === index}
                ]"
                @click.stop="editItem(item)"
              >
                {{ $t("edit") }}
              </button>
            </div>
          </div>
        </div>
      </template>
    </div>
    <div
      v-if="error"
      :class="
        error
          ? 'text-red-lp-100 text-12px xxl:text-14px pl-1 pt-2 flex gap-x-2'
          : ''
      "
    >
      <img
        v-if="error"
        src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
        class="w-4.5 max-w-none"
        alt="exclamation-triangle-red"
      />
      <slot name="error">
        {{ $t(errorCaption) }}
      </slot>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import { PropType, ref } from "vue";
import LpInputSearch from "@/app/ui/components/lp-input-search/index.vue";
import SelectSearch from "@/app/ui/components/select-search/index.vue";
import { PhoneBookingV3 } from "@/domain/entities/CreateBookingV3";

class Props {
  options = prop<any[]>({
    default: [],
    type: Array
  });
  modelValue = prop<any>({
    required: true
  });
  customer = prop<any>({
    required: true
  });
  dataSearch = prop<any[]>({
    default: [],
    type: Array
  });
  onSearch = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  phone = prop<string>({
    default: "",
    type: String
  });
  customerName = prop<string>({
    default: "",
    type: String
  });
  code = prop<string>({
    default: "",
    type: String
  });
  error = prop<boolean>({
    default: false,
    type: Boolean
  });
  errorCaption = prop<string>({
    default: "Error",
    type: String
  });
  maxLength = prop<number>({
    default: 14,
    type: Number
  });
  format = prop<any>({
    default: null,
    type: Function
  });
  placeholder = prop<string>({
    default: "",
    type: String
  });
  prefixWidth = prop<string>({
    default: "w-20",
    type: String
  });
  disabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  disabledUserDropdown = prop<boolean>({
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
  errorMessage = prop<string>({
    default: "Apa yang Anda cari tidak ditemukan atau tidak ada.",
    type: String
  });
  keyValue = prop<string>({
    default: "value",
    type: String
  });
  allEnabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  keyName = prop<string>({
    default: "name",
    type: String
  });
  searchCustomerNameMode = prop<boolean>({
    default: false,
    type: Boolean
  });
  countryCodeButtonId = prop<string>({
    default: "country-code-button"
  });
  phoneNumberFieldId = prop<string>({
    default: "phone-number-field"
  });
  isEditItem = prop<boolean>({
    default: false,
    type: Boolean
  });
  useInfiniteScroll = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  emits: ["change", "focus", "setValue", "pasteText", "update:code","editItem","update:customer", "update:customerName", "scrolled"],
  components: { LpInputSearch, SelectSearch },
  watch: {
    "searchCountryModel": function() {
      if (this.searchCountryModel) {
        this.codeProp = this.searchCountryModel.code;
        this.onChooseSearch(this.searchCountryModel);
      }
    },
  }
})
export default class SelectGroup extends Vue.with(Props) {

  onFilter = false;
  selectedIndex = -1;
  selectedEditIndex = -1;
  isCustomerMenuOpen = false;
  searchCountryString = "";
  searchCountryModel = new PhoneBookingV3();

  isOpenSearch = false;

  filterSearch =
    typeof this.modelValue === "object"
      ? this.modelValue[this.keyName]
      : this.modelValue;

  get customerNameModel() {
    return this.customerName;
  }

  set customerNameModel(value) {
    this.$emit("update:customerName", value);
  }

  get codeProp() {
    return this.code;
  }

  set codeProp(value) {
    this.$emit('update:code', value);
  }

  onOpenSearch() {
    if (this.disabled) return;

    this.isCustomerMenuOpen = false;
    this.isOpenSearch = !this.isOpenSearch;
    setTimeout(() => {
      if ((this.$refs['searchCountryRef'] as any)) {
        (this.$refs['searchCountryRef'] as any).onOpenSelect(true);
      }
    }, 200);
  }
  onCloseSearch() {
    this.isOpenSearch = false;
    this.isCustomerMenuOpen = false;
  }
  onChooseSearch(item: any) {
    this.$emit("setValue", item);
  }
  formatText(e: any) {
    e.target.value = this?.format(e.target.value);
    this.$emit("change", e.target.value);
  }
  onFocus(e: any) {
    this.onCloseSearch();
    this.$emit("focus", e);
    this.onOpenSelect(true);
  }
  pasteText() {
    this.$emit("pasteText");
  }

  editItem(item: any) {
    this.onCloseSearch();
    this.$emit('editItem', item);
  }

  get dataOptions() {
    if (!this.onFilter) {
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
    return tempOptions;
  }

  // logic for selected item
  isSelected(item: any) {
    return this.customer?.[this.keyValue]
      ? this.customer?.[this.keyValue] === item?.[this.keyValue]
      : this.customer === item || this.customer === item?.[this.keyValue] || this.customer?.[this.keyValue] === item?.[this.keyValue];
  }

  onChooseSelect(item: any) {
   // if (this.isSelected(item)) {
     // this.$emit("update:customer", {});
     // this.$emit("change", "");
     // this.filterSearch = "";
    //} else {
      this.$emit("update:customer", item);
      this.$emit("change", item[this.keyName]);
      this.filterSearch = item[this.keyName] || item;
   // }
    this.onOpenSelect(false);
  }

  onChoose(item: any) {
    this.$emit("update:customer", item);
    this.$emit("change", item[this.keyName]);
    this.filterSearch = item[this.keyName] || item;
  }

  onOpenSelect(value: boolean) {
    this.isOpenSearch = false;
    if (!value) {
      this.$emit("close", "");
      this.$emit("blur", "");
    }
    this.isCustomerMenuOpen = value;
  }

  highlightMatch(text: string): string {
    const searchText = this.searchCustomerNameMode
      ? this.customerName
      : this.code + this.phone;

    if (!searchText) {
      return text;
    }

    let escapedSearchText = searchText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    if (this.searchCustomerNameMode) {
      escapedSearchText = searchText;
    }

    // try {
    //   const regex = new RegExp(`(${escapedSearchText})`, "gi");
    //   const boldText = text.replace(regex, "<strong>$1</strong>");
    //   return boldText;
    // } catch (error) {
      return text.replace(searchText, `<strong>${searchText}</strong>`);
    // }
  }

  fetchNew({ target: { scrollTop } }: any) {
    if (scrollTop > 0 && this.useInfiniteScroll) {
      this.$emit("scrolled");
    }
  }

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

  onKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      this.onCloseSearch();
      event.stopPropagation();
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      this.selectedEditIndex = -1;
      this.onKeyUpAndDown(event);
    }
    if (event.key === "Tab") {
      if (!this.isCustomerMenuOpen) return this.onOpenSelect(false);
      if (event.shiftKey && this.selectedEditIndex > -1) {
        event.preventDefault()
        this.selectedEditIndex = -1;
        return;
      } 
      if (this.isEditItem && this.selectedIndex > -1 && this.selectedIndex !== this.selectedEditIndex && !event.shiftKey) {
        event.preventDefault();
        this.selectedEditIndex = this.selectedIndex;
        return;
      }

      if (!this.isEditItem || this.selectedIndex === -1) return this.onOpenSelect(false);
      this.selectedEditIndex = -1;
      this.onOpenSelect(false);
    }

    if (event.key === " " && this.selectedIndex === this.selectedEditIndex) {
      this.onSpaceEdit(event);
    }

    if (event.key === "Enter") {
      this.onOpenSelect(false);
      const inputRef: any = this.$refs.searchCustomer;
      inputRef.blur();
    }
  }

  onSpaceEdit(event: KeyboardEvent) {
    if (this.selectedEditIndex) return;
    event.preventDefault();
    const dataItem = this.dataOptions[this.selectedIndex]
    if (!dataItem) return;
    this.editItem(dataItem);
  }

  async onFocusPhoneCode() {
    this.isOpenSearch = true;
    await this.$nextTick();
    (this.$refs.searchCountryRef as any).$refs.selectSearch?.focus();
  }

  onTabSearchCountry(event: KeyboardEvent) {
    event.preventDefault();
    (this.$refs.searchCustomer as any).focus();
  }

  onKeyDownCountryCode(event: KeyboardEvent) {
    if (event.key === "Escape") {
      this.onCloseSearch();
      event.stopPropagation();
      return;
    }

    if (event.key === " ") {
      this.onFocusPhoneCode();
    }
  }
}
</script>
<style scoped>
.right-search-border {
  border-left: 0;
}
.left-search {
  border-top-left-radius: 0.25rem;
}
.right-search {
  border-top-right-radius: 0.25rem;
}
.select-search {
  max-height: 30vh;
}
.select-search li {
  word-wrap: break-word;
}
.select-search::-webkit-scrollbar {
  background: transparent;
  width: 4px;
  left: -10px;
}
.select-search::-webkit-scrollbar-track {
  background: transparent;
}
.select-search::-webkit-scrollbar-thumb {
  width: 3px;
  background: #d4d5d8;
  @apply rounded-lg;
}
.select-search::-webkit-scrollbar-corner {
  background-color: transparent;
}
</style>
