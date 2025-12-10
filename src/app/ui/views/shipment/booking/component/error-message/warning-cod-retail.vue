<template>
  <div
    class="border border-dashed bg-yellow-lp-400 rounded-md py-2 px-4 flex items-center gap-x-4"
    style="border-color: #FAB713; background-image: linear-gradient(180deg, #FEFAE8, white);"
  >
    <img
      :src="require(`@/app/ui/assets/svg/information.svg`)"
      alt="info"
    />
    <div class="text-12px font-normal">
      <p class="text-14px font-semibold">
        Informasi Penting {{ type === "cod" ? "COD" : "DFOD" }} {{ booking === "retail" ? "Retail" : "CA" }}!
      </p>
      <p v-if="type === 'cod'">
        POS tidak perlu menagih biaya pengiriman ke Pengirim
      </p>
      <p v-else>
        POS tidak perlu menagih asuransi biaya pengiriman ke Pengirim hanya menagih biaya Asuransi Basic jika ditambahkan
      </p>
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
  booking = prop<string>({
    type: String,
    default: ""
  });
}

export default class WarningCodRetail extends Vue.with(Props) {}
</script>
