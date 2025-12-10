<template>
  <div class="space-y-6 mb-10">
    <Title class="px-4" label="Berkas Lampiran" />
    <div class="flex flex-wrap flex-col gap-y-8 px-4">
      <DataWrapper label="Berkas Lampiran Asli" class="w-full">
        <div class="flex items-center w-full">
          <img
            class="ml-2"
            src="@/app/ui/assets/svg/attachment.svg"
            alt="attachment"
          />
          <div class="ml-2 whitespace-no-wrap">
            {{ successFile }}
          </div>
          <lp-button
            @click="download(detailData.successFile, successFile)"
            text-color="red-lp-300"
            flat
            small
            icon="download"
          />
        </div>
      </DataWrapper>
      <DataWrapper
        v-if="detailData.commissionStatus !== 'success'"
        label="Berkas Lampiran Gagal"
        class="border-dotted border-2 mb-8 border-red-lp-300 w-400px"
      >
        <div class="flex items-center">
          <img
            class="ml-2"
            src="@/app/ui/assets/svg/attachment.svg"
            alt="attachment"
          />
          <div class="ml-2 whitespace-no-wrap">
            {{ failedFile }}
          </div>
          <lp-button
            @click="download(detailData.failedFile, failedFile)"
            text-color="red-lp-300"
            flat
            small
            icon="download"
          />
        </div>
      </DataWrapper>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { BulkBookingCommissionController } from "@/app/ui/controllers/BulkBookingCommissionController";
import { downloadFile } from "@/app/infrastructures/misc/Utils";

@Options({
  components: {
    Title
  }
})
export default class DetailBookingRulesDownloadedFiles extends Vue {
  get detailData() {
    return BulkBookingCommissionController.bulkBookingCommissionDetail;
  }

  // download file
  download(url: string, fileName: string) {
    const newFileName = fileName
      .split(".")
      .slice(0, -1)
      .join(".");
    downloadFile(url, newFileName, ".csv");
  }

  get successFile() {
    const findIndex = this.detailData.successFileName.indexOf("files");
    return this.detailData.successFileName.charAt(findIndex + 7) === "/"
      ? this.detailData.successFileName.slice(
          findIndex + 49,
          this.detailData.successFileName.length
        )
      : "";
  }

  get failedFile() {
    const findIndex = this.detailData.failedFileName.indexOf("files");
    return this.detailData.failedFileName.charAt(findIndex + 7) === "/"
      ? this.detailData.failedFileName.slice(
          findIndex + 49,
          this.detailData.failedFileName.length
        )
      : "";
  }
}
</script>
