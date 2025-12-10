<template>
  <div v-if="show" class="text-sm text-black-lp-300">
    This site is protected by reCAPTCHA and the Google
    <a
      href="https://policies.google.com/privacy"
      target="_blank"
      class="text-blue-lp-800"
    >
      Privacy Policy
    </a>
    and
    <a
      href="https://policies.google.com/terms"
      target="_blank"
      class="text-blue-lp-800"
    >
      Term of Service
    </a>
    apply.
  </div>
</template>

<script lang="ts">
import { prop, Vue } from "vue-class-component";

class Props {
  show = prop<boolean>({
    default: false
  });
}
export default class OtpDisclaimer extends Vue.with(Props) {}
</script>

<style scoped></style>
