<template>
  <DetailLayout
    customClass="px-0"
    :loading="isLoadingDetail"
    :error="isErrorDetail"
    :errorType="errorCause"
    :onTryAgain="fetchDetail"
    :title="detail.genesisTransactionId"
    :onBack="goBack"
  >
    <template #data>
      <!-- Detail Transaction -->
      <div class="ml-4">
        <Title label="Detail Pengiriman" />
        <div class="flex gap-y-6 flex-col">
          <DataWrapper
            class="w-1/2"
            label="Genesis Transaksi ID"
            :value="detail.genesisTransactionId"
          />
          <DataWrapper
            class="w-1/2"
            label="Tipe Akun"
            customStyleValue="capitalize"
            :value="detail.accountType"
          />
          <DataWrapper
            class="w-1/2"
            label="Nama Client/Partner"
            :value="detail.clientPartnerName"
          />
          <DataWrapper
            class="w-1/2"
            label="Tipe Transaksi"
            :value="detail.type"
          />
          <DataWrapper
            class="w-1/2"
            label="Aktivitas"
            customStyleValue="capitalize"
            :value="detail.activityName"
          />
          <DataWrapper
            class="w-1/2"
            label="Jumlah"
            :value="amountSaldo"
          />
          <DataWrapper
            class="w-1/3"
            label="Bukti Transaksi"
            @click="openUrl"
            customStyleValue="text-left text-red-lp-100 underline cursor-pointer"
            :value="transferProof"
          />
          <DataWrapper class="w-3/4" label="Catatan" :value="detail.notes" />
        </div>
      </div>
    </template>
    <template #sub-data>
      <DataWrapper
        class="w-1/2"
        label="Tanggal Dibuat"
        :value="formatDate(detail.createdAt)"
        :caption="detail.createdBy"
      />
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import { ManualDeductAddSaldoController } from "@/app/ui/controllers/ManualDeductAddSaldoController";
import { dateToDateString, dateToTime, formatPriceRM, formatPriceRP } from "@/app/infrastructures/misc/Utils";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import Cookies from "js-cookie";

@Options({
  components: {
    DetailLayout,
    Title
  }
})
export default class Detail extends Vue {
  mounted() {
    this.fetchDetail();
  }

  fetchDetail() {
    ManualDeductAddSaldoController.fetchDetailManualDeductAddSaldo(
      Number(this.id)
    );
  }

  // Format Date
  formatDate(date: string) {
    return `${dateToDateString(date)}, ${dateToTime(date)} WIB`;
  }

  get id() {
    return Cookies.get(`${process.env.NODE_ENV}_pg_trx_id`) || "";
  }

  goBack() {
    this.$router.push("/finance/manual-deduct");
  }

  openUrl() {
    if (this.detail.transferProof) window.open(this.detail.transferProof);
  }
  get isLoadingDetail() {
    return ManualDeductAddSaldoController.isLoadingDetail;
  }

  get transferProof() {
    const findIndex = this.detail.transferProof.indexOf("files");
    return this.detail.transferProof.charAt(findIndex + 5) === "/"
      ? this.detail.transferProof.slice(
          findIndex + 6,
          this.detail.transferProof.length
        )
      : "";
  }

  get errorCause() {
    return ManualDeductAddSaldoController.errorCause;
  }

  get isErrorDetail() {
    return ManualDeductAddSaldoController.isErrorDetail;
  }

  get detail() {
    return ManualDeductAddSaldoController.detailManualDeductAddSaldo;
  }

  get amountSaldo() {
    return this.detail.currency === "MYR" ? formatPriceRM(this.detail.amountSaldo) : formatPriceRP(this.detail.amountSaldo);
  }
}
</script>
