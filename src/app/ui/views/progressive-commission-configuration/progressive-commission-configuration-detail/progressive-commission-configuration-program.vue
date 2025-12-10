<template>
  <div class="space-y-6">
    <div class="flex gap-x-6">
      <DataWrapper
        class="w-full"
        label="ID Program"
        :value="detailData.programId"
      />
    </div>
    <div class="flex gap-x-6">
      <DataWrapper class="w-6/12" label="Tanggal Mulai" :value="startDate" />
      <DataWrapper class="w-6/12" label="Tanggal Berakhir" :value="endDate" />
    </div>
    <div class="flex gap-x-6">
      <DataWrapper
        class="w-full"
        label="Berlaku Untuk"
        :value="detailData.programApplied"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import {
  formatDate,
  formatDateWithoutTime
} from "@/app/infrastructures/misc/Utils";

class Props {
  detailData = prop<any>({
    default: {},
    type: Object
  });
}

@Options({
  components: {
    Title
  }
})
export default class ProgressiveCommissionConfigurationProgram extends Vue.with(
  Props
) {
  formatDate(date: string) {
    return formatDate(date);
  }

  get startDate() {
    return `${formatDateWithoutTime(this.detailData.startDate, false)}`;
  }

  get endDate() {
    return `${formatDateWithoutTime(this.detailData.endDate, false)}`;
  }
}
</script>
