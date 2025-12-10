<template>
  <DetailLayout
    :onBack="goBack"
    :loading="isLoading"
    :error="isError"
    :errorType="errorCause"
    :onTryAgain="fetchDetail"
    title="RSTHQ Penalty"
  >
    <template v-if="!isLoading" #data>
        <div class="flex flex-col sm:flex-row flex-wrap gap-y-6">
            <DataWrapper label="ID Konfigurasi" :value="dataDetail.configurablePriceId" class="w-12/12 sm:w-6/12" />
            <DataWrapper label="Nama Konfigurasi Biaya" :value="dataDetail.configurablePriceName" class="w-12/12 sm:w-6/12" />
        </div>
        <div class="text-black-lp-300 text-12px xxl:text-14px">
            <div class="font-semibold">
            Deskripsi
            </div>
            <div class="my-1 font-normal w-8/12 capitalize">
            {{ dataDetail.configurablePriceDescription }}
            </div>
        </div>
        <div class="flex flex-col sm:flex-row flex-wrap gap-y-6">
            <DataWrapper label="Tipe Tarif" :value="dataDetail.configurableRtshqPenalty.crpRateType.name" class="w-12/12 sm:w-6/12" />
            <DataWrapper label="Persentase Denda Penalti" :value="dataDetail.configurableRtshqPenalty.crpPercentage + '%'" class="w-12/12 sm:w-6/12" />
        </div>
    </template>
    <template #sub-data>
        <DataWrapper label="Status Konfigurasi Biaya">
            <ChipsV2 :label="dataDetail.configurablePriceStatus" />
        </DataWrapper>
        <div class="text-black-lp-300 text-12px xxl:text-14px">
            <div class="font-semibold">
            Tanggal Dibuat
            </div>
            <div class="my-1 font-normal">
            {{ createdAt }}
            </div>
            <div class="text-gray-lp-500">
            {{ dataDetail.configurablePriceCreatedBy }}
            </div>
        </div>
        <div class="text-black-lp-300 text-12px xxl:text-14px">
            <div class="font-semibold">
            Terakhir Diperbarui
            </div>
            <div class="my-1 font-normal">
            {{ updatedAt }}
            </div>
            <div class="text-gray-lp-500">
            {{ dataDetail.configurablePriceUpdatedBy }}
            </div>
        </div>
        <LpButton
            customClass="px-1 sm:px-12 py-2.5 text-red-lp-100"
            outline
            v-if="isEditAble"
            @click="goEdit($route.params.id)"
            title="Ubah"
        />
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import TableV1 from "@/app/ui/components/table/index.vue";
import {
  checkRolePermission,
  formatDate,
  formatPriceIDR,
  parsingErrorResponse
} from "@/app/infrastructures/misc/Utils";
import { PRICING_CONFIGURABLE_PRICE } from "@/app/infrastructures/misc/RolePermission";
import { ConfigPriceRtsHQController } from "@/app/ui/controllers/ConfigPriceRtsHQController";
import { DetailPriceRtsHQ } from "@/domain/entities/ConfigPriceRtsHQ";

@Options({
  components: {
    DetailLayout,
    TableV1
  }
})
export default class Detail extends Vue {
  get id(): any {
    return Number(this.$route.query.params);
  }

  get createdAt() {
    return formatDate(this.dataDetail.configurablePriceCreatedAt);
  }
  get updatedAt() {
    return formatDate(this.dataDetail.configurablePriceUpdatedAt);
  }
  get isEditAble() {
    return checkRolePermission(PRICING_CONFIGURABLE_PRICE.EDIT);
  }

  mounted() {
    this.fetchDetail();
  }

  fetchDetail() {
    this.getDetailRtshq();
  }

  //Loading
  isLoading = false;
  //Error
  isError = false;
  //Error Cause
  errorCause = "";
  dataDetail = new DetailPriceRtsHQ();
  async getDetailRtshq() {
    this.isLoading = true;
    try {
      this.dataDetail = await ConfigPriceRtsHQController.getDetailConfigPriceRtsHQ(
            Number(this.$route.params.id)
        );
      this.dataDetail.configurablePriceName = "RTSHQ Penalty"
      this.isError = false;
    } catch (error) {
      this.errorCause = parsingErrorResponse(error).type;
      this.isError = true;
    } finally {
      this.isLoading = false;
    }
  }

  // route navigatiion
  goBack() {
    this.$router.push("/tarif/configurable-price/rtshq");
  }

  goEdit() {
    this.$router.push(
      `/tarif/configurable-price/rtshq/${this.$route.params.id}/edit`
    );
  }
}
</script>
