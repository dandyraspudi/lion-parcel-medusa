<template>
  <img
    v-if="isUnderpaid"
    src="@/app/ui/assets/svg/sti-reverse-scan/icon-scan-failed-underpaid.svg"
    alt="icon-scan-failed"
    width="388"
    height="140"
  />
  <img
    v-else
    src="@/app/ui/assets/svg/sti-reverse-scan/icon-scan-failed.svg"
    alt="icon-scan-failed"
    width="388"
    height="140"
  />
</template>
<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";

class Props {
  isUnderpaid = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({})
export default class InvalidIcon extends Vue.with(Props) {}
</script>
