<template>
  <div
    :class="
      `advanced-filter inline-block relative bottom-0 left-0 text-12px xxl:text-14px mr-2 ${openFilter &&
        'w-300px'}`
    "
    v-click-outside="
      () => {
        if (isChevron) {
          openFilter = true;
          $emit('opened', true);
          isChevron = false;
        } else if (openFilter) {
          openFilter = false;
          $emit('opened', false);
        }
      }
    "
  >
    <div
      :class="
        `bg-white ${
          openFilter && !isDisabled ? 'rounded-t' : 'rounded'
        } border border-gray-lp-400 text-black-lp-300 leading-tight px-3 py-2.5 xxl:py-2.5 pr-8 font-normal`
      "
      style="cursor:pointer"
      @click="
        () => {
          openFilter = !openFilter;
          $emit('opened', openFilter);
        }
      "
    >
      <div class="flex flex-row">
        <span :class="isDisabled && 'opacity-50'">
          Filter
          <span class="text-red-lp-100"
            >{{ sumFilter ? `(${sumFilter})` : "" }}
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
      class="w-full absolute z-50"
      style="border-bottom: 85px solid transparent"
      v-show="openFilter && !isDisabled"
    >
      <div
        :class="
          `select bg-white border border-t-0 border-gray-lp-400 rounded-b-md px-4 ${isScroll &&
            'overflow-y-auto'} overflow-x-show`
        "
      >
        <div v-if="sumFilter > 0" class="flex justify-end p-2">
          <div
            @click="resetfilter"
            class="cursor-pointer flex-initial items-end text-red-lp-100"
          >
            Reset
          </div>
        </div>
        <div class="px-1 py-3 border-b border-gray-lp-400">
          <div
            class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-2"
          >
            Suffix
          </div>
          <custom-dropdown
            placeholder="Pilih"
            :value="
              filterData.suffix.length
                ? `${filterData.suffix.length} Suffix`
                : ''
            "
          >
            <div class="pl-2.5 py-2 space-y-2">
              <div
                v-for="(suffix, index) in suffixOptions"
                :key="index"
                class="p-field-checkbox mt-1"
              >
                <Checkbox
                  name="suffix"
                  :id="index"
                  :value="suffix.value"
                  v-model="filterData.suffix"
                  @click="onChange"
                />
                <label :for="index" class="ml-2.5">{{ suffix.name }}</label>
              </div>
            </div>
          </custom-dropdown>
        </div>
        <div class="px-1 py-3 border-b border-gray-lp-400">
          <div
            class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-2"
          >
            Status
          </div>
          <div class="space-y-2">
            <div
              v-for="(status, index) in statusOptions"
              :key="index"
              class="p-field-checkbox mt-1 space-y-1"
            >
              <Checkbox
                name="status"
                :id="index"
                :value="status.value"
                v-model="filterData.status"
                @click="onChange"
              />
              <label :for="index" class="ml-2.5">{{ status.name }}</label>
            </div>
          </div>
        </div>
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Checkbox from "primevue/checkbox";
import CustomDropdown from "@/app/ui/components/custom-dropdown/index.vue";
import RadioButton from "primevue/radiobutton";

@Options({
  emits: ["opened", "change", "reset", "update:modelValue"],
  components: {
    Checkbox,
    CustomDropdown,
    RadioButton
  },
  props: {
    isDisabled: {
      default: false,
      type: Boolean
    },
    isScroll: {
      default: false,
      type: Boolean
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
  }
})
export default class Filter extends Vue {
  isChevron = false;
  props: any = this.$props;
  openFilter = false;
  resetSelectSearch = 0;
  resetfilter() {
    this.filterData = {
      suffix: [],
      status: []
    };
    this.resetSelectSearch++;
    this.$emit("reset", "");
  }

  // filter data to be sent
  // important!! if modify this property, please update resetFilter() as well
  filterData = {
    suffix: [],
    status: []
  };

  get sumFilter() {
    return this.filterData.suffix.length + this.filterData.status.length;
  }

  onChange() {
    this.$emit("change", this.filterData);
    this.$emit("update:modelValue", this.filterData);
  }

  // suffix
  get suffixOptions() {
    return Array(10)
      .fill("")
      .map((_: any, i: number) => ({
        name: i,
        value: i
      }));
  }

  // status
  get statusOptions() {
    return [
      {
        name: "On Progress",
        value: "ONPROGRESS"
      },
      {
        name: "Success",
        value: "SUCCESS"
      },
      {
        name: "Failed",
        value: "FAILED"
      }
    ];
  }
}
</script>
<style scoped>
.advanced-filter ::v-deep(.select) {
  padding: 0 5px;
}
.advanced-filter ::v-deep(.custom-select .select) {
  padding: 8px 12px;
}
.advanced-filter ::v-deep(.select::-webkit-scrollbar) {
  background: transparent;
  width: 4px;
  left: -10px;
}
.advanced-filter ::v-deep(.select::-webkit-scrollbar-track) {
  background: transparent;
}
.advanced-filter ::v-deep(.select::-webkit-scrollbar-thumb) {
  width: 3px;
  background: #d4d5d8;
  @apply rounded-lg;
}
.advanced-filter ::v-deep(.select::-webkit-scrollbar-corner) {
  background-color: transparent;
}
.city-exclude-radio ::v-deep(.p-radiobutton .p-radiobutton-box.p-highlight) {
  border-color: #B82025;
  background: #fff;
}
.city-exclude-radio
  ::v-deep(.p-radiobutton
    .p-radiobutton-box:not(.p-disabled):not(.p-highlight):hover) {
  border-color: #B82025;
}
.city-exclude-radio
  ::v-deep(.p-radiobutton-box.p-highlight .p-radiobutton-icon) {
  background: #B82025;
}
.city-exclude-radio
  ::v-deep(.p-radiobutton .p-radiobutton-box:not(.p-disabled).p-focus) {
  box-shadow: 0 0 0 0.2rem rgba(0, 0, 0, 0);
}
</style>

<style>
.picker {
  flex-direction: column;
}
.picker > div {
  @apply w-full;
}
.picker span > div {
  position: fixed !important;
  display: block !important;
  min-width: 0px !important;
  width: 410px !important;
  min-height: 0px !important;
  height: 450px !important;
  left: 20vw !important;
  top: 10vh !important;
}
.advanced-filter .p-checkbox .p-checkbox-box.p-highlight {
  background-color: #B82025 !important;
  border-color: #B82025 !important;
}
.advanced-filter .p-focus {
  border-color: #B82025 !important;
  box-shadow: 0 0 0 0.2rem #f9bdc8 !important;
}
.advanced-filter .p-checkbox:hover {
  border-color: #f9bdc8 !important;
}
.arrow-red {
  -webkit-filter: invert(40%) grayscale(100%) brightness(40%) sepia(100%)
    hue-rotate(-50deg) saturate(400%) contrast(2);
  filter: grayscale(100%) brightness(40%) sepia(100%) hue-rotate(-50deg)
    saturate(600%) contrast(0.8);
}
</style>
