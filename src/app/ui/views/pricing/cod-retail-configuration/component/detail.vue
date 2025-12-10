<template>
  <DetailLayout
    scrollSidebar
    customClass="px-0"
    :onBack="goBack"
    :title="getTitle"
    :loading="isLoading"
    :error="isError"
    :errorType="errorCause"
    :onTryAgain="getDetail"
  >
    <template #data>
        <div class="space-y-6">
            <div class="flex flex-col sm:flex-row flex-wrap gap-y-6">
                <DataWrapper label="ID Konfigurasi" :value="detailData.ccoId" class="w-12/12 sm:w-6/12" />
                <DataWrapper label="Nama Konfigurasi" :value="detailData.ccoName" class="w-12/12 sm:w-6/12" />
            </div>
            <DataWrapper label="Deskripsi Konfigurasi" :value="detailData.ccoDescription" class="w-12/12 sm:w-4/12" />
            <DataWrapper label="Tipe Total Harga COD" :value="handleTypeCod" class="w-12/12 sm:w-4/12" />
            <DataWrapper label="Jenis Pengiriman" :value="detailData.ccoProductType" class="w-12/12 sm:w-4/12" />
            <DataWrapper label="Asuransi" :value="detailData.ccoIsInsurance ? 'YA' : 'TIDAK' " class="w-12/12 sm:w-4/12" />
            <DataWrapper label="Kota Penyedia Booking STT COD">
                <Chips :label="detailData.ccoCityCode" />
            </DataWrapper>
            <div class="flex flex-col sm:flex-row flex-wrap gap-y-6 mb-10">
                <DataWrapper label="Minimal Harga Barang" :value="convertMinPriceIDR" class="w-12/12 sm:w-6/12" />
                <DataWrapper label="Maksimal Harga Barang" :value="convertMaxPriceIDR" class="w-12/12 sm:w-6/12" />
                <DataWrapper label="Persentase Biaya COD" :value="detailData.ccoPercentageCod + '%'" class="w-12/12 sm:w-6/12" />
                <DataWrapper label="Minimal Biaya COD" :value="convertMinPriceCOD" class="w-12/12 sm:w-6/12" />
                <DataWrapper label="Persentase Komisi COD POS Asal" :value="detailData.ccoOriginCommissionPercentage + '%'" class="w-12/12 sm:w-6/12" />
                <DataWrapper label="Persentase Komisi COD POS Tujuan" :value="detailData.ccoDestinationCommissionPercentage + '%'" class="w-12/12 sm:w-6/12" />
                <DataWrapper label="Minimal Komisi COD POS Asal" :value="convertMinCODOriginPOS" class="w-12/12 sm:w-6/12" />
                <DataWrapper label="Minimal Komisi COD POS Tujuan" :value="convertMinCODDestinationPOS" class="w-12/12 sm:w-6/12" />
            </div>
        </div>
    </template>
    <template #sub-data>
        <DataWrapper label="Status Konfigurasi Biaya">
            <ChipsV2 :label="detailData.ccoStatus" />
        </DataWrapper>
        <DataWrapper
            label="Tanggal Dibuat"
            :value="convertCreatedAt"
            :caption="detailData.ccoCreatedBy"
        />
        <DataWrapper
            label="Tanggal Diperbarui"
            :value="convertUpdatedAt"
            :caption="detailData.ccoUpdatedBy"
        />
      <LpButton
        customClass="px-1 sm:px-12 py-2.5 text-red-lp-100"
        outline
        v-if="isEditAble && !isSenderAcount"
        @click="goToEdit($route.params.id)"
        title="Ubah"
      />
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import OverlayPanel from "primevue/overlaypanel";
import { CodConfigurationController } from "@/app/ui/controllers/CodConfigurationController";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import { COD_RETAIL_CONFIGURATION } from "@/app/infrastructures/misc/RolePermission";
import { formatPriceIDR, IS_SENDER_ACCOUNT, parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import { DetailCodConfigurationRetail } from "@/domain/entities/CodConfiguration";
@Options({
  components: {
    OverlayPanel
  }
})
export default class Detail extends Vue {
  get getTitle() {
    return this.detailData.ccoName;
  }
  get isEditAble() {
    return (
      checkRolePermission(COD_RETAIL_CONFIGURATION.EDIT)
    );
  }
  // Get Data
  created() {
    this.getDetail();
  }

  get id(): number {
    return Number(this.$route.params.id);
  }

  get isAuth(): any {
    return this.$route?.meta?.isAuth;
  }

  detailData = new DetailCodConfigurationRetail();
  isLoading = false;
  isError = false;
  errorCause = "";

  async getDetail() {
    this.isLoading = true;
    try {
      this.detailData = await CodConfigurationController.getDetailCodConfigurationRetail(this.id);
      this.isError = false;
    } catch (error) {
      this.errorCause = parsingErrorResponse(error).type;
      this.isError = true;
    } finally {
      this.isLoading = false;
    }
  }

  // Handle Get  
  get convertCreatedAt() {
    return formatDate(this.detailData.ccoCreatedAt);
  }

  get convertUpdatedAt() {
    return formatDate(this.detailData.ccoUpdatedAt);
  }

  get convertMinPriceIDR() {
    return formatPriceIDR(this.detailData.ccoMinPrice)
  }

  get convertMaxPriceIDR() {
    return formatPriceIDR(this.detailData.ccoMaxPrice)
  }

  get convertMinPriceCOD() {
    return formatPriceIDR(this.detailData.ccoMinCodValue)
  }

  get handleTypeCod() {
    if(this.detailData.ccoCodType === "goods_price,total_tarif") {
        return "Harga Barang + Ongkir"
    } else if(this.detailData.ccoCodType === "good_price" || this.detailData.ccoCodType === "goods_price") {
        return "Harga Barang"
    } else {
        return ""
    }
  }

  // route navigation
  goBack() {
    this.$router.push(`/tarif/konfigurasi-cod-retail`);
  }

  goToEdit(id: any) {
    this.$router.push(`/tarif/konfigurasi-cod-retail/${id}/edit`);
  }

  formatDate(date: string) {
    return formatDate(date);
  }

  get isSenderAcount() {
    return IS_SENDER_ACCOUNT;
  }

  get convertMinCODOriginPOS() {
    return formatPriceIDR(this.detailData.ccoOriginMinCommission)
  }

  get convertMinCODDestinationPOS() {
    return formatPriceIDR(this.detailData.ccoDestinationMinCommission)
  }
}
</script>
