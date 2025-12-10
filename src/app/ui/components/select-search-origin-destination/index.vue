<template>
  <div
    :class="
      `inline-block relative bottom-0 left-0 text-12px xxl:text-14px ${
        noSpaceRight ? '' : 'mr-4'
      }`
    "
  >
    <div
      :class="
        `bg-white ${
          isOpenSearch
            ? noSpaceLeft
              ? 'right-search'
              : noSpaceRight
              ? 'left-search'
              : 'rounded-t'
            : 'rounded'
        }
        ${
          noSpaceLeft
            ? 'rounded-l-none right-search-border'
            : noSpaceRight
            ? 'rounded-r-none'
            : ''
        }
        border ${
          isError ? 'border-red-lp-800' : 'border-gray-lp-400'
        } text-black-lp-300 leading-tight px-3 py-2.5 xxl:py-2.5 pr-8 font-normal`
      "
    >
      <input
        type="text"
        :placeholder="placeholder"
        @input="e => onSearch(e.target.value)"
        :value="value"
        @focus="onOpenSearch"
        @blur="onCloseSearch"
        :class="
          `w-full truncate bg-none self-center align-middle focus:outline-none  ${isDisabled &&
            'bg-white text-gray-lp-600 cursor-not-allowed'}`
        "
        ref="selectSearch"
        :disabled="isDisabled"
      />
      <div
        @click="isClickChevron"
        :class="
          `${isDisabled &&
            'cursor-not-allowed'} cursor-pointer absolute inset-y-0 right-0 flex items-center justify-center px-2`
        "
      >
        <img
          v-if="isOpenSearch"
          src="@/app/ui/assets/svg/chevron-up.svg"
          class="w-4"
          alt="up"
        />
        <img
          v-else
          src="@/app/ui/assets/svg/chevron-down.svg"
          class="w-4"
          alt="down"
        />
      </div>
    </div>
    <div
      v-show="isOpenSearch"
      class="w-full p-1 bg-white absolute rounded-b border border-t-0 border-gray-lp-400 rounded-b-md z-50"
      :style="`${noSpaceLeft && 'left:-1px'}`"
    >
      <ul
        v-if="dataSearch.length > getAllData"
        class="select-search py-1 overflow-y-auto"
      >
        <li
          v-for="(item, index) in dataSearch"
          :key="index"
          @mousedown="() => onChooseSearch(item.name, item.code, item)"
          class="max-w-full cursor-pointer py-2.5 hover:bg-gray-lp-700 z-50 p-3"
        >
          {{ item.name }}
        </li>
      </ul>
      <div
        v-else-if="notFound"
        class="select-search py-3 overflow-y-auto text-center text-gray-500"
      >
        Apa yang anda cari tidak<br />
        ditemukan atau tidak ada
      </div>
      <div
        v-else
        class="select-search py-1 overflow-y-auto text-center text-xs text-gray-500"
      ></div>
    </div>
  </div>
</template>
<script lang="ts">
import { PropType } from "vue";
import { Options, prop, Vue } from "vue-class-component";
class Props {
  placeholder = prop<string>({
    default: "",
    type: String
  });
  value = prop<string>({
    default: "",
    type: String
  });
  width = prop<string>({
    default: "15vw",
    type: String
  });
  noSpaceLeft = prop<boolean>({
    default: false,
    type: Boolean
  });
  noSpaceRight = prop<boolean>({
    default: false,
    type: Boolean
  });
  isError = prop<boolean>({
    default: false,
    type: Boolean
  });
  dataSearch = prop<any>({
    default: [],
    type: Array
  });
  onSearch = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  onOpenSearch = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  onCloseSearch = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  onChooseSearch = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  isOpenSearch = prop<boolean>({
    default: false,
    type: Boolean
  });
  isDisabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  notFound = prop<boolean>({
    default: false,
    type: Boolean
  });
  thereIsAll = prop<boolean>({
    default: false,
    type: Boolean
  });
}
@Options({
  name: "SelectSearch",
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
  }
})
export default class extends Vue.with(Props) {
  onExpand() {
    this.onOpenSearch();
    const refs: any = this.$refs;
    refs.selectSearch.focus();
  }
  get getAllData() {
    return this.thereIsAll ? 1 : 0;
  }
  get isClickChevron() {
    if (this.isDisabled) {
      return false;
    }
    return this.isOpenSearch ? this.onCloseSearch() : this.onExpand();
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
