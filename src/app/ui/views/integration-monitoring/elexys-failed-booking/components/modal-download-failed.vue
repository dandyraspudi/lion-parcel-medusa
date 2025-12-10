<template>
  <Dialog
    :modelValue="true"
    :persistent="true"
    title="Download Data"
    class="modal-download-failed"
    @update:modelValue="onClose"
  >
    <div class="relative edit-body overflow-y-auto pt-1">
      <p class="text-12px text-gray-lp-500 mb-6 mr-1">
        Pilih rentang waktu No. STT Elexys yang gagal melakukan booking.
      </p>
      <data-wrapper label="Rentang waktu">
        <div
          v-for="(option, index) of dateRangeOptions"
          :key="option.value"
          class="p-field-radiobutton gap-x-3 flex flex-row relative"
          :class="`${index == 0 ? 'mt-4' : 'mt-3'}`"
        >
          <RadioButton
            :id="option.value"
            :name="option.name"
            :value="option.value"
            v-model="dateRadioValue"
          />
          <label :for="option.value" class="cursor-pointer">{{
            option.name
          }}</label>
        </div>
      </data-wrapper>
      <div class="flex flex-row justify-end pt-12">
        <button-fill
          @click="onDownload"
          title="Download"
          class="bg-red-lp-300"
          style="width:135px;"
        />
      </div>
    </div>
  </Dialog>
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import RadioButton from "primevue/radiobutton";
import { IntegrationMonitoringController } from "@/app/ui/controllers/IntegrationMonitoringController";
import { pastDateFromToday } from "@/app/infrastructures/misc/Utils";
import { RequestDownloadElexysFailedBooking } from "@/domain/entities/IntegrationMonitoring";

@Options({
  components: {
    RadioButton
  },
  emits: ["download"]
})
export default class ModalFormApproval extends Vue {
  // radio options
  dateRangeOptions = [
    { name: "Hari ini", value: "today" },
    { name: "3 hari terakhir", value: "last_three_days" },
    { name: "5 hari terakhir", value: "last_five_days" },
    { name: "7 hari terakhir", value: "last_seven_days" }
  ];
  dateRadioValue = this.dateRangeOptions[0].value; // default

  // mapping value radio to date
  get dateRange() {
    const today = new Date().toLocaleDateString("fr-CA");
    if (this.dateRadioValue === "last_three_days") {
      return new RequestDownloadElexysFailedBooking({
        firstFailedStart: pastDateFromToday(2),
        firstFailedEnd: today
      });
    }
    if (this.dateRadioValue === "last_five_days") {
      return new RequestDownloadElexysFailedBooking({
        firstFailedStart: pastDateFromToday(4),
        firstFailedEnd: today
      });
    }
    if (this.dateRadioValue === "last_seven_days") {
      return new RequestDownloadElexysFailedBooking({
        firstFailedStart: pastDateFromToday(6),
        firstFailedEnd: today
      });
    }
    // default hari ini
    return new RequestDownloadElexysFailedBooking({
      firstFailedStart: today,
      firstFailedEnd: today
    });
  }

  onDownload() {
    this.$emit("download", this.dateRange);
  }

  onClose() {
    IntegrationMonitoringController.setOpenModalFailedBooking(false);
  }
}
</script>
<style scoped>
.modal-download-failed > ::v-deep(div) {
  height: auto !important;
}
.modal-download-failed > ::v-deep(div > div:last-child) {
  height: auto !important;
}
.modal-download-failed ::v-deep(.p-radiobutton .p-radiobutton-box.p-highlight) {
  border-color: #B82025;
  background: #fff;
}
.modal-download-failed
  ::v-deep(.p-radiobutton
    .p-radiobutton-box:not(.p-disabled):not(.p-highlight):hover) {
  border-color: #B82025;
}
.modal-download-failed
  ::v-deep(.p-radiobutton-box.p-highlight .p-radiobutton-icon) {
  background: #B82025;
}
.modal-download-failed
  ::v-deep(.p-radiobutton .p-radiobutton-box:not(.p-disabled).p-focus) {
  box-shadow: 0 0 0 0.2rem rgba(0, 0, 0, 0);
}
</style>
