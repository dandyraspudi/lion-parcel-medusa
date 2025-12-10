<template>
    <TimeRangePicker
      ref="pusat-resolusi-report-time-range-picker"
      class="download-reports-calendar"
      :startDate="form.startDate"
      :endDate="form.endDate"
      @select="setDateRange"
      :default="$t('custom')"
      isSetMaxDate
      :customTotalMaxDate="90"
      :maxDate="new Date()"
      :minDate="new Date(new Date(new Date().setDate(new Date().getDate() - 90)))"
      :showOptions="
        `${$t('custom')}, ${$t('7 hari terakhir')}, ${$t(
          '14 hari terakhir'
        )}, ${$t('30 hari terakhir')}, ${$t('3 bulan terakhir')}`
      "
      :advanceStyle="{
        width: '550px',
        fontSize: 'text-sm',
        fontWeight: 'font-medium'
      }"
      isConvertName
      labelCustom="Rentang tanggal"
      isResetOnChangeOption
      :leftPosition="false"
    >
      <template #trigger>
         <LpButton
          id="download-laporan-button"
          title="Download Laporan"
          outline
          fontWeight="semibold"
          textColor="red-lp-200"
          iconV2
          iconLeft="download-new"
          iconColor="red-lp-200"
        />
      </template>

      <template #footer>
        <div
          class="flex gap-x-4 w-full justify-center py-4 border-l border-gray-lp-400"
        >
          <LpButton
            outline
            title="Atur ulang"
            textColor="red-lp-100"
            iconColor="red-lp-100"
            @click="onReset"
          />

          <LpButton
            title="Download data"
            textColor="white"
            @click="onDownload"
            :disabled="!form.startDate || !form.endDate"
          />
        </div>
      </template>
    </TimeRangePicker>
</template>

<script lang="ts">
import { Vue } from "vue-class-component";
import { formatDateNormal } from '@/app/infrastructures/misc/Utils';
import { PusatResolusiV2Controller } from "@/app/ui/controllers/PusatResolusiV2Controller";
import { DownloadLaporanRequest } from "@/data/payload/api/PusatResolusiV2ApiRequest";
import { ApiRequestList } from "@/domain/entities/MainApp";

export default class extends Vue {
  form = new DownloadLaporanRequest();
  setDateRange([startDate, endDate]: string[]) {
    this.form = new DownloadLaporanRequest({
      startDate,
      endDate
    });
  }

  onReset() {
    this.form = new DownloadLaporanRequest();

    const ref: any = this.$refs?.["pusat-resolusi-report-time-range-picker"];
    ref?.onSelectOption?.(ref?.options[1]);
    ref?.reset?.();
  }

  async onDownload() {
    try {
      const ref: any = this.$refs?.["pusat-resolusi-report-time-range-picker"];
      ref?.onClick?.();

      if (this.form.startDate && this.form.endDate) {
        await PusatResolusiV2Controller.requestDownloadLaporan(
          new DownloadLaporanRequest({
            startDate: formatDateNormal(this.form.startDate, "YYYY-MM-DD"),
            endDate: formatDateNormal(this.form.endDate, "YYYY-MM-DD"),
          })
        );
        PusatResolusiV2Controller.getBulkDownload(new ApiRequestList());
        PusatResolusiV2Controller.openWidgetDownload();
      }
    } catch (error) {
      console.log("🚀 ~ extends ~ onDownload ~ error:", error);
    }
  }
}
</script>
<style scoped>
.download-reports-calendar ::v-deep(.vc-container) {
  border-color: theme('colors.gray-lp.400') !important;
  border-radius: 0 !important;
}
.download-reports-calendar ::v-deep(.vc-title) {
  font-weight: medium !important;
  font-size: small !important;
}
.download-reports-calendar ::v-deep(.vc-day-content) {
  width: 40px;
  height: 40px;
  font-weight: unset !important;
  font-size: small !important;
}
.download-reports-calendar ::v-deep(.vc-day-content:focus) {
  background-color: theme('colors.red-lp.100') !important;
}
.download-reports-calendar ::v-deep(.vc-highlight) {
  width: 40px;
  height: 40px;
  background-color: theme('colors.red-lp.100') !important;
}
.download-reports-calendar ::v-deep(.vc-highlight.vc-highlight-base-middle) {
  width: 100%;
  background-color: theme('colors.red-lp.50') !important;
}
.download-reports-calendar ::v-deep(.vc-highlight.vc-highlight-base-start) {
  width: 100%;
  background-color: theme('colors.red-lp.50') !important;
}
.download-reports-calendar ::v-deep(.vc-highlight.vc-highlight-base-end) {
  width: 100%;
  background-color: theme('colors.red-lp.50') !important;
}
.download-reports-calendar ::v-deep(.vc-dot) {
  margin-top: -25px !important;
  background-color: theme('colors.green-lp.400') !important;
}
::v-deep .line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  text-overflow: ellipsis;
}
::v-deep .line-clamp-1 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  text-overflow: ellipsis;
}
</style>
