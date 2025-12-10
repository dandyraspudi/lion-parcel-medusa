<template>
  <div>
    <button
      :disabled="isDisabled"
      class="flex flex-row items-center text-white px-6 py-3 bg-red-lp-100 text-12px xxl:text-14px font-bold rounded-md focus:outline-none ml-8"
      :class="{ 'bg-gray-lp-500 cursor-not-allowed': isDisabled }"
      @mousedown="isMouseDown = true"
      @mouseup="isMouseDown = false"
      @click="toggleTooltip($event)"
      @focus="onFocusButton($event)"
      :tabindex="isShow ? -1 : 0"
      v-click-outside="() => onCloseAnywhere(false)"
    >
      {{ isPrintAble ? "Print" : "Booking" }}
      <img
        v-if="isShow"
        class="cursor-pointer"
        src="@/app/ui/assets/svg/chevron-up-white.svg"
        alt="up"
      />
      <img
        v-else
        class="cursor-pointer"
        src="@/app/ui/assets/svg/chevron-down-white.svg"
        alt="down"
      />
    </button>
    <OverlayPanel ref="opTooltip" appendTo="body" class="w-auto">
      <div class="flex flex-col" ref="listContainer">
        <template v-for="(menu, index) in menus" :key="index">
          <button
            :ref="`menuRefs-${index}`"
            :class="
              `${
                index !== menus.length - 1 ? 'border-b border-gray-lp-400' : ''
              } cursor-pointer py-1`
            "
            @keydown="onKeyDown($event, index)"
          >
            <div
              class="text-12px xxl:text-14px text-gray-lp-300 p-2 flex flex-row items-center"
              @click="
                e => {
                  action(index);
                  hideToggle($event);
                }
              "
            >
              <div class="w-5 h-5">
                <img
                  class="pr-2 h-4 xxl:h-5"
                  :src="require(`@/app/ui/assets/svg/${menu.icon}.svg`)"
                  :alt="menu.icon"
                />
              </div>
              {{ menu.title }}
            </div>
          </button>
        </template>
      </div>
    </OverlayPanel>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { PropType, ref } from "vue";
import OverlayPanel from "primevue/overlaypanel";

@Options({
  components: {
    OverlayPanel
  },
  props: {
    menus: {
      default: [],
      type: Array
    },
    action: {
      default: Function as PropType<() => number>,
      type: Function
    },
    isDisabled: {
      default: false,
      type: Boolean
    },
    isBottom: {
      default: false,
      type: Boolean
    },
    isPrintAble: {
      default: false,
      type: Boolean
    },
    triggerFocus: {
      default: false,
      type: Boolean
    }
  },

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
export default class Book extends Vue {
  props: any = this.$props;
  isShow = false;
  menuRefs: any = [];
  currentIndex = 0;
  isMouseDown = false;

  showDownloadChoice() {
    this.isShow = !this.isShow;
  }
  toggleTooltip(event: any) {
    this.showDownloadChoice();
    const refs: any = this.$refs;
    refs["opTooltip"].toggle(event);

    if (this.props.triggerFocus) {
      this.$nextTick(() => {
        if (this.isShow) {
          const menuref = this.$refs["menuRefs-0"] as any
          menuref?.focus();
        }
      })
    }
  }

  hideToggle(event: any) {
    const refs: any = this.$refs;
    refs["opTooltip"].hide(event);
    this.isShow = !this.isShow;
  }

  onCloseAnywhere(value: boolean) {
    this.isShow = value;
  }

  onFocusButton(event: any) {
    if (this.props.triggerFocus && !this.isMouseDown) {
      this.toggleTooltip(event);
    }
  }

  onKeyDown(event: KeyboardEvent, index: number) {
    if (event.key === "Enter") {
      this.props.action(index);
      this.hideToggle(event);
      event.preventDefault();
      return;
    }

    if (event.key === "Escape" || (event.key === "Tab" && event.shiftKey)) {
      this.currentIndex = 0;
      (this.$refs as any)[`menuRefs-${this.currentIndex}`]?.focus();
      setTimeout(() => {
        this.hideToggle(event)
      }, 50);
    } else if (event.key === "ArrowDown" || event.key === "Tab") {
      event.preventDefault();
      const nextIndex = (this.currentIndex + 1) % this.props.menus.length;
      (this.$refs as any)[`menuRefs-${nextIndex}`]?.focus();
      this.currentIndex = nextIndex;
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prevIndex = (this.currentIndex - 1 + this.props.menus.length) % this.props.menus.length;
      (this.$refs as any)[`menuRefs-${prevIndex}`]?.focus();
      this.currentIndex = prevIndex;
    } else if (event.key === " ") {
      setTimeout(() => {
        this.props.action(this.currentIndex);
        this.hideToggle(event);
      }, 50);
    }
  }
}
</script>
<style>
.arrow-box {
  background: white;
}
.arrow-box:after,
.arrow-box:before {
  box-shadow: #ebecf0;
  bottom: 100%;
  left: 70%;
  border: solid transparent;
  content: "";
  height: 0;
  width: 0;
  position: absolute;
  pointer-events: none;
}

.arrow-box:after {
  border-bottom-color: white;
  border-width: 10px;
  margin-left: -10px;
}
.arrow-box:before {
  border-bottom-color: #ebecf0;
  border-width: 11px;
  margin-left: -11px;
}
</style>
