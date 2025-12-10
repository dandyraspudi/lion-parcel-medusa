<template>
  <section class="w-full">
    <DetailLayout
      :onBack="goBack"
      :loading="isLoading"
      :error="isError"
      :errorType="errorCause"
      :onTryAgain="fetchDetail"
      :title="title"
      fullPage
      :verticalSeparator="false"
    >
      <template #data>
        <div class="flex flex-row gap-3 overflow-hidden">
          <div class="sticky top-0 left-0 pl-2 pb-6">
            <InfoDetailClient
              :clientName="detailData.clientName"
              :clientStatus="detailData.clientStatus"
              :createdAt="createdAt"
              :createdBy="detailData.clientCreatedBy"
              :updatedAt="updatedAt"
              :updatedBy="detailData.clientUpdatedBy"
              :isClientParent="isParent"
              :showBalance="false"
              :clientFreeze="detailData.clientFreeze"
              :rateUpdatedAt="detailData.rateUpdatedAt"
              :rateUpdatedBy="detailData.rateUpdatedBy"
              :detailUpdatedBy="detailData.newestUpdatedDetail.updatedByName"
              :detailUpdatedAt="detailData.newestUpdatedDetail.updatedAt"
              :freezeReason="detailData.clientBannedReason"
              :freezeUpdatedAt="updatedAt"
              :freezeUpdatedBy="detailData.clientUpdatedBy"
            />
          </div>
          <div
            class="flex flex-col gap-3 overflow-auto max-h-screen h-full"
            style="flex: 2;padding-bottom: 200px;"
          >
            <ConfirmationApprovalRejectClient
              v-if="isRequested"
              :clientType="isParent ? 'induk' : 'cabang'"
              :id="detailData.id"
              :clientName="detailData.clientName"
              @success-reject="fetchDetail"
            />
            <InfoPriceClient v-if="isParent" :detailData="detailData" />
            <ClientDetailCardParent v-if="isParent" :detailData="detailData" />
            <ClientDetailCardBranch v-else />
          </div>
        </div>
      </template>
    </DetailLayout>
  </section>
</template>
<script lang="ts">
import { formatDate } from "@/app/infrastructures/misc/Utils";
import { BeneficiaryAccountController } from "@/app/ui/controllers/BeneficiaryAccountController";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import { BankDetail } from "@/domain/entities/ClientRegistration";
import { Options, Vue } from "vue-class-component";
import ConfirmationApprovalRejectClient from "../../global-components/confirmation-approval-reject-client.vue";
import ClientDetailCardBranch from "../../global-components/detail/branch/card-detail-client.vue";
import ClientDetailCardParent from "../../global-components/detail/parent/client-detail.card.vue";
import InfoDetailClient from "../../registration/component/info-detail-client/index.vue";
import InfoPriceClient from "../../registration/component/info-price-client/index.vue";

@Options({
  components: {
    InfoDetailClient,
    InfoPriceClient,
    ConfirmationApprovalRejectClient,
    ClientDetailCardParent,
    ClientDetailCardBranch
  }
})
export default class ClientRegistrationDetail extends Vue {
  mounted() {
    this.fetchDetail();
  }

  get id() {
    return this.$route.params.id;
  }

  get isParent() {
    return this.detailData.clientParentId === 0;
  }

  get title() {
    return this.detailData.clientName;
  }

  get detailData() {
    return ClientRegistrationController.clientRegistrationDetail;
  }

  get createdAt() {
    return formatDate(this.detailData.clientCreatedAt);
  }

  get updatedAt() {
    return formatDate(this.detailData.clientUpdatedAt);
  }

  get isRequested() {
    if (this.isParent) {
      return (
        this.detailData.clientCurrentRate.clientStatusCustomRate.toLowerCase() ===
        "requested"
      );
    } else {
      return this.detailData.clientStatus.toLowerCase() === "waiting";
    }
  }

  async fetchDetail() {
    await ClientRegistrationController.getDetailV2(Number(this.id));
  }

  goBack() {
    this.$router.push("/client/client-registration");
  }

  get isLoading() {
    return ClientRegistrationController.isLoading;
  }

  get isError() {
    return ClientRegistrationController.isError;
  }

  get errorCause() {
    return ClientRegistrationController.isErrorCause;
  }
}
</script>
<style scoped>
:deep(#detailLayoutData) {
  @apply overflow-hidden;
}
</style>
