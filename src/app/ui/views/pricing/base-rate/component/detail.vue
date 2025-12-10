<template>
  <DetailLayout
    :onBack="goBack"
    :loading="isLoading"
    :error="isError"
    :errorType="errorCause"
    :onTryAgain="getDetail"
    :title="detailData.rateVersionName"
  >
    <template v-if="!isLoading" #data>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
          ID Versi
        </div>
        <div class="my-1 font-normal">
          {{ detailData.rateVersionId }}
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
          Nama Versi
        </div>
        <div class="my-1 font-normal w-10/12">
          {{ detailData.rateVersionName }}
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
          Total Leg
        </div>
        <div class="my-1 font-normal w-8/12">
          {{ detailData.rateVersionTotalRoute }}
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
         Currency
        </div>
        <div class="my-1 font-normal w-8/12">
          {{ convertWordingCurrency(detailData.rateVersionCurrency) }}
        </div>
      </div>
      <div class="border-b-2"></div>
      <div class="py-3 space-y-6">
        <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
          <div class="font-semibold">
            Rate Periode
          </div>
          <div class="my-1 font-normal">
            {{
              formatPeriode(
                detailData.rateVersionStartDate,
                detailData.rateVersionEndDate
              )
            }}
          </div>
        </div>
        <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
          <div class="font-semibold">
            Berkas Lampiran
          </div>
          <download-attachment
            :name="detailData.rateVersionFiledUpload"
            :url="detailData.rateVersionFiledUpload"
            :linked="true"
            :maxLength="45"
          />
        </div>
      </div>
      <div class="border-b-2"></div>
      <div class="py-3 space-y-6">
        <div class="text-xl text-black-lp-300 font-semibold">
          Riwayat Perubahan
        </div>
        <div class="w-4/5">
          <TableV1 :columns="columns" :data="updateHistoryList" />
        </div>
      </div>
    </template>
    <template #sub-data>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
          Status Versi
        </div>
        <div class="my-1 font-normal">
          <div class="flex">
            <div
              class="rounded-full px-2 py-0 font-medium"
              :class="styleStatusBaseRates"
            >
              <span class="capitalize">
                {{
                  detailData.rateVersionStatus
                    .toLowerCase()
                    .split("-")
                    .join(" ")
                }}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
          Tanggal Dibuat
        </div>
        <div class="my-1 font-normal">
          {{ formatDateToString(detailData.rateVersionCreatedAt) }}
        </div>
        <div class="text-gray-lp-500">
          {{ detailData.rateVersionCreatedBy }}
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
          Terakhir Diubah
        </div>
        <div class="my-1 font-normal">
          {{
            formatDateToString(
              detailData.rateVersiondUpdatedAt ||
                detailData.rateVersionCreatedAt
            )
          }}
        </div>
        <div class="text-gray-lp-500">
          {{ detailData.rateVersiondUpdatedBy }}
        </div>
      </div>
      <div class="inline-flex">
        <button-fill
          v-if="isEditAble"
          title="Edit"
          @click="goEdit()"
          class="px-8 bg-red-lp-300"
        />
      </div>
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import TableV1 from "@/app/ui/components/table/index.vue";
import {
  checkRolePermission,
  dateToDateString,
  ellipsisString,
  formatDate
} from "@/app/infrastructures/misc/Utils";
import { PRICING_BASE_RATE } from "@/app/infrastructures/misc/RolePermission";
import { BaseRateController } from "@/app/ui/controllers/BaseRateController";
import { RatesDetail, UpdateHistory } from "@/domain/entities/BaseRates";

@Options({
  components: {
    DetailLayout,
    TableV1
  },
  computed: {
    isEditAble() {
      return (
        checkRolePermission(PRICING_BASE_RATE.EDIT) &&
        this.detailData.rateVersionStatus.toLowerCase() === "draft"
      );
    }
  }
})
export default class Detail extends Vue {
  // misc variable
  columns = [
    {
      name: "Versi",
      key: "versi",
      styleHead: "w-2/12 text-left whitespace-no-wrap",
      render: (item: UpdateHistory) => {
        return `<span class='flex text-black-lp-300'>${item.versionName}</span>`;
      }
    },
    {
      name: "Tanggal",
      key: "tanggal",
      styleHead: "w-6/12 text-left whitespace-no-wrap",
      render: (item: UpdateHistory) => {
        return `<span class='flex text-black-lp-300'>${formatDate(
          item.createdAt
        )}</span>`;
      }
    },
    {
      name: "Oleh",
      key: "oleh",
      styleHead: "w-4/12 text-left whitespace-no-wrap",
      render: (item: UpdateHistory) => {
        return `<span class='flex text-black-lp-300'>${ellipsisString(
          item.accountName,
          15
        )}</span>`;
      }
    }
  ];

  get id(): number {
    return Number(this.$route.params.id);
  }

  convertWordingCurrency(str: string) {
    if(str.toLowerCase() === "idr") return "Rp (Indonesia)";
    if(str.toLowerCase() === "myr") return "RM (Malaysia)";
    return "-";
  }

  // Get Data
  created() {
    this.getDetail();
  }

  getDetail() {
    BaseRateController._onGetDetail(this.id);
  }

  // Detail Data
  get detailData(): RatesDetail {
    return BaseRateController.ratesDetail;
  }

  // Loading
  get isLoading() {
    return BaseRateController.isLoading;
  }

  // Data update history
  get updateHistoryList() {
    return this.detailData.rateVersiondUpdatedHistory.length > 0
      ? this.detailData.rateVersiondUpdatedHistory
      : [];
  }

  get styleStatusBaseRates() {
    switch (this.detailData.rateVersionStatus.toLowerCase()) {
      case "draft":
        return "bg-gray-lp-200 text-gray-lp-300";
      case "expired":
        return "bg-red-lp-600 text-red-lp-500";
      case "inactive":
        return "bg-red-lp-600 text-red-lp-500";
      case "for sales":
        return "bg-green-lp-300 text-green-lp-200";
      case "active":
        return "bg-green-lp-300 text-green-lp-200";
      default: {
        return "bg-green-lp-300 text-green-lp-200";
      }
    }
  }

  // route navigation
  goBack() {
    this.$router.push("/tarif/base-rate");
  }
  goEdit() {
    this.$router.push(`/tarif/base-rate/${this.$route.params.id}/edit`);
  }

  // Format Periode
  formatPeriode(start: string, end: string) {
    return `${dateToDateString(start)} - ${dateToDateString(end)}`;
  }

  // Format Date
  formatDateToString(date: string) {
    return formatDate(date);
  }

  // Handle Error
  get isError() {
    return BaseRateController.isError;
  }
  get errorCause() {
    return BaseRateController.isErrorCause;
  }
}
</script>
