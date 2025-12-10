<template>
  <TableExpand title="Kurir DEX" />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import TableExpand from "./table-expand-console.vue";

@Options({
  components: {
    TableExpand
  }
})
export default class SectionCourierDex extends Vue {}
</script>
