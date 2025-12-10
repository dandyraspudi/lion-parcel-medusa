<template>
  <div
    :class="
      `bg-gray-lp-200 p-4 items-start flex flex-row rounded text-gray-lp-800 text-12px xxl:text-14px space-x-2`
    "
  >
    <img :src="require(`@/app/ui/assets/svg/info-red.svg`)" alt="info" />
    <div>
      STT dengan layanan {{ type === "cod" ? "Cash on Delivery" : "Delivery Fee On Delivery" }} tidak dapat mengubah kecamatan, kota
      tujuan
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, prop } from "vue-class-component";

class Props {
  type = prop<string>({
    type: String,
    default: "cod"
  });
}
export default class WarningSttCod extends Vue.with(Props) {}
</script>
