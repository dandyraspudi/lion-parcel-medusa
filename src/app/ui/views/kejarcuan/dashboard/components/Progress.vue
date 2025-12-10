<template>
  <div class="py-8">
    <StepProgressBar :steps="steppers" :progress="detail.krTotalRevenue" />
    <div class="w-full mt-6">
      <p class="text-black-lp-300 text-14px break-words paragraph-space">
        Anda telah mencapai {{ detail.krMilestoneReachName }} dan mendapatkan
        {{ gift }} karena telah melakukan {{ detail.krTotalStt }} transaksi
        dengan revenue sebesar Rp
        {{ formatPrice(detail.krTotalRevenue) }}
      </p>
    </div>
    <div class="w-full mt-2">
      <p class="text-gray-lp-800 text-12px break-words paragraph-space">
        Ayo tingkatkan transaksi Anda agar lebih cuan! Baca syarat & ketentuan
        untuk mengikuti program ini serta cara penukaran hadiahnya
      </p>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import StepProgressBar from "@/app/ui/components/step-progress-bar/index.vue";
import { formatPrice } from "@/app/infrastructures/misc/Utils";

@Options({
  props: {
    levelLength: {
      default: 30,
      type: Number
    },
    detail: {
      default: {},
      type: Number
    },
    levels: {
      default: {},
      type: Object
    },
    steppers: {
      default: [],
      type: Array
    },
    gift: {
      default: "",
      type: String
    }
  },
  components: {
    StepProgressBar
  }
})
export default class Progress extends Vue {
  formatPrice = formatPrice;
}
</script>
<style scoped>
.paragraph-space {
  line-height: 1.5;
}
</style>
