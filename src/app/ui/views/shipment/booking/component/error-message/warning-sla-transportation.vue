<template>
  <div
    class="border border-dashed bg-yellow-lp-400 rounded-md py-2 px-4 flex items-center gap-x-4"
    style="border-color: #FAB713; background-image: linear-gradient(180deg, #FEFAE8, white);"
  >
    <img
      :src="require(`@/app/ui/assets/svg/hourglass-illustration.svg`)"
      alt="info"
    />
    <div class="text-12px font-normal">
      <p class="text-14px font-semibold">
        Mohon sampaikan informasi ini ke customer
      </p>
      <p>
        Paket akan dikirim dengan armada {{ translatedCargoType }} & estimasi
        paket sampai tujuan {{ slaMin }} - {{ slaMax }} hari
      </p>
    </div>
  </div>
</template>

<script lang="ts">
import { prop, Vue } from "vue-class-component";
import { cargoTypeData } from "@/app/ui/views/cargo/modules/cargo-module";

class Props {
  slaMin = prop<number>({
    type: Number,
    default: 0
  });
  slaMax = prop<number>({
    type: Number,
    default: 0
  });
  transport = prop<string>({
    type: String,
    default: ""
  });
}

export default class WarningSlaTransportation extends Vue.with(Props) {
  get translatedCargoType() {
    return cargoTypeData(this.transport.toLowerCase()).label;
  }
}
</script>
