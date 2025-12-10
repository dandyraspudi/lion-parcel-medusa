<template>
  <SectionTotalTicket
    title="STT DEX"
    type="console-stt-dex"
    :showSubData="false"
    leftClass="w-full mr-1"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import SectionTotalTicket from "@/app/ui/views/dex-assessment/dashboard/components/section-total-ticket.vue";
@Options({
  components: {
    SectionTotalTicket
  }
})
export default class SectionSttDex extends Vue {}
</script>
