<template>
  <div class="grid grid-rows-[auto_1fr]">
    <div class="flex items-center gap-2 mb-4 p-4 border-b border-gray-lp-1400">
      <div class="p-2 rounded-lg border border-red-lp-100 bg-red-lp-50">
        <img src="@/app/ui/assets/svg/ics_f_announce_red.svg" class="w-5" />
      </div>
      <div>
        <p class="text-black-lp-300 text-base font-bold">
          Bingung cara lapor? Baca panduan yuk!
        </p>
        <p class="text-gray-lp-600 text-sm">
          Pastikan jenis & kategori sesuai kendala Anda.
        </p>
      </div>
    </div>

    <div
      class="grid grid-cols-2 gap-8 place-items-center p-4 bg-gray-lp-100 rounded-lg"
    >
      <div
        class="py-3 px-2 w-full text-sm focus:outline-none transition-colors duration-200 cursor-pointer text-center"
        :class="{
          'text-black-lp-300 bg-white font-semibold shadow rounded-lg':
            activeTab === 'shipping',
          'text-gray-lp-2600 font-semibold': activeTab !== 'shipping'
        }"
        @click="activeTab = 'shipping'"
      >
        Pengiriman & bantuan
      </div>
      <div
        class="py-3 px-2 w-full whitespace-nowrap text-sm focus:outline-none transition-colors duration-200 cursor-pointer text-center"
        :class="{
          'text-black-lp-300 bg-white font-medium shadow rounded-lg':
            activeTab === 'system',
          'text-gray-lp-2600': activeTab !== 'system'
        }"
        @click="activeTab = 'system'"
      >
        Sistem & banding pinalti
      </div>
    </div>

    <div class="mt-3">
      <div v-if="activeTab === 'shipping'">
        <div class="space-y-4">
          <div class="flex flex-col gap-2">
            <Accordion
              v-for="(guide, index) in contentGuideList"
              :key="index"
              :label="guide.title"
              class="shadow text-sm mb-2 text-gray-lp-300 border-none rounded-lg"
              borderHeader="border-none"
              :chevrons="['chevron-up', 'chevron-down']"
              titleFontWeight="font-bold"
            >
              <div class="pl-6 pr-16 pb-6">
                <hr class="bg-gray-lp-1400 my-3" />
                <div>
                  <p class="text-gray-lp-600 text-xs mb-4">
                    {{ guide.content }}
                  </p>

                  <div
                    class="mb-4"
                    v-show="status.list.length > 0"
                    v-for="(status, statusIndex) in guide.status"
                    :key="statusIndex"
                  >
                    <li
                      class="text-gray-lp-300 text-xs font-semibold mb-2 list-disc"
                    >
                      {{ status.title }}
                    </li>
                    <div
                      v-for="(listStatus, index) in status.list"
                      :key="index"
                    >
                      <ul class=" pl-5 text-gray-lp-600 text-xs space-y-1">
                        <li
                          class="text-gray-lp-600 flex items-center gap-2 list-disc mb-1 "
                        >
                          {{ listStatus }}
                        </li>
                      </ul>
                    </div>
                  </div>

                  <ul class="list-disc pl-4">
                    <li class="text-black-lp-300 text-xs font-semibold mb-3">
                      Panduan lampiran file:
                      <span
                        class="text-red-lp-100 border-b border-red-lp-100 cursor-pointer text-xs font-semibold"
                        @click="openCarousel(guide)"
                        >Lihat detail</span
                      >
                    </li>
                  </ul>
                  <div class="space-y-3 mx-5">
                    <div
                      v-for="(carousel, carouselIndex) in guide.carousel_list"
                      :key="carouselIndex"
                      class="bg-blue-lp-100 rounded-lg overflow-hidden"
                    >
                      <p
                        class="font-semibold text-xs text-white px-6 pt-4 pb-2"
                      >
                        {{ carousel.title }}
                      </p>
                      <hr class="border border-gray-lp-200 mx-6 opacity-50 " />
                      <div class="flex flex-row justify-between items-start gap-4 px-6 py-4">
                        <p
                          class="text-white text-10px font-medium max-w-200px flex-1"
                        >
                          {{ carousel.description }}
                        </p>
                        <div class="relative h-28">
                          <img
                            :src="carousel.image_url"
                            class="w-36 h-28 rounded-lg object-contain"
                            alt="image_lampiran"
                          />
                          <img
                            src="@/app/ui/assets/svg/frame-image.svg"
                            class="absolute inset-0 w-full p-2"
                            alt="frame"
                          />
                          <img
                            src="@/app/ui/assets/svg/frame-image.svg"
                            class="absolute bottom-0 w-full p-2"
                            style="  transform: rotate(180deg);"
                            alt="frame"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Accordion>
          </div>
        </div>
      </div>
      <div v-if="activeTab === 'system'">
        <div class="space-y-4">
          <div class="flex flex-col gap-2">
            <Accordion
              v-for="(guide, index) in contentGuideListSystem"
              :key="index"
              :label="guide.title"
              class="shadow text-sm mb-2 text-gray-lp-300 border-none rounded-lg"
              borderHeader="border-none"
              :chevrons="['chevron-up', 'chevron-down']"
              titleFontWeight="font-bold"
            >
              <div class="pl-6 pr-16 pb-6">
                <hr class="bg-gray-lp-1400 my-3" />
                <div>
                  <p class="text-gray-lp-600 text-xs mb-4">
                    {{ guide.content }}
                  </p>

                  <div
                    class="mb-4"
                    v-show="status.list.length > 0"
                    v-for="(status, statusIndex) in guide.status"
                    :key="statusIndex"
                  >
                    <li
                      class="text-gray-lp-300 text-xs font-semibold mb-2 list-disc"
                    >
                      {{ status.title }}
                    </li>
                    <div
                      v-for="(listStatus, index) in status.list"
                      :key="index"
                    >
                      <ul class=" pl-5 text-gray-lp-600 text-xs space-y-1">
                        <li
                          class="text-gray-lp-600 flex items-center gap-2 list-disc mb-1"
                        >
                          {{ listStatus }}
                        </li>
                      </ul>
                    </div>
                  </div>

                  <ul class="list-disc pl-4">
                    <li class="text-black-lp-300 text-xs font-semibold mb-3">
                      Panduan lampiran file:
                      <span
                        class="text-red-lp-100 border-b border-red-lp-100 cursor-pointer text-xs font-semibold"
                        @click="openCarousel(guide)"
                        >Lihat detail</span
                      >
                    </li>
                  </ul>
                  <div class="space-y-3 mx-5">
                    <div
                      v-for="(carousel,
                      carouselIndex) in guide.carousel_list"
                      :key="carouselIndex"
                      class="bg-blue-lp-100 rounded-lg overflow-hidden"
                    >
                      <p
                        class="font-semibold text-xs text-white px-6 pt-4 pb-2"
                      >
                        {{ carousel.title }}
                      </p>
                      <hr class="border border-gray-lp-200 mx-6 opacity-50" />
                      <div class="flex flex-row items-start justify-between px-6 py-4">
                        <p
                          class="text-white text-10px font-medium max-w-200px flex-1"
                        >
                          {{ carousel.description }}
                        </p>
                        <div class="relative h-28">
                          <img
                            :src="carousel.image_url"
                            class="w-36 h-28 rounded-lg object-contain"
                            alt="image_lampiran"
                          />
                          <img
                            src="@/app/ui/assets/svg/frame-image.svg"
                            class="absolute inset-0 w-full p-2"
                            alt="frame"
                          />
                          <img
                            src="@/app/ui/assets/svg/frame-image.svg"
                            class="absolute bottom-0 w-full p-2"
                            style="  transform: rotate(180deg);"
                            alt="frame"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Accordion>
          </div>
        </div>
      </div>
    </div>

    <GuideCarouselModal
      :show="showCarousel"
      :guide="selectedGuide"
      @update:show="showCarousel = $event"
    />
  </div>
</template>

<script lang="ts">
import { DetailPusatResolusi } from "@/domain/entities/PusatResolusi";
import { prop, Vue, Options } from "vue-class-component";
import Accordion from "@/app/ui/components/accordion/index.vue";
import GuideCarouselModal from "./pop-up-carousel.vue";
import { FlagsPermissionPusatResolusiV2 } from "@/feature-flags/flags-pusat-resolusi-v2";

class Props {
  data = prop<DetailPusatResolusi>({
    required: true
  });
}

@Options({
  components: {
    Accordion,
    GuideCarouselModal
  }
})
export default class HowToReportCard extends Vue.with(Props) {
  activeTab = "shipping";
  showCarousel = false;
  selectedGuide: any = null;
  currentSlide = 0; // Add this line to declare the property

  openCarousel(guide: any) {
    this.selectedGuide = guide;
    this.showCarousel = true;
  }

  closeCarousel() {
    this.showCarousel = false;
    this.selectedGuide = null;
    this.currentSlide = 0;
  }

  nextSlide() {
    if (
      this.selectedGuide &&
      this.currentSlide < this.selectedGuide.carousel_list.length - 1
    ) {
      this.currentSlide++;
    }
  }

  prevSlide() {
    if (this.currentSlide > 0) {
      this.currentSlide--;
    }
  }


  get contentGuideList() {
    try {
      const config = JSON.parse(
        FlagsPermissionPusatResolusiV2.permission_pusat_resolusi_detail_tab_pengiriman.getValue()
      );
      return config.content_guide_list || [];
    } catch (error) {
      console.error("Error parsing content guide config:", error);
      return [];
    }
  }

  get contentGuideListSystem() {
    try {
      const config = JSON.parse(
        FlagsPermissionPusatResolusiV2.permission_pusat_resolusi_detail_tab_sistem.getValue()
      );
      return config.content_guide_list || [];
    } catch (error) {
      console.error("Error parsing content guide config:", error);
      return [];
    }
  }
}
</script>
