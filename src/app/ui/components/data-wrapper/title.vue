<template>
  <div :class="`text-${fontSize}px ${fontColor} font-${bold}`">
    {{ label }}
    <span v-if="required" class="text-red-lp-300 font-normal pl-1">*</span>
    <span class="text-gray-lp-500 font-normal">{{ hint }}</span>
  </div>
</template>

<script lang="ts">
import { prop, Vue } from "vue-class-component";

class Props {
  label = prop<string>({
    default: "",
    type: String
  });
  bold = prop<string>({
    default: "semibold",
    type: String
  });
  fontSize = prop<number>({
    default: 16,
    type: Number
  });
  hint = prop<string>({
    default: "",
    type: String
  });
  required = prop<boolean>({
    default: false,
    type: Boolean
  });
  fontColor = prop<string>({
    default: 'text-black-lp-300',
    type: String
  })
}
export default class Title extends Vue.with(Props) {}
</script>
