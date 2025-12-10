<template>
  <div class="space-y-3">
    <Title label="Overall Summary" />
    <div class="grid gap-3 grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
      <div
        class="border border-gray-lp-1300 rounded-lg row-span-1 md:row-span-6 lg:row-span-3"
      >
        <DetailStatusSection class="py-4 px-3" v-bind="statusDelSection" />
      </div>
      <div
        class="border border-gray-lp-1300 rounded-lg col-span-1 md:col-span-2 lg:col-span-3"
      >
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <DetailStatusSection
            class="border-b md:border-r lg:border-b-0 border-gray-lp-1300 py-4 px-3"
            swap-display
            v-bind="podDexData('total')"
          />
          <DetailStatusSection
            class="border-b md:border-r-none lg:border-b-0 border-gray-lp-1300 py-4 px-3"
            swap-display
            v-bind="podDexData('outstanding')"
          />
          <DetailStatusSection
            class="border-none md:border-r lg:border-b-0 lg:border-none border-gray-lp-1300 py-4 px-3"
            swap-display
            v-bind="podDexData('collected')"
          />
        </div>
      </div>
      <div
        class="border border-gray-lp-1300 rounded-lg md:row-span-4 lg:row-span-2"
      >
        <DetailStatusSection
          class="py-4 px-3"
          swap-display
          v-bind="codRejDexData('total')"
        />
      </div>
      <div class="border border-gray-lp-1300 rounded-lg lg:col-span-2">
        <div class="grid grid-cols-1 lg:grid-cols-2">
          <DetailStatusSection
            class="border-b md:border-r-none lg:border-b-0 border-gray-lp-1300 py-4 px-3"
            swap-display
            v-bind="codRejDexData('codrej')"
          />
          <DetailStatusSection
            class="border-gray-lp-1300 py-4 px-3"
            swap-display
            v-bind="codRejDexData('collected-codrej')"
          />
        </div>
      </div>
      <div class="border border-gray-lp-1300 rounded-lg lg:col-span-2">
        <div class="grid grid-cols-1 lg:grid-cols-2">
          <DetailStatusSection
            class="border-b md:border-r-none lg:border-b-0 border-gray-lp-1300 py-4 px-3"
            swap-display
            v-bind="codRejDexData('dex')"
          />
          <DetailStatusSection
            class=" border-gray-lp-1300 py-4 px-3"
            swap-display
            v-bind="codRejDexData('collected-dex')"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import DetailStatusSection from "@/app/ui/views/dashboard/cod-dashboard/component/detail-status-section.vue";
import {
  SummaryCodDashboardData,
  SummaryType
} from "@/domain/entities/Dashboard";
import { formatPrice } from "@/app/infrastructures/misc/Utils";
import { DashboardController } from "@/app/ui/controllers/DashboardController";

class DetailStatusSummary {
  statusName = "";
  statusSubName = "";
  toolTipDescription = "";
  sttDisplay = "";
  percentageSttDisplay = "";
  totalAmountSttDisplay = "";
  backgroundColor = "";
  iconColor = "";
  iconName = "";
  statusType = "";
  loading = false;
  detail: DetailStatusSummary[] = [];

  constructor(fields?: Partial<DetailStatusSummary>) {
    Object.assign(this, fields);
  }
}

@Options({
  components: { DetailStatusSection }
})
export default class OverallSummarySection extends Vue {
  mounted() {
    this.getLastSyncDataDashboard();
    this.fetchSummaryCodDashboard();
  }
  listOfSummaryPerStatus: SummaryCodDashboardData[] = [
    new SummaryCodDashboardData({
      sttStatus: "TOTAL",
      loading: true
    }),
    new SummaryCodDashboardData({
      sttStatus: "DEL-collected",
      loading: true
    }),
    new SummaryCodDashboardData({
      sttStatus: "POD-collected",
      loading: true,
      paymentMethod: "QRIS"
    }),
    new SummaryCodDashboardData({
      sttStatus: "POD-collected",
      loading: true,
      paymentMethod: "CASH"
    }),
    new SummaryCodDashboardData({
      sttStatus: "CODREJ-collected",
      loading: true
    }),
    new SummaryCodDashboardData({
      sttStatus: "DEX-collected",
      loading: true
    }),
    new SummaryCodDashboardData({
      sttStatus: "DEL-outstanding",
      loading: true
    }),
    new SummaryCodDashboardData({
      sttStatus: "POD-outstanding",
      loading: true
    }),
    new SummaryCodDashboardData({
      sttStatus: "CODREJ-outstanding",
      loading: true
    }),
    new SummaryCodDashboardData({
      sttStatus: "DEX-outstanding",
      loading: true
    })
  ];
  async fetchSummaryCodDashboard() {
    let delay = 0;
    const delayIncrement = 250;
    const requestSummaryCodDashboards = this.listOfSummaryPerStatus.map(
      (summary: SummaryCodDashboardData) => {
        delay += delayIncrement;
        return new Promise(resolve => {
          setTimeout(resolve, delay);
        }).then(() => {
          return DashboardController.getSummaryCodDashboardData(
            new SummaryType({
              sttStatus: summary.sttStatus,
              type: "courier",
              paymentMethod: summary.paymentMethod
            })
          ).then((resp: SummaryCodDashboardData) => {
            return resp;
          });
        });
      }
    );
    this.listOfSummaryPerStatus = await Promise.all(
      requestSummaryCodDashboards
    );
  }

  async getLastSyncDataDashboard() {
    const response = await DashboardController.getLastSyncCOD();
    const lastSyncCODDashboard = !response.lastSyncDate
      ? ""
      : this.$moment(response.lastSyncDate).format("DD MMMM YYYY, HH:mm");
    DashboardController.setLastSycnCODDashboard(lastSyncCODDashboard);
  }

  calculatePercentage(xNumber: number, yNumber: number): string {
    if (xNumber === 0 || yNumber === 0) return "0";
    return ((xNumber / yNumber) * 100).toFixed(2);
  }

  get totalDataCodDashboard() {
    const summaryData = this.listOfSummaryPerStatus.find(
      (summary: SummaryCodDashboardData) => summary.sttStatus === "TOTAL"
    );
    return summaryData ? summaryData : new SummaryCodDashboardData();
  }
  get dataDelCollectedCodDashboard() {
    const summaryData = this.listOfSummaryPerStatus.find(
      (summary: SummaryCodDashboardData) =>
        summary.sttStatus === "DEL-collected"
    );
    return summaryData ? summaryData : new SummaryCodDashboardData();
  }
  get dataPodCollectedCodQrisDashboard() {
    const summaryData = this.listOfSummaryPerStatus.find(
      (summary: SummaryCodDashboardData) =>
        summary.sttStatus === "POD-collected" &&
        summary.paymentMethod === "QRIS"
    );
    return summaryData ? summaryData : new SummaryCodDashboardData();
  }
  get dataPodCollectedCodCashDashboard() {
    const summaryData = this.listOfSummaryPerStatus.find(
      (summary: SummaryCodDashboardData) =>
        summary.sttStatus === "POD-collected" &&
        summary.paymentMethod === "CASH"
    );
    return summaryData ? summaryData : new SummaryCodDashboardData();
  }
  get dataDexCollectedCodDashboard() {
    const summaryData = this.listOfSummaryPerStatus.find(
      (summary: SummaryCodDashboardData) =>
        summary.sttStatus === "DEX-collected"
    );
    return summaryData ? summaryData : new SummaryCodDashboardData();
  }
  get dataCodRejCollectedCodDashboard() {
    const summaryData = this.listOfSummaryPerStatus.find(
      (summary: SummaryCodDashboardData) =>
        summary.sttStatus === "CODREJ-collected"
    );
    return summaryData ? summaryData : new SummaryCodDashboardData();
  }
  get dataDelOutstandingCodDashboard() {
    const summaryData = this.listOfSummaryPerStatus.find(
      (summary: SummaryCodDashboardData) =>
        summary.sttStatus === "DEL-outstanding"
    );
    return summaryData ? summaryData : new SummaryCodDashboardData();
  }
  get dataPodOutstandingCodDashboard() {
    const summaryData = this.listOfSummaryPerStatus.find(
      (summary: SummaryCodDashboardData) =>
        summary.sttStatus === "POD-outstanding"
    );
    return summaryData ? summaryData : new SummaryCodDashboardData();
  }
  get dataDexOutstandingCodDashboard() {
    const summaryData = this.listOfSummaryPerStatus.find(
      (summary: SummaryCodDashboardData) =>
        summary.sttStatus === "DEX-outstanding"
    );
    return summaryData ? summaryData : new SummaryCodDashboardData();
  }
  get dataCodRejOutstandingCodDashboard() {
    const summaryData = this.listOfSummaryPerStatus.find(
      (summary: SummaryCodDashboardData) =>
        summary.sttStatus === "CODREJ-outstanding"
    );
    return summaryData ? summaryData : new SummaryCodDashboardData();
  }

  get statusDelSection() {
    return new DetailStatusSummary({
      loading:
        this.dataDelCollectedCodDashboard.loading ||
        this.dataDelOutstandingCodDashboard.loading ||
        this.totalDataCodDashboard.loading,
      statusType: "DEL",
      iconName: "delivery",
      backgroundColor: "yellow-lp-400",
      iconColor: "yellow-lp-500",
      statusName: "Dalam Proses Pengiriman",
      sttDisplay: this.dataDelCollectedCodDashboard.sttQuantity.toString(),
      totalAmountSttDisplay: formatPrice(
        this.dataDelCollectedCodDashboard.sttTotalCodAmount
      ),
      percentageSttDisplay: this.calculatePercentage(
        this.dataDelCollectedCodDashboard.sttQuantity,
        this.totalDataCodDashboard.sttQuantity
      ),
      toolTipDescription:
        "<ol style='list-style-type: decimal;'>" +
        "<li>Total STT COD yang sedang dalam pengiriman (DEL).</li>" +
        "<li><span class='text-red-lp-300'>Persentase STT COD yang sedang dalam pengiriman (DEL) dari total keseluruhan STT COD.</span></li>" +
        "<li><span class='text-green-lp-400'>Total nilai COD dari STT COD yang sedang dalam pengiriman.</span></li>" +
        "</ol>"
    });
  }

  podDexData(type: "total" | "outstanding" | "collected") {
    const podData = {
      iconName: "pod-dex",
      backgroundColor: "green-lp-500",
      iconColor: "green-lp-400"
    };

    switch (type) {
      case "total":
        return new DetailStatusSummary({
          ...podData,
          loading:
            this.dataPodCollectedCodQrisDashboard.loading ||
            this.dataPodCollectedCodCashDashboard.loading ||
            this.totalDataCodDashboard.loading,
          statusName: "Pengiriman Berhasil",
          sttDisplay: (
            this.dataPodCollectedCodQrisDashboard.sttQuantity +
            this.dataPodCollectedCodCashDashboard.sttQuantity +
            this.dataPodOutstandingCodDashboard.sttQuantity
          ).toString(),
          totalAmountSttDisplay: formatPrice(
            this.dataPodCollectedCodQrisDashboard.sttTotalCodAmount +
              this.dataPodCollectedCodCashDashboard.sttTotalCodAmount +
              this.dataPodOutstandingCodDashboard.sttTotalCodAmount
          ),
          percentageSttDisplay: this.calculatePercentage(
            this.dataPodCollectedCodQrisDashboard.sttQuantity +
              this.dataPodCollectedCodCashDashboard.sttQuantity +
              this.dataPodOutstandingCodDashboard.sttQuantity,
            this.totalDataCodDashboard.sttQuantity
          ),
          toolTipDescription:
            "<ol style='list-style-type: decimal;'>" +
            "<li><span class='text-green-lp-400'>Total nilai COD dari STT COD yang berhasil dikirim (POD) kepada penerima.</span></li>" +
            "<li>Total STT COD yang berhasil dikirim (POD).</li>" +
            "<li><span class='text-red-lp-300'>Persentase keberhasilan pengiriman STT COD (POD) dari total keseluruhan STT COD.</span></li>" +
            "</ol>"
        });

      case "outstanding":
        return new DetailStatusSummary({
          ...podData,
          loading:
            this.dataPodOutstandingCodDashboard.loading ||
            this.totalDataCodDashboard.loading,
          statusType: "POD",
          statusName: "Pengiriman Berhasil",
          statusSubName: "(Belum Setor)",
          sttDisplay: `${this.dataPodOutstandingCodDashboard.sttQuantity}/${this
            .dataPodCollectedCodQrisDashboard.sttQuantity +
            this.dataPodCollectedCodCashDashboard.sttQuantity +
            this.dataPodOutstandingCodDashboard.sttQuantity}`,
          totalAmountSttDisplay: formatPrice(
            this.dataPodOutstandingCodDashboard.sttTotalCodAmount
          ),
          percentageSttDisplay: this.calculatePercentage(
            this.dataPodOutstandingCodDashboard.sttQuantity,
            this.dataPodCollectedCodQrisDashboard.sttQuantity +
              this.dataPodCollectedCodCashDashboard.sttQuantity +
              this.dataPodOutstandingCodDashboard.sttQuantity
          ),
          toolTipDescription:
            "<ol style='list-style-type: decimal;'>" +
            "<li><span class='text-green-lp-400'>Total nilai COD yang berhasil dikirim (POD) kepada penerima dan uang COD belum disetor oleh kurir ke admin POS.</span></li>" +
            "<li>Total STT COD yang berhasil dikirim dan uang COD belum disetor oleh kurir ke admin POS/Total keseluruhan STT COD yang berhasil dikirim (sudah setor dan belum setor).</li>" +
            "<li><span class='text-red-lp-300'>Persentase total STT COD yang berhasil terkirim dan uang COD belum disetor oleh kurir ke admin POS dari total keseluruhan nilai COD yang berhasil dikirim (sudah setor dan belum setor).</span></li>" +
            "</ol>"
        });

      case "collected":
        return new DetailStatusSummary({
          ...podData,
          loading:
            this.dataPodCollectedCodQrisDashboard.loading ||
            this.dataPodCollectedCodCashDashboard.loading ||
            this.totalDataCodDashboard.loading,
          statusName: "Pengiriman Berhasil",
          statusSubName: "(Sudah Setor)",
          toolTipDescription:
            "<ol style='list-style-type: decimal;'>" +
            "<li><span class='text-green-lp-400'>Total nilai COD yang berhasil dikirim (POD) kepada penerima dan uang COD sudah disetor oleh kurir ke admin POS.</span></li>" +
            "<li>Total STT COD yang berhasil dikirim dan uang COD sudah disetor oleh kurir ke admin POS/Total keseluruhan STT COD yang berhasil dikirim (sudah setor dan belum setor).</li>" +
            "<li><span class='text-red-lp-300'>Persentase total STT COD yang berhasil terkirim dan uang COD sudah disetor oleh kurir ke admin POS dari total keseluruhan nilai COD yang berhasil dikirim (sudah setor dan belum setor).</span></li>" +
            "</ol>",
          detail: [
            new DetailStatusSummary({
              statusName: "QRIS",
              sttDisplay: `${
                this.dataPodCollectedCodQrisDashboard.sttQuantity
              }/${this.dataPodCollectedCodQrisDashboard.sttQuantity +
                this.dataPodCollectedCodCashDashboard.sttQuantity +
                this.dataPodOutstandingCodDashboard.sttQuantity}`,
              totalAmountSttDisplay: formatPrice(
                this.dataPodCollectedCodQrisDashboard.sttTotalCodAmount
              ),
              percentageSttDisplay: this.calculatePercentage(
                this.dataPodCollectedCodQrisDashboard.sttQuantity,
                this.dataPodCollectedCodQrisDashboard.sttQuantity +
                  this.dataPodCollectedCodCashDashboard.sttQuantity +
                  this.dataPodOutstandingCodDashboard.sttQuantity
              )
            }),
            new DetailStatusSummary({
              statusName: "Tunai",
              sttDisplay: `${
                this.dataPodCollectedCodCashDashboard.sttQuantity
              }/${this.dataPodCollectedCodQrisDashboard.sttQuantity +
                this.dataPodCollectedCodCashDashboard.sttQuantity +
                this.dataPodOutstandingCodDashboard.sttQuantity}`,
              totalAmountSttDisplay: formatPrice(
                this.dataPodCollectedCodCashDashboard.sttTotalCodAmount
              ),
              percentageSttDisplay: this.calculatePercentage(
                this.dataPodCollectedCodCashDashboard.sttQuantity,
                this.dataPodCollectedCodQrisDashboard.sttQuantity +
                  this.dataPodCollectedCodCashDashboard.sttQuantity +
                  this.dataPodOutstandingCodDashboard.sttQuantity
              )
            })
          ]
        });
      default:
        break;
    }
  }

  codRejDexData(
    type: "total" | "codrej" | "collected-codrej" | "dex" | "collected-dex"
  ) {
    const codRejData = {
      iconName: "codrej-dex",
      backgroundColor: "red-lp-1100",
      iconColor: "red-lp-300"
    };

    switch (type) {
      case "total":
        return new DetailStatusSummary({
          ...codRejData,
          loading:
            this.totalDataCodDashboard.loading ||
            this.dataDexOutstandingCodDashboard.loading ||
            this.dataDexCollectedCodDashboard.loading ||
            this.dataCodRejOutstandingCodDashboard.loading ||
            this.dataCodRejCollectedCodDashboard.loading,
          statusName: "Pengiriman Gagal",
          sttDisplay: (
            this.dataDexOutstandingCodDashboard.sttQuantity +
            this.dataDexCollectedCodDashboard.sttQuantity +
            this.dataCodRejOutstandingCodDashboard.sttQuantity +
            this.dataCodRejCollectedCodDashboard.sttQuantity
          ).toString(),
          percentageSttDisplay: this.calculatePercentage(
            this.dataDexOutstandingCodDashboard.sttQuantity +
              this.dataDexCollectedCodDashboard.sttQuantity +
              this.dataCodRejOutstandingCodDashboard.sttQuantity +
              this.dataCodRejCollectedCodDashboard.sttQuantity,
            this.totalDataCodDashboard.sttQuantity
          ),
          toolTipDescription:
            "<ol style='list-style-type: decimal;'>" +
            "<li>STT COD yang gagal dikirim (DEX & CODREJ) kepada penerima.</li>" +
            "<li><span class='text-red-lp-300'>Persentase kegagalan pengiriman STT COD (DEX & CODREJ) dari total keseluruhan STT COD.</span></li>" +
            "</ol>"
        });

      case "codrej":
        return new DetailStatusSummary({
          ...codRejData,
          loading:
            this.totalDataCodDashboard.loading ||
            this.dataCodRejOutstandingCodDashboard.loading,
          statusType: "CODREJ",
          statusName: "Pengiriman Gagal (CODREJ)",
          statusSubName: "(Belum Setor)",
          sttDisplay: `${
            this.dataCodRejOutstandingCodDashboard.sttQuantity
          }/${this.dataCodRejOutstandingCodDashboard.sttQuantity +
            this.dataCodRejCollectedCodDashboard.sttQuantity +
            this.dataDexOutstandingCodDashboard.sttQuantity +
            this.dataDexCollectedCodDashboard.sttQuantity}`,
          totalAmountSttDisplay: "",
          percentageSttDisplay: this.calculatePercentage(
            this.dataCodRejOutstandingCodDashboard.sttQuantity,
            this.dataCodRejOutstandingCodDashboard.sttQuantity +
              this.dataCodRejCollectedCodDashboard.sttQuantity +
              this.dataDexOutstandingCodDashboard.sttQuantity +
              this.dataDexCollectedCodDashboard.sttQuantity
          ),
          toolTipDescription:
            "<ol style='list-style-type: decimal;'>" +
            "<li><span class='text-green-lp-400'>Total nilai COD yang gagal dikirim (CODREJ) kepada penerima dan uang COD belum disetor oleh kurir ke admin POS.</span></li>" +
            "<li>Total STT COD yang gagal dikirim dan uang COD belum disetor oleh kurir ke admin POS/Total keseluruhan STT COD yang berhasil dikirim (sudah setor dan belum setor).</li>" +
            "<li><span class='text-red-lp-300'>Persentase total STT COD yang gagal terkirim dan uang COD belum disetor oleh kurir ke admin POS dari total keseluruhan nilai COD yang berhasil dikirim (sudah setor dan belum setor).</span></li>" +
            "</ol>"
        });

      case "collected-codrej":
        return new DetailStatusSummary({
          ...codRejData,
          loading:
            this.totalDataCodDashboard.loading ||
            this.dataCodRejCollectedCodDashboard.loading,
          statusName: "Pengiriman Gagal (CODREJ)",
          statusSubName: "(Sudah Setor)",
          sttDisplay: `${
            this.dataCodRejCollectedCodDashboard.sttQuantity
          }/${this.dataCodRejCollectedCodDashboard.sttQuantity +
            this.dataCodRejOutstandingCodDashboard.sttQuantity +
            this.dataDexCollectedCodDashboard.sttQuantity +
            this.dataDexOutstandingCodDashboard.sttQuantity}`,
          percentageSttDisplay: this.calculatePercentage(
            this.dataCodRejCollectedCodDashboard.sttQuantity,
            this.dataCodRejCollectedCodDashboard.sttQuantity +
              this.dataCodRejOutstandingCodDashboard.sttQuantity +
              this.dataDexCollectedCodDashboard.sttQuantity +
              this.dataDexOutstandingCodDashboard.sttQuantity
          ),
          toolTipDescription:
            "<ol style='list-style-type: decimal;'>" +
            "<li><span class='text-green-lp-400'>Total nilai COD yang gagal dikirim (CODREJ) kepada penerima dan uang COD sudah disetor oleh kurir ke admin POS.</span></li>" +
            "<li>Total STT COD yang gagal dikirim dan uang COD sudah disetor oleh kurir ke admin POS/Total keseluruhan STT COD yang berhasil dikirim (sudah setor dan belum setor).</li>" +
            "<li><span class='text-red-lp-300'>Persentase total STT COD yang gagal terkirim dan uang COD sudah disetor oleh kurir ke admin POS dari total keseluruhan nilai COD yang berhasil dikirim (sudah setor dan belum setor).</span></li>" +
            "</ol>"
        });

      case "dex":
        return new DetailStatusSummary({
          ...codRejData,
          loading:
            this.totalDataCodDashboard.loading ||
            this.dataDexOutstandingCodDashboard.loading,
          statusType: "DEX",
          statusName: "Pengiriman Gagal (DEX)",
          statusSubName: "(Belum Setor)",
          sttDisplay: `${this.dataDexOutstandingCodDashboard.sttQuantity}/${this
            .dataCodRejOutstandingCodDashboard.sttQuantity +
            this.dataCodRejCollectedCodDashboard.sttQuantity +
            this.dataDexOutstandingCodDashboard.sttQuantity +
            this.dataDexCollectedCodDashboard.sttQuantity}`,
          percentageSttDisplay: this.calculatePercentage(
            this.dataDexOutstandingCodDashboard.sttQuantity,
            this.dataCodRejOutstandingCodDashboard.sttQuantity +
              this.dataCodRejCollectedCodDashboard.sttQuantity +
              this.dataDexOutstandingCodDashboard.sttQuantity +
              this.dataDexCollectedCodDashboard.sttQuantity
          ),
          toolTipDescription:
            "<ol style='list-style-type: decimal;'>" +
            "<li><span class='text-green-lp-400'>Total nilai COD yang gagal dikirim (DEX) kepada penerima dan uang COD belum disetor oleh kurir ke admin POS.</span></li>" +
            "<li>Total STT COD yang gagal dikirim dan uang COD belum disetor oleh kurir ke admin POS/Total keseluruhan STT COD yang berhasil dikirim (sudah setor dan belum setor).</li>" +
            "<li><span class='text-red-lp-300'>Persentase total STT COD yang gagal terkirim dan uang COD belum disetor oleh kurir ke admin POS dari total keseluruhan nilai COD yang berhasil dikirim (sudah setor dan belum setor).</span></li>" +
            "</ol>"
        });

      case "collected-dex":
        return new DetailStatusSummary({
          ...codRejData,
          loading:
            this.totalDataCodDashboard.loading ||
            this.dataDexCollectedCodDashboard.loading,
          statusName: "Pengiriman Gagal (DEX)",
          statusSubName: "(Sudah Setor)",
          sttDisplay: `${this.dataDexCollectedCodDashboard.sttQuantity}/${this
            .dataCodRejCollectedCodDashboard.sttQuantity +
            this.dataCodRejOutstandingCodDashboard.sttQuantity +
            this.dataDexCollectedCodDashboard.sttQuantity +
            this.dataDexOutstandingCodDashboard.sttQuantity}`,
          percentageSttDisplay: this.calculatePercentage(
            this.dataDexCollectedCodDashboard.sttQuantity,
            this.dataCodRejCollectedCodDashboard.sttQuantity +
              this.dataCodRejOutstandingCodDashboard.sttQuantity +
              this.dataDexCollectedCodDashboard.sttQuantity +
              this.dataDexOutstandingCodDashboard.sttQuantity
          ),
          toolTipDescription:
            "<ol style='list-style-type: decimal;'>" +
            "<li><span class='text-green-lp-400'>Total nilai COD yang gagal dikirim (DEX) kepada penerima dan uang COD sudah disetor oleh kurir ke admin POS.</span></li>" +
            "<li>Total STT COD yang gagal dikirim dan uang COD sudah disetor oleh kurir ke admin POS/Total keseluruhan STT COD yang berhasil dikirim (sudah setor dan belum setor).</li>" +
            "<li><span class='text-red-lp-300'>Persentase total STT COD yang gagal terkirim dan uang COD sudah disetor oleh kurir ke admin POS dari total keseluruhan nilai COD yang berhasil dikirim (sudah setor dan belum setor).</span></li>" +
            "</ol>"
        });

      default:
        break;
    }
  }
}
</script>
<style scoped>
.lala {
  grid-row: span 3 / span 3;
}
</style>
