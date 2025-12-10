<template>
  <div v-if="modelValue" class="font-montserrat" @keydown.esc="onClose">
    <div
      class="flex justify-center items-center py-6 fixed inset-0 z-70 outline-none focus:outline-none w-screen
      "
    >
      <div
        class="absolute w-auto bg-gray-lp-500 p-4 rounded-full top-0 right-0 mt-4 mr-10 cursor-pointer"
        @click="onClose"
      >
        <img
          src="@/app/ui/assets/svg/close-white.svg"
          class="w-4"
          alt="close"
        />
      </div>

      <div
        v-if="single"
        class="flex justify-center"
        :style="`height: ${maxHeightDefault - 100}px`"
      >
        <img
          :src="image"
          :class="['cursor-pointer rounded', classes]"
          :alt="image"
        />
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
          start: image ? newData.findIndex(x => x.image === image) : 0,
          classes: {
            prev: 'splide__arrow--prev prev-arrow',
            next: 'splide__arrow--next next-arrow'
          }
        }"
        class="mt-5 w-13/20 md:w-3/4"
        :style="`height: ${maxHeightDefault - 40}px`"
      >
        <SplideSlide v-for="(item, index) in newData" :key="index">
          <div
            class="flex items-center"
            :style="`height: ${maxHeightDefault - 70}px`"
          >
            <div class="w-full">
              <slot v-if="isCustom && index === 0" />
              <img
                v-else
                :src="item.type === 'pdf' ? require(`@/app/ui/assets/images/default-pdf.jpeg`) : formatSourceImage(item.image)"
                :class="
                  `${
                    item.url ? 'cursor-pointer' : ''
                  } rounded-lg w-full ${isTerm ? 'h-auto object-cover' : 'h-screen object-contain translate-x-1/2'}`
                "
                :alt="item"
                @click="onClickImage(item.url)"
              />
              <div class="w-auto bg-white p-3 mt-1 rounded-md" v-if="isTerm">
                <div class="flex">
                  <div>
                    <Checkbox
                      id="term"
                      v-model="isRead"
                      :binary="true"
                      @click="clickCheckBoxForGTM"
                    />
                  </div>
                  <div class="px-1">
                    <p class="font-bold text-gray-lp-300 text-16px">Saya sudah membaca & memahami informasi yang disampaikan diatas.</p>
                    <p class="font-normal text-gray-lp-600 text-14px">* Untuk keterangan lebih lanjut hubungi whatsapp +62 811-1956-1000 atau email help@thelionparcel.com </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SplideSlide>
      </Splide>
    </div>
    <div class="opacity-50 fixed inset-0 z-60 bg-black" />
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import { MainAppController } from "../../controllers/MainAppController";
import Checkbox from "primevue/checkbox";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";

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
  isTerm = prop<boolean>({
    default: true,
    type: Boolean
  });
  classes = prop<string>({
    default: "object-none",
    type: String
  });
}
@Options({
  name: "PreviewImage",
  emits: ["update:modelValue", "close"],
  components: {
    Checkbox
  }
})
export default class extends Vue.with(Props) {
  onClose() {
    this.$emit("update:modelValue", false);
    this.$emit("close");
    this.clickCloseForGTM();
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
    return temp.map((item: any) => {
      const formatSplited = item.url.split(".")
      return {
        image: item.image,
        url: item.url,
        type: formatSplited[formatSplited.length - 1]
      }
    })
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

  isRead = false;
  clickCheckBoxForGTM() {
    dataLayer("pop_up_banner_centang", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
  }

  clickCloseForGTM() {
    dataLayer("pop_up_banner_close", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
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
