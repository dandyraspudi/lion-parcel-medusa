<template>
  <div
    :class="
      `advanced-filter inline-block relative bottom-0 left-0 text-12px xxl:text-14px mr-2 w-300px`
    "
    v-click-outside="
      () => {
        if (isChevron) {
          openFilter = true;
          $emit('opened', true);
          isChevron = false;
        } else if (openFilter) {
          $emit('opened', false);
          openFilter = false;
        }
      }
    "
  >
    <div
      :class="
        `bg-white ${
          openFilter && !isDisabled ? 'rounded-t' : 'rounded'
        } border text-black-lp-300 leading-tight px-3 py-2.5 xxl:py-2.5 pr-8 font-normal`
      "
      style="cursor: pointer"
      @click="
        () => {
          if(isScreenMD) {
            openFilter = !openFilter;
            $emit('opened', openFilter);
          } else {
            $emit('openFilterPopUp', false);
          }
        }
      "
    >
      <div class="flex flex-row">
        <span :class="isDisabled && 'opacity-50'">
          Filter
          <span class="text-red-lp-100"
            >{{ sumFilter !== 0 ? `(${sumFilter})` : "" }}
          </span>
        </span>
      </div>
      <div
        class="absolute inset-y-0 right-0 flex items-center px-2"
        style="cursor: pointer"
      >
        <img
          v-if="openFilter"
          src="@/app/ui/assets/svg/chevron-up.svg"
          :class="`w-4  ${sumFilter > 0 ? 'arrow-red' : ''}`"
          alt="up"
        />
        <img
          v-else
          src="@/app/ui/assets/svg/chevron-down.svg"
          :class="`w-4  ${sumFilter > 0 ? 'arrow-red' : ''}`"
          @click="
            () => {
              isChevron = true;
            }
          "
          alt="down"
        />
      </div>
    </div>
    <div
      :class="
        `select w-full bg-white absolute border border-t-0 border-gray-lp-400 rounded-b-md px-4 z-50 overflow-x-show`
      "
      style="max-height: 80vh"
      v-show="openFilter && !isDisabled"
    >
      <div
        v-if="sumFilter > 0"
        @click="resetFilter"
        class="relative cursor-pointer w-full mb-4"
      >
        <span class="text-red-lp-100 absolute top-0 right-0 mt-2 mr-2"
          >Reset</span
        >
      </div>

      <!-- status -->
      <div class="px-1 py-4 border-b border-gray-lp-400">
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-4"
        >
          Status Klaim
        </div>
        <Select
          class="w-full"
          :dataSelect="statusData"
          :onOpenSelect="onOpenStatusSelect"
          :onCloseSelect="onCloseStatusSelect"
          :onChooseSelect="onSelectStatus"
          :value="statusValue"
          :isOpenMenu="statusSelect"
        />
      </div>

      <!-- category -->
      <div class="px-1 py-4 border-b border-gray-lp-400">
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-4"
        >
          Kategori
        </div>
        <Select
          class="w-full"
          :dataSelect="categoryData"
          :onOpenSelect="onOpenCategorySelect"
          :onCloseSelect="onCloseCategorySelect"
          :onChooseSelect="onSelectCategory"
          :value="categoryValue"
          :isOpenMenu="categorySelect"
        />
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import { ClaimController } from "@/app/ui/controllers/ClaimController";
import {
  CATEGORY_CLAIM,
  STATUS_CLAIM
} from "@/app/ui/views/claim/claim-constants";

class Prop {
  isDisabled = prop<boolean>({
    type: Boolean,
    default: false
  });
}

@Options({
  emits: ["opened", "openFilterPopUp"],
  components: {}
})
export default class AdvanceFilter extends Vue.with(Prop) {
  isScreenMD = true;
  isChevron = false;
  openFilter = false;

  mounted() {
    this.checkScreenSize()
    window.addEventListener('resize', this.checkScreenSize)
  }

  checkScreenSize() {
    // Cek ukuran layar saat ini
    if (window.innerWidth >= 768) {
      // Jika layar lebih besar dari 768px (breakpoint md di Tailwind)
      this.isScreenMD = true;
    } else {
      // Jika layar lebih kecil dari 768px
      this.isScreenMD = false;
    }
  }

  resetFilter() {
    this.statusValue = "";
    this.categoryValue = "";

    ClaimController.onSelectStatus("");
    ClaimController.onSelectCategory("");
  }

  get sumFilter() {
    return (
      (this.statusValue !== "" ? 1 : 0) + (this.categoryValue !== "" ? 1 : 0)
    );
  }

  // filter status
  statusSelect = false;
  onOpenStatusSelect() {
    this.statusSelect = true;
  }
  onCloseStatusSelect() {
    this.statusSelect = false;
  }

  get statusValue() {
    return ClaimController.status;
  }
  set statusValue(newValue: string) {
    ClaimController.onSelectStatus(newValue);
  }
  onSelectStatus(name: string, value: string) {
    this.onCloseStatusSelect();
    this.statusValue = value;
  }
  get statusData() {
    return STATUS_CLAIM;
  }

  // filter category
  categorySelect = false;
  onOpenCategorySelect() {
    this.categorySelect = true;
  }
  onCloseCategorySelect() {
    this.categorySelect = false;
  }

  onSelectCategory(name: string, value: string) {
    this.onCloseCategorySelect();
    this.categoryValue = value;
  }

  get categoryValue() {
    return ClaimController.category;
  }
  set categoryValue(newValue: string) {
    ClaimController.onSelectCategory(newValue);
  }
  get categoryData() {
    return CATEGORY_CLAIM;
  }
}
</script>
