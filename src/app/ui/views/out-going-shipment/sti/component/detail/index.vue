<template>
  <div
    class="pt-8 bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative w-full"
  >
    <Breadcrumb />
    <DetailLayout
      scrollSidebar
      customClass="px-0"
      :onBack="goBack"
      :title="title"
      :loading="isLoading"
      :error="isError"
      :errorType="errorCause"
      :onTryAgain="getDetail"
    >
      <template #data>
        <div class="space-y-6 ml-4">
          <Title :label="$t('Detail Pengiriman')" />
          <div class="flex gap-y-6 flex-row flex-wrap">
            <DataWrapper
              class="w-6/12"
              :label="$t('Nama Partner')"
              :value="detailData.consolidatorName"
            />
            <DataWrapper
              class="w-6/12"
              :label="$t('Tipe User')"
              value="Consolidator"
            />
            <DataWrapper
              class="w-6/12"
              :label="$t('Kota Asal')"
              :value="detailData.originConsolidator"
            />
          </div>
        </div>
        <div class="py-3 pr-6">
          <hr />
        </div>
        <div class="space-y-6 ml-4 overflow-y-auto">
          <Title :label="$t('Detail STT')" />
          <div class="flex gap-y-6 flex-row flex-wrap">
            <DataWrapper
              :label="$t('Total STT')"
              class="w-6/12"
              :value="detailData.totalStt"
            >
            </DataWrapper>
            <DataWrapper
              :label="$t('Total Koli')"
              class="w-6/12"
              :value="detailData.totalPiece"
            >
            </DataWrapper>
            <DataWrapper
              :label="$t('Total Berat Kotor')"
              :value="`${Math.ceil(detailData.totalGrossWeight)} Kg`"
              class="w-6/12"
            />
            <DataWrapper
              :label="$t('Total Berat Dimensi')"
              :value="`${Math.ceil(detailData.totalVolumeWeight)} Kg`"
              class="w-6/12"
            />
          </div>
          <div class="pr-6">
            <TableV2
              :data="detailData.stt"
              :columns="columns"
              :borderTop="false"
              :hidePagination="true"
              :isRightFreeze="true"
              :isPinnedScrollBottom="false"
              :totalColumnFreeze="0"
            />
          </div>
        </div>
      </template>
      <template #sub-data>
        <DataWrapper
          :label="$t('Tanggal Dibuat')"
          :value="convertCreatedAt"
          :caption="detailData.createdName"
        />
        <div class="py-3">
          <hr />
        </div>
        <DataWrapper label="Print STI">
          <LpButton
            @click="printSummary"
            class="mt-3 w-48"
            flat
            dense
            iconLeft="print-summary"
            title="Print Summary"
          />
          <LpButton
            @click="printManifest"
            class="w-48"
            flat
            iconLeft="printer"
            dense
            :title="$t('Print PDF')"
          />
        </DataWrapper>
      </template>
    </DetailLayout>

    <!-- print manifest & summary -->
    <Print ref="print" />
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import CreateUpdate from "@/app/ui/components/data-wrapper/create-update.vue";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import OverlayPanel from "primevue/overlaypanel";
import Book from "@/app/ui/views/shipment/booking/create-booking/payment-detail/book.vue";
import {
  convertDecimalWithComma,
  formatDate
} from "@/app/infrastructures/misc/Utils";
import { STIController } from "@/app/ui/controllers/STIController";
import Print from "../modules/generate.vue";
import { StiManifestStt } from "@/domain/entities/STI";

@Options({
  components: {
    DetailLayout,
    CreateUpdate,
    Title,
    OverlayPanel,
    Book,
    Print
  }
})
export default class DetailBooking extends Vue {
  refs: any = "";
  mounted() {
    this.refs = this.$refs;
    this.getDetail();
  }

  get id(): number {
    return Number(this.$route.params.id);
  }

  get title() {
    return `STI Manifest - ${this.id}`;
  }

  // route navigation
  goBack() {
    this.$router.push("/station-transit-in");
  }

  getDetail() {
    STIController.getStiManifestDetail({ id: this.id, version: "v1" });
  }

  get detailData() {
    return STIController.stiManifestData;
  }

  get convertCreatedAt() {
    return formatDate(this.detailData.stiDate);
  }

  get isLoading() {
    return STIController.isLoadingPrint;
  }
  get isError() {
    return STIController.isErrorPrint;
  }
  get errorCause() {
    return STIController.errorPrintCause;
  }

  //table
  get columns() {
    return [
      {
        name: "No.",
        styleHead: "w-10 text-left whitespace-nowrap",
        styleCustom: "align-top",
        render: (item: StiManifestStt, index: number) => {
          return `<div class="text-black-lp-300">${index + 1}</div>`;
        }
      },
      {
        name: `No. STT`,
        styleHead: "w-48 text-left whitespace-nowrap",
        styleCustom: "align-top",
        render: (item: StiManifestStt) => {
          return `<div class="text-black-lp-300 whitespace-nowrap">${item.sttNo}</div>`;
        }
      },
      {
        name: this.$t("Produk"),
        styleHead: "w-32 text-left whitespace-nowrap",
        styleCustom: "align-top",
        render: (item: StiManifestStt) => {
          return `<div class="text-black-lp-300 rounded px-2 bg-gray-lp-400">
                      ${item.sttProductType}
                  </div>`;
        }
      },
      {
        name: this.$t("Total Koli"),
        styleHead: "w-32 text-left whitespace-nowrap",
        styleCustom: "align-top",
        render: (item: StiManifestStt) => {
          return `<div class="text-black-lp-300">${item.sttTotalPiece}</div>`;
        }
      },
      {
        name: this.$t("Berat Kotor"),
        styleHead: "w-48 text-left whitespace-nowrap",
        styleCustom: "align-top",
        render: (item: StiManifestStt) => {
          return `<div class="text-black-lp-300">${convertDecimalWithComma(
            item.stiGrossWeight,
            2
          )} Kg</div>`;
        }
      },
      {
        name: this.$t("Berat Dimensi"),
        styleHead: "w-48 text-left whitespace-nowrap",
        styleCustom: "align-top",
        render: (item: StiManifestStt) => {
          return `<div class="text-black-lp-300">${convertDecimalWithComma(
            item.stiVolumeWeight,
            2
          )} Kg</div>`;
        }
      },
      {
        name: "Origin",
        styleHead: "w-24 text-left whitespace-nowrap",
        styleCustom: "align-top",
        render: (item: StiManifestStt) => {
          return `<div class="text-black-lp-300 rounded px-2 py-0 bg-gray-lp-400 whitespace-nowrap">
                      ${item.stiOriginCity}
                  </div>`;
        }
      },
      {
        name: this.$t("Dest."),
        styleHead: "w-24 text-left whitespace-nowrap",
        styleCustom: "align-top",
        render: (item: StiManifestStt) => {
          return `<div class="text-black-lp-300 rounded px-2 py-0 bg-gray-lp-400 whitespace-nowrap">
                      ${item.stiDestCity}
                  </div>`;
        }
      },
      {
        name: this.$t("Wilayah"),
        styleHead: "w-48 text-left whitespace-nowrap",
        styleCustom: "align-top",
        render: (item: StiManifestStt) => {
          return `<div class="text-black-lp-300 whitespace-nowrap">
                      ${item.stiDestRegion}
                  </div>`;
        }
      }
    ];
  }

  // handle print

  printSummary() {
    const data = this.detailData;
    this.refs.print?.printSummary(data.stiId, true);
  }

  printManifest() {
    const data = this.detailData;
    this.refs.print?.print(data.stiId, true);
  }
}
</script>
