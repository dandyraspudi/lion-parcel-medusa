<template>
  <DetailLayout
    scrollSidebar
    customClass="px-0"
    :onBack="goBack"
    :title="detailData.pickupScheduleName"
    :loading="apiDetailData.loading"
    :error="!!apiDetailData.errorType"
    :errorType="apiDetailData.errorType"
    :onTryAgain="fetchDetail"
  >
    <template #data>
      <div class="flex flex-col pt-2 pb-6 pr-5">
        <Title label="Detail Informasi" />
        <div>
          <div class="grid grid-cols-3 mt-6 gap-y-8">
            <DataWrapper label="Nama konfigurasi jadwal" :value="detailData.pickupScheduleName" />
            <DataWrapper
              label="Referensi Klien"
              :value="detailData.pickupScheduleClientName"
            />
            <DataWrapper label="3LC Pick Up" :value="detailData.pickupScheduleCityId" />
          </div>
          <CardAddress v-if="!isPcaEmpty" :data="detailData" />
          <div class="flex flex-col w-full gap-y-8 pt-8">
            <DataWrapper
              v-if="isPcaEmpty"
              label="Kecamatan, Kota"
              :value="detailData.pickupScheduleDistrictName"
            />
            <DataWrapper
              v-if="isPcaEmpty"
              label="Alamat Pick Up"
              :value="detailData.pickupScheduleAddress"
            />
            <DataWrapper
              label="Catatan untuk kurir"
              :value="detailData.pickupScheduleCourierNote"
            />
            <DataWrapper
              v-if="isPcaEmpty"
              label="Titik Kordinat Google Maps"
              :value="detailData.pickupScheduleGeoloc"
            />
            <div class="flex flex-row w-full">
              <DataWrapper
                class="w-1/2"
                label="Tipe Armada"
                :value="detailData.pickupScheduleTransportType"
              />
              <DataWrapper
                class="w-1/2"
                label="Jenis Pengiriman"
                :value="detailData.pickupScheduleServiceCodes.split(',').join(', ')"
              />
            </div>
            <div class="flex flex-row">
              <DataWrapper
                class="w-1/2"
                label="Estimasi Tonase"
                :value="detailData.pickupScheduleEstTotalTonase + 'kg'"
              />
              <DataWrapper
                class="w-1/2"
                label="Estimasi Jumlah Koli"
                :value="detailData.pickupScheduleEstTotalKoli"
              />
            </div>
            <div class="flex flex-row">
              <DataWrapper
                class="w-1/2"
                label="Tanggal mulai Pick Up"
                :value="detailData.formatStartAt"
              />
              <DataWrapper
                class="w-1/2"
                label="Tanggal berakhir Pick Up"
                :value="detailData.formatEndAt"
              />
            </div>
            <DataWrapper
              class="w-1/2"
              label="Jam Pick Up"
              :value="detailData.pickupScheduleTime"
            />
            <div
              class="px-3 py-4 flex flex-row items-center rounded-lg max-w-max"
              style="
                background-color: #f5f5f5;
                box-shadow: 0px 1px 4px 0px rgba(26, 20, 33, 0.15);
              "
            >
              <img
                src="@/app/ui/assets/svg/clock.svg"
                class="w-6 max-w-none mr-2"
                alt="clock"
              />
              <p class="text-14px font-normal font-montserrat text-gray-lp-300">
                Pengulangan Pick Up :
                <strong>
                  {{ formattedDetailRepeatDays }} - Pick up selanjutnya hari
                  {{ detailData.formatNextRun }}
                </strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </template>

    <template #sub-data>
      <DataWrapper label="Status jadwal Pick Up">
        <ChipsV2 :label="detailData.pickupScheduleStatus" class="mt-1" />
      </DataWrapper>
      <DataWrapper
        label="Tanggal Dibuat"
        :value="detailData.formatCreatedAt"
        :caption="detailData.pickupScheduleCreatedBy"
      />
      <DataWrapper
        label="Tanggal Diperbarui"
        :value="detailData.formatUpdatedAt"
        :caption="detailData.pickupScheduleUpdatedBy"
      />
      <LpButton
        v-show="isEditAble"
        title="Ubah"
        customClass="w-1/2"
        @click="goToEdit"
        outline
        textColor="red-lp-100"
      />
      <DataWrapper
        v-if="isEditAble"
        label="Status Konfigurasi Jadwal"
        class="my-6 col-span-2"
      >
        <div class="space-y-2 pt-2">
          <div class="text-12px font-normal text-gray-lp-500 max-w-md">
            Klik tombol di bawah ini untuk mengaktifkan atau menonaktifkan status
          </div>
          <Toggle
            @update:modelValue="onUpdateStatusActive"
            v-model="statusActive"
            textActive="Aktif"
            textInactive="Tidak Aktif"
          />
        </div>
      </DataWrapper>
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { PickupScheduleController } from "@/app/ui/controllers/PickupScheduleController";
import { PickupScheduleApiRequest } from "@/data/payload/api/PickupScheduleApiRequest";
import { ApiStateData } from "@/domain/entities/Api";
import {
  PickupSchedule,
  UpdateStatusPickupSchedule,
} from "@/domain/entities/PickupSchedule";
import { FlagsPermissionPickup } from "@/feature-flags/flag-pickup";
import { Vue, Options } from "vue-class-component";
import formatRepeatDays from "../list/utils";
import CardAddress from "../../components/card-address/index.vue";

@Options({
  components: {
    CardAddress,
  },
})

export default class DetailPickupSchedule extends Vue {
  get isEditAble() {
    return FlagsPermissionPickup.permission_pickup_scheduled_pickup_edit.isEnabled();
  }

  goBack() {
    this.$router.push("/pickup/schedule-list");
  }

  mounted() {
    this.fetchDetail();
  }

  get id() {
    return this.$route.params.id;
  }

  apiDetailData = new ApiStateData();
  detailData = new PickupSchedule();

  async fetchDetail() {
    try {
      MainAppController.showLoading();
      this.apiDetailData.loading = true;
      const resp = await PickupScheduleController.getDetailPickupSchedule(this.id);
      this.detailData = new PickupSchedule(resp);
      this.apiDetailData.errorType = "";
      this.statusActive = this.detailData.pickupScheduleStatus.toLowerCase() === "active";
    } catch (error) {
      this.apiDetailData.errorType =
        parsingErrorResponse(error).type === "internet-error"
          ? "internet"
          : parsingErrorResponse(error).type;
    } finally {
      this.apiDetailData.loading = false;
      MainAppController.closeLoading();
    }
  }
  statusActive = false;

  onUpdateStatusActive(value: boolean) {
    this.statusActive = value;
    this.updateStatus();
  }

  async updateStatus() {
    try {
      MainAppController.showLoading();
      await PickupScheduleController.updateStatusPickupSchedule({
        id: this.id,
        payload: new PickupScheduleApiRequest({
          payload: new UpdateStatusPickupSchedule({
            psStatus: this.statusActive ? "active" : "inactive",
          }),
        }),
      });
      this.fetchDetail();
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(
          error,
          "Gagal Update Status Konfigurasi Jadwal!",
          this.updateStatus
        )
      );
    }
  }

  get formattedDetailRepeatDays() {
    return formatRepeatDays(this.detailData, false);
  }

  get isPcaEmpty() {
    return this.detailData.isPcaEmpty;
  }

  goToEdit() {
    this.$router.push(`/pickup/scheduled-pickup/${this.id}/edit`);
  }
}
</script>
