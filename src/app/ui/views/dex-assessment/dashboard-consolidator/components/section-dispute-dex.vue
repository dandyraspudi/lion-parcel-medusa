<template>
  <SectionTotalTicket
    title="DEX Sanggah"
    type="console-dispute"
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
export default class SectionDisputeDex extends Vue {}
</script>
