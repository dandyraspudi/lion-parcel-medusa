<template>
  <ImagePreview
    v-if="!isLoading"
    v-model:modelValue="isBanner"
    :data="banners"
    :isCustom="!!announcementData"
    @close="onHidden"
  >
    <template v-if="!!announcementData">
      <img
        class="w-7/20"
        src="@/app/ui/assets/images/banner.png"
        alt="banner"
      />
      <div
        class="w-13/20 p-8 pt-8 bg-white text-black-lp-300 space-y-4 overflow-y-auto banner rounded-r-lg"
        :style="`max-height: ${maxHeight}`"
      >
        <div class="text-14px space-y-6">
          <div class="space-y-2">
            <p class="text-20px font-semibold">
              Rilis Pembaharuan Fitur
            </p>
            <p>{{ formatDate(announcementData.startDate) }}</p>
          </div>
          <p class="space-y-3" v-sanitize-html="announcementData.announcements" />
        </div>
      </div>
    </template>
  </ImagePreview>
</template>

<script lang="ts">
import {
  getAccessBanner,
  getToken,
  setCredentialBanner
} from "@/app/infrastructures/misc/Cookies";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import formatDateWithDay from "@/app/infrastructures/misc/common-library/FormatDateWithDay";
import { Options, Vue } from "vue-class-component";
import { MainAppController } from "../../controllers/MainAppController";
import { BannerController } from "../../controllers/BannerController";
import ImagePreview from "@/app/ui/components/image-preview/index.vue";
import { BANNER_ANNOUNCEMENT } from "./components/misc";
import { BannerDetailData } from "@/domain/entities/Banner";

@Options({
  components: { ImagePreview }
})
export default class Banner extends Vue {
  mounted() {
    this.getBanners();
  }

  isBanner = false;
  banners: BannerDetailData[] = [];
  isLoading = false;

  async getBanners() {
    const token = !!getToken();
    const banner = !getAccessBanner();
    try {
      this.isLoading = true;
      this.banners = await BannerController.getBannerList();
      if (token && banner && this.banners.length) {
        this.isBanner = true;
        return this.banners.filter(item => !item.announcements);
      }
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(error, "Gagal Menampilkan Banner !", () =>
          this.getBanners()
        )
      );
    } finally {
      this.isLoading = false;
    }
  }

  get announcementData() {
    return this.expiredDate(
      BANNER_ANNOUNCEMENT.startDate,
      BANNER_ANNOUNCEMENT.endDate
    )
      ? BANNER_ANNOUNCEMENT
      : "";
  }

  expiredDate(start: string, end: string): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return (
      (today >= new Date(start) && !end) ||
      (today >= new Date(start) && today <= new Date(end))
    );
  }

  onHidden() {
    setCredentialBanner(String(new Date().getTime()));
    this.isBanner = false;
  }

  formatDate(date: string) {
    return formatDateWithDay(date);
  }
  get maxHeight() {
    return (5 / 6) * MainAppController.screenSize.height;
  }
}
</script>

<style>
/* Scroll bar */
.banner::-webkit-scrollbar {
  height: 0px;
  width: 7px;
}
.banner::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 25px;
}
.banner::-webkit-scrollbar-thumb {
  background: #bababa;
  border-radius: 25px;
}
.banner::-webkit-scrollbar-thumb:hover {
  background: #9e9e9e;
  border-radius: 25px;
}
</style>
