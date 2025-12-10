<template>
  <div
    class="rounded-xl py-2 px-3 flex flex-row items-center gap-2 mt-3 w-full"
    :class="containerLinearClass"
  >
    <div
      class="rounded-full h-8 w-8 bg-white flex flex-row items-center justify-center"
      :class="iconColorClass"
    >
      <Icons :name="icon" />
    </div>
    <div class="flex flex-col gap-1">
      <div class="text-xs font-medium text-black-lp-100">
        {{ label }}
      </div>
      <div class="font-bold text-black-lp-100">
        <template v-if="variant === 'value'">{{ value }}</template>
        <template v-else>{{ total }}</template>
      </div>
    </div>

    <div
      v-if="variant === 'progress'"
      class="flex flex-col justify-end ml-auto border-l border-gray-lp-400 pl-2"
    >
      <div class="text-xs font-medium text-black-lp-100">Selesai</div>
      <div class="font-bold text-black-lp-100">{{ completed }}/{{ total }}</div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";

class Props {
  variant = prop<"value" | "progress">({ default: "progress" });
  label = prop<string>({ default: "" });
  icon = prop<string>({ default: "" });
  value = prop<string | number>({ default: "" });
  completed = prop<number>({ default: 0 });
  total = prop<number>({ default: 0 });
  linearClass = prop<string>({ default: "linear-green" });
  iconColor = prop<string>({ default: "text-green-lp-400" });
}

@Options({})
export default class SummaryCard extends Vue.with(Props) {
  get isCompleted() {
    return this.completed >= this.total && this.total > 0;
  }
  get containerLinearClass() {
    if (this.variant === "value") return this.linearClass;
    // progress variant
    return this.isCompleted ? "linear-green" : "linear-red";
  }
  get iconColorClass() {
    if (this.variant === "value") return this.iconColor;
    return this.isCompleted ? "text-green-lp-400" : "text-red-lp-100";
  }
}
</script>

<style scoped>
.linear-green {
  background: linear-gradient(90deg, #d2ffef 0%, #ffffff 100%);
  border: 1px solid rgba(192, 235, 207, 1);
}

.linear-red {
  background: linear-gradient(90deg, #ffc3c5 0%, #ffffff 100%);
  border: 1px solid rgba(255, 209, 209, 1);
}
</style>
