<template>
  <div
    class="pt-8 bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative w-full"
  >
    <Breadcrumb />
    <DetailLayout
      scrollSidebar
      customClass="px-0"
      :onBack="goBack"
      title="DTPOL"
      :loading="isLoading"
      :error="!!errorCause"
      :errorType="errorCause"
      :onTryAgain="fetchDetailData"
    >
      <template #data>
        <div class="space-y-6 ml-4">
          <div class="flex gap-y-6 flex-row flex-wrap">
            <DataWrapper class="w-full" label="Produk">
              <div class="text-black-lp-300 flex py-2">
                <div class="rounded px-2 py-0 bg-gray-lp-400">
                  {{ detailData.product }}
                </div>
              </div>
            </DataWrapper>
            <DataWrapper
              class="w-3/4"
              label="Deskripsi"
              :value="detailData.description"
            />
          </div>
        </div>
        <div class="py-3 pr-6">
          <hr />
        </div>

        <div class="py-3 ml-4 pr-6">
          <Title label="Parameter Perhitungan Komisi" />
          <TableV2
            :data="detailData.commissions"
            :columns="columns"
            :pagination="pagination"
            hidePagination
            :borderTop="false"
            :borderBottom="false"
          />
        </div>
      </template>
      <template #sub-data>
        <DataWrapper class="w-full" label="Status Komisi">
          <div class="flex capitalize mt-1">
            <div :class="onChipStatus(detailData.status)">
              {{ detailData.status }}
            </div>
          </div>
        </DataWrapper>
        <DataWrapper class="w-full" label="Tanggal Diubah">
          <div class="flex flex-col">
            <div class="overflow-ellipsis text-left">
              {{ formatDateWithoutTime(detailData.updatedAt) }}
              <div class="truncate text-gray-lp-600 w-32">
                {{ detailData.updatedBy }}
              </div>
            </div>
          </div>
        </DataWrapper>
        <LpButton
          v-if="ableToEdit"
          title="Ubah"
          @click="goToEdit"
          textColor="white"
        />
      </template>
    </DetailLayout>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import {
  CommissionsDtpol,
  DeliveryTieringPolicyData
} from "@/domain/entities/DeliveryTieringPolicy";
import { DeliveryTieringPolicyController } from "@/app/ui/controllers/DeliveryTieringPolicyController";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import {
  checkRolePermission,
  convertDecimalWithComma,
  formatDate
} from "@/app/infrastructures/misc/Utils";
import { DTPOL_CONFIG } from "@/app/infrastructures/misc/RolePermission";

@Options({
  components: {
    DetailLayout,
    Title
  }
})
export default class DetailPage extends Vue {
  mounted() {
    this.fetchDetailData();
  }

  get ableToEdit() {
    return checkRolePermission(DTPOL_CONFIG.EDIT);
  }

  get id(): any {
    return this.$route.params.id;
  }

  fetchDetailData() {
    DeliveryTieringPolicyController.getDetail(this.id);
  }

  get detailData(): DeliveryTieringPolicyData {
    return DeliveryTieringPolicyController.detailData;
  }

  get isLoading() {
    return DeliveryTieringPolicyController.isLoading;
  }

  get errorCause() {
    return DeliveryTieringPolicyController.errorCause;
  }

  // table
  columns = [
    {
      name: "Tier",
      styleHead: "w-2/20 text-center whitespace-no-wrap",
      styleCustom: "justify-center",
      render: (item: CommissionsDtpol) =>
        `<div class="justify-center font-normal text-black-lp-300 whitespace-no-wrap">${item.tier}</div>`
    },
    {
      name: "Publish Rate",
      styleHead: "w-6/20 text-center whitespace-no-wrap",
      styleCustom: "justify-center",
      render: (item: CommissionsDtpol) =>
        `<p class="font-normal text-black-lp-300 whitespace-no-wrap">${convertDecimalWithComma(
          item.publishRateCommission,
          2
        )}%</p>`
    },
    {
      name: "Shipping Surcharge",
      styleHead: "w-6/20 text-center whitespace-no-wrap",
      styleCustom: "justify-center",
      render: (item: CommissionsDtpol) =>
        `<p class="font-normal text-black-lp-300 whitespace-no-wrap">${convertDecimalWithComma(
          item.shippingSurchargeCommission,
          2
        )}%</p>`
    },
    {
      name: "Nilai Barang COD",
      styleHead: "w-6/20 text-center whitespace-no-wrap",
      styleCustom: "justify-center",
      render: (item: CommissionsDtpol) =>
        `<p class="font-normal text-black-lp-300 whitespace-no-wrap">${convertDecimalWithComma(
          item.codCommission,
          2
        )}%</p>`
    }
  ];

  pagination = {
    page: 1,
    limit: 100
  };

  // route navigatiion
  goBack() {
    this.$router.push(
      "/tarif/commission-configuration/delivery-tiering-policy"
    );
  }

  goToEdit() {
    this.$router.push(
      `/tarif/commission-configuration/delivery-tiering-policy/${this.id}/edit`
    );
  }

  onChipStatus(status: string) {
    let chip = "";
    switch (status) {
      case "pending":
        chip =
          "bg-gray-lp-200 text-black-lp-300 rounded-full px-2 text-12px xxl:text-14px";
        break;
      case "verified":
        chip =
          "bg-yellow-lp-200 text-yellow-lp-100 rounded-full px-2 text-12px xxl:text-14px";
        break;
      case "invalid":
        chip =
          "bg-red-lp-600 text-red-lp-500 rounded-full px-2 text-12px xxl:text-14px";
        break;
      case "active":
        chip =
          "bg-green-lp-300 text-green-lp-200 rounded-full px-2 text-12px xxl:text-14px";
        break;
      default:
        break;
    }
    return chip;
  }

  formatDateWithoutTime(date: string) {
    return formatDate(date);
  }
}
</script>
