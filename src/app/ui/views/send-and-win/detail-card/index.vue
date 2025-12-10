<template>
    <div class="flex flex-col h-screen overflow-scroll bg-white" style="min-height: 100%;">
        <Skeleton v-if="isLoading" class="absolute" style=" z-index: 999"  width="100%" height="500px" />
        <div v-else  class="relative flex justify-center items-center">
            <img
                :src="
                `${
                    detailCollectibleCard?.imageUrl
                    ? require(`@/app/ui/assets/images/bg-detail-card.png`)
                    : require(`@/app/ui/assets/images/collectible-card-error-image.png`)
                }`
                "
                alt="Detail Photocard"
                class="w-full"
            />
            <div class="absolute flex flex-col justify-center items-center">
                <img v-if="detailCollectibleCard?.imageUrl && !isImageError"
                    :src="localPhotoCard"
                    @error="onImageError"
                    @load="onImageLoaded"
                    alt="Detail Photocard"
                    class="w-250px rounded-lg"
                />
                <div
                class="relative"
                v-if="detailCollectibleCard?.grade === 'SILVER' && !isImageStillLoading && !isImageError"
                >
                <img
                    src="@/app/ui/assets/svg/collectible-card-total-background-large.svg"
                />
                <div
                    class="absolute inset-0 z-20 text-12px font-montserrat text-white text-shadow-border text-center mt-0.5"
                >
                    X{{ detailCollectibleCard?.total }}
                </div>
                </div>
            </div>
        </div>
        <div class="flex flex-row pl-5 my-4" @click="goBack">
            <img 
                src="@/app/ui/assets/svg/arrow-left.svg"
                class="w-5 mr-3 cursor-pointer text-red-lp-2000"
                alt="left"
            />
            <div class="font-semibold text-12px mr-4 text-red-lp-2000">
            Kembali
            </div>
        </div>
        <div class="font-bold text-34px pl-5 text-black-lp-200">
            {{ detailCollectibleCard?.grade }} Digital Photocard {{ detailCollectibleCard?.grade === 'SILVER' ? detailCollectibleCard?.imageId : '' }}
        </div>
        <div class="h-screen"/>
        <div class="sticky bottom-0 p-5 border-t bg-white">
            <div
              class="absolute w-full bg-white"
              style="bottom: -20px; margin-left: -20px; height: 70px; z-index: -1;"
            ></div>
            <LpButton
              isWidthFull
              title="Download"
              color="black"
              textColor="white"
              rounded
              fontBold
              :disabled="isLoading || detailCollectibleCard?.imageUrl === ''"
              @click="downloadImage"
            />
        </div>
    </div>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Options, Vue } from "vue-class-component";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import { downloadFile } from "@/app/infrastructures/misc/Utils";
import { CollectibleCardController } from "@/app/ui/controllers/CollectibleCardController";
import { AccountController } from "@/app/ui/controllers/AccountController";

@Options({
})

export default class DetailCardSendAndWin extends Vue {
    isImageStillLoading = true;
    isImageError = false;

    mounted() {
        this.resetDetailCollectibleItem();
        this.closeCollapseSidebar();
        this.getDetailCollectibleItem(Number(this.$route.params.id));
    }

    onImageLoaded() {
        this.isImageStillLoading = false;
        this.isImageError = false;
    }

    onImageError() {
        this.isImageStillLoading = false;
        this.isImageError = true;
    }

    goBack() {
        this.$router.push(`/send-and-win`);
    }

    async downloadImage() {
        const imageUrl = this.detailCollectibleCard?.imageUrl;
        if (imageUrl) {
            if (this.detailCollectibleCard.grade === 'SILVER') {
                downloadFile(this.localPhotoCard, `CEOCARD_${this.detailCollectibleCard.grade}_${this.detailCollectibleCard.imageId}`, ".jpg");
            } else {
                downloadFile(this.localPhotoCard, `CEOCARD_${this.detailCollectibleCard.grade}`, ".jpg");
            }
        }
    }

    get isLoading() {
        return CollectibleCardController.isLoading;
    }

    get detailCollectibleCard() {
        return CollectibleCardController.detailCollectibleItemCard;
    }

    getDetailCollectibleItem(imageId: number) {
        CollectibleCardController.getDetailCollectibleItem({imageId: imageId});
    }

    resetDetailCollectibleItem() {
        CollectibleCardController.resetDetailCollectibleItemCard();
    }

    get accountPhoneNumber() {
        return AccountController.accountData.phone_number
    }

    closeCollapseSidebar() {
        AccountController.setIsCollapseSidebar(true);
    }

    get localPhotoCard() {
        switch (this.detailCollectibleCard?.imageUrl) {
            case "gold":
            return `/img/icons/gold.jpg`;
            case "hologram":
            return `/img/icons/hologram.jpg`;
            case "silver_01":
            return `/img/icons/silver_01.jpg`;
            case "silver_02":
            return `/img/icons/silver_02.jpg`;
            case "silver_03":
            return `/img/icons/silver_03.jpg`;
            case "silver_04":
            return `/img/icons/silver_04.jpg`;
            case "silver_05":
            return `/img/icons/silver_05.jpg`;
            case "silver_06":
            return `/img/icons/silver_06.jpg`;
            case "silver_07":
            return `/img/icons/silver_07.jpg`;
            case "silver_08":
            return `/img/icons/silver_08.jpg`;
            case "silver_09":
            return `/img/icons/silver_09.jpg`;
            case "silver_10":
            return `/img/icons/silver_10.jpg`;
            default: {
            return "";
            }
        }
    }

}
</script>
<style scoped>
/* Custom class untuk text shadow (border effect) */
.text-shadow-border {
  -webkit-text-stroke-width: 0.15px;
  -webkit-text-stroke-color: black;
  text-shadow: 0 0 1.5px #000, 0 0 1.5px #000;
}
</style>