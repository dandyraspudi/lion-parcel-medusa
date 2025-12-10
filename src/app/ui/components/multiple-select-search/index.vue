<template>
  <div
    class="inline-block relative bottom-0 left-0 text-12px xxl:text-14px mr-2"
    v-click-outside="onCloseSelect"
  >
    <div
      :class="
        `w-full mr-4 p-1 ${
          isOpenMenu && !isDisabled
            ? 'border-l border-t border-r rounded-t'
            : 'border rounded'
        } border-gray-lp-400 text-black-lp-300`
      "
    >
      <div class="inline-block relative w-full z-10">
        <input
          @focus="() => (!isDisabled ? onOpenSelect() : {})"
          @input="
            e => {
              if (!isDisabled) {
                onOpenSelect();
                onTyping(e.target.value);
                onSearch(e.target.value);
              } else {
              }
            }
          "
          :placeholder="placeholder"
          :class="
            `w-full rounded-md leading-tight px-3 py-2 pr-8 font-normal focus:outline-none`
          "
        />
        <div
          class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2"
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
        <div
          v-else
          v-for="(item, index) in valueSearch ? optionsBySearch : dataSelect"
          :key="index"
          :class="
            index === (optionsBySearch.length - 1 || dataSelect.length - 1) &&
              'pb-2'
          "
        >
          <div
            :class="
              `cursor-pointer flex flex-row items-center px-4 py-1 hover:bg-gray-lp-700 ${index ===
                dataSelect.length - 1 && 'pb-2'} ${
                item.isActive ? 'text-red-lp-100' : 'text-black-lp-200'
              }`
            "
            @click="
              () => {
                if (item.value === 'all') isValueActive(true);
                else isValueActive(false);
                onChooseSelect(item.name, item.value);
              }
            "
          >
            <svg
              v-if="item.isActive"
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
            {{ item.name }}
          </div>
        </div>
      </div>
    </div>
    <div v-if="isAnyValue(dataValue)" class="px-4 py-2 text-gray-lp-300">
      <div>Item terpilih</div>
      <div class="flex pt-2">
        <div v-if="!isAllActive" class="items-center w-full flex flex-wrap">
          <div v-for="(item, index) in dataValue" :key="index">
            <div
              v-if="item.isActive"
              class="flex flex-row border border-gray-lp-400 rounded-full px-3 py-1 mr-2 mb-3 whitespace-no-wrap"
            >
              {{ item.name }}
              <svg
                @click="() => onChooseSelect(item.name, item.value)"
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
        </div>
        <div
          v-if="isAllActive"
          class="flex flex-row border border-gray-lp-400 rounded-full px-3 py-1 mr-2"
        >
          All
          <svg
            @click="
              () => {
                isValueActive(false);
                onChooseSelect('All', 'all');
              }
            "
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
    </div>
  </div>
</template>

<script lang="ts">
import { PropType } from "vue";
import { Options, Vue } from "vue-class-component";
import Skeleton from "@/app/ui/components/skeleton/index.vue";

@Options({
  components: {
    Skeleton
  },
  props: {
    dataSelect: {
      default: [],
      type: Array
    },
    onOpenSelect: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onCloseSelect: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onChooseSelect: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onTyping: {
      default: Function as PropType<() => void>,
      type: Function
    },
    dataValue: {
      default: [],
      type: Array
    },
    optionsBySearch: {
      default: [],
      type: Array
    },
    isOpenMenu: {
      default: false,
      type: Boolean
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
export default class Select extends Vue {
  isAllActive = false;
  isValueActive(value: boolean) {
    this.isAllActive = value;
  }
  isAnyValue(data: any) {
    const temp: Array<any> = [];
    for (const item of data) {
      if (item.isActive) temp.push(item);
    }
    return temp.length !== 0;
  }
  valueSearch = "";
  onSearch(value: string) {
    this.valueSearch = value;
  }
}
</script>
