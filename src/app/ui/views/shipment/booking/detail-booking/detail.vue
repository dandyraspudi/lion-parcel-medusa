<template>
  <DetailLayout
    :scrollSidebar="false"
    customClass="px-0"
    :onBack="goBack"
    :title="getTitle"
    :loading="isLoading"
    :error="isError"
    :errorType="errorCause"
    :onTryAgain="getDetail"
  >
    <template #top-right>
      <div
        class="flex flex-row rounded-3xl bg-gray-lp-200 px-2 items-center justify-center gap-2 py-1"
      >
        <p class="text-sm text-gray-lp-300 font-semibold">Lihat Data</p>
        <div
          id="toggle_hide_info_detail"
          @click="onChangeToggle"
          :class="
            `toggle-switch inline-block cursor-pointer ${
              isShowInfoDetail
                ? `toggle-active ${'bg-red-lp-100'}`
                : `${'bg-gray-lp-200'}`
            }`
          "
        >
          <div class="toggle-knob bg-white inline-block"></div>
        </div>
      </div>
    </template>
    <template #data>
      <DetailDeliverySection :detailData="detailData" :isShowInfoDetail="isShowInfoDetail" />
      <div class="py-3">
        <hr />
      </div>
      <DetailItemSection :detailData="detailData" />
      <div v-if="isFtzAccount" class="py-3">
        <hr />
      </div>
      <DetailFtzSection
        v-if="isFtzAccount"
        :detailData="detailData"
        :photos="ftzAttachmentMixFiles"
        :sttCipl="detailData.sttFtzCipl"
        :isShowInfoDetail="isShowInfoDetail" 
      />
      <AdditionalInformationSection
        v-if="isInterpack && eligibleAdditionalInfo"
        :email="detailData.sttRecipientEmail"
        :identityNumber="detailData.sttIdentityNumber"
        :interTaXNumber="detailData.sttInterTaxNumber"
        :commodity="detailData.sttCommodityDetail"
        :photos="attachMixFiles"
        :sttCipl="detailData.sttCipl"
        :productTypeName="productTypeName"
        :bookedByCountry="detailData.sttBookedByCountry"
        :isShowInfoDetail="isShowInfoDetail"
      />
      <div class="py-3">
        <hr />
      </div>
      <DetailPaymentSection :detailData="detailData" />
    </template>
    <template #sub-data>
      <DataWrapper :label="statusChipsStyle.title">
        <div class="flex my-1">
          <Chips
            rounded
            class="font-medium"
            :label="statusChipsStyle.label"
            :color="statusChipsStyle.color"
            :textColor="statusChipsStyle.textColor"
          />
          <div v-if="statusChipsStyle.toolTip" class="ml-1 relative">
            <img
              @mouseenter="toggleStatusPanel($event, 'tooltipStatus')"
              @mouseleave="toggleStatusPanel($event, 'tooltipStatus')"
              :src="
                toolTip1
                  ? require('@/app/ui/assets/svg/info-red.svg')
                  : require('@/app/ui/assets/svg/info.svg')
              "
              alt=""
            />
            <OverlayPanel ref="tooltipStatus" appendTo="body">
              <div
                class="text-12px max-w-xs"
                v-sanitize-html="detailData.sttLastStatusDescription"
              />
            </OverlayPanel>
          </div>
        </div>
      </DataWrapper>

      <template v-if="detailData.sttLastStatus?.toLowerCase() !== 'cnx'">
        <DataWrapper :label="statusTroubleChipsStyle.title">
          <div class="flex my-1">
            <Chips
              rounded
              class="font-medium"
              :label="statusTroubleChipsStyle.label"
              :color="statusTroubleChipsStyle.color"
              :textColor="statusTroubleChipsStyle.textColor"
            />
            <div v-if="statusTroubleChipsStyle.toolTip" class="ml-1 relative">
              <img
                @mouseenter="toggleStatusPanel($event, 'tooltipStatusTrouble')"
                @mouseleave="toggleStatusPanel($event, 'tooltipStatusTrouble')"
                :src="
                  toolTip2
                    ? require('@/app/ui/assets/svg/info-red.svg')
                    : require('@/app/ui/assets/svg/info.svg')
                "
                alt=""
              />
              <OverlayPanel ref="tooltipStatusTrouble" appendTo="body">
                {{ detailData.sttWarningStatusDescription }}
              </OverlayPanel>
            </div>
          </div>
        </DataWrapper>
      </template>
      <template v-if="detailData.sttLastStatus?.toLowerCase() === 'cnx'">
        <DataWrapper
          :label="$t('bookingShipment.detail.rejectedDate')"
          :value="formatDate(detailData.sttUpdatedAt)"
          :caption="detailData.sttUpdatedBy"
        />
        <div class="inline-flex">
          <p class="rounded bg-gray-lp-200 text-black-lp-300 p-4">
            {{ detailData.sttReasonMapping?.reasonDescription }}
          </p>
        </div>
      </template>
      <CreateUpdate
        :createdAt="detailData.sttCreatedAt"
        :createdBy="detailData.sttCreatedBy"
        :updatedAt="detailData.sttUpdatedAt"
        :updatedBy="detailData.sttUpdatedBy"
      />
      <LpButton
        customClass="px-1 sm:px-12 py-2.5 text-red-lp-100"
        outline
        v-if="isEditAble && !isSenderAcount && isTempCondition"
        @click="goToEdit($route.query.id, $route.params.id)"
        :title="$t('bookingShipment.action.editBooking')"
      />
      <LpButton
        v-if="detailData.sttIsAllowCancel && !isSenderAcount"
        customClass="px-1 sm:px-8 py-2.5"
        textColor="white"
        :title="$t('bookingShipment.action.cancelBooking')"
        @click="showCancelConfirmation"
      />
      <div class="py-3">
        <hr />
      </div>
      <DataWrapper
        v-if="!isSenderAcount"
        :label="$t('bookingShipment.detail.printReceipt')"
      >
        <LpButton
          @click="print('thermal')"
          class="mt-3 w-48"
          flat
          dense
          iconLeft="printer"
          :title="$t('bookingShipment.detail.printThermalReceipt')"
        />
        <LpButton
          @click="print('thermal-pdf')"
          class="w-48"
          flat
          dense
          iconLeft="printer"
          :title="$t('bookingShipment.detail.printThermalReceiptPDF')"
        />
        <LpButton
          @click="print('basic')"
          class="w-48"
          flat
          iconLeft="invoice"
          dense
          :title="$t('bookingShipment.detail.PrintBasic')"
        />
        <LpButton
          v-if="isInterpack"
          @click="print('commercial-invoice')"
          class="w-48"
          flat
          iconLeft="document-download-outline-grey"
          dense
          :title="$t('bookingShipment.detail.PrintCommercialInvoice')"
        />
      </DataWrapper>
    </template>
  </DetailLayout>

  <DetailRejectPopup
    :custom-path="customPath"
    v-model:isShow="isRejectPopup"
    :sttNumber="detailData.sttNo"
    isDetail
    @success="getDetail"
  />
</template>

<script lang="ts">
import { defineAsyncComponent } from "vue";
import { Options, Vue } from "vue-class-component";
import DetailDeliverySection from "@/app/ui/views/shipment/booking/detail-booking/detail-delivery-section.vue";
import DetailItemSection from "@/app/ui/views/shipment/booking/detail-booking/detail-item-section.vue";
import DetailPaymentSection from "@/app/ui/views/shipment/booking/detail-booking/detail-payment-section.vue";
import DetailFtzSection from "@/app/ui/views/shipment/booking/detail-booking/detail-ftz-section.vue";
import AdditionalInformationSection from "@/app/ui/views/shipment/booking/detail-booking/additional-information-section.vue";
import OverlayPanel from "primevue/overlaypanel";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import { SHIPMENT_STT_BOOKING } from "@/app/infrastructures/misc/RolePermission";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { IS_SENDER_ACCOUNT } from "@/app/infrastructures/misc/Utils";
import { GTMOnProcessSttEvent } from "@/app/infrastructures/misc/gtm-event/custom-events/on-process-stt-events";
import { PodDexController } from "@/app/ui/controllers/PodDexController";
import { ReasonListDex } from "@/data/payload/api/PodDexRequest";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { FlagsPermissionBooking } from "@/feature-flags/flag-booking";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { prefixDisableDimensionC1 } from "@/app/ui/views/shipment/booking/booking-utils";
import mapProductTypeName from "@/app/infrastructures/misc/common-library/ProductTypeNameMapper";
import { debounce } from "lodash";
import { SttDetailRequest } from '@/data/payload/api/BookingRequest';
const DetailRejectPopup = defineAsyncComponent({
  loader: () =>
    import(
      "@/app/ui/views/shipment/booking/detail-booking/detail-reject-popup.vue"
    )
});
@Options({
  components: {
    DetailDeliverySection,
    DetailItemSection,
    DetailPaymentSection,
    DetailFtzSection,
    DetailRejectPopup,
    OverlayPanel,
    AdditionalInformationSection
  }
})
export default class Detail extends Vue {
  isShowInfoDetail = false;
  private debouncedGetBookingDetail = debounce(
    async (id: number, sttNo: string, isAuth: boolean, pageType: string) => {
      try {
        ShipmentBookingController.setLoadingDetailSTT(true);

        await ShipmentBookingController.getSttDetail(
          new SttDetailRequest({
            sttNo: sttNo,
            isWithEligibility: true,
            isAuth: isAuth,
            pageType: pageType
          })
        )
      } catch (error) {
        console.error("Error getBookingDetail:", error);
      } finally {
        ShipmentBookingController.setLoadingDetailSTT(false);
      }
    },
    500
  );
  onChangeToggle() {
    this.isShowInfoDetail = !this.isShowInfoDetail;
    this.debouncedGetBookingDetail(
      this.id,
      this.sttNumber,
      this.isAuth,
      this.isShowInfoDetail ? "stt_detail" : ""
    );
  }
  get getTitle() {
    return `STT : ${this.detailData.sttNo}`;
  }
  get isEditAble() {
    return (
      FlagsPermissionBooking.permission_booking_edit.isEnabled() &&
      this.detailData.sttIsAllowEdit
    );
  }
  get statusChipsStyle() {
    return {
      label: `${this.detailData.sttLastStatus?.toUpperCase()} (${
        this.detailData.sttLastStatusCounter
      }/${this.detailData.sttTotalPiece})`,
      title: "Current Status",
      color: "gray-lp-200",
      textColor: "black-lp-300",
      toolTip: true
    };
  }
  get statusTroubleChipsStyle() {
    return {
      label: this.detailData.sttWarningStatus
        ? this.detailData.sttWarningStatus?.toUpperCase()
        : "-",
      title: this.$t("bookingShipment.detail.troubledStatus"),
      color: this.detailData.sttWarningStatus ? "gray-lp-200" : "white",
      textColor: "black-lp-300",
      toolTip: !!this.detailData.sttWarningStatus
    };
  }
  get isMigratingFromElexys() {
    return process.env.VUE_APP_MIGRATE_FROM_ELEXYS === "true";
  }
  // Get Data
  created() {
    this.getDetail();
  }

  get id(): number {
    return Number(0);
  }

  get sttNumber(): string {
    return String(this.$route.params.id)
  }

  get isAuth(): any {
    return this.$route?.meta?.isAuth;
  }

  async getDetail() {
    await ShipmentBookingController.getSttDetail(
      new SttDetailRequest({
        sttNo: this.sttNumber,
        isWithEligibility: true,
        isAuth: this.isAuth
      })
    );
  }

  // route navigation
  goBack() {
    if (this.$route?.meta?.customPath === "lacak-pengiriman") {
      this.$router.push(
        `${
          IS_SENDER_ACCOUNT ? "" : "/shipment"
        }/lacak-pengiriman/pengiriman-aktif`
      );
    } else {
      this.$router.push(this.customPath);
    }
  }
  get customPath() {
    return this.$route?.meta?.customPath
      ? `/shipment/${this.$route?.meta?.customPath}`
      : `${this.$route?.meta?.bookingPath}`;
  }

  // Handle Get
  get detailData() {
    return ShipmentBookingController.shipmentBookingDetail;
  }
  get isLoading() {
    return ShipmentBookingController.isLoading;
  }
  get isError() {
    return ShipmentBookingController.isError;
  }
  get errorCause() {
    return ShipmentBookingController.isErrorCause;
  }

  // handle overlay panel
  isRejectPopup = false;
  toolTip1 = false;
  toolTip2 = false;
  toggleStatusPanel(event: any, name: string) {
    const refs: any = this.$refs;
    if (name === "tooltipStatus") {
      this.toolTip1 = !this.toolTip1;
    } else {
      this.toolTip2 = !this.toolTip2;
    }
    refs[name].toggle(event);
  }

  // handle print
  async print(type: string) {
    const language = ["INTERPACK", "INTERPACKMAXI"].includes(this.detailData.sttProductTypeName) ? "en" : "id";
    const book: any = await import(
      "@/app/ui/views/shipment/booking/create-booking/payment-detail/book.vue"
    );
    const printType: any = {
      thermal: () =>
        book.default.methods.printThermal(
          this.id,
          language,
          this.detailData.sttNo
        ),
      "thermal-pdf": () =>
        book.default.methods.printBasic(
          this.id,
          0,
          language,
          false,
          true,
          this.detailData.sttNo
        ),
      basic: () =>
        book.default.methods.printBasic(
          this.id,
          1,
          language,
          undefined,
          undefined,
          this.detailData.sttNo,
        ),
      "commercial-invoice": () => {
        if (this.detailData.isNewForm) {
          book.default.methods.directPrintInterpack(
            this.id,
            this.detailData.sttNo
          );
        } else {
          book.default.methods.directPrintInterpackV1(
            this.id,
            this.detailData.sttNo
          );
        }
      }
    };

    printType[type]();
  }

  goToEdit(id: any, sttNo: any) {
    GTMOnProcessSttEvent("on_process_stt_edit", {
      statusStt: this.detailData.sttLastStatus,
      sttNumber: this.detailData.sttNo
    });
    if (this.detailData.isNewForm) {
      this.$router.push({ path: `${this.customPath}/${sttNo}/edit-v3` });
    } else {
      this.$router.push({ path: `${this.customPath}/${sttNo}/edit` });
    }
  }

  async showCancelConfirmation() {
    GTMOnProcessSttEvent("on_process_stt_cnx", {
      sttNumber: this.detailData.sttNo
    });
    if (!IS_SENDER_ACCOUNT) {
      MainAppController.showLoading();
      await PodDexController.getReasonList(
        new ReasonListDex({
          statusCode: "CNX",
          reasonStatus: "active",
          isNotShownEnable: this.detailData.sttLastStatus === "STI"
        })
      );
      MainAppController.closeLoading();
    }
    this.isRejectPopup = true;
  }

  formatDate(date: string) {
    return formatDate(date);
  }

  get isRejectedStatus(): boolean {
    return !!this.detailData.sttLastStatus.match(/^REJECTED$/i);
  }

  get isFtzAccount() {
    if (IS_SENDER_ACCOUNT) return false;
    return !!(
      (AccountController.accountData?.account_location?.city_free_trade_zone ===
        "yes" ||
        this.detailData.sttPiecePerPack ||
        this.detailData.sttNextCommodity ||
        this.detailData.isSttFtz ||
        (this.detailData.sttFtzCipl.length)) &&
      !IS_SENDER_ACCOUNT && this.detailData.isSttFtz
    );
  }

  get isSenderAcount() {
    return IS_SENDER_ACCOUNT;
  }

  get isTempCondition(): boolean {
    return !(
      this.detailData.sttIsCod &&
      !this.detailData.sttIsDfod &&
      this.detailData.sttClient.clientCodConfigAmount ===
        "goods_price,total_tarif"
    );
  }

  get productTypeName() {
    return mapProductTypeName(this.detailData.sttProductTypeName);
  }

  get isInterpack() {
    return ["INTERPACK", "INTERPACKMAXI"].includes(
      this.detailData.sttProductTypeName
    );
  }

  get eligibleAdditionalInfo() {
    return FlagsMedusa.flag_release_interpack_additional_info.isEnabled();
  }

  get isShipmentC1() {
    return this.detailData.sttShipmentId.match(/^C1/gi);
  }

  get allowEditC1Shipment() {
    if (AccountController.accountData.isPosAccount) {
      return (
        prefixDisableDimensionC1(
          String(AccountController.accountData.account_id)
        ) && this.allowAllEdit
      );
    }

    if (AccountController.accountData.isConsoleAccount) {
      return false;
    }

    return this.allowAllEdit;
  }

  get allowAllEdit() {
    return this.isEditAble && !this.isSenderAcount && this.isTempCondition;
  }

  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
  }

  get attachMixFiles() {
    return [
      this.detailData.sttAttachFiles[0],
      this.detailData.sttAttachFiles[1],
      this.detailData.sttKtpImage,
      this.detailData.sttTaxImage
    ].filter((file) => file);
  }
  
  get ftzAttachmentMixFiles() {
    return [
      this.detailData.sttFtzAttachFiles[0],
      this.detailData.sttFtzAttachFiles[1],
      this.detailData.sttFtzKtpImage,
      this.detailData.sttFtzTaxImage
    ].filter((file) => file);
  }
}
</script>

<style scoped>
toggle-switch,
.toggle-switch .toggle-knob {
  -moz-transition: all 0.2s ease-in;
  -webkit-transition: all 0.2s ease-in;
  -o-transition: all 0.2s ease-in;
  transition: all 0.2s ease-in;
}

.toggle-switch {
  height: 23px;
  width: 45px;
  margin: 2px;
  margin-bottom: 5px;
  border-radius: 30px;
  border: solid 1px #d2d6de;
  box-shadow: inset 1px 1px 9px -3px rgba(4, 4, 4, 0.08),
    1px 2px 6px -2px rgba(0, 0, 0, 0.01);
}

.toggle-switch .toggle-knob {
  width: 18px;
  height: 19px;
  border: solid 1px rgba(126, 126, 126, 0.07);
  box-shadow: 0 1px 3px rgba(107, 106, 106, 0.26),
    0 5px 1px rgba(107, 106, 106, 0.13);
  border-radius: 26px;
  margin: 1px 1px;
}

.toggle-switch.toggle-active {
  border: solid 1px transparent;
}

.toggle-switch.toggle-active .toggle-knob {
  margin-left: 24px;
}
</style>
