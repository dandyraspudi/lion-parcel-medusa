<template>
  <div
    class="inline-block relative text-12px xxl:text-14px w-full"
    v-click-outside="() => onOpenSelect(false)"
  >
    <div
      :class="
        `w-full ${
          isOpenMenu && !isDisabled
            ? 'border-l border-t border-r rounded-t'
            : 'border rounded'
        } border-gray-lp-400 text-black-lp-300`
      "
    >
      <div class="inline-block relative w-full z-10">
        <div
          @click="() => onOpenSelect(!isOpenMenu)"
          class="rounded-md leading-tight px-3 py-2 xxl:py-2.5 pr-8 font-normal cursor-pointer flex flex-row"
        >
          <div v-if="modelValue.length > 0" class="flex flex-row">
            <div v-for="(item, index) in modelValue" :key="index">
              <div
                v-if="showValue(index, modelValue.length)"
                class="flex flex-row rounded px-2 bg-gray-lp-200 py-1 mr-2 whitespace-no-wrap"
              >
                <span>{{ item.name.substring(0, 15) || item }}</span>
                <svg
                  @click="() => onChooseSelect(item)"
                  class="w-4 ml-2"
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
            <div
              v-if="tagging"
              class="flex flex-row rounded px-2 bg-gray-lp-200 py-1 mr-2 whitespace-no-wrap"
            >
              +{{ tagging }}
            </div>
          </div>
          <span v-else class="py-1">
            {{ placeholder }}
          </span>
        </div>
        <div
          class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 ml-2"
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
            alt="down"
          />
        </div>
      </div>
    </div>
    <div
      class="w-full bg-white absolute border border-t-0 border-gray-lp-400 rounded-b-md z-20"
      v-show="isOpenMenu && !isDisabled"
    >
      <div class="overflow-auto border-t pt-2" style="max-height: 155px">
        <div v-if="isLoading" class="pb-2">
          <Skeleton height="1.3rem" width="18.5rem" class="my-2" />
          <Skeleton height="1.3rem" width="22.5rem" class="my-2" />
          <Skeleton height="1.3rem" width="16.5rem" class="my-2" />
          <Skeleton height="1.3rem" width="20.5rem" class="my-2" />
        </div>
        <div
          v-else-if="
            valueSearch ? optionsBySearch.length === 0 : dataSelect.length === 0
          "
          class="py-4 mb-2 text-gray-lp-300 text-center items-center"
        >
          Apa yang Anda cari tidak ditemukan atau tidak ada.
        </div>
        <div v-else v-for="(item, index) in dataSelect" :key="index">
          <div
            :class="
              `cursor-pointer flex flex-row items-center px-4 py-1 hover:bg-gray-lp-700 ${index ===
                dataSelect.length - 1 && 'pb-2'} ${
                isSelected(item) ? 'text-red-lp-100' : 'text-black-lp-200'
              }`
            "
            @click="onChooseSelect(item)"
          >
            <svg
              v-if="isSelected(item)"
              class="w-4 mr-3"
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
              v-else
              class="w-4 mr-3"
              role="img"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 448 512"
            >
              <path
                fill="#e0e0e0"
                d="M400 32H48C21.5 32 0 53.5 0 80v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48zm-6 400H54c-3.3 0-6-2.7-6-6V86c0-3.3 2.7-6 6-6h340c3.3 0 6 2.7 6 6v340c0 3.3-2.7 6-6 6z"
              ></path>
            </svg>
            {{ item.name || item }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import isEqual from "lodash/isEqual";

@Options({
  name: "MultipleSelectBox",
  components: {
    Skeleton
  },
  props: {
    // data list options of select
    dataSelect: {
      default: [],
      type: Array
    },
    // model value can be array of object with name field or array of string
    modelValue: {
      default: [],
      type: Array
    },
    isDisabled: {
      default: false,
      type: Boolean
    },
    isLoading: {
      default: false,
      type: Boolean
    },
    placeholder: {
      default: "",
      type: String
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
export default class extends Vue {
  props: any = this.$props;
  // logic open close menu
  isOpenMenu = false;
  onOpenSelect(value: boolean) {
    this.isOpenMenu = value;
  }
  onChooseSelect(item: any) {
    if (this.isSelected(item)) {
      const newModelValue = this.props.modelValue.filter((data: any) => {
        return !isEqual(data, item);
      });
      this.$emit("update:modelValue", newModelValue);
    } else {
      this.props.modelValue.push(item);
      this.$emit("update:modelValue", this.props.modelValue);
    }
  }

  // logic for selected item
  isSelected(item: any) {
    return this.props.modelValue.find((data: any) => {
      return isEqual(data, item);
    });
  }

  isAllActive = false;
  valueSearch = "";
  onSearch(value: string) {
    this.valueSearch = value;
  }

  // Show value in tagging
  tagging = 0;
  showValue(index: number, length: number) {
    if (length > 1) this.tagging = length - 1;
    else this.tagging = 0;
    return index === 0;
  }
}
</script>
