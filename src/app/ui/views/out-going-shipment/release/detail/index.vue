<template>
  <DetailLayout
    scrollSidebar
    customClass="px-0"
    :onBack="goBack"
    :title="getTitle"
    :loading="apiDetailData.loading"
    :error="!!apiDetailData.errorType"
    :errorType="apiDetailData.errorType"
    :onTryAgain="getDetailRelease"
  >
    <template #data>
      <div class="flex gap-y-8 flex-row flex-wrap">
        <DataWrapper label="No. Release" class="w-full" :value="detailData.releaseNo">
        </DataWrapper>
        <DataWrapper
          label="Total Berat STT"
          class="w-6/12"
          :value="`${detailData.releaseTotalWeight} Kg`"
        >
        </DataWrapper>
        <DataWrapper
          label="Total Koli"
          :value="detailData.releaseTotalPieces"
          class="w-6/12"
        />
        <DataWrapper
          label="Total Harga Barang"
          :value="formatPrice(detailData.releaseTotalGoodsPrice)"
          class="w-6/12"
        />
      </div>
      <div class="pr-6">
        <TableV2
          :data="detailData.releaseDetailStt"
          :columns="columns"
          :borderTop="false"
          :isRightFreeze="true"
          :hidePagination="true"
          :isPinnedScrollBottom="false"
          :totalColumnFreeze="0"
        />
      </div>
    </template>
    <template #sub-data>
      <DataWrapper
        label="Tanggal Release"
        :value="convertCreatedAt"
        :caption="detailData.releaseCreatedName"
      />
      <hr />
      <DataWrapper label="Print Release">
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
  <PrintManifestRelease ref="printManifest" />
</template>

<script lang="ts">
import {
  formatDate,
  formatPriceRP,
  parsingErrorResponse,
} from "@/app/infrastructures/misc/Utils";
import { ReleaseController } from "@/app/ui/controllers/ReleaseController";
import { ApiStateData } from "@/domain/entities/Api";
import { ReleaseDetailData, ReleaseDetailStt } from "@/domain/entities/Release";
import { Options, Vue } from "vue-class-component";
import PrintManifestRelease from "../modules/print.vue";

@Options({
  components: {
    PrintManifestRelease,
  },
})
export default class Detail extends Vue {
  refs: any = "";
  mounted() {
    this.getDetailRelease();
    this.refs = this.$refs;
  }

  get getTitle() {
    return this.$route.params.id;
  }

  goBack() {
    this.$router.push("/release");
  }

  formatPrice(val: any) {
    return formatPriceRP(val, "MYR");
  }
  detailData = new ReleaseDetailData();
  apiDetailData = new ApiStateData();

  async getDetailRelease() {
    try {
      this.apiDetailData.loading = true;
      this.detailData = await ReleaseController.getReleaseDetail(this.$route.params.id);
      this.apiDetailData.errorType = "";
    } catch (error) {
      this.apiDetailData.errorType = "";
      this.apiDetailData.errorType =
        parsingErrorResponse(error).type === "internet-error"
          ? "internet"
          : parsingErrorResponse(error).type;
    } finally {
      this.apiDetailData.loading = false;
    }
  }

  get convertCreatedAt() {
    return formatDate(this.detailData.releaseCreatedAt);
  }

  columns = [
    {
      name: "No.",
      styleHead: "w-10 text-left whitespace-no-wrap",
      styleCustom: "align-top",
      render: (_: ReleaseDetailStt, index: number) => {
        return `<div class="text-black-lp-300">${index + 1}</div>`;
      },
    },
    {
      name: "No. Bag",
      styleHead: "w-48 text-left whitespace-no-wrap",
      styleCustom: "align-top",
      render: (item: ReleaseDetailStt) => {
        return `<div class="text-black-lp-300">${item.releaseBagNo}</div>`;
      },
    },
    {
      name: "No. STT",
      styleHead: "w-48 text-left whitespace-no-wrap",
      styleCustom: "align-top",
      render: (item: ReleaseDetailStt) => {
        return `<div class="text-black-lp-300">${item.releaseSttNo}</div>`;
      },
    },
    {
      name: "Berat",
      styleHead: "w-28 text-left whitespace-no-wrap",
      styleCustom: "align-top",
      render: (item: ReleaseDetailStt) => {
        return `<div class="text-black-lp-300">${item.releaseSttWeight} Kg</div>`;
      },
    },
    {
      name: "Harga Barang",
      styleHead: "w-40 text-left whitespace-no-wrap",
      styleCustom: "align-top",
      render: (item: ReleaseDetailStt) => {
        return `<div class="text-black-lp-300">${this.formatPrice(
          item.releaseSttGoodsPrice
        )}</div>`;
      },
    },
    {
      name: "Komoditas",
      styleHead: "w-40 text-left whitespace-no-wrap",
      styleCustom: "align-top",
      render: (item: ReleaseDetailStt) => {
        return `<div class="text-black-lp-300">${item.releaseSttCommodityName}</div>`;
      },
    },
    {
      name: "Origin City",
      styleHead: "w-28 text-left whitespace-no-wrap",
      styleCustom: "align-top",
      render: (item: ReleaseDetailStt) => {
        return `<div class="text-black-lp-300 flex">
                  <div class="rounded px-2 py-0 bg-gray-lp-400">
                      ${item.releaseOriginCity}
                  </div>
                </div>`;
      },
    },
    {
      name: "Destination City",
      styleHead: "w-28 text-left whitespace-no-wrap",
      styleCustom: "align-top",
      render: (item: ReleaseDetailStt) => {
        return `<div class="text-black-lp-300 flex">
                  <div class="rounded px-2 py-0 bg-gray-lp-400">
                      ${item.releaseDestinationCity}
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
