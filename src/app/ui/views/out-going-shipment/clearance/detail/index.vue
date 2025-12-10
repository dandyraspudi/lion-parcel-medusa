<template>
  <DetailLayout
    scrollSidebar
    customClass="px-0"
    :onBack="goBack"
    :title="getTitle"
    :loading="isLoading"
    :error="isError"
    :errorType="errorCause"
    :onTryAgain="getDetailClearance"
  >
    <template #data>
      <div class="flex gap-y-8 flex-row flex-wrap">
        <DataWrapper
          label="No. Clearance"
          class="w-full"
          :value="detailData.clearanceNo"
        >
        </DataWrapper>
        <DataWrapper
          label="Total Berat STT"
          class="w-6/12"
          :value="`${detailData.clearanceTotalWeight} Kg`"
        >
        </DataWrapper>
        <DataWrapper
          label="Total Koli"
          :value="detailData.clearanceTotalPieces"
          class="w-6/12"
        />
        <DataWrapper
          label="Total Harga Barang"
          :value="formatPrice(detailData.clearanceTotalGoodsPrice)"
          class="w-6/12"
        />
      </div>
      <div class="pr-6">
        <TableV2
          :data="detailData.clearanceDetailStt"
          :columns="columns"
          :borderTop="false"
          :hidePagination="true"
          :isRightFreeze="true"
          :isPinnedScrollBottom="false"
          :totalColumnFreeze="0"
        />
      </div>
    </template>
    <template #sub-data>
      <DataWrapper
        label="Tanggal Dibuat"
        :value="convertCreatedAt"
        :caption="detailData.clearanceCreatedName"
      />
      <hr />
      <DataWrapper label="Print Clearance">
        <LpButton
          @click="printManifest"
          class="mt-3 w-48"
          flat
          dense
          iconLeft="invoice"
          title="Print Manifest"
        />
      </DataWrapper>
    </template>
  </DetailLayout>
  <!-- print manifest -->
  <PrintManifestClearance ref="printManifest"/>
</template>

<script lang="ts">
import {
  formatDate,
  formatPriceRP,
  parsingErrorResponse,
} from "@/app/infrastructures/misc/Utils";
import { ClearanceController } from "@/app/ui/controllers/ClearanceController";
import {
  ClearanceDetailData,
  ClearanceDetailStt,
} from "@/domain/entities/Clearance";
import { Options, Vue } from "vue-class-component";
import PrintManifestClearance from "../modules/print.vue";

@Options({
  components: {
    PrintManifestClearance
  }
})
export default class Detail extends Vue {
  refs: any = "";
  mounted() {
    this.getDetailClearance();
    this.refs = this.$refs;
  }

  get getTitle() {
    return this.$route.params.id;
  }

  goBack() {
    this.$router.push("/clearance");
  }

  formatPrice(val: any) {
    return formatPriceRP(val, "MYR");
  }
  isLoading = false;
  errorMessage = "";
  isError = false;
  detailData = new ClearanceDetailData();

  async getDetailClearance() {
    try {
      this.isLoading = true;
      this.isError = false;
      const res = await ClearanceController.getClearanceDetail(
        this.$route.params.id
      );
      this.onMappingDetailClearance(res);
    } catch (error) {
      this.isError = true;
      this.errorMessage = parsingErrorResponse(error).type;
    } finally {
      this.isLoading = false;
      this.isError = false;
    }
  }
  onMappingDetailClearance(data: any) {
    this.detailData = data;
  }

  get convertCreatedAt() {
    return formatDate(this.detailData.clearanceCreatedAt);
  }

  columns = [
    {
      name: "No.",
      styleHead: "w-10 text-left whitespace-no-wrap",
      styleCustom: "align-top",
      render: (item: ClearanceDetailStt, index: number) => {
        return `<div class="text-black-lp-300">${index + 1}</div>`;
      },
    },
    {
      name: `No. Bag`,
      styleHead: "w-48 text-left whitespace-no-wrap",
      styleCustom: "align-top",
      render: (item: ClearanceDetailStt) => {
        return `<div class="text-black-lp-300">${item.clearanceBagNo}</div>`;
      },
    },
    {
      name: `No. STT`,
      styleHead: "w-48 text-left whitespace-no-wrap",
      styleCustom: "align-top",
      render: (item: ClearanceDetailStt) => {
        return `<div class="text-black-lp-300">${item.clearanceSttNo}</div>`;
      },
    },
    {
      name: `Berat`,
      styleHead: "w-28 text-left whitespace-no-wrap",
      styleCustom: "align-top",
      render: (item: ClearanceDetailStt) => {
        return `<div class="text-black-lp-300">${item.clearanceSttWeight} Kg</div>`;
      },
    },
    {
      name: `Harga Barang`,
      styleHead: "w-40 text-left whitespace-no-wrap",
      styleCustom: "align-top",
      render: (item: ClearanceDetailStt) => {
        return `<div class="text-black-lp-300">${this.formatPrice(
          item.clearanceSttGoodsPrice
        )}</div>`;
      },
    },
    {
      name: `Komoditas`,
      styleHead: "w-40 text-left whitespace-no-wrap",
      styleCustom: "align-top",
      render: (item: ClearanceDetailStt) => {
        return `<div class="text-black-lp-300">${item.clearanceSttCommodityName}</div>`;
      },
    },
    {
      name: "Origin",
      styleHead: "w-24 text-left whitespace-no-wrap",
      styleCustom: "align-top",
      render: (item: ClearanceDetailStt) => {
        return `<div class="text-black-lp-300 flex">
                  <div class="rounded px-2 py-0 bg-gray-lp-400">
                      ${item.clearanceOriginCity}
                  </div>
                </div>`;
      },
    },
    {
      name: "Dest.",
      styleHead: "w-24 text-left whitespace-no-wrap",
      styleCustom: "align-top",
      render: (item: ClearanceDetailStt) => {
        return `<div class="text-black-lp-300 flex">
                  <div class="rounded px-2 py-0 bg-gray-lp-400">
                      ${item.clearanceDestinationCity}
                  </div>
                </div>`;
      },
    },
  ];

  printManifest() {
    this.refs.printManifest.printManifest(this.detailData);
  }
}
</script>


