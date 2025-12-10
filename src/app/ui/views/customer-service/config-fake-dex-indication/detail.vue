<template>
  <DetailLayout
    scrollSidebar
    customClass="px-0"
    :onBack="goBack"
    :title="detailData.data.dfdcId"
    :loading="apiDetailData.loading"
    :error="!!apiDetailData.errorType"
    :errorType="apiDetailData.errorType"
    :onTryAgain="fetchDetail"
  >
    <template #data>
      <div class="flex gap-y-6 flex-col pb-6">
        <!-- Section Detail Configuration Information -->
        <Title label="Detail Informasi Konfigurasi" />
        <div class="flex gap-y-6 flex-col sm:flex-row flex-wrap pr-4">
          <DataWrapper
            class="w-1/2"
            label="ID Konfigurasi"
            :value="detailData.data.dfdcId"
          />
          <DataWrapper
            class="w-1/2"
            label="Nama Konfigurasi"
            :value="detailData.data.dfdcName"
          />
          <DataWrapper
            class="w-full"
            label="Deskripsi Konfigurasi"
            :value="detailData.data.dfdcDescription"
          />
          <DataWrapper
            v-if="!sourceDex"
            class="w-1/2"
            label="Kode Alasan"
            :value="detailData.data.dfdcReasonCode"
          />
          <DataWrapper
            v-if="!sourceDex"
            class="w-1/2"
            label="Kategori Alasan"
            :value="detailData.data.dfdcReasonCategory?.toLowerCase()"
          />
        </div>
        <!-- End Section Detail Configuration Information -->
        <!-- Section Parameter -->
        <Title label="Parameter" />
        <div
          v-if="detailData.data.dfdcType === 'reason_closed_address'"
          class="flex gap-y-6 flex-col sm:flex-row flex-wrap pr-4"
        >
          <DataWrapper class="w-full" label="Tipe Alamat" value="Kantor" />
          <DataWrapper
            class="w-1/2"
            label="Jam Dimulai"
            :value="detailData.data.dfdcOfficeStartTime"
          />
          <DataWrapper
            class="w-1/2"
            label="Jam Berakhir"
            :value="detailData.data.dfdcOfficeEndTime"
          />
          <DataWrapper
            class="w-1/2"
            label="Kecualikan Akhir Pekan & Hari Libur"
            :value="
              detailData.data.dfdcOfficeExcludeWeekendHoliday ? 'Ya' : 'Tidak'
            "
          />
        </div>
        <div
          class="py-1 mr-2"
          v-if="detailData.data.dfdcType === 'reason_closed_address'"
        >
          <hr />
        </div>
        <div class="flex gap-y-6 flex-col sm:flex-row flex-wrap pr-4">
          <DataWrapper
            v-if="detailData.data.dfdcType === 'reason_closed_address'"
            class="w-full"
            label="Tipe Alamat"
            value="Rumah"
          />
          <DataWrapper
            v-if="!sourceDex"
            class="w-1/2"
            label="Jam Dimulai"
            :value="detailData.data.dfdcParamStartTime"
          />
          <DataWrapper
            v-if="!sourceDex"
            class="w-1/2"
            label="Jam Berakhir"
            :value="detailData.data.dfdcParamEndTime"
          />
          <DataWrapper
            v-if="!sourceDex"
            class="w-1/2"
            label="Kecualikan Akhir Pekan & Hari Libur"
            :value="
              detailData.data.dfdcParamExcludeWeekendHoliday ? 'Ya' : 'Tidak'
            "
          />
          <DataWrapper
            v-if="sourceDex"
            class="w-1/2"
            label="Genesis"
            :value="detailData.data.dfdcGenesis ? 'Ya' : 'Tidak'"
          />
          <DataWrapper
            v-if="sourceDex"
            class="w-1/2"
            label="Driver Apps"
            :value="detailData.data.dfdcDriverApp ? 'Ya' : 'Tidak'"
          />
        </div>
        <!-- End Section Paramater -->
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
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { ConfigFakeDexIndicationController } from "@/app/ui/controllers/ConfigFakeDexIndicationController";
import { ApiStateData } from "@/domain/entities/Api";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { FlagsPermissionConfigFakeDexIndication } from "@/feature-flags/flags-permission-config-fake-dex-indication";
import { Vue } from "vue-class-component";

export default class DetailConfigFakeIndication extends Vue {
  get isEditAble() {
    return FlagsPermissionConfigFakeDexIndication.permission_config_fake_dex_indication_enable.isEnabled();
  }

  goBack() {
    this.$router.push("/customer-service/config-fake-dex-indication");
  }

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

  async fetchDetail() {
    try {
      this.apiDetailData.loading = true;
      this.detailData = await ConfigFakeDexIndicationController.getDetail(
        this.id
      );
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

  goToEdit() {
    this.$router.push(
      `/customer-service/config-fake-dex-indication/${this.id}/edit`
    );
  }
}
</script>
