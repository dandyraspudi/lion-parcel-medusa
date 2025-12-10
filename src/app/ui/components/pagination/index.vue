<template>
  <div
    :class="
      `flex flex-row space-x-4 py-6 bottom-0 z-10 right-0 pr-8 ${paginationWidth} ${
        isShowCaption ? 'justify-between' : 'justify-end'
      } bg-white`
    "
  >
    <template v-if="paginationStyle === 'v1'">
      <div v-if="totalData === 0" />
      <div v-else-if="totalData && isShowCaption" class="text-12px self-center">
        {{ $t("showingPagination") }} 1 - {{ totalData }} Data
      </div>
      <div v-if="isShowCaption && isThereIsBottonWidget" />
      <div class="flex flex-row w-32">
        <button
          class="border h-8 w-1/2 focus:outline-none rounded-l-md"
          @click="onPrevious()"
        >
          <img
            src="@/app/ui/assets/svg/chevron-prev.svg"
            alt=""
            class="h-4 mx-auto"
          />
        </button>
        <input
          type="text"
          :placeholder="page"
          :value="defaultValue"
          class="w-1/2 h-8 text-center placeholder-custom-100 border font-montserrat focus:outline-none"
          @keyup="goToPage"
        />
        <button
          class="border h-8 w-1/2 focus:outline-none rounded-r-md"
          @click="onNext()"
          v-show="isButtonNext"
        >
          <img
            src="@/app/ui/assets/svg/chevron-next.svg"
            alt=""
            class="h-4 mx-auto"
          />
        </button>
      </div>
      <div v-if="isShowCaption && isThereIsBottonWidget" />
    </template>
    <template v-if="paginationStyle === 'v2'">
      <div class="text-14px self-center">
        {{ $t("Menampilkan") }} <span class="font-semibold">{{ first }}</span> -
        <span class="font-semibold">{{ last }}</span>
        {{ $t("data dari total") }}
        <span class="font-semibold">{{ totalData }}</span>
      </div>
      <div class="flex flex-row gap-x-4 text-14px items-center">
        <button class="focus:outline-none" @click="onPrevious()">
          <img
            src="@/app/ui/assets/svg/chevron-prev.svg"
            alt=""
            class="h-4 mx-auto"
          />
        </button>
        <button
          v-for="index of availablePage"
          :key="index"
          class="focus:outline-none font-medium"
          :class="`${page === index && 'page-active'}`"
          @click="toPage(index)"
        >
          {{ index }}
        </button>
        <button class="focus:outline-none" @click="onNext()">
          <img
            src="@/app/ui/assets/svg/chevron-next.svg"
            alt=""
            class="h-4 mx-auto"
          />
        </button>
      </div>
    </template>
  </div>
</template>

<script lang="ts">
import debounce from "lodash/debounce";
import { PropType } from "vue";
import { prop, Vue } from "vue-class-component";

class Props {
  onNext = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  onPrevious = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  page = prop<number>({
    default: 1,
    type: Number
  });
  isButtonNext = prop<boolean>({
    default: false,
    type: Boolean
  });
  totalData = prop<number>({
    default: 0,
    type: Number
  });
  isShowCaption = prop<boolean>({
    default: true,
    type: Boolean
  });
  toPage = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  paginationWidth = prop<string>({
    default: "w-full",
    type: String
  });
  paginationStyle = prop<string>({
    default: "v1",
    type: String
  });
  first = prop<number>({
    default: 0,
    type: Number
  });
  last = prop<number>({
    default: 0,
    type: Number
  });
  availablePage = prop<number>({
    default: 1,
    type: Number
  });
  isThereIsBottonWidget = prop<boolean>({
    default: false,
    type: Boolean
  });
}
export default class Pagination extends Vue.with(Props) {
  defaultValue = "";
  goToPage = debounce(e => {
    if (/^0/.test(e.target.value)) {
      e.target.value.replace(/^0/, "");
    } else {
      e.target.value = e.target.value.replace(/[\D]+/g, "");
      if (e.target.value !== "") {
        this.toPage(e.target.value);
      }
    }
  }, 500);
}
</script>
<style scoped>
.page-active {
  color: #b82025;
  text-decoration: underline;
  text-underline-offset: 0.2rem;
}
</style>
