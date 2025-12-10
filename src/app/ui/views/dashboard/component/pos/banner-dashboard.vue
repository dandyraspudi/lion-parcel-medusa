<template>
  <div v-if="single" class="flex justify-center" :style="`height: 200px`">
    <img :src="image" class="object-none cursor-pointer rounded" :alt="item" />
  </div>
  <Splide
    v-else
    :options="{
      rewind: true,
      type: 'fade',
      lazyLoad: 'nearby',
      focus: 'center',
      arrows: newData.length > 1,
      pagination: newData.length > 1,
      classes: {
        prev: 'splide__arrow--prev prev-arrow-dashboard',
        next: 'splide__arrow--next next-arrow-dashboard'
      }
    }"
    class="mt-5 w-11/12 ml-8"
    :style="`height: 170px`"
  >
    <SplideSlide v-for="(item, index) in newData" :key="index">
      <div
        class="flex justify-center"
        :style="`height: 120px`"
        @click="item.action"
      >
        <slot v-if="isCustom && index === 0" />
        <img
          v-else
          :src="formatSourceImage(item.image)"
          class="cursor-pointer rounded-lg w-full"
          :alt="item"
        />
      </div>
    </SplideSlide>
  </Splide>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";

class Props {
  data = prop<Array<any>>({
    default: [],
    type: Array
  });
  maxHeight = prop<string>({
    default: "",
    type: String
  });
  isCustom = prop<boolean>({
    default: false,
    type: Boolean
  });
  single = prop<boolean>({
    default: false,
    type: Boolean
  });
  image = prop<string>({
    default: "",
    type: String
  });
}

@Options({
  name: "PreviewImage",
  emits: ["update:modelValue", "close"]
})
export default class extends Vue.with(Props) {
  mounted() {
    // Close modal with 'esc' key
    document.addEventListener("keydown", this.onClickEscape);
  }

  unmounted() {
    document.removeEventListener("keydown", this.onClickEscape);
  }

  onClickEscape(e: KeyboardEvent) {
    if (e.key === "Escape") {
      this.onClose()
    }
  }

  onClose() {
    this.$emit("update:modelValue", false);
    this.$emit("close");
  }

  get newData() {
    const temp: string[] = this.data;

    if (this.isCustom) {
      temp.unshift("");
      return temp;
    }
    return temp;
  }

  formatSourceImage(image: string) {
    if (image.includes("http")) {
      return image;
    }
    return require(`@/app/ui/assets/images/${image}`);
  }
}
</script>

<style>
.splide__pagination__page {
  display: inline-block;
  width: 10px;
  height: 8px;
  background: #d4d5d8;
  border-radius: 50%;
  transition: transform 0.2s linear;
  border: none;
  @apply mx-2;
}

.splide__pagination__page.is-active {
  transform: scale(1.4);
  width: 30px;
  height: 8px;
  border-radius: 6px;
  background: #B82025;
  @apply opacity-100;
}

.splide__pagination__page:hover {
  cursor: pointer;
}

.prev-arrow-dashboard {
  width: 20px;
  height: 20px;
  margin-top: -1.5rem;
  margin-left: -3rem;
  background-image: url("../../../../assets/svg/prev-arrow-red.svg");
  background-size: 20px 20px;
  background-repeat: no-repeat;
  @apply opacity-100;
}

.next-arrow-dashboard {
  width: 20px;
  height: 20px;
  margin-top: -1.5rem;
  margin-right: -3rem;
  background-image: url("../../../../assets/svg/next-arrow-red.svg");
  background-size: 20px 20px;
  background-repeat: no-repeat;
  @apply opacity-100;
}

.splide__arrow svg {
  display: none;
}
</style>
