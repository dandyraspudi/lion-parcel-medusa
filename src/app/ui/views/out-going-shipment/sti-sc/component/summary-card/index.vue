<template>
  <section class="summary-card" :class="decideBgColor">
    <Title
      :title="posName"
      class="overflow-hidden overflow-ellipsis whitespace-nowrap"
      :label="posName"
    />
    <div :title="`${current}/${total}`" class="counter" :class="decideBgColor">
      {{ current }}
      <span v-if="sttOverdue.toLowerCase() !== 'late'">/{{ total }}</span>
    </div>
    <button class="button-action" @click="$emit('action')">
      Lihat selengkapnya
    </button>
    <img
      v-if="['red', 'yellow'].includes(decideBgColor)"
      class="corner-image"
      src="@/app/ui/assets/svg/ill_pakket_full.svg"
      alt="pakket_full"
    />
    <img
      v-if="decideBgColor === 'green'"
      class="corner-image"
      src="@/app/ui/assets/svg/ill_pakket_full_green.svg"
      alt="pakket_full"
    />
  </section>
</template>
<script lang="ts">
import { prop, Vue } from "vue-class-component";

class Props {
  total = prop<number>({
    default: 0,
    required: true,
    type: Number
  });
  current = prop<number>({
    default: 0,
    required: true,
    type: Number
  });
  posName = prop<string>({
    default: "",
    required: true,
    type: String
  });
  sttOverdue = prop<string>({
    default: "",
    required: true,
    type: String
  });
}

export default class SummaryCard extends Vue.with(Props) {
  get decideBgColor() {
    if (this.sttOverdue.toLowerCase() === "late") return "yellow";
    if (this.current >= this.total) return "green";
    return "red";
  }
}
</script>
<style scoped>
.summary-card {
  width: 288px;
  max-width: 288px;
  height: 211px;
  max-height: 211px;
  border-radius: 6.75px;
  padding: 14px;
  gap: 31px;

  @apply border flex flex-col;
}

.summary-card.red {
  background: linear-gradient(94.74deg, #fff9f7 0%, #f7c9d2 100%);

  @apply border-red-lp-300;
}

.summary-card.green {
  background: linear-gradient(94.74deg, #f1fff5 0%, #a8ffc0 100%);

  @apply border-green-lp-400;
}
.summary-card.yellow {
  background: linear-gradient(94.74deg, #fff9f7 0%, #fdefb6 100%);

  @apply border-yellow-lp-1000;
}


.counter {
  @apply font-semibold;

  font-size: 48px;
  line-height: 54px;
}

.counter.red {
  @apply text-red-lp-100;
}

.counter.green {
  @apply text-green-lp-400;
}

.counter.yellow {
  @apply text-yellow-lp-100;
}

.button-action {
  @apply rounded-md border border-red-lp-100 bg-transparent px-4 py-2;
  @apply font-semibold text-xs text-red-lp-100;

  width: fit-content;

}

.corner-image {
  @apply absolute right-0 bottom-0;
}
</style>
