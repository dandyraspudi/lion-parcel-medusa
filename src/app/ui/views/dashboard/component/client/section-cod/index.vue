<template>
  <div>
    <Title label="COD" />
    <div class="flex gap-x-4 flex-row flex-nowrap mt-4">
      <cod-vs-non-cod-card class="w-4/12" />
      <cod-value-card class="w-6/12" />
      <cod-cancel-value-card class="w-2/12" />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import CodVsNonCodCard from "@/app/ui/views/dashboard/component/client/section-cod/cod-vs-non-cod-card.vue";
import CodValueCard from "@/app/ui/views/dashboard/component/client/section-cod/cod-value-card.vue";
import CodCancelValueCard from "@/app/ui/views/dashboard/component/client/section-cod/cod-cancel-value-card.vue";

@Options({
  components: {
    CodCancelValueCard,
    CodValueCard,
    CodVsNonCodCard
  }
})
export default class SectionCodDashboard extends Vue {}
</script>
