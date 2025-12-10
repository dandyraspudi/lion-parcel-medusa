<template>
  <DetailLayout
    :onBack="goBack"
    :loading="isLoading"
    :error="isError"
    :errorType="errorCause"
    :onTryAgain="getDetail"
    :title="title"
  >
    <template v-if="!isLoading" #data>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
          ID Rate
        </div>
        <div class="my-1 font-normal">
          {{ detailData.id }}
        </div>
      </div>
      <div class="flex flex-row">
        <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
          <div class="font-semibold">
            Kurs Awal
          </div>
          <div
            class="my-1 text-gray-lp-300 px-2 inline-flex capitalize bg-gray-lp-200 rounded font-medium"
          >
            {{ detailData.exchangeRateFrom }}
          </div>
        </div>
        <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
          <div class="font-semibold">
            Kurs Tukar
          </div>
          <div
            class="my-1 text-gray-lp-300 px-2 inline-flex capitalize bg-gray-lp-200 rounded font-medium"
          >
            {{ detailData.exchangeRateTo }}
          </div>
        </div>
      </div>
      <div class="flex flex-row">
        <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
          <div class="font-semibold">
            Nilai Awal
          </div>
          <div class="my-1 font-normal w-10/12">
            {{ detailData.exchangeRateFrom }} 1
          </div>
        </div>
        <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
          <div class="font-semibold">
            Nilai Tukar
          </div>
          <div class="my-1 font-normal w-8/12">
            {{ exchangeRateValue }}
          </div>
        </div>
      </div>
      <div class="border-b-2"></div>
      <div class="py-3 space-y-6">
        <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
          <div class="font-semibold">
            Periode Konversi
          </div>
          <div class="text-12px text-gray-lp-500 py-4">
            Konversi mata uang akan berlaku sesuai dengan tanggal periode yang
            dipilih.
          </div>
          <div class="flex flex-row">
            <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
              <div class="font-semibold">
                Dimulai Dari
              </div>
              <div class="my-1 font-normal w-8/12">
                {{ startDate }}
              </div>
            </div>
            <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
              <div class="font-semibold">
                Sampai
              </div>
              <div class="my-1 font-normal w-8/12">
                {{ endDate }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
    <template #sub-data>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
          Status
        </div>
        <div class="my-1 font-normal">
          <div class="flex">
            <div
              :class="
                `rounded-full px-2 py-0 font-medium ${
                  detailData.status.toLowerCase() === 'active'
                    ? 'bg-green-lp-300'
                    : detailData.status.toLowerCase() === 'expired'
                    ? 'bg-red-300'
                    : 'bg-yellow-lp-200'
                } ${
                  detailData.status.toLowerCase() === 'active'
                    ? 'text-green-lp-200'
                    : detailData.status.toLowerCase() === 'expired'
                    ? 'text-red-lp-200'
                    : 'text-yellow-lp-100'
                }`
              "
            >
              <span class="capitalize font-medium">
                {{ detailData.status.toLowerCase() }}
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
          {{ createdAt }}
        </div>
        <div class="text-gray-lp-500">
          {{ createdBy }}
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
          Terakhir Diubah
        </div>
        <div class="my-1 font-normal">
          {{ updatedAt }}
        </div>
        <div class="text-gray-lp-500">
          {{ updatedBy }}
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
import {
  checkRolePermission,
  dateToDateString,
  formatDate,
  formatDateWithoutTime,
  formatPriceIDR
} from "@/app/infrastructures/misc/Utils";
import { PRICING_EXCHANGE_RATE } from "@/app/infrastructures/misc/RolePermission";
import { ExchangeRateController } from "@/app/ui/controllers/ExchangeRateController";

@Options({
  components: {
    DetailLayout
  },
  computed: {
    isEditAble() {
      return (
        checkRolePermission(PRICING_EXCHANGE_RATE.EDIT) &&
        this.detailData.status.toLowerCase() !== "expired"
      );
    }
  }
})
export default class Detail extends Vue {
  // misc variable
  get id(): number {
    return Number(this.$route.params.id);
  }

  get title(): string {
    return String(this.detailData.id);
  }

  goEdit() {
    this.$router.push(`/tarif/exchange-rate/${this.id}/edit`);
  }

  // Detail Data
  created() {
    this.getDetail();
  }

  getDetail() {
    ExchangeRateController.getDetailExchange({ id: this.id });
  }

  createdAt = "";
  createdBy = "";
  updatedAt = "";
  updatedBy = "";

  exchangeRateValue = "";
  startDate = "";
  endDate = "";

  // Detail Data
  get detailData() {
    const detail = ExchangeRateController.exchangeRateDetail;
    this.createdAt = formatDate(detail.createdAt);
    this.createdBy = detail.createdBy;
    this.updatedAt =
      detail.updatedAt === "0001-01-01T00:00:00Z" || detail.updatedAt === null
        ? formatDate(detail.createdAt)
        : formatDate(detail.updatedAt);
    this.updatedBy = detail.updatedBy;
    this.exchangeRateValue = formatPriceIDR(detail.exchangeRate);
    this.startDate = formatDateWithoutTime(detail.startDate);
    this.endDate = formatDateWithoutTime(detail.endDate);
    return detail;
  }

  // Loading
  get isLoading() {
    return ExchangeRateController.isLoading;
  }

  // route navigation
  goBack() {
    this.$router.push("/tarif/exchange-rate");
    ExchangeRateController.setPeriodeStart(new Date());
    ExchangeRateController.setPeriodeEnd(new Date());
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
    return ExchangeRateController.isError;
  }
  get errorCause() {
    return ExchangeRateController.errorCause;
  }
}
</script>
