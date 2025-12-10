<template>
  <Card class="p-4 flex flex-col gap-y-5">
    <DataWrapper
      fontSize="16"
      class="w-full"
      label="Catatan dari CS"
      :value="data.daRemarksL2"
    />

    <div
      v-if="data.daNeedToRTS"
      class="rounded-full text-14px capitalized font-semibold px-2 py-0 max-w-max"
      style="color: #786b59; background: #fdf3e7"
    >
      Proses RTS
    </div>
    <hr />
    <DataWrapper
      fontSize="16"
      class="w-full"
      label="Catatan Tolak Sanggah dari CS"
      :value="data.daRemarksL2Dispute"
    />
  </Card>
</template>
<script lang="ts">
import { DexAssessmentData } from "@/domain/entities/DexAssessment";
import { Options, prop, Vue } from "vue-class-component";

class Props {
  data = prop<any>({
    default: new DexAssessmentData(),
  });
}
@Options({
  components: {},
})
export default class NotesInformationSection extends Vue.with(Props) {}
</script>
