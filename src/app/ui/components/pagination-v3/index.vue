<template>
  <div
    :class="
      `flex flex-row space-x-4 ${paginationPaddingVertical} bottom-0 z-10 right-0 my-4 ${paginationWidth} ${
        isShowCaption ? 'justify-between' : 'justify-end'
      } bg-white`
    "
  >
    <div v-if="isShowCaption" class="text-14px self-center">
      {{ $t("showingPagination") }} <span class="font-semibold">{{ firstNumberOfPage }}</span> -
      <span class="font-semibold">{{ lastNumberOfPage }}</span> data
    </div>
    <div class="flex flex-row gap-x-4 text-14px items-center">
      <button
        class="focus:outline-none"
        v-if="pagination.page > 1"
        @click="previousPage"
      >
        <img
          src="@/app/ui/assets/svg/chevron-prev.svg"
          alt=""
          class="h-4 mx-auto"
        />
      </button>
      <button
        v-for="page of availablePage"
        :key="page"
        class="focus:outline-none font-medium"
        :class="`${pagination.page === page && 'page-active'}`"
        @click="setPage(page)"
      >
        {{ page }}
      </button>
      <button
        class="focus:outline-none"
        v-if="isNextPageAvailable"
        @click="nextPage"
      >
        <img
          src="@/app/ui/assets/svg/chevron-next.svg"
          alt=""
          class="h-4 mx-auto"
        />
      </button>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import { Pagination, PaginationV2 } from "@/domain/entities/Pagination";

class Props {
  paginationWidth = prop<string>({
    default: "w-full",
    type: String
  });
  renderedData = prop<number>({
    default: 0,
    type: Number
  });
  pagination = prop<Pagination>({
    default: () => {
      return new Pagination(1, 10, 0);
    },
    type: Object
  });
  isShowCaption = prop<boolean>({
    default: true,
    type: Boolean
  });
  paginationPaddingVertical = prop<string>({
    default: 'py-2',
    type: String
  });
  autoFetch = prop<boolean>({
    default: false,
    type: Boolean
  });
}
@Options({
  emits: ["set-page", "update:modelValue"]
})
export default class PaginationV3 extends Vue.with(Props) {
  get firstNumberOfPage() {
    if (this.pagination && this.renderedData) {
      return 1 + this.pagination.limit * (this.pagination.page - 1);
    }
    return 0;
  }
  get lastNumberOfPage() {
    if (this.pagination && this.renderedData) {
      return (
        this.renderedData + this.pagination.limit * (this.pagination.page - 1)
      );
    }
    return 0;
  }
  get isNextPageAvailable() {
    if (!this.pagination) {
      return false;
    }
    const totalOffsetData = this.pagination.totalData || 0;
    return (
      this.availablePage.length > 1 && totalOffsetData > this.pagination.limit
    );
  }
  batchPagination = 5;
  get availablePage() {
    const pages: Array<any> = [];
    const totalOffsetData = this.pagination.totalData || 0;
    const middlePagination = (this.batchPagination / 2) >> 0;
    for (let i = 0; i < this.batchPagination; i++) {
      let page = this.pagination.page + i;
      if (this.pagination.page === 2) {
        page = page - 1;
      }
      if (this.pagination.page > middlePagination) {
        page = (page - middlePagination) >> 0;
      }
      const expectedTotalDataOnPage =
        totalOffsetData - (page - this.pagination.page) * this.pagination.limit;
      if (expectedTotalDataOnPage > 0) {
        pages.push(page);
      }
    }
    const indexOfPage = pages.findIndex(page => page === this.pagination?.page);
    if (
      indexOfPage >= middlePagination &&
      pages.length < this.batchPagination
    ) {
      for (let j = 0; j <= this.batchPagination - pages.length; j++) {
        if (pages[0] - 1 > 0) {
          pages.unshift(pages[0] - 1);
        }
      }
    }
    return pages;
  }

  onUpdatePage(page: number) {
    if (this.autoFetch) {
      this.$emit(
        "update:pagination",
        new PaginationV2({
          ...this.pagination,
          page
        })
      );
    }
  }
  setPage(value: number) {
    this.onUpdatePage(value);
    this.$emit("set-page", value);
  }
  nextPage() {
    const page = this.pagination.page + 1;
    this.onUpdatePage(page);

    if (this.pagination) {
      this.$emit("set-page", page);
    }
  }
  previousPage() {
    if (!this.pagination) {
      return;
    }
    if (this.pagination.page === 1) {
      return;
    }

    const page = this.pagination.page - 1;
    this.onUpdatePage(page);

    this.$emit("set-page", page);
  }
}
</script>
<style scoped>
.page-active {
  color: #b82025;
  text-decoration: underline;
  text-underline-offset: 0.2rem;
  cursor: default;
}
</style>
