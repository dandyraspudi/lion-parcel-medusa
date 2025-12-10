<template>
  <div class="flex flex-col">
    <div
      class="inline-block relative bottom-0 left-0 text-12px xxl:text-14px"
      :class="
        ` ${customClass || 'mr-2'} ${
          !isDisabled ? 'cursor-pointer' : 'cursor-not-allowed'
        }`
      "
      @click="() => (isSelectOpen ? closeSelect() : openSelect())"
    >
      <input
        v-if="isFirstInput"
        ref="firstPseudoInput"
        class="absolute pointer-events-none"
        style="opacity: 0"
        :disabled="isDisabled"
      />
      <input
        ref="pseudoInput"
        class="absolute pointer-events-none"
        style="opacity: 0"
        :disabled="isDisabled"
        @focus="openSelect"
        @blur="onCloseSelect"
        @keydown="onKeyDown"
      />
      <div
        @click="openMenu"
        v-click-outside="() => onCloseAnywhere()"
        :class="
          `bg-white ${
            isOpenMenu && !isDisabled
              ? 'border-l border-t border-r rounded-t-md'
              : 'border rounded-md'
          } ${
            isError ? 'border-red-lp-100' : 'border-gray-lp-400'
          } text-black-lp-300 px-3 py-2.5 pr-8 ${
            textBold ? 'font-bold' : 'font-normal'
          }`
        "
      >
        <span
          :class="(isDisabled || !value) && !isDefaultBlack && 'opacity-50'"
          class="leading-tight"
        >
          {{
            ellipsisValue(
              $t(
                isValue(dataOptionsList, value) ||
                  (dataOptionsList?.length ? dataOptionsList[0]?.name : "Semua")
              )
            )
          }}
        </span>
        <div
          v-if="!isDisabled"
          class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2"
        >
          <img
            v-if="isOpenMenu"
            src="@/app/ui/assets/svg/chevron-up.svg"
            class="w-4"
            alt="chevron"
          />
          <img
            v-else
            src="@/app/ui/assets/svg/chevron-down.svg"
            class="w-4"
            alt="chevron"
          />
        </div>
      </div>
      <transition name="select">
        <div
          class="w-full bg-white absolute border border-t-0 border-gray-lp-400 rounded-b-md z-50"
          v-if="isOpenMenu && !isDisabled"
        >
          <div class="px-4 mb-2">
            <hr />
          </div>
          <div
            class="select overflow-auto px-3"
            :style="`max-height: ${heightOptions}`"
          >
            <template
              v-for="(item, index) in dataOptionsList"
              :key="item.value"
            >
              <div
                v-if="isShowDefault ? true : item.value"
                :class="
                  `cursor-pointer hover:text-red-lp-100 z-50 whitespace-nowrap ${index ===
                    dataOptionsList.length - 1 && 'pb-2'} ${
                    item.name === value ||
                    item.value === value ||
                    (!value && item.name?.toLowerCase().includes('semua'))
                      ? 'text-red-lp-100'
                      : 'text-black-lp-200'
                  }`
                "
              >
                <div
                  v-if="
                    item.isDeleteable &&
                      index === dataOptionsList.length - 1 &&
                      isAddableListNumber
                  "
                  class="flex justify-between"
                >
                  <div @mousedown="onChoose(item, index)" class="py-1 w-full">
                    {{ $t(item.name) }}
                  </div>
                  <div @click="deleteItemFromList(index)">
                    <button>
                      <Icons
                        name="delete"
                        class="cursor-pointer h-6 text-red-lp-200"
                      />
                    </button>
                  </div>
                </div>
                <div v-else @mousedown="onChoose(item, index)" class="py-1">
                  {{ $t(item.name) }}
                </div>
              </div>
            </template>
          </div>
          <div
            class="px-4 py-3 border-t cursor-default"
            v-if="isAddableListNumber"
          >
            <div>
              <button
                @click="addListIncreament"
                style="border-color: #d4d5d8"
                class="border rounded-lg py-2 px-3 text-black-lp-300 cursor-pointer focus:outline-none"
              >
                <span class="gap-x-2 justify-center items-center flex">
                  <img src="@/app/ui/assets/svg/plus.svg" alt="plus" />
                  {{ "Tambah Nilai" }}
                </span>
              </button>
            </div>
          </div>
        </div>
      </transition>
    </div>
    <div
      v-show="isError"
      class="text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2"
    >
      <img
        v-show="errorCaption"
        src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
        class="w-4.5 max-w-none"
        alt="exclamation-triangle-red"
      />
      {{ errorCaption }}
    </div>
  </div>
</template>

<script lang="ts">
import { ellipsisString } from "@/app/infrastructures/misc/Utils";
import { PropType } from "vue";
import { Vue, prop, Options } from "vue-class-component";

class Props {
  dataSelect = prop<any[]>({
    default: [],
    type: Array
  });
  onOpenSelect = prop<any>({
    default: Function as PropType<() => void>,
    type: Function
  });
  onCloseSelect = prop<any>({
    default: Function as PropType<() => void>,
    type: Function
  });
  onChooseSelect = prop<any>({
    default: Function as PropType<() => void>,
    type: Function
  });
  value = prop<string>({
    default: ""
  });
  isOpenMenu = prop<boolean>({
    default: false,
    type: Boolean
  });
  isDisabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  longTrim = prop<number>({
    default: 50,
    type: Number
  });
  isError = prop<boolean>({
    default: false,
    type: Boolean
  });
  isShowDefault = prop<boolean>({
    default: true,
    type: Boolean
  });
  heightOptions = prop<string>({
    default: "200px",
    type: String
  });
  isDefaultBlack = prop<boolean>({
    default: false,
    type: Boolean
  });
  textBold = prop<boolean>({
    default: false,
    type: Boolean
  });
  errorCaption = prop<string>({
    default: "",
    type: String
  });
  isFirstInput = prop<boolean>({
    default: false,
    type: Boolean
  });
  isAddableListNumber = prop<boolean>({
    default: false,
    type: Boolean
  });
  customClass = prop<string>({
    default: "",
    type: String
  });
}

@Options({
  directives: {
    "click-outside": {
      beforeMount: (el: any, binding: any) => {
        const ourClickEventHandler = (event: any) => {
          if (!el.contains(event.target) && el !== event.target) {
            binding.value(event);
          }
        };
        el.__vueClickEventHandler__ = ourClickEventHandler;
        document.addEventListener("click", ourClickEventHandler);
      },
      unmounted: (el: any) => {
        document.removeEventListener("click", el.__vueClickEventHandler__);
      }
    }
  }
})
export default class Select extends Vue.with(Props) {
  mounted() {
    if (this.isFirstInput) {
      const pseudoInput: any = this.$refs.firstPseudoInput;
      pseudoInput?.focus();
    }
  }

  beforeMount() {
    this.assignNewDataSelect();
  }

  isValue(data: Array<any>, value: string) {
    const val = data.find(e => {
      return value === e.value || value === e.name;
    });
    return val?.name || "";
  }
  ellipsisValue(value: string) {
    return ellipsisString(value, this.longTrim);
  }
  isSelectOpen = false;
  openSelect() {
    if (!this.isDisabled) {
      const pseudoInput: any = this.$refs?.pseudoInput;
      pseudoInput.focus();
      this.selectedIndex = this.dataSelect?.findIndex(
        (item: any) => item.name === this.value || item.value === this.value
      );
      this.isSelectOpen = true;
      this.onOpenSelect();
    }
  }
  closeSelect() {
    if (!this.isDisabled) {
      const pseudoInput: any = this.$refs?.pseudoInput;
      pseudoInput.blur();
      this.isSelectOpen = false;
    }
  }
  onChoose(item: any, index: number) {
    this.selectedIndex = index;
    this.onChooseSelect(item.name, item.value, index);
    this.onCloseSelect();
  }
  selectedIndex = -1;
  onKeyDown(e: any) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (e.key === "ArrowDown") {
        this.selectedIndex += 1;
      }
      if (e.key === "ArrowUp") {
        this.selectedIndex -= 1;
      }
      if (this.selectedIndex === this.dataSelect?.length) {
        this.selectedIndex = 0;
      }
      if (this.selectedIndex < 0) {
        this.selectedIndex = this.dataSelect?.length - 1;
      }
      this.onChooseSelect(
        this.dataSelect[this.selectedIndex].name,
        this.dataSelect[this.selectedIndex].value
      );
    }
    if (e.key === "Enter") {
      this.onCloseSelect();
    }
  }

  openMenu() {
    this.$emit("openMenu", 0);
  }

  onCloseAnywhere() {
    this.isSelectOpen = false;
    this.$emit("closeMenu");
  }

  get dataOptionsList() {
    return this.isAddableListNumber ? this.newDataSelect : this.dataSelect;
  }

  newDataSelect: Array<any> = [];
  assignNewDataSelect() {
    this.dataSelect.forEach((item: any) => {
      this.newDataSelect.push({
        name: item.name,
        value: item.value,
        isDeleteable: false
      });
    });
  }
  addListIncreament() {
    const lastValue = this.newDataSelect[this.newDataSelect.length - 1];
    this.newDataSelect.push({
      name: String(Number(lastValue.name) + 1),
      value: String(Number(lastValue.value) + 1),
      isDeleteable: true
    });
    this.openSelect();
  }

  deleteItemFromList() {
    this.newDataSelect.pop();
    this.openSelect();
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

/* animation slide */
.select-enter-active,
.select-leave-active {
  transition: all 0.25s ease-out;
}
.select-enter-from,
.select-leave-to {
  transform: translateY(-20px);
  opacity: 0;
}
</style>
