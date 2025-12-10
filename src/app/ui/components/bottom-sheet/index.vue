<template>
  <section>
    <div
      id="sheet"
      ref="sheet"
      class="sheet"
      :aria-hidden="!modelValue"
      role="dialog"
    >
      <div class="alert">
        <slot name="alert" />
      </div>
      <!-- Dark background for the sheet -->
      <div class="overlay" @click="$emit('update:modelValue', false)" />

      <!-- The sheet itself -->
      <div ref="sheetContents" class="contents">
        <!-- Sheet controls -->
        <header class="controls">
          <!-- The thing to drag if you want to resize the sheet -->
          <div
            ref="draggableArea"
            class="draggable-area"
            @mousedown="onDragStart"
            @touchstart="onDragStart"
          >
            <div class="draggable-thumb" />
          </div>
          <header v-if="title" ref="titleHeader" class="header">
            <div class="header-body">
              <div>
                <h2 class="title">
                  {{ title }}
                </h2>
              </div>
              <div class="font-montserrat font-semibold text-14px" :class="{ 'text-red-lp-100': isReset, 'text-red-lp-1800': !isReset }" v-if="isUsingReset" @click="resetFilter">
                Reset
              </div>
              <img v-else
                src="@/app/ui/assets/svg/ics_o_close.svg"
                alt="close-icon"
                @click="$emit('update:modelValue', false)"
              />
            </div>
          </header>
        </header>

        <!-- Body of the sheet -->
        <main ref="body" class="body">
          <slot />
        </main>
      </div>
    </div>
  </section>
</template>
<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";

class Props {
  modelValue = prop<boolean>({
    default: false,
    type: Boolean
  });
  title = prop<string>({
    default: "",
    type: String
  });
  isUsingReset = prop<boolean>({
    default: false,
    type: Boolean
  });
  isReset = prop<boolean>({
    default: false,
    type: Boolean
  });
  maxSheetHeight = prop<number>({
    default: 100,
    type: Number
  });
}

@Options({
  emits: ["onFilterReset"],
  watch: {
    modelValue(open) {
      this.checkIsSheetOpen(open);
      this.refs.body.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  }
})
export default class BottomSheet extends Vue.with(Props) {
  sheetHeight = 0;
  dragPosition = null as any;
  fitContentSheetHeight = 0;
  resizeObserver = null as any;
  refs = this.$refs as any;

  mounted() {
    window.addEventListener("mousemove", this.onDragMove);
    window.addEventListener("touchmove", this.onDragMove);

    window.addEventListener("mouseup", this.onDragEnd);
    window.addEventListener("touchend", this.onDragEnd);

    const refs = this.$refs as any;
    this.refs = this.$refs;

    if (refs.body.children.length) {
      this.resizeObserver = new (window as any).ResizeObserver(() => {
        this.fitContentSheetHeight = this.getFitContenSheettHeight();
        this.setSheetHeight(this.fitContentSheetHeight);
      });

      this.resizeObserver.observe(refs.body.children[0]);
    }

  }
  beforeDestroy() {
    if (this.refs.body.children.length) {
      this.resizeObserver.unobserve(this.refs.body.children[0]);
    }
  }

  resetFilter() {
    if (this.isReset) {
      this.$emit("onFilterReset");
    }
  }

  checkIsSheetOpen(open: boolean) {
    if (this.fitContentSheetHeight > 90) {
      this.setSheetHeight(100);
    } else {
      this.setSheetHeight(this.fitContentSheetHeight);
    }

    if (open) {
      document.getElementsByTagName("html")[0].style.overflow = "hidden";
    } else {
      document.getElementsByTagName("html")[0].style.overflow = "auto";
    }
  }

  setSheetHeight(value: number) {
    const refs = this.$refs as any;
    if (!refs.sheetContents) return;
    this.sheetHeight = Math.max(0, Math.min(100, value));

    let sheetHeight = this.sheetHeight;

    if (this.maxSheetHeight !== 100) {
      sheetHeight = this.maxSheetHeight;
    }

    refs.sheetContents.style.height = `${sheetHeight}vh`;
  }

  isFocused(element: any) {
    return document.activeElement === element;
  }

  touchPosition(event: any) {
    return event.touches ? event.touches[0] : event;
  }

  onDragStart(event: any) {
    this.dragPosition = this.touchPosition(event).pageY;
    const refs = this.$refs as any;
    refs.sheetContents.classList.add("not-selectable");
    refs.draggableArea.style.cursor = document.body.style.cursor = "grabbing";
  }

  onDragMove(event: any) {
    if (this.dragPosition === undefined) return;

    const y = this.touchPosition(event).pageY;
    const deltaY = this.dragPosition - y;
    const deltaHeight = (deltaY / window.innerHeight) * 100;

    this.setSheetHeight(this.sheetHeight + deltaHeight);
    this.dragPosition = y;
  }

  onDragEnd() {
    const refs = this.$refs as any;
    this.dragPosition = undefined;
    if (refs.sheetContents) {
      refs.sheetContents.classList.remove("not-selectable");
    }

    if (refs.draggableArea) {
      refs.draggableArea.style.cursor = document.body.style.cursor = "";
    }

    if (
      this.sheetHeight < this.fitContentSheetHeight ||
      this.sheetHeight > this.fitContentSheetHeight
    ) {
      if (this.fitContentSheetHeight === 100) {
        this.setSheetHeight(100);
      } else if (this.sheetHeight < 25) {
        this.$emit("input", false);
      } else {
        this.setSheetHeight(this.fitContentSheetHeight);
      }
    }
  }

  getFitContenSheettHeight() {
    const refs = this.$refs as any;
    const headerHeight = refs.titleHeader?.clientHeight + 70;

    return Math.min(
      ((refs.body?.children[0].scrollHeight + headerHeight) /
        window.innerHeight) *
        100
    );
  }
}
</script>
<style scoped>
.sheet {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;

  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  visibility: visible;
  transition: opacity 0.5s, visibility 0.5s;
  z-index: 9999999999999999;
  --default-transitions: transform 0.5s, border-radius 0.5s;
}

.sheet[aria-hidden="true"] {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;

  & .contents {
    transform: translateY(100%);
  }
}

.sheet .overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: -1;
  background: #00000080;
}

.sheet .contents {
  display: flex;
  flex-direction: column;

  border-radius: 1rem 1rem 0 0;

  background: white;

  --default-transitions: transform 0.5s, border-radius 0.5s;

  transition: var(--default-transitions);
  transform: translateY(0);

  max-width: 70rem;
  max-height: 93vh;
  height: 30vh;

  box-sizing: border-box;

  &:not(.not-selectable) {
    transition: var(--default-transitions), height 0.5s;
  }

  @media (max-width: 599px) {
    width: 100%;
  }
}

.sheet .controls {
  display: flex;
  flex-direction: column;
}

.sheet .controls .header {
  position: relative;
  background: white;
  height: fit-content;
  padding: 0px 20px 0px 20px;
}

.sheet .controls .header-body {
  background-color: white;
  height: fit-content;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.sheet .controls .title {
  @apply text-gray-lp-300;

  font-weight: 700;
  text-align: initial;
  word-break: break-all;
}

.sheet .draggable-area {
  width: 1.875rem;
  margin: auto;
  padding: 0.75rem 0;
  cursor: grab;
}

.sheet .draggable-thumb {
  width: inherit;
  height: 0.25rem;
  background: #6d6d6d;
  border-radius: 0.125rem;
}

.sheet .close-sheet {
  border: none;
  padding: 0.7rem;
}

.sheet .body {
  flex-grow: 1;
  height: 100%;

  display: flex;
  flex-direction: column;

  padding: 1.25rem;
  box-sizing: border-box;
  overflow: scroll;
}
</style>
