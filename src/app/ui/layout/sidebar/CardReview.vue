<template>
  <div v-if="eligibleShowPopupFeedback" :class="`${isCollapsed ? 'px-3' : 'px-4'}`">
    <div
      class="text-white rounded-lg p-1.5 flex items-start gap-x-1 w-full relative"
      :class="{
        'justify-center': collapse
      }"
      style="background-color: #0FA392;"
      v-tooltip="collapse ? 'Berikan Penilaian Anda' : undefined"
    >
      <img
        src="@/app/ui/layout/sidebar/lllustrations/masukan_&_saran.png"
        class="w-4"
        alt="Sisa saldo"
      />

      <div v-if="!collapse" class="flex items-center gap-x-4 justify-between">
        <div class="flex flex-col text-xs gap-y-1" style="font-size: 9px;">
          <div class="flex items-center gap-x-1">
            <span class="font-bold">
              Berikan Penilaian Anda
            </span>
          </div>

          <span class="font-medium">
            Penilaian Anda sangat Berharga untuk perbaikan
          </span>
        </div>

        <div
          class="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 h-full opacity-20"
        >
          <img
            src="@/app/ui/layout/sidebar/lllustrations/review.svg"
            class="w-full h-full"
            alt="Sisa saldo"
          />
        </div>

        <button
          class="py-1.5 px-2 rounded-md text-black-lp-300 bg-white z-20"
          style="font-size: 11px;"
          @click="onOpenReview"
        >
          Nilai
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, prop } from "vue-class-component";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { FeedbackController } from "../../controllers/FeedbackController";
import { IS_SENDER_ACCOUNT } from "@/app/infrastructures/misc/Constants";

class Props {
  collapse = prop<boolean>({
    default: false,
    type: Boolean
  });
}

export default class CardReview extends Vue.with(Props) {
  // refs

  // flags
  flagAutoShowPopupFeedback = FlagsMedusa.flag_auto_show_popup_feedback.isEnabled();

  // computed
  get eligibleShowPopupFeedback() {
    return (
      !IS_SENDER_ACCOUNT && FlagsMedusa.flag_sidebar_menu_feedback.isEnabled()
    );
  }

  // methods
  openTooltip(event: any) {
    (this.$refs as any)?.opSisaSaldo?.value?.toggle(event);
  }

  hideTooltip() {
    (this.$refs as any)?.opSisaSaldo?.value?.hide();
  }

  onReview() {
    if (this.flagAutoShowPopupFeedback) {
      FeedbackController.showPopupFeedback();
    }
  }

  onOpenReview() {
    FeedbackController.setOpenModalFeedbackFromSidebar(true);
    FeedbackController.setShowModalFeedback(true);
  }

  mounted() {
    this.onReview();
  }
}
</script>
