<template>
  <div
    class="flex flex-row mt-2"
    :class="customClass"
    v-for="(option, index) in options"
    :key="index"
    @click="onChange(option)"
  >
    <input
      type="radio"
      :name="name"
      :value="option"
      :checked="modelValue === option"
      @change="onChange(option)"
      class="w-5 h-5"
    />
    <label class="ml-2.5 text-gray-lp-300 mr-3"> {{ labels[index] }} </label>
  </div>
</template>
<script lang="ts">
import { Vue, prop } from "vue-class-component";

class Props {
  name = prop<string>({
    default: "option",
    type: String
  });
  options = prop<Array<string>>({
    default: [],
    type: Array
  });
  labels = prop<Array<string>>({
    default: [],
    type: Array
  });
  modelValue = prop<string>({
    default: ""
  });
  customClass = prop<string>({
    default: "",
    type: String
  });
  labelClass = prop<string>({
    default: "",
    type: String
  });
}
export default class LpRadion extends Vue.with(Props) {
  onChange(value: string) {
    this.$emit("update:modelValue", value);
    this.$emit("onClick");
  }
}
</script>
<style scoped>
input[type="radio"] {
  accent-color: #B82025;
}
</style>
