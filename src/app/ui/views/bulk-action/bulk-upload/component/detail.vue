<template>
  <div class="font-montserrat text-12px xxl:text-14px">
    <div
      class="justify-end items-center flex overflow-hidden fixed inset-0 z-40 outline-none focus:outline-none"
    >
      <loading-detail v-if="isLoading" :onClose="onClose" />
      <div
        v-else
        class="relative w-screen md:w-8/12 lg:w-5/12 h-screen flex flex-col justify-between bg-white"
      >
        <div class="border-b border-gray-lp-400 py-4">
          <div class="px-8 inline-flex justify-between w-full">
            <div class="font-semibold text-20px mr-4">Detail Aktivitas</div>
            <img
              src="@/app/ui/assets/svg/x.svg"
              class="w-4 cursor-pointer"
              @click="onClose"
              alt="x"
            />
          </div>
        </div>
        <div class="px-4 py-4 overflow-auto h-screen">
          <div class="px-4 pt-2">
            <div class="flex flex-row my-4">
              <div class="w-1/2 flex flex-col">
                <div class="font-semibold text-gray-lp-300">
                  Upload ID
                </div>
                <div class="my-2 mr-4 text-gray-lp-300">
                  {{ detailData.id }}
                </div>
              </div>
              <div class="w-1/2 flex flex-col">
                <div class="font-semibold text-gray-lp-300">
                  Status
                </div>
                <div class="my-2 mr-4 text-gray-lp-300">
                  <div class="flex">
                    <span
                      :class="
                        `capitalize text-center rounded-full px-2 ${
                          detailData.status?.toLowerCase() === 'success'
                            ? 'bg-green-lp-300 text-green-lp-200'
                            : detailData.status?.toLowerCase() ===
                                'partially' ||
                              detailData.status?.toLowerCase() === 'waiting'
                            ? 'bg-yellow-lp-200 text-yellow-lp-100'
                            : detailData.status?.toLowerCase() === 'uploading'
                            ? 'bg-gray-lp-200 text-black-lp-300'
                            : 'bg-red-300 text-red-lp-100'
                        }`
                      "
                      >{{ detailData.status }}
                      {{
                        isShowCounting(detailData.status)
                          ? detailData.dataProcessed +
                            "/" +
                            detailData.totalData
                          : ""
                      }}</span
                    >
                  </div>
                </div>
              </div>
            </div>
            <div class="flex flex-col my-4">
              <div class="font-semibold text-gray-lp-300">
                Nama Aktivitas
              </div>
              <div class="my-2 mr-4 text-gray-lp-300">
                {{ detailData.activity_name }}
              </div>
            </div>
            <div class="flex flex-col my-4">
              <div class="font-semibold text-gray-lp-300">
                Tipe Berkas
              </div>
              <div class="my-2 mr-4 text-gray-lp-300">
                <div class="text-gray-lp-300 flex">
                  <div class="rounded px-2 py-0 bg-gray-lp-400">
                    {{ activityTypeName(detailData.archive_type) }}
                  </div>
                </div>
              </div>
            </div>
            <div v-show="detailData.name_version" class="flex flex-col my-4">
              <div class="font-semibold text-gray-lp-300">
                Nama Versi Retail Base Rate
              </div>
              <div class="my-2 mr-4 text-gray-lp-300">
                {{ detailData.name_version }}
              </div>
            </div>
            <div
              v-show="
                detailData.archive_type
                  ?.toLowerCase()
                  .includes('client-location')
              "
              class="flex flex-col my-4"
            >
              <div class="font-semibold text-gray-lp-300">
                Client
              </div>
              <div class="my-2 mr-4 text-gray-lp-300">
                {{ detailData.clientName }}
              </div>
            </div>
            <div v-show="detailData.periode" class="flex flex-col my-4">
              <div class="font-semibold text-gray-lp-300">
                Periode Harga Retail
              </div>
              <div class="my-2 mr-4 text-gray-lp-300">
                {{ detailData.periode }}
              </div>
            </div>
            <div v-if="detailData.archive_type === 'Update-Retail-Rate'" class="flex flex-col my-4">
              <div class="font-semibold text-gray-lp-300">
                Tanggal Aktif Harga
              </div>
              <div class="my-2 mr-4 text-gray-lp-300">
                {{ detailData.rate_active_date ? formatDateToDateString(detailData.rate_active_date) : "-" }}
              </div>
            </div>
          </div>
          <div class="border-t border-gray-lp-400 px-4 pt-2">
            <div class="flex flex-col my-4">
              <div class="font-semibold text-gray-lp-300">
                Waktu Dibuat
              </div>
              <div class="my-2 mr-4 text-gray-lp-300">
                {{ formatDate(detailData.created_at) }}
              </div>
            </div>
            <div class="flex flex-col my-4">
              <div class="font-semibold text-gray-lp-300">
                Dibuat Oleh
              </div>
              <div class="my-2 mr-4 text-gray-lp-300">
                <initial-name
                  :name="detailData.created_name"
                  :email="detailData.created_email"
                />
              </div>
            </div>
            <div class="flex flex-col my-4">
              <div class="font-semibold text-gray-lp-300">
                Attachment Original File
              </div>
              <div class="my-2 mr-4 text-gray-lp-300">
                <download-attachment
                  :name="detailData.archive_file_name"
                  :url="detailData.archive_file"
                  :maxLength="45"
                />
              </div>
            </div>
            <div
              v-show="isShowFailedAttachment(detailData.status)"
              class="flex flex-col my-4"
            >
              <div class="font-semibold text-gray-lp-300">
                Attachment Failed File
              </div>
              <div class="my-2 mr-4 text-gray-lp-300">
                <download-attachment
                  :name="detailData.failed_file_name"
                  :url="detailData.failed_file"
                  :maxLength="45"
                  :linked="true"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="opacity-50 fixed inset-0 z-30 bg-black" />
  </div>
</template>

<script lang="ts">
import { PropType } from "vue";
import { Vue, Options } from "vue-class-component";
import InitialName from "@/app/ui/components/initial-name/index.vue";
import { BulkController } from "@/app/ui/controllers/BulkController";
import { BulkDetail } from "@/domain/entities/Bulk";
import {
  BulkUploadType,
  dateToDateString,
  dateToTime
} from "@/app/infrastructures/misc/Utils";
import LoadingDetail from "./loading-detail.vue";

@Options({
  name: "DetailBulk",
  props: {
    onClose: {
      default: Function as PropType<() => void>,
      type: Function
    }
  },
  components: {
    InitialName,
    LoadingDetail
  }
})
export default class extends Vue {
  get typeData() {
    return BulkUploadType;
  }
  activityTypeName(value: string) {
    return this.typeData.find((e: any) => e.value === value?.toLowerCase())
      ?.name;
  }

  // Get detail
  get detailData(): BulkDetail {
    return BulkController.detailBulk;
  }

  get isLoading() {
    return BulkController.isLoading;
  }

  isShowCounting(status: string) {
    switch (status.toLowerCase()) {
      case "waiting":
      case "failed":
        return false;

      default:
        return true;
    }
  }

  isShowFailedAttachment(status: string) {
    let isShow = false;
    switch (status.toLowerCase()) {
      case "success":
      case "partially":
      case "failed":
        isShow = true;
        break;
    }

    return !!this.detailData.failed_file && isShow;
  }

  // Format Date
  formatDate(date: string) {
    return `${dateToDateString(date)}, ${dateToTime(date)} WIB`;
  }

  formatDateToDateString(val: string) {
    return dateToDateString(val);
  }
}
</script>
