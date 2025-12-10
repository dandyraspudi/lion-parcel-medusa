<template>
  <div class="font-montserrat absolute bottom-0 left-0 mb-2 text-center w-full">
    <span class="text-12px xxl:text-14px text-gray-lp-500"
      >@ {{ new Date().getFullYear() }} All Rights Reserved - Lion Parcel</span
    >
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";

@Options({ name: "Footer" })
export default class extends Vue {}
</script>
