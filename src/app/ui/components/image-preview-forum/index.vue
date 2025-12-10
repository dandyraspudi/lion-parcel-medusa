<template>
  <div v-if="modelValue" class="font-montserrat">
    <div
      class="
        w-fit
        relative
      "
    >    
      <div
        class="flex justify-center w-12 h-10"
      >
        <img
          :src="image"
          class="cursor-pointer rounded w-full"
          :alt="item"
        />
      </div>
      <div
        class="absolute opacity-50 w-full h-full inset-0 flex items-center justify-center z-60 rounded bg-black"
      >
        <Icons name="trash-concentrated" class="w-4 cursor-pointer" />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import { MainAppController } from "../../controllers/MainAppController";

class Props {
  modelValue = prop<boolean>({
    required: true
  });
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
  name: "PreviewImageForum",
  emits: ["update:modelValue", "close"]
})
export default class extends Vue.with(Props) {
  mounted() {
    this.onKeyClose();
  }
  unmounted() {
    this.onKeyClose();
  }
  onKeyClose() {
    // Close modal with 'esc' key
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        this.onClose();
      }
    });
  }
  onClose() {
    this.$emit("update:modelValue", false);
    this.$emit("close");
  }
  get maxHeightDefault() {
    return (5 / 6) * MainAppController.screenSize.height;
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

  onClickImage(url: string) {
    if (url) {
      url = url.includes("http") ? url : `https://${url}`;
      window.open(url, "_blank");
    }
  }
}
</script>

<style>
.splide__pagination__page {
  display: inline-block;
  width: 10px;
  height: 8px;
  background: #ffffff;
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
  background: #ffffff;
  @apply opacity-100;
}

.splide__pagination__page:hover {
  cursor: pointer;
}

.prev-arrow {
  width: 56px;
  height: 56px;
  margin-left: -5rem;
  background-image: url("../../assets/svg/prev-arrow.svg");
  @apply opacity-100;
}

.next-arrow {
  width: 56px;
  height: 56px;
  margin-right: -5rem;
  background-image: url("../../assets/svg/next-arrow.svg");
  @apply opacity-100;
}
</style>
