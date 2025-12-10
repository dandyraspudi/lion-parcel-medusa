<template>
  <div
    v-if="show"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black-lp-50"
  >
    <div
      class="bg-white rounded-lg overflow-hidden"
      style="max-height: 400px;height: 100%; max-width: 800px; "
    >
      <!-- Header -->
      <div
        class="flex items-center space-x-3 justify-between p-4 border-b-2 border-gray-lp-200"
      >
        <h3 class="text-xl font-bold text-black-lp-300">
          {{ "Panduan lampiran file - " + guide?.title }}
        </h3>
        <button
          @click="onClose"
          class="text-gray-lp-600 hover:text-black-lp-300"
        >
          <img src="@/app/ui/assets/svg/x-gray.svg" />
        </button>
      </div>

      <!-- Carousel Content -->
      <div class="relative p-4">
        <div class="flex items-center">
          <!-- Previous Button -->
          <button
            @click="prevSlide"
            class="absolute left-0 z-10 p-2 rounded-full bg-white shadow-md text-gray-600 hover:text-black-lp-300"
            :disabled="currentSlide === 0"
            v-show="guide.carousel_list.length > 1"
          >
            <img src="@/app/ui/assets/svg/chevron-prev.svg" />
          </button>

          <!-- Carousel Slides -->
          <div class="w-full">
            <div
              v-if="guide"
              class="bg-blue-lp-100 rounded-lg overflow-hidden px-6"
              style="height: 280px;"
            >
              <p class="font-semibold text-2xl text-white px-4 pt-4 pb-2">
                {{ guide.carousel_list[currentSlide]?.title }}
              </p>
              <hr class="border-white/20" />
              <div class="flex items-start gap-4 p-4">
                <p class="text-white text-lg flex-1 font-medium">
                  {{ guide.carousel_list[currentSlide]?.description }}
                </p>
                <div class="relative">
                  <img
                    :src="guide.carousel_list[currentSlide]?.image_url"
                    class="w-300px rounded-lg object-contain"
                    style="height: 190px;"
                    alt="image_lampiran"
                  />
                  <img
                    src="@/app/ui/assets/svg/frame-image.svg"
                    class="absolute inset-0 w-full"
                    alt="frame"
                  />
                  <img
                    src="@/app/ui/assets/svg/frame-image.svg"
                    class="absolute bottom-0 w-full"
                    style="  transform: rotate(180deg);"
                    alt="frame"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- Next Button -->
          <button
            @click="nextSlide"
            class="absolute right-0 z-10 p-2 rounded-full bg-white shadow-md text-gray-600 hover:text-black-lp-300"
            :disabled="currentSlide >= (guide?.carousel_list.length ?? 0) - 1"
            v-show="guide.carousel_list.length > 1"
          >
            <img src="@/app/ui/assets/svg/chevron-next.svg" />
          </button>
        </div>

        <!-- Dots Navigation -->
        <div class="flex justify-center gap-2 mt-4" v-show="guide.carousel_list.length > 1">
          <button
            v-for="(_, index) in guide?.carousel_list ?? []"
            :key="index"
            @click="currentSlide = index"
            class="w-2 h-2 rounded-full transition-colors"
            :class="
              currentSlide === index ? 'bg-blue-lp-100 w-7' : 'bg-gray-lp-1400'
            "
          ></button>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { prop, Vue, Options } from "vue-class-component";

class Props {
  show = prop<boolean>({
    required: true,
    default: false
  });
  guide = prop<any>({
    required: true
  });
}

@Options({})
export default class PopUpCarousel extends Vue.with(Props) {
  currentSlide = 0;

  nextSlide() {
    if (this.guide && this.currentSlide < this.guide.carousel_list.length - 1) {
      this.currentSlide++;
    }
  }

  prevSlide() {
    if (this.currentSlide > 0) {
      this.currentSlide--;
    }
  }

  onClose() {
    this.$emit("update:show", false);
    this.currentSlide = 0;
  }
}
</script>
