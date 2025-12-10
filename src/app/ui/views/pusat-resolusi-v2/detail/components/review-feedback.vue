<template>
  <div 
    class="flex flex-col shadow-outer rounded-xl py-2 px-3 justify-center self-center mt-1" 
    :class="`${reviewType || isExpiredReview ? 'gap-1 cursor-default' : 'gap-2 cursor-pointer'}`"
    @click="onClickReview" 
  >
    <div class="text-14px font-medium text-gray-lp-300 text-center">{{ reviewType ? 'Penilaian Anda' : isExpiredReview ? 'Batas waktu penilaian telah berakhir' : 'Nilai kami, yuk!' }}</div>
    <div v-if="reviewType" class="flex flex-row gap-2 justify-center items-center">
      <div
        class="w-8 h-8 flex items-center rounded-full"
        :class="`${reviewTypeImage.imageBackground}`"
        style="min-width: 32px;"
      >
        <img
          :src="reviewTypeImage.image"
          class="w-4 h-4 block m-auto"
          alt="thumb-good"
        />
      </div>
      <div class="font-bold text-14px text-gray-lp-600">{{ reviewMessage }}</div>
    </div>
    <div v-else class="flex flex-row gap-3 justify-center">
      <div
        class="w-10 h-10 flex items-center rounded-full bg-gray-lp-200"
      >
        <img
          :src="require(`@/app/ui/assets/svg/ics_f_thumb-good${isExpiredReview ? '-disabled' : ''}.svg`)"
          class=" w-6 h-6 block m-auto"
          alt="thumb-good"
        />
      </div>
      <div
        class="w-10 h-10 flex items-center rounded-full bg-gray-lp-200"
      >
        <img
          :src="require(`@/app/ui/assets/svg/ics_f_thumb-neutral${isExpiredReview ? '-disabled' : ''}.svg`)"
          class=" w-6 h-6 block m-auto"
          alt="thumb-neutral"
        />
      </div>
      <div
        class="w-10 h-10 flex items-center rounded-full bg-gray-lp-200"
      >
        <img
          :src="require(`@/app/ui/assets/svg/ics_f_thumb-bad${isExpiredReview ? '-disabled' : ''}.svg`)"
          class=" w-6 h-6 block m-auto"
          alt="thumb-bad"
        />
      </div>
    </div>
  </div>
  <ModalTicketReview
    v-model="showModalReview"
    :reviewType="reviewType"
    :ticketId="ticketId"
    :ticketNo="caseNumber"
    @close="onClickReview"
    @success="onSuccessReview"
  />
</template>

<script lang="ts">
import { Vue, Options, prop, } from "vue-class-component";
import ModalTicketReview from "./modal-ticket-review.vue";
import { TicketDetail } from "@/domain/entities/PusatResolusiV2";

class Props {
  data = prop<TicketDetail>({
    required: true
  });
}

@Options({
  emits: ["success"],
  components: {
    ModalTicketReview
   }
})

export default class ReviewFeedback extends Vue.with(Props) {
  showModalReview = false;

  get reviewType() {
    return this.data.ticket.reviewType;
  }

  get reviewMessage() {
    return this.data.ticket.reviewMessage;
  }

  get ticketId() {
    return this.data.ticket.id.toString();
  }

  get caseNumber() {
    return this.data.ticket.caseNumber.toString();
  }
  
  get reviewTypeImage() {
    const image = () => {
      const obj = {
        good: require('@/app/ui/assets/svg/ics_f_thumb-good-white.svg'),
        neutral: require('@/app/ui/assets/svg/ics_f_thumb-neutral-white.svg'),
        bad: require('@/app/ui/assets/svg/ics_f_thumb-bad-white.svg'),
      } as any
      return obj[this.reviewType] ?? require('@/app/ui/assets/svg/ics_f_thumb-good-white.svg');
    };
    const imageBackground = () => {
      const obj = {
        good: "bg-blue-lp-700",
        neutral: "bg-yellow-lp-1500",
        bad: "bg-red-lp-100",
      } as any
      return obj[this.reviewType] ?? "bg-gray-lp-200";
    };
    return {
      image: image(),
      imageBackground: imageBackground()
    };
  }

  onClickReview() {
    if (this.reviewType || this.isExpiredReview) return;
    this.showModalReview = !this.showModalReview;
  }

  onSuccessReview() {
    this.onClickReview();
    this.$emit("success");
  }

  get isExpiredReview() {
    return this.data.ticket.isExpiredReview;
  }
}
</script>
