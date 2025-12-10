<template>
  <div>
    <!-- title -->
    <div class="font-medium text-16px">
      {{ title }}
    </div>
    <!-- description -->
    <div class="text-14px text-gray-lp-500 mt-2">
      {{ description }}
    </div>

    <!-- field action download -->
    <div class="flex flex-col gap-y-4 mt-3">
      <div v-for="(item, idx) in dataComponent" :key="idx">
        <div
          v-if="item.permission"
          class="flex flex-row gap-2 justify-between items-center bg-gray px-4 border rounded-md background-gray"
          style="height: 52px;"
        >
          <div class="flex flex-row gap-2 items-center">
            <img
              src="@/app/ui/assets/svg/icon-excel.svg"
              class="w-5"
              alt="icon excel"
            />
            <div class="font-medium text-sm">
              {{ item.title }}
            </div>
          </div>
          <ButtonOutline
            v-if="item.isButton"
            @click="() => onDownloadDocument(item.url, item.title)"
            iconLeft="ics_o_download"
            title="Download"
            custom="p-2"
            :id="item.id"
          />
          <Icons
            v-else
            name="chevron-right-thin"
            class="w-2 text-black cursor-pointer"
            @click="() => onDownloadCsv(item.title, item.type)"
            :id="item.id"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { prop, Vue } from "vue-class-component";
import { downloadFile } from "@/app/infrastructures/misc/Utils";
import { DownloadTemplateData } from "@/domain/entities/BulkBooking";
import { BulkDownloadController } from "@/app/ui/controllers/BulkDownloadController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { downloadCsvFromCsvContent } from "@/app/infrastructures/misc/Utils";

class Props {
  title = prop<string>({
    default: ""
  });
  description = prop<string>({
    default: ""
  });
  dataComponent = prop<Array<DownloadTemplateData>>({
    default: []
  });
}

export default class DownloadTemplate extends Vue.with(Props) {
  onDownloadDocument(url: string, title: string) {
    downloadFile(url, title, `.xlsx`);
  }

  errorExport = false;
  async onDownloadCsv(title: string, type: string) {
    MainAppController.showLoading();

    const TIMEOUT_MS = 120000;
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Request timed out")), TIMEOUT_MS)
    );

    let resp: any = {
      success: false,
      data: ""
    };

    try {
      resp = await Promise.race([
        BulkDownloadController.getExistingData({
          service: "horde/v2",
          type: type
        }),
        timeoutPromise
      ]);

      this.errorExport = !resp.success;
      if (resp.success) {
        downloadCsvFromCsvContent({
          fileName: `${title}.csv`,
          csvContent: resp.data
        });
      }
    } catch (error) {
      console.error("Download CSV failed:", error);
      resp.success = false;
    }

    MainAppController.closeLoading();
  }
}
</script>

<style scoped>
.background-gray {
  background-color: rgba(245, 245, 245, 1);
}
</style>
