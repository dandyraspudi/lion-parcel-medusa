<template>
    <DetailLayout
    scrollSidebar
    customClass="px-0"
    :onBack="goBack"
    :title="dataDetail.commodityName"
    :loading="isLoading"
    :error="!!errorCause"
    :errorType="errorCause"
    :onTryAgain="getDetail"
  >
    <template #data>
      <DataWrapper
        label="Biaya Tambahan ID"
        :value="dataDetail.id"
      />

       <DataWrapper
        label="Nama Komoditas"
        :value="dataDetail.commodityName"
      />

      <div class="flex gap-y-6 flex-row flex-wrap">
        <DataWrapper
          class="w-4/12"
          label="Kota Asal"
          :value="dataDetail.originCityName"
        />
        <DataWrapper
          class="w-6/12"
          label="Kota Tujuan"
          :value="dataDetail.destinationCityName"
        />
      </div>

      <div class="flex gap-y-6 flex-row flex-wrap">
        <DataWrapper
          class="w-4/12"
          label="Tanggal Mulai"
          :value="formatDateString(dataDetail.startedAt)"
        />
        <DataWrapper
          class="w-6/12"
          label="Tanggal Berakhir"
          :value="formatDateString(dataDetail.expiredAt)"
        />
      </div>

      <div class="flex gap-y-6 flex-row flex-wrap">
        <DataWrapper
          class="w-4/12"
          label="Tipe Biaya"
          :value="tipeBiaya"
        />
        <div class="w-8/12 py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Parameter Perhitungan
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px font-normal flex flex-row"
          >
            <div
              v-for="(item, index) in dataDetail.quantifier
                .split(',')
                .map(string =>
                  string
                    .split('_')
                    .map(string =>
                      string
                        ? string.charAt(0).toUpperCase() + string.slice(1)
                        : ''
                    )
                    .join(' ')
                )"
              :key="index"
            >
              <div class="text-center rounded px-2 py-0 bg-gray-lp-200 mr-2">
                {{ item }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="flex gap-y-6 flex-row flex-wrap">
        <div class="w-full mr-5 mb-10">
          <TableV1 :columns="columns" :data="dataTiers" />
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
              :class="`rounded-full px-2 py-0 font-medium ${styleStatus(dataDetail.status)}`"
            >
              <span class="capitalize">
                {{ statusTitle(dataDetail.status) }}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
          Tanggal Diperbarui
        </div>
        <div class="my-1 font-normal">
          {{ formatDate(dataDetail.updatedAt || dataDetail.createdAt) }}
        </div>
        <div class="text-gray-lp-500">
          {{ dataDetail.updatedBy }}
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
          Tanggal Dibuat
        </div>
        <div class="my-1 font-normal">
          {{ formatDate(dataDetail.createdAt) }}
        </div>
        <div class="text-gray-lp-500">
          {{ dataDetail.createdBy }}
        </div>
      </div>
      <div class="inline-flex">
        <LpButton
          customClass="px-1 sm:px-12 py-2.5 text-red-lp-100"
          outline
          v-if="isEditAble && statusEditable"
          @click="goEdit(id)"
          title="Ubah"
        />
      </div>
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import {
  dateToDateString,
  dateToTime,
  checkRolePermission,
  formatPriceIDR
} from "@/app/infrastructures/misc/Utils";
import { CommoditySurchargeController } from "@/app/ui/controllers/CommoditySurchargeController";
import { PRICING_COMMODITY } from "@/app/infrastructures/misc/RolePermission";
import TableV1 from "@/app/ui/components/table/index.vue";
import { TierCalculation } from "@/domain/entities/CommoditySurcharge";

@Options({
  components: {
    TableV1
  },
  computed: {
    isEditAble() {
      return checkRolePermission(PRICING_COMMODITY.EDIT);
    }
  }
})
export default class Detail extends Vue {
  goBack() {
    this.$router.push(`/tarif/surcharge`);
  }

  goEdit(id: number) {
    this.$router.push(`/tarif/surcharge/${id}/edit`);
  }

  // Loading
  get isLoading() {
    return CommoditySurchargeController.isLoading;
  }

  // Get Detail Data
  created() {
    this.getDetail();
  }

  get id() {
    return Number(this.$route.params.id);
  }

  getDetail() {
    CommoditySurchargeController._onGetDetail(this.id);
  }

  amountIDR = "";

  get dataDetail() {
    const detail = CommoditySurchargeController.commoditySurcharge;
    this.amountIDR = formatPriceIDR(detail.amount);
    return detail;
  }

  // Format Date
  formatDate(date: string) {
    return `${dateToDateString(new Date(date))} ${dateToTime(
      new Date(date)
    )} WIB`;
  }

  //dateString
  formatDateString(date: string) {
    return `${dateToDateString(new Date(date))}`;
  }

  // Handle Error
  get isError() {
    return CommoditySurchargeController.isError;
  }
  get errorCause() {
    return CommoditySurchargeController.errorCause;
  }

  get tipeBiaya() {
    return this.dataDetail.type
            .split("_")
            .map(string =>
              string
                ? string.charAt(0).toUpperCase() + string.slice(1)
                : ""
            )
            .join(" ")
  }

  statusTitle(status: string) {
    switch (status.toLowerCase()) {
      case "active":
        return "Aktif";
      case "inactive":
        return "Tidak Aktif";
      case "pending":
        return "Menunggu";
      default:
        return "-";
    }
  }

  styleStatus(status: string) {
    switch (status.toLowerCase()) {
      case "active":
        return "bg-green-lp-300 text-green-lp-200";
      case "inactive":
        return "bg-red-300 text-red-lp-200";
      case "pending":
        return "bg-yellow-lp-200 text-yellow-lp-100";
      default:
        return "bg-green-lp-300 text-green-lp-200";
    }
  }

  get statusEditable() {
    return this.dataDetail.status.toLowerCase() === "active" || this.dataDetail.status.toLowerCase() === "pending";
  }

  get dataTiers() {
    return this.dataDetail.tierCalculation;
  }

  columns = [
    {
      name: "Tier",
      key: "tier",
      styleHead: "w-2/12 text-left whitespace-no-wrap",
      render: (item: TierCalculation) => {
        return `<span class='flex text-black-lp-300'>${item.tier}</span>`;
      }
    },
    {
      name: "Dimulai dari",
      key: "start",
      styleHead: "w-4/12 text-left whitespace-no-wrap",
      render: (item: TierCalculation) => {
        return `<span class='flex text-black-lp-300'>${item.tierStart}</span>`;
      }
    },
    {
      name: "Sampai",
      key: "start",
      styleHead: "w-4/12 text-left whitespace-no-wrap",
      render: (item: TierCalculation) => {
        return `<span class='flex text-black-lp-300'>${item.tierEnd}</span>`;
      }
    },
    {
      name: "Biaya Tambahan",
      key: "start",
      styleHead: "w-4/12 text-left whitespace-no-wrap",
      render: (item: TierCalculation) => {
        return `<span class='flex text-black-lp-300'>${item.tierAmount}</span>`;
      }
    }
  ];
}
</script>
