<template>
  <div class="flex-1">
    <button
      class="flex w-full bg-amber-100 pr-3 group font-montserrat"
      :class="[
        active && !data.children?.length
          ? 'bg-red-lp-1300 text-red-lp-2000 font-semibold'
          : 'text-black-lp-200 hover:bg-gray-lp-200 hover:text-gray-lp-300'
      ]"
      @click="onClick"
      v-tooltip="isCollapsed ? data.label : undefined"
      ref="triggerBtn"
    >
      <div
        class="rounded-r-xl bg-transparent group-hover:bg-transparent mr-2"
        :class="{
          'bg-transparent': !active,
          'bg-red-lp-2000': active && !data.children?.length
        }"
        style="width: 5px;"
      />

      <div
        class="flex items-center flex-grow"
        :class="{
          'tree-item relative pl-3 ml-2.5': tree,
          last,
          'justify-between gap-x-2': !isCollapsed,
          'justify-center': isCollapsed
        }"
      >
        <div
          class="flex items-center flex-1"
          :class="{
            'gap-x-2': !isCollapsed,
            'justify-center': isCollapsed
          }"
        >
          <div
            class="flex items-center py-3"
            :class="{
              'gap-x-2': !isCollapsed
            }"
          >
            <img
              v-if="data.icon"
              :src="require(`@/app/ui/layout/sidebar/icons/${data.icon}.svg`)"
              class="w-5"
              :alt="data.icon"
            />
            <span
              v-if="!isCollapsed"
              class="text-xs text-left"
              :class="{
                'font-medium': !active,
                'font-bold': active || open
              }"
            >
              {{ data.label }}
            </span>
          </div>

          <i
            v-show="data.children?.length && !isCollapsed"
            class="transition-all duration-300 pi text-red-lp-2000"
            :class="open ? 'pi-chevron-up' : 'pi-chevron-down'"
          />
        </div>

        <span
          v-if="data.is_new && !isCollapsed"
          class="ml-2 rounded-full bg-red-lp-50 px-2 py-0.5 text-10px text-red-lp-100 font-semibold"
        >
          New
        </span>
      </div>
    </button>

    <!-- Popover for collapsed state -->
    <teleport
      v-if="showPopover && isCollapsed && data.children?.length"
      to="body"
    >
      <div
        id="sidebar-v2-sub-menu"
        class="absolute z-50 w-56 rounded-lg shadow-lg bg-white border border-gray-lp-1400 flex flex-col pb-1 font-montserrat"
        :style="{
          top: popoverPos.top + 'px',
          left: popoverPos.left + 'px',
          maxHeight: maxHeight + 'px',
          overflowY: 'auto'
        }"
      >
        <span class="border-b p-3 border-gray-lp-1400 font-bold text-xs">
          {{ data.label }}
        </span>

        <slot name="sub-menu" :close="() => (showPopover = false)" />
      </div>
    </teleport>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import { ConfigSidebar } from "@/domain/entities/MainApp";

class Props {
  data = prop<ConfigSidebar>({
    type: Object,
    default: null
  });
  active = prop<boolean>({ type: Boolean, default: false });
  open = prop<boolean>({ type: Boolean, default: false });
  isCollapsed = prop<boolean>({ type: Boolean, default: false });
  tree = prop<boolean>({ type: Boolean, default: false });
  last = prop<boolean>({ type: Boolean, default: false });
  index = prop<number>({ type: Number, default: -1 });
}

@Options({
  emits: ["click"]
})
export default class SidebarItem extends Vue.with(Props) {
  // --- State ---
  showPopover = false;
  trigger: HTMLElement | null = null;
  popoverPos = { top: 0, left: 0 };
  maxHeight = 0;
  sidebarScrollContainer: HTMLElement | null = null;

  mounted() {
    document.addEventListener("click", this.handleClickOutside);
    // Cari elemen sidebar yang bisa di-scroll
    this.sidebarScrollContainer = document.querySelector(".sidebar-scroll") as HTMLElement;
    if (this.sidebarScrollContainer) {
      this.sidebarScrollContainer.addEventListener("scroll", this.repositionPopover, {
        passive: true
      });
    }
  }

  beforeUnmount() {
    document.removeEventListener("click", this.handleClickOutside);
    if (this.sidebarScrollContainer) {
      this.sidebarScrollContainer.removeEventListener("scroll", this.repositionPopover);
    }
  }

  // --- Methods ---
  onToggle(event: MouseEvent) {
    this.trigger = event.currentTarget as HTMLElement;
    this.updatePopoverPosition();
    this.showPopover = !this.showPopover;
  }

  updatePopoverPosition() {
    if (!this.trigger) return;

    const rect = this.trigger.getBoundingClientRect();
    const scrollY = window.scrollY;
    const scrollX = window.scrollX;

    const viewportHeight = window.innerHeight;
    const margin = 8;
    const minHeight = 150;

    let top = rect.bottom + scrollY;
    let maxHeight = viewportHeight - rect.bottom - margin;

    if (maxHeight < minHeight) {
      const spaceAbove = rect.top - margin;
      if (spaceAbove > minHeight) {
        top = scrollY + rect.top - 40;
        maxHeight = Math.min(175, spaceAbove);
      } else {
        if (spaceAbove > maxHeight) {
          top = scrollY + rect.top - spaceAbove + 30;
          maxHeight = spaceAbove;
        }
      }
    }

    this.popoverPos = {
      top: top - ((maxHeight < minHeight) ? 0 : 100),
      left: rect.right + scrollX + 4
    };
    this.maxHeight = maxHeight;
  }

  repositionPopover = () => {
    if (this.showPopover) {
      this.updatePopoverPosition();
    }
  };

  handleClickOutside(e: MouseEvent) {
    if (
      this.trigger &&
      !this.trigger.contains(e.target as Node) &&
      !document
        .getElementById("sidebar-v2-sub-menu")
        ?.contains(e.target as Node)
    ) {
      this.showPopover = false;
    }
  }

  onClick(event: MouseEvent) {
    if (this.isCollapsed && this.data.children?.length) {
      this.onToggle(event);
    } else {
      this.$emit("click", this.data);
    }
  }
}
</script>

<style scoped>
.tree-item::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  width: 1px;
  background-color: #ebebeb;
  height: 100%;
}

.tree-item::after {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  width: 8px;
  height: 1px;
  background-color: #ebebeb;
}

.tree-item.last::before {
  height: 50%;
}
</style>
