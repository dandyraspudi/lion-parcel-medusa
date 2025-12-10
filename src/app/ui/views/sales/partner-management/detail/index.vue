<template>
  <div
    class="pt-8 bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative w-full"
  >
    <Breadcrumb />
    <DetailLayout
      scrollSidebar
      :isTab="
        detailData.partnerType.toLowerCase() === 'pos' &&
          detailData.partnerPosType === 'parent' &&
          !posId
      "
      :showContent="isPosParent"
      customClass="px-0"
      :onBack="goBack"
      :title="getTitle"
      :loading="isLoading"
      :error="isError"
      :errorType="errorCause"
      :onTryAgain="getDetail"
    >
      <template #custom-tab>
        <Tabs
          :data="tabs"
          :rounded="false"
          v-model="tabActive"
          :titleSize="20"
          :marginTop="1"
          :marginBottom="2"
        />
      </template>
      <template #data>
        <DetailPartnerInformation :detailData="detailData" />
        <div class="py-3 pr-6">
          <hr />
        </div>
        <DetailContactInformation :detailData="detailData" />
        <div class="py-3 pr-6" v-if="isPos">
          <hr />
        </div>
        <DetailContractInformation v-if="isPos" :detailData="detailData" />
        <div class="py-3 pr-6" v-if="isPos">
          <hr />
        </div>
        <DetailAdditionalInformation v-if="isPos" :detailData="detailData" />
        <div v-if="!posId" class="py-3 pr-6">
          <hr />
        </div>
        <DetailBankInformation v-if="!posId" :detailData="detailData" />
        <DetailRefferalPosInformation :detailData="detailData" />
      </template>
      <template #sub-data>
        <DataWrapper label="Status Kontrak">
          <div class="flex my-1">
            <div
              :class="
                `rounded-full px-2 py-0 text-center ${
                  detailData.partnerContractStatus.toLowerCase() === 'active'
                    ? 'bg-green-lp-300 text-green-lp-200'
                    : detailData.partnerContractStatus.toLowerCase() ===
                      'waiting'
                    ? 'bg-yellow-lp-200 text-yellow-lp-100'
                    : detailData.partnerContractStatus.toLowerCase() ===
                      'expired'
                    ? 'bg-red-300 text-red-lp-200'
                    : 'bg-yellow-lp-100 text-yellow-200'
                }`
              "
            >
              <span class="capitalize">
                {{ detailData.partnerContractStatus.toLowerCase() }}
              </span>
            </div>
          </div>
        </DataWrapper>
        <div v-if="detailData.partnerIsBanned">
          <DataWrapper label="Status Partner">
            <div class="flex font-medium text-red-lp-300 mt-2">
              <img
                class="mr-1"
                src="@/app/ui/assets/svg/ban.svg"
                alt="ban"
              />Freezed
            </div>
          </DataWrapper>
          <div class="rounded bg-gray-lp-200 text-black-lp-300 p-4 mt-4">
            {{ detailData.partnerBannedReason }}
          </div>
        </div>
        <DataWrapper v-else label="Status Partner" value="-" />
        <DataWrapper
          v-if="detailData.partnerType.toLowerCase() === 'pos'"
          label="Saldo Tersedia"
          :value="convertPartnerBalance"
        />

        <DataWrapper label="Tier Level" v-if="isPos">
          <div class="flex flex-row mt-1" v-if="level?.title">
            <div>
              <img :src="require(`@/app/ui/assets/svg/level/${level?.icon}.svg`)" alt="level" />
            </div>
            <div :class="`pl-2 text-24px font-bold text-${level?.color}`">
              {{ level?.title }}
            </div>
          </div>
        </DataWrapper>

        <div v-if="!posId && isEditAble">
          <LpButton
            v-if="detailData.partnerIsBanned"
            customClass="px-12 py-2.5 text-red-lp-100"
            title="Unfreeze"
            @click="handleFreezeUnFreeze"
            iconLeft="red-border-check"
            outline
          />
          <LpButton
            v-else
            customClass="px-12 py-2.5 text-white bg-red-lp-100"
            title="Freeze"
            @click="handleFreezeUnFreeze"
            iconLeft="ban-white"
          />
        </div>
        <div class="py-3" v-if="!posId && isEditAble">
          <hr />
        </div>
        <LpButton
          v-if="!posId && isEditAble"
          customClass="px-12 py-2.5 text-red-lp-100"
          title="Ubah"
          @click="goToEdit($route.params.id)"
          iconLeft="pencil-alt"
          outline
        />
        <div class="py-3">
          <hr />
        </div>
        <DataWrapper
          label="Tanggal Dibuat"
          :value="convertCreatedAt"
          :caption="detailData.partnerCreatedBy"
        />
        <DataWrapper
          label="Tanggal Diubah"
          :value="convertUpdatedAt"
          :caption="detailData.partnerUpdatedBy"
        />
        <div class="py-3">
          <hr />
        </div>
        <DataWrapper label="QR Code">
          <LpButton
            @click="downloadQRCode"
            class="mt-3 w-48"
            flat
            dense
            iconLeft="qrcode"
            title="Download QR Code"
            textColor="gray-lp-600"
          />
        </DataWrapper>
        <QRCodeProfile
          :partner-id="detailData.partnerId"
          :partner-name="detailData.partnerName"
          :partner-address="detailData.partnerAddress"
          ref="qrcodeProfile"
        />
      </template>
    </DetailLayout>
    <PosBranch v-if="!isPosParent" :showHeader="false" :posParentId="id" />
  </div>
  <freeze-unfreeze-popup
    @finish="getDetail"
    v-if="freezeUnFreezeModal"
    v-model="freezeUnFreezeModal"
    v-bind="partnerSelected"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import CreateUpdate from "@/app/ui/components/data-wrapper/create-update.vue";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import OverlayPanel from "primevue/overlaypanel";
import Book from "@/app/ui/views/shipment/booking/create-booking/payment-detail/book.vue";
import { checkRolePermission, formatDate, formatPrice } from "@/app/infrastructures/misc/Utils";
import { PartnerController } from "@/app/ui/controllers/PartnerController";
import DetailPartnerInformation from "./detail-partner-information.vue";
import DetailContactInformation from "./detail-contact-information.vue";
import DetailBankInformation from "./detail-bank-information.vue";
import DetailContractInformation from "./detail-contract-information.vue";
import DetailAdditionalInformation from "./detail-additional-information.vue";
import DetailRefferalPosInformation from "./detail-refferal-code.vue";
import FreezeUnfreezePopup from "@/app/ui/views/sales/partner-management/freeze-unfreeze-popup.vue";
import QRCodeProfile from "@/app/ui/components/qr-code-hub/index.vue";
import PosBranch from "../pos/index.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { PARTNER_MANAGEMENT } from "@/app/infrastructures/misc/RolePermission";
import levelingPartner from "@/app/infrastructures/misc/common-library/LevelingPartner"

@Options({
  components: {
    DetailLayout,
    CreateUpdate,
    Title,
    OverlayPanel,
    Book,
    DetailPartnerInformation,
    DetailContactInformation,
    DetailBankInformation,
    FreezeUnfreezePopup,
    QRCodeProfile,
    DetailRefferalPosInformation,
    PosBranch,
    DetailContractInformation,
    DetailAdditionalInformation
  },
  computed: {
    isEditAble() {
      return checkRolePermission(PARTNER_MANAGEMENT.EDIT);
    }
  }
})
export default class DetailPartner extends Vue {
  tabActive = "detail-partner-pos-parent";
  tabs = [
    { value: "detail-partner-pos-parent", title: "Detail POS Induk" },
    { value: "detail-partner-pos-branch", title: "Daftar POS Cabang & Di Pickup" }
  ];

  get isPosParent() {
    return this.tabActive === "detail-partner-pos-parent";
  }

  created() {
    this.getDetail();
  }

  get getTitle() {
    return `${this.detailData.partnerName}`;
  }

  async getDetail() {
    const isPos = !!(this.$route.name === "detail-partner-pos");
    await PartnerController.getPartnerDetail({
      id: this.id,
      tieringLevel: isPos
    });
  }

  get detailData() {
    return PartnerController.partnerDetail;
  }

  get id(): number {
    return Number(this.$route.params.id);
  }

  // route navigation
  goBack() {
    const path = this.posId
      ? "/pos-cabang"
      : `/partner/${this.partnerTypeUser}`;
    this.$router.push(`${path}`);
  }

  get convertCreatedAt() {
    return formatDate(this.detailData.partnerCreatedAt);
  }

  get convertUpdatedAt() {
    return formatDate(this.detailData.partnerUpdatedAt);
  }

  get convertPartnerBalance() {
    return formatPrice(this.detailData.partnerBalance);
  }

  get isLoading() {
    return PartnerController.isLoading;
  }
  get isError() {
    return PartnerController.isError;
  }
  get errorCause() {
    return PartnerController.errorCause;
  }
  get partnerTypeUser() {
    if (this.detailData.partnerType === "console") {
      return "consolidator";
    } else if (this.detailData.partnerType === "sub-console") {
      return "sub-consolidator";
    } else {
      return "pos";
    }
  }

  get isPos() {
    return this.partnerTypeUser === "pos";
  }

  goToEdit(id: any) {
    this.$router.push(`/partner/${this.partnerTypeUser}/${id}/edit`);
  }

  freezeUnFreezeModal = false;
  partnerSelected: any = "";
  handleFreezeUnFreeze() {
    this.partnerSelected = {
      id: this.detailData.partnerId,
      name: this.detailData.partnerName,
      status: this.detailData.partnerIsBanned,
      type: this.detailData.partnerType
    };
    this.freezeUnFreezeModal = true;
  }

  downloadQRCode() {
    const qrcodeProfile: any = this.$refs.qrcodeProfile;
    qrcodeProfile.download();
  }

  get posId() {
    return AccountController.accountData.account_type_detail.id;
  }

  get level() {
    return levelingPartner(this.detailData.partnerPosTieringLevel);
  }
}
</script>
