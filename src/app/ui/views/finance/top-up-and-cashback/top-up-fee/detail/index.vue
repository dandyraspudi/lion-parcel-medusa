<template>
  <DetailLayout
    scrollSidebar
    customClass="px-0"
    :onBack="goBack"
    title="Detail Top Up Fee"
    :loading="apiDetailData.loading"
    :error="!!apiDetailData.errorType"
    :errorType="apiDetailData.errorType"
    :onTryAgain="fetchDetail"
  >
    <template #data>
      <div class="flex gap-y-6 flex-col pb-6">
        <div class="flex gap-y-6 flex-col sm:flex-row flex-wrap pr-4">
          <DataWrapper
            class="w-1/2"
            label="Tipe Akun"
            :value="detailData.data.topupFeeAccountType"
          />
          <DataWrapper class="w-1/2" label="Nama POS" :value="posName" />
          <DataWrapper
            class="w-full"
            label="Biaya Admin"
            :value="detailData.data.formatTopupFee"
          />
        </div>
      </div>
    </template>

    <template #sub-data>
      <DataWrapper label="Status">
        <ChipsV2 class="pt-2" :label="detailData.data.topupFeeStatus" />
      </DataWrapper>
      <DataWrapper
        label="Terakhir Diubah"
        :value="detailData.data.formatCreatedAt"
        :caption="detailData.data.topupFeeCreatedBy"
      />
      <DataWrapper
        class="capitalize"
        label="Tanggal Dibuat"
        :value="detailData.data.formatUpdatedAt"
        :caption="detailData.data.topupFeeUpdatedBy"
      />
      <LpButton
        v-show="isEditAble"
        title="Ubah"
        customClass="w-1/2"
        @click="goToEdit"
        outline
        textColor="red-lp-100"
      />
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { TopupFeeConfigurationController } from "@/app/ui/controllers/TopupFeeConfigurationController";
import { ApiStateData } from "@/domain/entities/Api";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { FlagsPermissionTopUpAndCashback } from "@/feature-flags/flags-permission-topup-and-cashback";
import { Vue } from "vue-class-component";

export default class DetailTopupFeeConfiguration extends Vue {
  get isEditAble() {
    return FlagsPermissionTopUpAndCashback.permission_finance_top_up_fee_enable.isEnabled();
  }

  goBack() {
    this.$router.push("/finance/top-up-and-cashback");
  }

  mounted() {
    this.fetchDetail();
  }

  get id() {
    return this.$route.params.id;
  }

  get posName() {
    return this.detailData.data.topupFeeIsAllPos
      ? "Semua POS"
      : this.detailData.data.topupFeePartners
          ?.map((key: any) => " " + key.name)
          .toString();
  }

  apiDetailData = new ApiStateData();
  detailData = new ResponsePayloadV2();

  async fetchDetail() {
    try {
      MainAppController.showLoading();
      this.apiDetailData.loading = true;
      this.detailData = await TopupFeeConfigurationController.getDetailTopupFeeConfiguration(
        this.id
      );
      this.apiDetailData.errorType = "";
    } catch (error) {
      this.apiDetailData.errorType =
        parsingErrorResponse(error).type === "internet-error"
          ? "internet"
          : parsingErrorResponse(error).type;
    } finally {
      MainAppController.closeLoading();
      this.apiDetailData.loading = false;
    }
  }

  goToEdit() {
    this.$router.push(`/finance/top-up-and-cashback/top-up-fee/${this.id}/edit`);
  }
}
</script>
