<template>
  <DetailLayout
    :onBack="goBack"
    scrollSidebar
    custom-class="px-0 pb-6"
    title="Edit Konfigurasi"
    v-model:leave-page-confirmation="leavePageConfirmation"
    :loading="apiDetailData.loading"
    @leave-page="onLeavePage"
    :error="!!apiDetailData.errorType"
    :errorType="apiDetailData.errorType"
    :onTryAgain="fetchDetail"
  >
    <template #top-right>
      <div class="inline-flex" v-if="!apiDetailData.errorType">
        <lp-button
          text-color="white"
          customClass="w-full py-2.5"
          title="Simpan"
          @click="onSubmit"
          :disabled="!isFormValid"
        />
      </div>
    </template>
    <template #data>
      <Title label="Detail Informasi Konfigurasi" />
      <div class="grid grid-cols-4 gap-x-6 w-9/12 gap-y-6">
        <DataWrapper class="col-span-2" label="ID Konfigurasi" asterisk>
          <lp-input
            v-model="detailData.data.dfdcId"
            placeholder="ID Konfigurasi"
            disabled
            disableBackground
          />
        </DataWrapper>
        <DataWrapper class="col-span-2" label="Nama Konfigurasi" asterisk>
          <lp-input
            v-model="detailData.data.dfdcName"
            placeholder="Nama Konfigurasi"
            disabled
            disableBackground
          />
        </DataWrapper>
        <DataWrapper class="col-span-4" label="Deskripsi Konfigurasi" asterisk>
          <lp-input
            v-model="detailData.data.dfdcDescription"
            placeholder="Ketik Deskripsi Konfigurasi"
          />
        </DataWrapper>
        <DataWrapper
          v-if="!sourceDex"
          class="col-span-2"
          label="Kode Alasan"
          asterisk
        >
          <lp-input
            v-model="detailData.data.dfdcReasonCode"
            placeholder="Kode Alasan"
            disabled
            disableBackground
          />
        </DataWrapper>
        <DataWrapper
          v-if="!sourceDex"
          class="col-span-2"
          label="Kategori Alasan"
          asterisk
        >
          <lp-input
            v-model="detailData.data.dfdcReasonCategory"
            placeholder="Kategori Alasan"
            disabled
            disableBackground
          />
        </DataWrapper>
      </div>
      <Title label="Parameter" />
      <div
        v-if="detailData.data.dfdcType === 'reason_closed_address'"
        class="grid grid-cols-4 gap-x-6 w-9/12 gap-y-6"
      >
        <DataWrapper class="col-span-2" label="Tipe Alamat" asterisk>
          <lp-input
            v-model="detailData.data.dfdcTypeAddress"
            placeholder="Tipe Alamat"
            disabled
            disableBackground
          />
        </DataWrapper>
        <div class="col-span-2" />
        <DataWrapper class="col-span-2" label="Jam Dimulai" asterisk>
          <Datepicker
            v-model="detailData.data.dfdcOfficeStartTime"
            :showDatePicker="false"
            showTimePicker
            customClass="w-full mt-2"
            manualInput
            :showChevron="false"
            placeholder="00:00"
            :key="detailData.data.dfdcOfficeStartTime"
            :isError="false"
            :setDefaultDate="true"
          />
        </DataWrapper>
        <DataWrapper class="col-span-2" label="Jam Berakhir" asterisk>
          <Datepicker
            class="w-full mt-2"
            v-model="detailData.data.dfdcOfficeEndTime"
            :showDatePicker="false"
            showTimePicker
            manualInput
            :showChevron="false"
            placeholder="00:00"
            :key="detailData.data.dfdcOfficeEndTime"
            :isError="false"
            :setDefaultDate="true"
          />
        </DataWrapper>
        <DataWrapper
          class="col-span-2"
          label="Kecualikan Akhir Pekan & Hari Libur"
        >
          <CheckboxV2
            :label="
              detailData.data.dfdcOfficeExcludeWeekendHoliday ? 'Ya' : 'Tidak'
            "
            class="mt-2 mb-2 ml-2"
            :textSize="14"
            :value="detailData.data.dfdcOfficeExcludeWeekendHoliday"
            :disabled="false"
            @update:value="value => onUpdateCheckBox(value, 'office')"
          />
        </DataWrapper>
      </div>
      <div
        v-if="detailData.data.dfdcType === 'reason_closed_address'"
        class="py-1 mr-2"
      >
        <hr />
      </div>
      <div class="grid grid-cols-4 gap-x-6 w-9/12 gap-y-6 pb-4">
        <DataWrapper
          v-if="detailData.data.dfdcType === 'reason_closed_address'"
          class="col-span-2"
          label="Tipe Alamat"
          asterisk
        >
          <lp-input
            v-model="detailData.data.dfdcTypeSecondAddress"
            placeholder="Tipe Alamat"
            disabled
            disableBackground
          />
        </DataWrapper>
        <div
          v-if="detailData.data.dfdcType === 'reason_closed_address'"
          class="col-span-2"
        />
        <DataWrapper
          v-if="!sourceDex"
          class="col-span-2"
          label="Jam Dimulai"
          asterisk
        >
          <Datepicker
            v-model="detailData.data.dfdcParamStartTime"
            :showDatePicker="false"
            showTimePicker
            customClass="w-full mt-2"
            manualInput
            :showChevron="false"
            placeholder="00:00"
            :key="detailData.data.dfdcParamStartTime"
            :isError="false"
            :setDefaultDate="true"
          />
        </DataWrapper>
        <DataWrapper
          v-if="!sourceDex"
          class="col-span-2"
          label="Jam Berakhir"
          asterisk
        >
          <Datepicker
            class="w-full mt-2"
            v-model="detailData.data.dfdcParamEndTime"
            :showDatePicker="false"
            showTimePicker
            manualInput
            :showChevron="false"
            placeholder="00:00"
            :key="detailData.data.dfdcParamEndTime"
            :isError="false"
            :setDefaultDate="true"
          />
        </DataWrapper>
        <DataWrapper
          v-if="!sourceDex"
          class="col-span-2"
          label="Kecualikan Akhir Pekan & Hari Libur"
        >
          <CheckboxV2
            :label="
              detailData.data.dfdcParamExcludeWeekendHoliday ? 'Ya' : 'Tidak'
            "
            class="mt-2 mb-2 ml-1"
            :textSize="14"
            :value="detailData.data.dfdcParamExcludeWeekendHoliday"
            :disabled="false"
            @update:value="value => onUpdateCheckBox(value, 'house')"
          />
        </DataWrapper>
        <div v-if="!sourceDex" class="col-span-2" />
        <DataWrapper v-if="sourceDex" class="col-span-2" label="Genesis">
          <CheckboxV2
            :label="detailData.data.dfdcGenesis ? 'Ya' : 'Tidak'"
            class="mt-2 mb-2 ml-2"
            :textSize="14"
            :value="detailData.data.dfdcGenesis"
            :disabled="false"
            @update:value="value => onUpdateCheckBox(value, 'genesis')"
          />
        </DataWrapper>
        <DataWrapper v-if="sourceDex" class="col-span-2" label="Driver Apps">
          <CheckboxV2
            :label="detailData.data.dfdcDriverApp ? 'Ya' : 'Tidak'"
            class="mt-2 mb-2 ml-2"
            :textSize="14"
            :value="detailData.data.dfdcDriverApp"
            :disabled="false"
            @update:value="value => onUpdateCheckBox(value, 'driver')"
          />
        </DataWrapper>
        <DataWrapper
          class="col-span-2"
          label="Status Konfigurasi Automasi Indikasi DEX Palsu"
        >
          <div class="text-gray-lp-500 mb-6 mt-1">
            Anda bisa mengaktifkan status ini kapan saja
          </div>
          <Toggle
            :onChange="onUpdateStatus"
            v-model="isActive"
            textActive="Aktif"
            textInactive="Tidak Aktif"
          >
          </Toggle>
        </DataWrapper>
      </div>
    </template>

    <template #sub-data>
      <DataWrapper label="Status">
        <ChipsV2 :label="detailData.data.dfdcStatus" />
      </DataWrapper>
      <DataWrapper
        label="Tanggal Dibuat"
        :value="detailData.data.formatCreatedAt"
        :caption="detailData.data.dfdcCreatedBy"
      />
      <DataWrapper
        label="Tanggal Diperbarui"
        :value="detailData.data.formatUpdatedAt"
        :caption="detailData.data.dfdcUpdatedBy"
      />
      <LpButton
        v-show="isEditAble"
        title="Ubah"
        customClass="w-1/2"
        @click="goToEdit"
        outline
        textColor="red-lp-100"
      />
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import formatTimeHoursMinutes from "@/app/infrastructures/misc/common-library/FormatTimeHoursMinutes";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { formatTimeNumber } from "@/app/infrastructures/misc/Utils";
import { ConfigFakeDexIndicationController } from "@/app/ui/controllers/ConfigFakeDexIndicationController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import { EditConfigFakeDexIndicationRequest } from "@/data/payload/api/ConfigFakeDexIndicationRequest";
import { ApiStateData } from "@/domain/entities/Api";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { Options, Vue } from "vue-class-component";

@Options({
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (this.answerLeavingPage) {
      next();
    } else {
      this.leavePageConfirmation = true;
      this.nextPath = to.path;
      next(false);
    }
  },
  components: {
    DetailLayout
  }
})
export default class EditConfigFakeIndicationDex extends Vue {
  mounted() {
    this.fetchDetail();
  }

  get id() {
    return this.$route.params.id;
  }

  get sourceDex() {
    return this.detailData.data.dfdcType === "source_dex";
  }

  apiDetailData = new ApiStateData();
  detailData = new ResponsePayloadV2();
  isActive = false;

  async fetchDetail() {
    try {
      this.apiDetailData.loading = true;
      this.detailData = await ConfigFakeDexIndicationController.getDetail(
        this.id
      );
      this.detailData.data.dfdcOfficeStartTime = this.formatTime(
        this.detailData.data.dfdcOfficeStartTime
      );
      this.detailData.data.dfdcOfficeEndTime = this.formatTime(
        this.detailData.data.dfdcOfficeEndTime
      );
      this.detailData.data.dfdcParamStartTime = this.formatTime(
        this.detailData.data.dfdcParamStartTime
      );
      this.detailData.data.dfdcParamEndTime = this.formatTime(
        this.detailData.data.dfdcParamEndTime
      );
      this.detailData.data.dfdcReasonCategory = this.detailData.data.dfdcReasonCategory.toLowerCase();
      this.isActive =
        this.detailData.data.dfdcStatus?.toLowerCase() === "active"
          ? true
          : false;
      this.apiDetailData.errorType = "";
    } catch (error) {
      this.apiDetailData.errorType =
        parsingErrorResponse(error).type === "internet-error"
          ? "internet"
          : parsingErrorResponse(error).type;
    } finally {
      this.apiDetailData.loading = false;
    }
  }

  formatTime(time: string) {
    const timeData = time.split(":");
    return new Date(
      new Date().setHours(+timeData[0], +timeData[1], 0, 0)
    ).toString();
  }

  formatTimeNumber(value: string) {
    return formatTimeNumber(value)
      .toString()
      .slice(0, -3);
  }

  goBack() {
    this.$router.back();
  }

  get isFormValid() {
    const closedAddress =
      this.detailData.data.dfdcOfficeStartTime &&
      this.detailData.data.dfdcOfficeEndTime &&
      this.detailData.data.dfdcParamStartTime &&
      this.detailData.data.dfdcParamEndTime;
    const outsideOpsHour =
      this.detailData.data.dfdcParamStartTime &&
      this.detailData.data.dfdcParamEndTime;
    return (
      this.detailData.data.dfdcDescription &&
      ((this.detailData.data.dfdcType === "reason_closed_address"
        ? closedAddress
        : true) ||
        (this.detailData.data.dfdcType === "reason_courier_outside_ops_hour"
          ? outsideOpsHour
          : true))
    );
  }

  onUpdateCheckBox(value: boolean, type: string) {
    switch (type) {
      case "office":
        this.detailData.data.dfdcOfficeExcludeWeekendHoliday = value;
        break;
      case "house":
        this.detailData.data.dfdcParamExcludeWeekendHoliday = value;
        break;
      case "genesis":
        this.detailData.data.dfdcGenesis = value;
        break;
      case "driver":
        this.detailData.data.dfdcDriverApp = value;
        break;
      default:
        break;
    }
  }

  async onSubmit() {
    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    const payload = new EditConfigFakeDexIndicationRequest({
      dfdcName: this.detailData.data.dfdcName,
      dfdcDescription: this.detailData.data.dfdcDescription,
      dfdcType: this.detailData.data.dfdcType,
      dfdcStatus: this.isActive ? "active" : "inactive",
      dfdcReasonCode: this.detailData.data.dfdcReasonCode,
      dfdcReasonCategory: this.detailData.data.dfdcReasonCategory,
      dfdcParamStartTime: this.formatTimeNumber(
        this.detailData.data.dfdcParamStartTime
      ),
      dfdcParamEndTime: this.formatTimeNumber(
        this.detailData.data.dfdcParamEndTime
      ),
      dfdcParamExcludeWeekendHoliday: this.detailData.data
        .dfdcParamExcludeWeekendHoliday,
      dfdcOfficeStartTime: this.formatTimeNumber(
        this.detailData.data.dfdcOfficeStartTime
      ),
      dfdcOfficeEndTime: this.formatTimeNumber(
        this.detailData.data.dfdcOfficeEndTime
      ),
      dfdcOfficeExcludeWeekendHoliday: this.detailData.data
        .dfdcOfficeExcludeWeekendHoliday,
      dfdcGenesis: this.detailData.data.dfdcGenesis,
      dfdcDriverApp: this.detailData.data.dfdcDriverApp
    });
    try {
      await ConfigFakeDexIndicationController.editConfig({
        payload,
        id: this.id
      });
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          title: "Perubahan Konfigurasi Automasi Indikasi DEX Palsu Berhasil !",
          textSuccess: "OK",
          onSubmit: () => this.onCloseSuccess(),
          image: "image-modal-success"
        })
      );
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(
          err,
          "Perubahan Konfigurasi Automasi Indikasi DEX Palsu Gagal !",
          () => this.onSubmit()
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  // route logic
  leavePageConfirmation = false;
  nextPath = "";
  answerLeavingPage = false;

  onLeavePage() {
    this.answerLeavingPage = true;
    this.$router.push(this.nextPath);
  }

  onCloseSuccess() {
    MainAppController.closeMessageModal();
    this.answerLeavingPage = true;
    this.goBack();
  }
}
</script>
