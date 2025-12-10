<template>
  <div class="py-6 inline-flex justify-center">
    <slot>
      <img
        class="h-32 w-32"
        alt="payment_image"
        :src="require(`@/app/ui/assets/svg/payment/${image}.svg`)"
      />
    </slot>
  </div>
</template>

<script lang="ts">
import { Vue, prop } from "vue-class-component";

class Props {
  image = prop<string>({
    default: "",
    type: String
  });
}
export default class DialogPaymentLayoutImage extends Vue.with(Props) {}
</script>
