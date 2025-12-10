<template>
  <div>
    <div class="flex flex-row">
      <div
        :class="
          `inline-block relative bottom-0 left-0 text-12px xxl:text-14px ${prefixWidth}`
        "
      >
        <div
          :class="
            `bg-gray-lp-700 flex rounded-l border ${
              error ? 'border-red-lp-800' : 'border-gray-lp-400'
            } text-black-lp-300 leading-tight px-2 py-2.5 xxl:py-2.5 font-normal`
          "
        >
          <img
            v-if="flag"
            :alt="flag"
            class="w-6"
            :src="require(`@/app/ui/assets/svg/flag/${flag}.svg`)"
          />
          <input
            type="text"
            @input="e => onSearch(e.target.value)"
            :value="code"
            @focus="onOpenSearch"
            @blur="onCloseSearch"
            :disabled="disabled"
            @keyup="pasteText"
            :class="
              `w-full bg-gray-lp-700 truncate self-center align-middle focus:outline-none pl-1`
            "
            ref="selectSearch"
          />
          <div
            v-show="showChevron"
            class="absolute inset-y-0 right-0 flex items-center mr-3 w-4"
          >
            <img
              v-if="isOpenSearch"
              src="@/app/ui/assets/svg/chevron-up.svg"
              alt="up"
            />
            <img
              v-else
              src="@/app/ui/assets/svg/chevron-down.svg"
              alt="down"
            />
          </div>
        </div>
      </div>
      <div
        :class="
          `inline-block relative bottom-0 left-0 text-12px xxl:text-14px w-10/12`
        "
      >
        <div
          :class="
            `${
              disabled ? 'bg-gray-lp-700' : 'bg-white'
            } rounded-r border-t border-r border-b ${
              error ? 'border-red-lp-800' : 'border-gray-lp-400'
            } text-black-lp-300 leading-tight px-3 py-2.5 xxl:py-2.5 pr-8 font-normal`
          "
        >
          <input
            type="text"
            @input="formatText($event)"
            :maxlength="maxLength"
            :placeholder="placeholder"
            :value="phone"
            @focus="onFocus"
            :disabled="disabled"
            :class="
              `w-full truncate self-center align-middle focus:outline-none`
            "
          />
        </div>
      </div>
    </div>
    <div
      v-show="isOpenSearch"
      class="
        w-full
        bg-gray-lp-700
        p-1
        border border-t-0 border-gray-lp-400
        rounded-b-md
      "
      :style="`left:-1px`"
    >
      <ul v-if="dataSearch.length" class="select-search py-1 overflow-y-auto">
        <li
          v-for="(item, index) in dataSearch"
          :key="index"
          class="max-w-full cursor-pointer py-2.5 hover:bg-gray-lp-100 p-1"
          @mousedown="() => onChooseSearch(item)"
        >
          <div class="flex flex-row">
            <div class="w-1/12">
              <img
                :alt="item.name"
                class="w-6"
                :src="require(`@/app/ui/assets/svg/flag/${item.flag}.svg`)"
              />
            </div>
            <div class="w-10/12 flex">
              <div class="w-10">{{ item.code }}</div>
              {{ `(${item.name})` }}
            </div>
          </div>
        </li>
      </ul>
      <div
        v-else
        class="select-search py-3 overflow-y-auto text-center text-gray-500"
      >
        Apa yang anda cari tidak<br />
        ditemukan atau tidak ada
      </div>
    </div>
    <div
      :class="
        error
          ? 'text-red-lp-100 text-12px xxl:text-14px pl-1 py-2 flex gap-x-2 items-center'
          : ''
      "
    >
      <img
        v-if="error"
        src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
        class="w-4.5 max-w-none"
        alt="exclamation-triangle-red"
      />
      {{ errorCaption }}
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import { PropType } from "vue";

class Props {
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
  code = prop<string>({
    default: "",
    type: String
  });
  flag = prop<string>({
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
  disabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  prefixWidth = prop<string>({
    default: "w-2/12",
    type: String
  });
  showChevron = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  emits: ["change", "focus", "setValue", "pasteText"]
})
export default class SelectGroup extends Vue.with(Props) {
  isOpenSearch = false;
  onOpenSearch() {
    this.isOpenSearch = true;
  }
  onCloseSearch() {
    this.isOpenSearch = false;
  }
  onChooseSearch(item: any) {
    this.$emit("setValue", item);
  }
  formatText(e: any) {
    e.target.value = this?.format(e.target.value);
    this.$emit("change", e.target.value);
  }
  onFocus(e: any) {
    this.$emit("focus", e);
  }
  pasteText() {
    this.$emit("pasteText");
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
