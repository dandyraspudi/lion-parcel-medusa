<template>
  <div
    class="
      text-center text-gray-lp-300
      xxl:text-16px
      px-10
      mb-5
    "
  >
    <p class="font-bold text-red-lp-100">
      Link Anda berlaku sampai {{ expiredDate }}
    </p>
    <p class="mt-4">Silahkan hubungi admin untuk mengaktifkan kembali</p>
  </div>
</template>
<script lang="ts">
import { Vue, prop } from "vue-class-component";
import dateToDateString from "@/app/infrastructures/misc/common-library/DateToDateString";

class Props {
  expiredAt = prop<string>({
    default: "",
    type: String
  });
}

export default class Inactive extends Vue.with(Props) {
  get expiredDate() {
    return dateToDateString(this.expiredAt);
  }
}
</script>
