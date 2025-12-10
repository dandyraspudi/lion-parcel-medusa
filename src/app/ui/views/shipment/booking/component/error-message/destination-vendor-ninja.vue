<template>
  <div
    :class="
      `${
        isValid ? 'bg-gray-lp-200 p-4 items-start' : 'item'
      } flex flex-row rounded text-gray-lp-800 text-12px xxl:text-14px space-x-2`
    "
  >
    <img
      :src="
        require(`@/app/ui/assets/svg/${
          isValid ? 'info-red' : 'exclamation-triangle'
        }.svg`)
      "
      alt=""
    />
    <div v-if="!isValid" class="text-red-lp-100 text-12px">
      Tidak bisa ganti ke Area vendor {{ type }} (Ninja)
    </div>
    <div v-else>
      Untuk tujuan yang dipilih maksimal 1 koli
    </div>
  </div>
</template>

<script lang="ts">
import { prop, Vue } from "vue-class-component";

class Props {
  type = prop<string>({
    type: String,
    default: ""
  });
  isValid = prop<boolean>({
    type: Boolean,
    default: false
  });
}

export default class DestinationVendorNinja extends Vue.with(Props) {}
</script>
