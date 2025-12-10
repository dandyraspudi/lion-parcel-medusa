<template>
  <DetailLayout
    scrollSidebar
    customClass="px-0"
    :onBack="goBack"
    title="Refund Configuration"
    :loading="isLoading"
    :error="isError"
    :errorType="errorCause"
    :onTryAgain="fetchDetailData"
  >
    <template #data>
      <DataWrapper
        label="ID Configurable"
        :value="detailData.configurablePriceId"
      />
      <DataWrapper
        label="Nama Harga"
        :value="detailData.configurablePriceName"
      />
      <div class="py-3 pr-6 detail-refund-config">
        <TableV2
          :data="detailData.configurableRefund"
          :columns="getColumns()"
          :pagination="pagination"
          hidePagination
        >
          <template #expand-row="{item}">
            <div class="remarks-table">
              <TableV2
                :isStickyHeader="false"
                :borderBottom="false"
                :data="item.remarks"
                :columns="getColumns(item.remarks[0])"
                :pagination="pagination"
                hidePagination
              />
            </div>
          </template>
        </TableV2>
      </div>
    </template>
    <template #sub-data>
      <DataWrapper label="Status Harga">
        <Chips
          class="mt-2"
          :label="detailData.configurablePriceStatus"
          :textColor="
            detailData.configurablePriceStatus.toLowerCase() === 'active'
              ? 'green-lp-200'
              : 'red-lp-200'
          "
          :color="
            detailData.configurablePriceStatus.toLowerCase() === 'active'
              ? 'green-lp-300'
              : 'red-300'
          "
          rounded
        />
      </DataWrapper>
      <DataWrapper
        label="Tanggal Dibuat"
        :value="formatDate(detailData.configurablePriceCreatedAt)"
        :caption="detailData.configurablePriceCreatedBy"
      />
      <DataWrapper
        label="Tanggal Diubah"
        :value="formatDate(detailData.configurablePriceUpdatedAt)"
        :caption="detailData.configurablePriceUpdatedBy"
      />
      <LpButton title="Ubah" @click="goToEdit" textColor="white" />
    </template>
  </DetailLayout>
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import { dateToDateString, dateToTime } from "@/app/infrastructures/misc/Utils";
import { RefundConfigurationController } from "@/app/ui/controllers/RefundConfigurationController";
import { ConfigurableRefund } from "@/domain/entities/RefundConfiguration";

@Options({
  components: {
    DetailLayout
  }
})
export default class Detail extends Vue {
  mounted() {
    this.fetchDetailData();
  }

  get id(): any {
    return this.$route.params.id;
  }

  fetchDetailData() {
    RefundConfigurationController.getDetailData(this.id);
  }

  get detailData() {
    return RefundConfigurationController.refundConfigurationDetail;
  }

  get isLoading() {
    return RefundConfigurationController.isLoading;
  }

  get isError() {
    return RefundConfigurationController.isError;
  }

  get errorCause() {
    return RefundConfigurationController.errorCause;
  }

  // table
  getColumns(itemData: ConfigurableRefund = new ConfigurableRefund()) {
    let isHasRemarks = false;

    if (itemData) {
      isHasRemarks = !!itemData.refundRemarks;
    }

    return [
      {
        name: isHasRemarks ? itemData.refundSttLastStatus : "Status Terakhir",
        styleHead: "w-44 text-left whitespace-no-wrap",
        render: (item: ConfigurableRefund) =>
          `<span class="font-normal text-black-lp-300 whitespace-no-wrap ${!itemData.refundId &&
            item.expand &&
            "remarks"}">${
            isHasRemarks ? item.refundRemarks || "-" : item.refundSttLastStatus
          }</span>`
      },
      {
        name: isHasRemarks ? "" : "Jumlah<br>Refund (%)",
        styleHead: "w-28 text-left whitespace-no-wrap",
        render: (item: ConfigurableRefund) =>
          `<span class="font-normal text-black-lp-300">${item.refundAmount}%</span>`
      },
      {
        name: isHasRemarks ? "" : "Refund<br>Penalty (%)",
        styleHead: "w-32 text-left whitespace-no-wrap",
        render: (item: ConfigurableRefund) =>
          `<span class="font-normal text-black-lp-300">${item.refundPenalty}%</span>`
      },
      {
        name: isHasRemarks ? "" : "Parameter Perhitungan",
        styleHead: "w-44 text-left whitespace-no-wrap",
        render: (item: ConfigurableRefund) =>
          `<span class="font-normal text-black-lp-300 whitespace-no-wrap">${item.refundQuantifier
            .split(",")
            .map(quantifier => {
              if (quantifier === "base_rate") return "Base Tariff";
              if (quantifier === "shipping_surcharge") return "Surcharge";
              return quantifier;
            })
            .join(" + ")}</span>`
      },
      {
        name: isHasRemarks ? "" : "Refund<br>Asuransi (%)",
        styleHead: "w-32 text-left whitespace-no-wrap",
        render: (item: ConfigurableRefund) =>
          `<span class="font-normal text-black-lp-300">${item.refundAmountInsurance}%</span>`
      },
      {
        name: isHasRemarks ? "" : "Pengecualian Kota Asal",
        styleHead: "w-52 text-left whitespace-no-wrap",
        render: (item: ConfigurableRefund) =>
          `<span class="font-normal text-black-lp-300">${item.refundOriginCityExcludeDetail
            .map(city => city.name)
            .join(", ")}</span>`
      }
    ];
  }

  pagination = {
    page: 1,
    limit: 100
  };

  // route navigatiion
  goBack() {
    this.$router.push("/tarif/configurable-price");
  }
  goToEdit() {
    this.$router.push(
      `/tarif/configurable-price/refund-config/${this.$route.params.id}/edit`
    );
  }

  // Format Date
  formatDate(date: string) {
    return `${dateToDateString(date)}, ${dateToTime(date)} WIB`;
  }
}
</script>
<style scoped>
.detail-refund-config ::v-deep(#table-parent) {
  @apply px-3;
}
.detail-refund-config > ::v-deep(div) {
  @apply pb-8;
}

/* override unnecessary expand table style */
.remarks-table ::v-deep table {
  @apply mt-2;
}

.remarks-table ::v-deep #table-parent {
  @apply p-0 overflow-hidden;
}

.remarks-table ::v-deep > div:nth-child(2) {
  @apply p-0;
}

.remarks-table ::v-deep table thead tr th {
  @apply font-normal py-1;
}

::v-deep tr:has(.remarks) {
  @apply hidden;
}
</style>
