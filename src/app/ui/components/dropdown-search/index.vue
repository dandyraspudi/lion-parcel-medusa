<template>
    <div class="flex flex-row" v-click-outside="() => closeSelect()">
      <div class="inline-block relative text-12px xxl:text-14px">
        <div
          :class="
            `flex items-center w-full px-3 py-2 xxl:py-2.5 cursor-pointer bg-white border leading-tight font-normal truncate ${
              openSelect ? 'rounded-tl-md' : 'rounded-md rounded-r-none'
            } h-full`
          "
          @click="() => closeExpandSelect()"
          style="min-width: 134px;"
          :id="`${$attrs.id}_dropdown_search`"
        >
          <span class="align-middle truncate w-full">
            {{
              !defaultOption
                ? searchSelectedOption?.label || placeholderFilter
                : defaultOption
            }}
          </span>
          <div
            class="pointer-events-none relative inset-y-0 right-0 flex items-center px-2"
          >
            <img
              v-if="openSelect"
              src="@/app/ui/assets/svg/chevron-up.svg"
              class="w-6"
              alt="chevron-up"
            />
            <img
              v-else
              src="@/app/ui/assets/svg/chevron-down.svg"
              class="w-6"
              alt="chevron-down"
            />
          </div>
        </div>
        <div
          v-if="openSelect"
          class="w-full bg-white border pr-1 pl-4 py-1 z-50 rounded-b-md border-t-0 absolute"
        >
          <div
            v-if="searchByOptions.length > 0"
            class="w-full flex flex-col gap-y-4 text-black-lp-300 overflow-auto p-1.5"
            style="max-height: 200px;"
          >
            <div
              v-for="(option, index) in searchByOptions"
              :key="`${index}`"
              :class="
                `${
                  isActive(option) ? 'text-red-lp-100' : ''
                } cursor-pointer hover:text-red-lp-100 flex justify-between align-middle items-center`
              "
              @click="() => onSelect(option)"
            >
              {{ option.label }}
            </div>
          </div>
        </div>
      </div>
      <div class="inline-block relative text-12px xxl:text-14px" style="width: 334px;">
        <input
          class="text-gray-lp-500 block appearance-none w-full bg-white border-gray-lp-400 px-3 py-2.5 xxl:py-2.5 pr-12 leading-tight focus:outline-none rounded-input rounded-md rounded-l-none"
          :placeholder="placeholderSearch"
          :value="modelValue"
          @input="onSearch"
          @keydown="onKeyDown"
          :id="`${$attrs.id}_input_search`"
        />
        <div class="absolute inset-y-0 right-0 items-center px-2 py-2 mr-2">
          <button v-if="isFilter && modelValue" @click="onClear">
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
                d="M5.29289 5.29289C5.68342 4.90237 6.31658 4.90237 6.70711 5.29289L12 10.5858L17.2929 5.29289C17.6834 4.90237 18.3166 4.90237 18.7071 5.29289C19.0976 5.68342 19.0976 6.31658 18.7071 6.70711L13.4142 12L18.7071 17.2929C19.0976 17.6834 19.0976 18.3166 18.7071 18.7071C18.3166 19.0976 17.6834 19.0976 17.2929 18.7071L12 13.4142L6.70711 18.7071C6.31658 19.0976 5.68342 19.0976 5.29289 18.7071C4.90237 18.3166 4.90237 17.6834 5.29289 17.2929L10.5858 12L5.29289 6.70711C4.90237 6.31658 4.90237 5.68342 5.29289 5.29289Z"
                fill="#ABACAE"
              />
            </svg>
          </button>
          <svg
            v-else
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
              fill="#ABACAE"
            />
          </svg>
        </div>
      </div>
    </div>
  </template>
  
  <script lang="ts">
  import { Vue, prop, Options } from "vue-class-component";

  class Props {
    // list option value & label dropdown
    searchByOptions = prop<any[]>({
      default: [],
      type: Array,
    });
    // default value for dropdown list
    defaultSearchBy = prop<string>({
      default: "",
      type: String,
    });
    // placeholder for search input
    placeholderSearch = prop<string>({
      default: "",
      type: String,
    });
    // placeholder for dropdown list
    placeholderFilter = prop<string>({
      default: "",
      type: String,
    });
    modelValue = prop<string>({
      default: "",
      type: String
    });
    searchBy = prop<any>({
      type: Object
    });
  }

  @Options({
    emits: ["searchBy", "search"],
  })

  export default class DropdownSearch extends Vue.with(Props) {
    openSelect = false;
    searchValue = "";
    defaultOption = this.defaultSearchBy;
    isFilter = false;

    get searchSelectedOption() {
      return this.searchBy || {
        label: "",
        value: ""
      };
    }

    set searchSelectedOption(val: any) {
      this.$emit("update:searchBy", val);
    }

    closeSelect() {
      this.openSelect = false;
    };

    closeExpandSelect() {
      this.openSelect = !this.openSelect;
    };

    isActive(option: any) {
      return (
        this.searchSelectedOption.value === option.value ||
        this.defaultOption === option.label
      );
    };

    onSelect(option: object) {
      if (this.isActive(option)) {
        this.searchSelectedOption = {};
      } else {
        this.defaultOption = "";
        this.searchSelectedOption = option;
      }
      this.openSelect = false;
    };

    onSearch(search: any) {
      this.isFilter = false;
      const value = search?.target.value;
      this.searchValue = value;
      this.$emit("update:modelValue", this.searchValue);
    };
    
    onKeyDown(e: any) {
      if (e.key === "Enter") {
        if (this.searchValue && this.searchValue.length < 3) return;
        const searchByOptionValue =
          this.defaultOption
          ? this.searchByOptions.find((item: any) => item.label === this.defaultOption)
          : this.searchSelectedOption;
        
        this.isFilter = true;
        this.openSelect = false;
        this.$emit("update:modelValue", this.searchValue);
        this.$emit("update:searchBy", this.searchByOptions);
        this.$emit("search", this.searchValue);
        this.$emit("searchBy", searchByOptionValue);
      }
    }

    onClear() {
      this.isFilter = false;
      this.searchValue = "";
      (document.getElementById(`${this.$attrs.id}_input_search`) as any).value = "";
      this.$emit("update:modelValue", "");
      this.$emit("update:searchBy", this.searchSelectedOption);
      this.$emit("search", "");
      this.$emit("searchBy", this.searchSelectedOption);
    }
  }
  </script>
  
  <style scoped>
  .rounded-input {
    border-width: 1px 1px 1px 0;
  }
  </style>
  
