<template>
  <div class="text-black-lp-300 px-5 py-1 justify-center whitespace-pre-line">
    {{ content }}
  </div>
</template>

<script lang="ts">
import { Vue, prop, Options } from "vue-class-component";

class Props {
  content = prop<string>({
    type: String,
    default: ""
  });
}

@Options({})
export default class TermCondition extends Vue.with(Props) {}
</script>

<style scoped></style>
