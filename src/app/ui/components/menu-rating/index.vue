<template>
    <div class="border-2 border-white mx-2 rounded-lg justify-start items-center gap-4 inline-flex relative cursor-pointer" @click="onClickBanner">
        <img src="@/app/ui/assets/images/bg-feedback-rating.png" class="w-full h-20 rounded-lg" alt="bg-feedback" />
        <div class="absolute font-montserrat px-1 justify-between flex flex-row">
            <div class="w-36 pl-3 pt-2">
                <div class="text-10px font-semibold">Berikan penilaian Anda</div>
                <div class="text-8px">Penilaian Anda sangat berharga untuk kami </div>
            </div>
            <div>
                <div class="flex items-center justify-center mt-2 relative">
                    <div :class="`w-10 h-10 bg-white rounded-full shadow`"></div>
                    <div class="absolute bg-yellow-lp-300 rounded-full" style="height: 1.75rem; width: 1.75rem;">
                        <img src="@/app/ui/assets/svg/chevron-left-white.svg" class="w-3 mt-2 ml-2" alt="left"
                            style="transform: rotate(180deg);" />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script lang="ts">
import { Vue } from "vue-class-component";
import { FeedbackController } from "../../controllers/FeedbackController";

export default class MenuRating extends Vue {
  onClickBanner() {
    FeedbackController.setOpenModalFeedbackFromSidebar(true);
    FeedbackController.setShowModalFeedback(true);
  }
}
</script>
