<!-- eslint-disable prettier/prettier -->
<template>
  <div class="w-full overflow-y-auto pb-8 relative" :class="{'tracking-height': !isForModal}">
    <div v-if="!isForModal">
      <div
        :class="
          `mt-8 flex flex-col justify-start gap-1 lg:gap-0 lg:flex-row lg:justify-between lg:items-center ${
            showSttDetail && !isLoading && !isError ? 'border-b pb-6' : ''
          }`
        "
      >
        <div class="flex flex-row items-center gap-x-3">
          <div class="w-full sm:w-350px">
            <lp-input
              :placeholder="$t('placeholderSTTColumn')"
              v-model="sttNo"
              @change="handleError"
              @enter="trackStt(sttNo)"
              :error="isError"
              :disabled="false"
              :errorIcon="false"
              :format="formatStt"
            />
          </div>
          <lp-button
            :disabled="!sttNo"
            :title="$t('trackingCargo.buttonTracking')"
            textColor="white"
            @click="trackStt(sttNo)"
          />
        </div>
      </div>
    </div>
    <!-- SECTION INPUT TRACKING -->
    <div
      v-if="!isLoading && !showSttDetail && !isError"
      class="empty-state h-full"
    >
      <EmptyState
        customClass="h-fit"
        :customHeaderMessage="errorHedearMessage"
        :data="messageEmptyState"
      />
    </div>
    <ErrorMessage
      v-if="!isLoading && isError"
      :errorType="errorCause"
      :errorImage="alertMessage.image"
      :errorTitle="alertMessage.title"
      :errorMessage="alertMessage.message"
    />
    <div class="w-full flex flex-col pt-8" v-if="isLoading">
      <skeleton width="600px" height="40px" />
      <skeleton class="mt-10" width="800px" height="40px" />
      <skeleton class="mt-3" width="700px" height="20px" />
      <skeleton class="mt-3" width="500px" height="20px" />
      <skeleton class="mt-3" width="800px" height="20px" />
    </div>
    <!-- SECTION HEADER -->
    <!--SECTION HEADER  -->
    <div
      v-if="showSttDetail && !isLoading && !isError"
      class="py-4 sticky bg-white"
    >
      <div class="flex flex-row justify-between items-center">
        <div class="flex flex-row items-center justify-center">
          <div class="flex flex-col" :class="{'gap-1': isForModal}">
            <p class="font-semibold font-montserrat text-gray-lp-300" :class="{'text-xl': isForModal, 'text-2xl': !isForModal}">
              {{ !isSttNumber ? sttNoCache : sttDetail.sttNo }}
            </p>
            <p
              v-if="!isSttNumber && sttDetail.sttNo"
              class="text-16px font-semibold font-montserrat text-gray-lp-300"
            >
              {{ sttDetail.sttNo }}
            </p>
            <p
              v-if="!isShipmentAndNotBookedGenesis"
              class="text-12px text-gray-lp-800 font-montserrat font-medium"
            >
              Dibooking : {{ getBookingDateAndTimezone() }}.
            </p>
          </div>
          <!-- LOGO PRODUCT/COD/DFOD -->
          <div
            class="flex flex-col md:flex-row justify-center items-center ml-3 gap-x-1"
          >
            <img
              v-if="sttDetail.sttId != 0"
              :src="
                require(`@/app/ui/assets/svg/product-logo/${sttDetail.productType.toLowerCase()}-active.svg`)
              "
              class="w-100px h-12"
              :alt="type"
            />
            <img
              v-if="sttDetail.sttIsCod && !sttDetail.sttIsDfod"
              src="@/app/ui/assets/images/cod-logo.png"
              class="w-auto h-10"
              alt="cod-logo"
            />
            <img
              v-if="sttDetail.sttIsCod && sttDetail.sttIsDfod"
              src="@/app/ui/assets/images/dfod-logo.png"
              class="w-auto h-10"
              alt="dfod-logo"
            />

            <img
              v-if="sttDetail.isPriority"
              src="@/app/ui/assets/images/prioritas.webp"
              class="w-auto h-6"
              alt="prioritas-logo"
            />
          </div>
          <div v-if="sttDetail.sttNeedToRelabel" class="relabel-chips ml-4">Perlu relabel</div>
          <!-- LOGO PRODUCT/COD/DFOD -->
        </div>
        <div class="flex flex-row items-center gap-x-3" v-if="!isSenderAccount && !isForModal">
          <lp-button
            v-if="!isShipmentAndNotBookedGenesis"
            :disabled="!showSttDetail"
            @click="togglePanelPrint"
            :title="$t('trackingCargo.buttonPrintReceipt')"
            text-color="white"
            :icon="
              isPanelPrintVisible
                ? `chevron-up-${showSttDetail ? 'white' : 'disable'}`
                : `chevron-down-${showSttDetail ? 'white' : 'disable'}`
            "
          />
          <OverlayPanel ref="panelPrint" appendTo="body" style="width: auto">
            <LpButton
              @click="
                (event: any) => {
                  print('thermal');
                  togglePanelPrint(event);
                }
              "
              class="w-60"
              flat
              dense
              iconLeft="printer"
              title="Print Thermal Resi"
            />
            <hr />
            <LpButton
              @click="
                (event: any) => {
                  print('thermal-pdf');
                  togglePanelPrint(event);
                }
              "
              class="w-60"
              flat
              dense
              iconLeft="document-download-outline-grey"
              title="Print Thermal Resi PDF"
            />
            <hr />
            <LpButton
              @click="
                (event: any) => {
                  print('basic');
                  togglePanelPrint(event);
                }
              "
              class="w-60"
              flat
              dense
              iconLeft="document-download-outline-grey"
              title="Print Basic/Save to PDF"
            />
          </OverlayPanel>
          <lp-button
            v-if="
              dataProfile && !accountIsForeign && !isShipmentAndNotBookedGenesis
            "
            title="Lapor Kendala"
            textColor="red-lp-100"
            outline
            @click="toCreatePusatResolusi"
            :disabled="!showSttDetail"
          />
        </div>
      </div>
      <!-- SECTION DETAIL STT -->
      <div class="flex flex-col w-full">
        <div
          class="py-4 px-4 gap-x-4 flex flex-row mt-4 overflow-scroll md:overflow-hidden"
          :class="{'justify-between': isForModal}"
          style="background: #f5f5f5"
        >
          <!-- STT REVERSE JOURNEY -->
          <div class="flex flex-col gap-y-2 no-stt" :class="[{'no-stt-for-modal': isForModal}, {'text-gray-lp-300': isForModal}]">
            <p class="text-14px font-montserrat font-semibold">
              No. STT
              {{ formattedColumnNameSTT(IS_REVERSE_JOURNEY, isNewStt) }}
            </p>
            <p class="text-14px font-montserrat font-normal pt-1">
              {{ sttDetail.sttNoRef || "-" }}
            </p>
          </div>
          <!-- ESTIMASI DATE -->
          <div class="flex flex-col gap-y-2 estimation-date" :class="[{'estimation-date-for-modal': isForModal}, {'text-gray-lp-300': isForModal}]">
            <p class="text-14px font-montserrat font-semibold">
              {{ isForModal ? $t("trackingCargo.columnsSttDetail.colShipmentTimeForModal") : $t("trackingCargo.columnsSttDetail.colShipmentTime") }}
            </p>
            <p class="text-14px font-montserrat font-normal pt-1">
              {{
                !isSenderAccount
                  ? convertEstimationForNonSender(sttDetail.estimationsDate)
                  : convertEstimationDate(sttDetail.estimationsDate)
              }}
            </p>
          </div>
          <!-- STATUS PAYMENT -->
          <div
            v-if="!isPaid && !isShipmentAndNotBookedGenesis"
            class="flex flex-col gap-y-2 status-payment"
            :class="[{'status-payment-for-modal': isForModal}, {'text-gray-lp-300': isForModal}]"
          >
            <p class="text-14px font-montserrat font-semibold">
              {{ $t("trackingCargo.columnsSttDetail.colStatusPayment") }}
            </p>
            <div
              class="max-w-max"
              v-sanitize-html="
                onStylingPaymentStatus(sttDetail.isPaid, sttDetail.shipmentId)
              "
            />
          </div>
          <!-- STATUS ASSESSSMENT -->
          <div
            v-if="sttDetail.sttAssessmentStatus"
            class="flex flex-col gap-y-2 status-payment"
            :class="[{'status-payment-for-modal': isForModal}, {'text-gray-lp-300': isForModal}]"
          >
            <p class="text-14px font-montserrat font-semibold">
              {{ $t("trackingCargo.columnsSttDetail.colAssessmentStatus") }}
            </p>
            <div
              class="max-w-max"
              v-sanitize-html="
                onStylingAssessmentStatus(sttDetail.sttAssessmentStatus)
              "
            />
          </div>
          <!-- LAST STATUS -->
          <div
            class="flex flex-col gap-y-2 status-payment"
            :class="[{'status-payment-for-modal': isForModal}, {'text-gray-lp-300': isForModal}]"
          >
            <p class="text-14px font-montserrat font-semibold">
              {{ isForModal ? $t("trackingCargo.columnsSttDetail.colCurrentStatusForModal") : $t("trackingCargo.columnsSttDetail.colCurrentStatus") }}
            </p>
            <div class="flex flex-row items-center">
              <div class="rounded-2xl font-semibold bg-gray-lp-200 px-2 py-0">
                <p
                  class="text-14px font-montserrat font-medium items-center whitespace-nowrap pt-1"
                >
                  {{ (sttDetail.status || shipmentHistory?.[0]?.status) ?? "" }}
                </p>
              </div>
              <TooltipV2
                :description="(sttDetail.statusLabel || shipmentHistory?.[0]?.statusLabel) ?? ''"
              />
            </div>
          </div>
          <!-- TOTAL PIECES -->
          <div
            class="flex flex-col gap-y-2 w-16 total-pieces"
            :class="[{'total-pieces-for-modal': isForModal}, {'text-gray-lp-300': isForModal}]"
          >
            <p class="text-14px font-montserrat font-semibold">
              {{ $t("trackingCargo.columnsSttDetail.colPieces") }}
            </p>
            <p class="text-14px font-montserrat font-normal pt-1">
              {{ sttDetail.totalPieces || "-" }}
            </p>
          </div>
          <!-- TOTAL CHARGEABLE WEIGHT -->
          <div :class="`flex flex-col gap-y-2 chargeable-weight ${isPaid ? 'is-paid' : ''} ${isForModal ? 'text-gray-lp-300' : ''}`">
            <p class="text-14px font-montserrat font-semibold">
              {{ $t("trackingCargo.columnsSttDetail.colChargeableWeight") }}
            </p>
            <p class="text-14px font-montserrat font-normal pt-1">
              {{ convertDecimalWithComma(sttDetail.chargeableWeight) || "-" }}
              Kg
            </p>
          </div>
          <!-- ACTION BUTTON DETAIL -->
          <div
            v-if="!isForModal"
            class="flex flex-col pt-3 pl-2 max-w-max"
            style="margin-left: auto;"
          >
            <LpButton
              v-if="showButtonDetailTracking && !isShipmentAndNotBookedGenesis"
              icon="chevron-right-small"
              iconV2
              textColor="red-lp-100"
              outline
              custom="font-bold"
              :title="$t('trackingCargo.buttonShowDetailStt')"
              @click="
                goToDetailShipment(isConsole, isSubConsole, sttDetail.sttNo)
              "
            />
          </div>
        </div>
        <div
          v-show="isFilterShow"
          class="grid grid-rows-2 grid-flow-col gap-4 mt-4 md:py-6 md:px-8"
        >
          <DataWrapper
            fontSize="14"
            :label="$t('trackingCargo.sttDetailInfo.detailShipperName')"
            :value="sttDetail.senderName"
            class="pl-4"
          />
          <DataWrapper
            fontSize="14"
            :label="$t('trackingCargo.sttDetailInfo.detailDistrictOriginCity')"
            :value="sttDetail.originLocation"
            class="pl-4"
          />
          <DataWrapper
            fontSize="14"
            :label="$t('trackingCargo.sttDetailInfo.detailRecipientName')"
            :value="sttDetail.recipientName"
            class="pl-4"
          />
          <DataWrapper
            fontSize="14"
            :label="
              $t('trackingCargo.sttDetailInfo.detailDistrictDestinationCity')
            "
            :value="sttDetail.destinationLocation"
            class="pl-4"
          />
          <DataWrapper v-if="!isSenderAccount && sttDetail.bookedName" fontSize="14" label="Dibooking oleh" class="pl-4">
            <span>
              {{ sttDetail.bookedName }}
            </span>
          </DataWrapper>
          <DataWrapper v-if="!isSenderAccount && sttDetail.name" fontSize="14" label="Dibooking untuk" class="pl-4">
            <span>
              {{ sttDetail.name }}
            </span>
          </DataWrapper>
        </div>
        <div class="flex justify-end border-t border-gray-lp-400">
          <button
            class="focus:outline-none flex flex-row items-center text-black-lp-200 text-12px px-4 py-2 mr-6 border-l border-b border-r border-gray-lp-400 rounded-b shadow"
            @click="() => setFilterShow(!isFilterShow)"
          >
            <div>
              {{
                isFilterShow
                  ? $t("trackingCargo.titleToggleFilterOpen")
                  : $t("trackingCargo.titleToggleFilterClose")
              }}
            </div>
            <svg
              v-if="isFilterShow"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              class="w-4 ml-2"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M11.9646 9.07133L8.5946 5.75533C8.26527 5.43133 7.7326 5.43133 7.40326 5.75533L4.0346 9.07133C3.70526 9.39466 3.70526 9.91933 4.0346 10.2433C4.3626 10.5673 4.8966 10.5673 5.2246 10.2433L7.99993 7.514L10.7733 10.2433C11.1026 10.5673 11.6353 10.5673 11.9646 10.2433C12.1286 10.082 12.2106 9.86933 12.2106 9.65733C12.2106 9.44533 12.1286 9.23266 11.9646 9.07133Z"
                fill="currentColor"
              />
            </svg>
            <svg
              v-else
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              class="w-4 ml-2"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M11.9639 5.75466C11.6359 5.43066 11.1019 5.43066 10.7739 5.75466L7.99924 8.48399L5.22591 5.75466C4.89657 5.43066 4.36391 5.43066 4.03457 5.75466C3.87057 5.91666 3.78857 6.12866 3.78857 6.34066C3.78857 6.55266 3.87057 6.76532 4.03457 6.92666L7.40457 10.2427C7.73391 10.5667 8.26657 10.5667 8.59591 10.2427L11.9646 6.92666C12.2932 6.60332 12.2932 6.07866 11.9639 5.75466Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
      </div>
      <!-- SECTION DETAIL STT -->
    </div>
    <!-- SECTION HEADER -->
    <div
      v-if="showSttDetail && !isLoading && !isError"
      class="flex flex-col mt-3 gap-y-5"
    >
      <div v-if="showSttDetail && !isLoading && !isError">
        <template v-if="!IS_REVERSE_JOURNEY">
          <Tabs
            :modelValue="activeMenu"
            :data="tabHistory"
            :rounded="false"
            :titleSize="16"
            :marginTop="isForModal ? 0 : 6"
          >
            <div v-for="(tracking, index) in trackingList" :key="index">
              <div class="text-16px font-bold text-black-lp-300 mb-2">
                {{ tracking.date }}
              </div>
              <div v-for="(item, idx) in tracking.items" :key="idx">
                <Timeline
                  :item="item"
                  :time="item.time"
                  :active="index === 0 && idx === 0"
                  :status="item.status"
                  :transitLocation="item.transitLocation"
                  :districtCity="item.location"
                  :description="item.description"
                  :tooltip="item.statusLabel"
                  :proofPod="proofPod(item)"
                  :proofAdjustBook="proofAdjustBook(item)"
                  :isVerticalLine="idx < tracking.items?.length - 1"
                  :isHalfVerticalLine="
                    idx === tracking.items?.length - 1 &&
                      index < trackingList?.length - 1
                  "
                  :internationalTime="item.internationalTime"
                  @onClickValue="onClickValue"
                />
              </div>
              <hr v-if="index < trackingList.length - 1" class="my-5" />
            </div>
          </Tabs>
        </template>
        <template v-else>
          <Tabs
            :modelValue="activeMenu"
            @change="onChangeHistoryTabs"
            :data="tabs"
            :rounded="false"
            :titleSize="16"
            :marginTop="isForModal ? 0 : 6"
          >
            <div v-for="(tracking, index) in trackingList" :key="index">
              <div class="text-16px font-bold text-black-lp-300 mb-2">
                {{ tracking.date }}
              </div>
              <div v-for="(item, idx) in tracking.items" :key="idx">
                <Timeline
                  :item="item"
                  :time="item.time"
                  :active="index === 0 && idx === 0"
                  :status="item.status"
                  :transitLocation="item.transitLocation"
                  :districtCity="item.location"
                  :description="item.description"
                  :tooltip="item.statusLabel"
                  :proofPod="proofPod(item)"
                  :proofAdjustBook="proofAdjustBook(item)"
                  :isVerticalLine="idx < tracking.items?.length - 1"
                  :isHalfVerticalLine="
                    idx === tracking.items?.length - 1 &&
                      index < trackingList?.length - 1
                  "
                  :internationalTime="item.internationalTime"
                  @onClickValue="onClickValue"
                />
              </div>
              <hr v-if="index < trackingList.length - 1" class="my-5" />
            </div>
          </Tabs>
        </template>
      </div>
    </div>
    <div
      v-if="isShowAlertMessage"
      class="flex flex-row gap-x-3 absolute border border-gray-lp-400 shadow-md p-4 rounded-md items-start bg-white"
      style="top: 6rem; right: 2px"
    >
      <img
        :src="require('@/app/ui/assets/svg/exclamation-yellow.svg')"
        class="w-6 max-w-none"
        alt="warning"
      />
      <div class="flex flex-col gap-y-2 text-12px xxl:text-14px max-w-xs">
        <p class="text-black-lp-300 font-semibold">{{ alertMessage.title }}</p>
        <p class="text-gray-lp-600" v-sanitize-html="alertMessage.message"></p>
      </div>
    </div>
  </div>
  <div class="hidden"><Book ref="book" /></div>
  <PreviewImage
    :onClose="() => actionModalPreview(false)"
    v-if="showPreviewImage"
    :data="images"
  />
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import EmptyState from "@/app/ui/components/empty-list/index.vue";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import formatDateTrackingHistory from "@/app/infrastructures/misc/common-library/FormatDateTrackingHistory";
import { IS_SENDER_ACCOUNT } from "@/app/infrastructures/misc/Constants";
import removeNewLineWhitespace from "@/app/infrastructures/misc/common-library/RemoveNewLineWhitespace";
import { TrackingController } from "@/app/ui/controllers/TrackingController";
import { TrackingSttListHistory } from "@/domain/entities/TrackingStt";
import OverlayPanel from "primevue/overlaypanel";
import Book from "@/app/ui/views/shipment/booking/create-booking/payment-detail/book.vue";
import PreviewImage from "../component/preview-image-pod.vue";
import router from "@/app/ui/router";
import moment from "moment";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { ShipmentBookingDetail } from "@/domain/entities/ShipmentBooking";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";
import { getTokenNGen } from "@/app/infrastructures/misc/Cookies";
import { NGenController } from "@/app/ui/controllers/NGenController";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";
import debounce from "lodash/debounce";
import dateToDateString from "@/app/infrastructures/misc/common-library/DateToDateString";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import groupBy from "lodash/groupBy";
import Timeline from "../../components/timeline.vue";
import convertDecimalWithComma from "@/app/infrastructures/misc/common-library/ConvertDecimalWithComma";
import { FlagsPermissionPusatResolusiV2 } from "@/feature-flags/flags-pusat-resolusi-v2";
import { SttDetailRequest } from '@/data/payload/api/BookingRequest';


class Props {
  isForModal = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  components: {
    EmptyState,
    Skeleton,
    OverlayPanel,
    Book,
    PreviewImage,
    Tooltip,
    Timeline
  }
})
export default class TrackingSttV2 extends Vue.with(Props) {
  sttNo = "";
  sttNoCache = "";
  showPreviewImage = false;
  images: string[] = [];
  isTrackingTokopedia = false;
  ELIGIBLE_SHOW_ATTACHMENT_REGEX = /^pod$|^dex|^codrej|^crrpic$|^crrcnc$|^rdex|^rdexm|^rtspod|^crrscd$/gi;

  get IS_REVERSE_JOURNEY() {
    if (this.isTrackingTokopedia) return false;
    return (
      this.isReverseJourneyPrefix(this.sttDetail.sttNo) ||
      this.isReverseJourneyPrefix(this.sttDetail.sttNoRef)
    );
  }

  // show filter
  isFilterShow = false;
  setFilterShow(value: boolean) {
    this.isFilterShow = value;
  }

  onStylingPaymentStatus(isPaid: boolean, shipmentId: string) {
    let data = { label: "", style: "" };
    if (!isPaid) {
      if (new RegExp(/^ARA|^ARB/).exec(shipmentId)) {
        data = {
          label: "Pembayaran COD",
          style: "bg-blue-lp-200 text-blue-lp-300"
        };
      } else {
        data = {
          label: "Kurang Bayar",
          style: "bg-yellow-lp-500 text-white"
        };
      }
    } else {
      data = {
        label: "Sudah Lunas",
        style: "bg-green-lp-700 text-white"
      };
    }
    return `<div class='text-14px font-montserrat pt-1 text-left ${data.style} font-medium font-montserrat rounded-md px-3 py-1 whitespace-no-wrap xxl:text-14px'>${data.label}</div>`;
  }

onStylingAssessmentStatus(sttAssessmentStatus: string) {
    let data = { label: "", style: "" };
    switch (sttAssessmentStatus) {
      case "waiting":
        data = {
            label: "Menunggu",
            style: "bg-yellow-lp-500 text-white"
          };
        break;
      case "rejected":
        data = {
            label: "Ditolak",
            style: "bg-red-lp-100 text-white"
          };
        break;
      case "approved":
        data = {
            label: "Diterima",
        style: "bg-green-lp-200 text-white"
          };
        break;
      default:
        break;
    }
    return `<div class='text-14px font-montserrat pt-1 text-left ${data.style} font-medium font-montserrat rounded-md px-3 py-1 whitespace-no-wrap xxl:text-14px'>${data.label}</div>`;
  }

  get isSttNumber() {
    return /^\d{1,2}LP\w+$/g.test(this.sttNoCache);
  }

  get isShipmentAndNotBookedGenesis() {
    return !this.isSttNumber && !this.sttDetail.sttNo;
  }

  created() {
    this.isTrackingTokopedia = this.$route.name === "tracking-stt-tokopedia";
    if (this.isTrackingTokopedia) this.ELIGIBLE_SHOW_ATTACHMENT_REGEX = /.*/;
  }

  mounted() {
    this.refs = this.$refs;
    TrackingController.initTrackingStt();
    this.initFetch();
  }

  initFetch() {
    this.sttNo = this.$route.query["stt-no"] as string;
    if (this.sttNo) {
      this.trackStt(this.sttNo);
    }
  }

  get isSenderAccount() {
    return IS_SENDER_ACCOUNT;
  }

  get showSttDetail() {
    return TrackingController.showSttDetail;
  }

  get dataProfile() {
    return AccountController.accountData.isPosAccount;
  }

  handleError() {
    TrackingController.setError(false);
  }

  formatStt(value: string) {
    return removeNewLineWhitespace(value);
  }

  trackStt = debounce(
    async (stt: string, isSecondCall = false, tab = "current") => {
      if (!this.sttNo) return;
      /*if (!isSecondCall) {
      this.onChangeHistoryTabs("current");
    }*/
      await TrackingController.trackStt({
        sttNo: stt,
        isGetSla: !IS_SENDER_ACCOUNT,
        isSecondCall,
        cache: true,
        isTokopedia: this.isTrackingTokopedia
      });
      this.sttNoCache = this.sttNo;
      this.activeMenu = tab;
      if (!this.isError) this.getDetailShipment();

      if (IS_SENDER_ACCOUNT) GTMCommonEvent("sender_lacak_stt_click");
    },
    500
  );

  get isLoading() {
    return TrackingController.isLoading;
  }

  get isSecondLoading() {
    return TrackingController.isSecondLoading;
  }

  get isError() {
    return TrackingController.isError;
  }

  get errorCause() {
    return TrackingController.errorCause;
  }

  // tabs
  activeMenu = "current";
  onChangeHistoryTabs(value: string) {
    if (value === "others") {
      this.trackStt(this.sttDetail.sttNoRef, true, value);
    } else {
      this.activeMenu = value;
    }
  }
  get tabs() {
    return [
      {
        value: "current",
        title: this.$t("trackingCargo.sttHistoryTitleLowerCase")
      },
      {
        value: "others",
        title: `${this.$t("trackingCargo.sttHistoryTitleLowerCase")} - STT ${
          this.isNewStt
            ? this.$t("trackingCargo.sttBefore")?.toLowerCase()
            : this.$t("trackingCargo.sttReturn")?.toLowerCase()
        }`
      }
    ];
  }

  get tabHistory() {
    return [
      {
        value: "current",
        title: this.$t("trackingCargo.sttHistoryTitleLowerCase")
      }
    ];
  }

  // table stt detail
  isReverseJourneyPrefix(stt: string) {
    if (!stt) return false;
    return stt.match(/^94|^89|^78|^77|^66/gi);
  }
  get isNewStt() {
    return this.isReverseJourneyPrefix(this.sttNoCache);
  }
  get sttDetail() {
    return TrackingController.trackingSttData.sttDetail;
  }

  formattedColumnNameSTT(isReverseJourney: any, isNewStt: any): string {
    if (!isReverseJourney) {
      return this.$t("trackingCargo.sttReturn");
    }
    return isNewStt
      ? this.$t("trackingCargo.sttBefore")
      : this.$t("trackingCargo.sttReturn");
  }

  pagination = {
    page: 1,
    limit: 100
  };

  get isPaid() {
    return TrackingController.trackingSttData.sttDetail.isPaid;
  }

  //table shipment history
  get shipmentHistory() {
    return this.activeMenu === "current"
      ? TrackingController.trackingSttData.sttListTracking
      : TrackingController.trackingSttSecondData.sttListTracking;
  }

  formatDateFromOverseas(item: TrackingSttListHistory, type: string) {
    const formattedDate = new Date(item.statusDate);
    let timezone = item.timezone.replace("GMT", "");
    if (timezone.length < 6) {
      timezone =
        timezone.slice(0, 1) + "0" + timezone.slice(1, timezone.length);
    }
    const result = moment(formattedDate)
      .utcOffset(timezone)
      .format("DD MMMM YYYY, HH:mm");
    return this.accountIsForeign
      ? `${dateToDateString(result, false, true, "en")} MYT`
      : `${result} ${item.timezone} ${
          type === "detail" ? "(Waktu Internasional)" : ""
        }`;
  }

  convertEstimationDate(val: any) {
    if (val === "-" || val === "") return "-";
    const splitDate = val.split(" - ");
    const startDate = moment(splitDate[0]).format("DD MMMM YYYY");
    const endDate = moment(splitDate[1]).format("DD MMMM YYYY");
    return `${startDate} - ${endDate}`;
  }

  convertEstimationForNonSender(estimation: string) {
    if (estimation === "-" || estimation === "") return "-";
    if (this.accountIsForeign) {
      return this.convertEstimationDateEnglish(estimation);
    }

    return this.convertEstimationDate(estimation);
  }

  convertEstimationDateEnglish(val: any) {
    const splitDate = val.split(" - ");
    const startDate = dateToDateString(splitDate[0], false, false, "en");
    const endDate = dateToDateString(splitDate[1], false, false, "en");
    return `${startDate} - ${endDate}`;
  }

  formattedActorNameHistory(item: any) {
    const hubName = item.hubName ? `- ${item.hubName}` : "";
    return item.actorType !== "SYSTEM"
      ? `(${item.actorType}) ${item.actorName} - ${item.createdName} ${hubName}`
      : "";
  }

  formatDateTrackingHistory(statusDate = "", timezone = "") {
    return formatDateTrackingHistory(statusDate, timezone, true, false);
  }

  getBookingDateAndTimezone() {
    const firstBooking = this.shipmentHistory.find(
      ({ status }) => status === "BKD"
    );
    if (firstBooking != null || firstBooking !== undefined) {
      return firstBooking.countryID === "ID"
        ? formatDateTrackingHistory(
            firstBooking.statusDate,
            firstBooking.timezone
          )
        : this.formatDateFromOverseas(firstBooking, "detail");
    }
  }

  get accountIsForeign() {
    return AccountController.accountData.accountIsForeign;
  }

  styleDesc(item: TrackingSttListHistory) {
    let description = item.description;
    if (description.includes("[")) {
      const contactLink = description.substring(
        description.indexOf("[") + 1,
        description.lastIndexOf("]")
      );

      const contactSplited = contactLink.split("-");
      const anchor = contactSplited[0];
      const destination = contactSplited[1];

      const reg = /[[\]']+/g;
      description = item.description
        .replace(reg, "")
        .replace(
          contactLink,
          `<a href=${destination} style='color: blue;' target='_blank'>${anchor}</a>`
        );
    }

    if (item.status.includes("CARGO")) {
      if (description.includes("No. AWB")) {
        return description.replace(
          /No. AWB ([^\s^,]+)/g,
          "<a class='text-red-lp-200 underline cursor-pointer' >No. AWB $1</a>"
        );
      }
      if (description.includes("AWB No.")) {
        return description.replace(
          /AWB No. ([^\s^,]+)/g,
          "<a class='text-red-lp-200 underline cursor-pointer' >AWB No. $1</a>"
        );
      }
      if (description.includes("No. Cargo")) {
        return description.replace(
          /No. Cargo ([^\s^,]+)/g,
          "<a class='text-red-lp-200 underline cursor-pointer' >No. Cargo $1</a>"
        );
      }
      if (description.includes("Cargo No.")) {
        return description.replace(
          /Cargo No. ([^\s^,]+)/g,
          "<a class='text-red-lp-200 underline cursor-pointer' >Cargo No. $1</a>"
        );
      }
      return description;
    } else if (item.status.includes("BAGGING")) {
      if (description.includes("No. Bag")) {
        return description.replace(
          /No. Bag ([^\s^,]+)/g,
          "<a class='text-red-lp-200 underline cursor-pointer' >No. Bag $1</a>"
        );
      }
      if (description.includes("Bag No.")) {
        return description.replace(
          /Bag No. ([^\s^,]+)/g,
          "<a class='text-red-lp-200 underline cursor-pointer' >Bag No. $1</a>"
        );
      }
      return description;
    } else {
      return description;
    }
  }

  get sttStatusRegex(): RegExp {
    const pattern = this.isSenderAccount
      ? "^bkd$|^stt adjusted$"
      : "^bkd$|^stt adjusted$|^stt adjusted pod$";
    return new RegExp(pattern, "gi");
  }

  async onClickValue(data: TrackingSttListHistory) {
    if (data.status.includes("CARGO")) {
      this.onClickCargoStatus(data);
    } else if (data.status.match(this.ELIGIBLE_SHOW_ATTACHMENT_REGEX)) {
      if (data.attachment.length > 0 && data.attachment[0] !== "") {
        this.images = data.attachment;
        !!this.actionModalPreview && this.actionModalPreview(true);
      }
    } else if (data.status.match(this.sttStatusRegex)) {
      if (data.sttWeightAttachFiles.length) {
        this.images = data.sttWeightAttachFiles;
        !!this.actionModalPreview && this.actionModalPreview(true);
      }
    }
  }

  async onClickCargoStatus(data: any) {
    const regex: any = /Cargo Number ([^\s]+)|No. AWB ([^\s]+)|No. Cargo ([^\s]+)|Cargo No. ([^\s]+)|AWB No. ([^\s]+)/g.exec(
      data.description
    );

    const cargoNo =
      regex.length > 1
        ? regex[1]?.replace(",", "") ||
          regex[2]?.replace(",", "") ||
          regex[3]?.replace(",", "") ||
          regex[4]?.replace(",", "") ||
          regex[5]?.replace(",", "")
        : "";

    const newCargo = cargoNo?.replaceAll("</a>", "");
    router.push({
      name: "tracking-cargo",
      query: { "cargo-number": newCargo }
    });
    if (!newCargo) return;
    this.processNGenLogin(newCargo);
  }

  async processNGenLogin(cargoNo: string) {
    let isAuth = false;
    if (!getTokenNGen()) {
      isAuth = await NGenController.onLoginNGen(false);
    } else {
      isAuth = true;
    }
    if (isAuth) {
      await TrackingController.trackingCargo(cargoNo);
    }
  }

  actionModalPreview(boolean: boolean) {
    this.showPreviewImage = boolean;
  }

  get isShowAlertMessage() {
    return (
      this.isError &&
      (this.errorCause === "notfoundstt" || this.errorCause === "unusedstt")
    );
  }

  get alertMessage() {
    switch (this.errorCause) {
      case "notfoundstt":
        return {
          title: this.$t("trackingCargo.error.errDataNotFoundTitle"),
          message: this.$t("trackingCargo.error.errDataNotFoundMsg"),
          image: "data-not-found"
        };
      case "unusedstt":
        return {
          title: this.$t("trackingCargo.error.errUnusedTitle"),
          message: this.$t("trackingCargo.error.errUnusedMsg"),
          image: "data-not-found"
        };
      default:
        return {
          title: "",
          message: "",
          image: ""
        };
    }
  }

  refs: any = {};
  togglePanelPrint(event: any) {
    this.refs.panelPrint?.toggle(event);
  }
  get isPanelPrintVisible() {
    return this.refs.panelPrint?.visible;
  }

  async print(type: string) {
    const internationalProducts = ["INTERPACK", "INTERPACKMAXI"];
    const language = internationalProducts.includes(this.sttDetail.productType) ? "en" : "id";
    const book: any = await import(
      "@/app/ui/views/shipment/booking/create-booking/payment-detail/book.vue"
    );
    const printType: any = {
      thermal: () =>
        book.default.methods.printThermal(
          this.sttDetail.sttId,
          language,
          this.sttDetail.sttNo,
        ),
      "thermal-pdf": () =>
        book.default.methods.printBasic(
          this.sttDetail.sttId,
          0,
          language,
          false,
          true,
          this.sttDetail.sttNo,
        ),
      basic: () =>
        book.default.methods.printBasic(
          this.sttDetail.sttId,
          1,
          language,
          false,
          false,
          this.sttDetail.sttNo,
        )
    };

    printType[type]();
  }

  get isErrorShipmentDetail() {
    return ShipmentBookingController.isError;
  }
  get errorCauseShipmentDetail() {
    return ShipmentBookingController.isErrorCause;
  }
  get isLoadingShipmentDetail() {
    return ShipmentBookingController.isLoading;
  }
  get shipmentBookingDetail(): ShipmentBookingDetail {
    return ShipmentBookingController.shipmentBookingDetail;
  }

  get showButtonDetailTracking() {
    const accountCityCode =
      AccountController.accountData.account_location?.city_code;

    const isAvailable =
      !this.isLoadingShipmentDetail &&
      !this.isErrorShipmentDetail &&
      !this.errorCauseShipmentDetail;

    if (this.isConsole || this.isSubConsole) {
      return (
        isAvailable &&
        (this.shipmentBookingDetail.sttOriginCityId === accountCityCode ||
          this.shipmentBookingDetail.sttDestinationCityId === accountCityCode)
      );
    }
    return isAvailable;
  }

  get isConsole() {
    return AccountController.accountData.account_type_detail.type === "console";
  }
  get isSubConsole() {
    return (
      AccountController.accountData.account_type_detail.type === "sub-console"
    );
  }

  getDetailShipment() {
    ShipmentBookingController.getSttDetail(new SttDetailRequest({
      id: this.sttDetail.sttId || 0,
      isAuth: !(this.isConsole || this.isSubConsole),
      pageType: "tracking",
      sttNo: this.sttNo
    }));
  }

  goToDetailShipment(isConsole: boolean, isSubConsole: boolean, sttId: number) {
    if (IS_SENDER_ACCOUNT) {
      return window.open(`/lacak-pengiriman/${sttId}`, "_blank");
    }
    const result = isConsole || isSubConsole ? `shipment/on-process-stt` : `booking`;
    window.open(`/${result}/${sttId}`, "_blank");
  }

  toCreatePusatResolusi() {
    dataLayer("laporkan_kendala_tracking_clicked", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
    let pusatResolusi = `/pusat-resolusi/create?sttNo=${this.sttDetail.sttNo}`
    if(FlagsPermissionPusatResolusiV2.permission_pusat_resolusi_buat_kendala.isEnabled()) {
      pusatResolusi = `/pusat-resolusi-v2/create?sttNo=${this.sttDetail.sttNo}`
    }
    this.$router.push(pusatResolusi);
  }

  get messageEmptyState() {
    return this.$t("trackingCargo.error.errMessageEmpty");
  }

  get errorHedearMessage() {
    return this.$t("trackingCargo.error.errMessageEmptyTitle");
  }

  // new
  get trackingList() {
    const groupedDataObject = groupBy(this.shipmentHistory, "groupDate");
    const data: any = [];
    Object.entries(groupedDataObject).forEach(([date, items]) => {
      data.push({
        date: dateToDateString(date, true),
        items: items.map((item: TrackingSttListHistory, index: number) => {
          const time =
            item.countryID === "ID"
              ? formatDateTrackingHistory(
                  item.statusDate,
                  item.timezone,
                  true,
                  false
                )
              : this.formatDateFromOverseas(item, "list");

          const internationalTime =
            item.countryID !== "ID" &&
            item.countryID !== "" &&
            !this.accountIsForeign
              ? "Waktu International"
              : "";

          return {
            ...item,
            time: item.timezone ? time.split(", ")[1] : "-",
            transitLocation: this.formattedActorNameHistory(item),
            description: this.styleDesc(item),
            internationalTime: internationalTime
          };
        })
      });
    });

    return data;
  }

  proofPod(item: TrackingSttListHistory) {
    return (
      item.status.match(this.ELIGIBLE_SHOW_ATTACHMENT_REGEX) &&
      item.attachment.length > 0 &&
      item.attachment[0] !== ""
    );
  }

  proofAdjustBook(item: TrackingSttListHistory) {
    return (
      item.status.match(this.sttStatusRegex) &&
      item.sttWeightAttachFiles?.length
    );
  }

  convertDecimalWithComma(value: number) {
    return convertDecimalWithComma(value, 2);
  }
}
</script>
<style scoped>
.tracking-height {
  height: calc(calc(100vh / var(--viewport-scale)) - 120px);
}
.table > ::v-deep(div:first-child) {
  margin: 0;
  padding: 0;
  border-style: none;
}
.table ::v-deep(tr:last-child td) {
  border-bottom: 0;
}
.table ::v-deep(.koli) {
  width: 10%;
}
.table ::v-deep(#table-key) {
  margin: 0;
}
.table-min-width {
  min-width: 1000px;
}
@media only screen and (max-width: 640px) {
  .empty-state ::v-deep(img) {
    width: 60%;
  }
  .empty-state ::v-deep(p) {
    text-align: center;
  }
}

div.sticky {
  @media (max-height: 640px) {
    position: relative !important;
    top: 0 !important;
    z-index: 10 !important;
  }

  @media (min-width: 640px) {
    position: -webkit-sticky;
    position: sticky;
    top: 0;
    z-index: 10;
  }

}

.h-fit {
  height: auto;
}

.no-stt, .no-stt p {
  width: 10rem;

  @media (min-width: 768px) {
    width: 14%;
  }
}

.no-stt p {
  @media (min-width: 768px) {
    width: 100%;
  }
}

.estimation-date, .estimation-date p {
  width: 15rem;

  @media (min-width: 768px) {
    width: 20%;
  }
}

.estimation-date p {
  @media (min-width: 768px) {
    width: 100%;
  }
}

.status-payment, .status-payment > p {
  width: 8rem;

  @media (min-width: 768px) {
    width: 15%;
  }
}

.status-payment > p {
  @media (min-width: 768px) {
    width: 100%;
  }
}

.total-pieces, .total-pieces p {
  width: 4rem;

  @media (min-width: 768px) {
    width: 7%;
  }
}

.total-pieces p {
  @media (min-width: 768px) {
    width: 100%;
  }
}

.chargeable-weight, .chargeable-weight p {
  width: 11rem;

  @media (min-width: 768px) {
    width: 25%;
  }
}

.chargeable-weight p {
  @media (min-width: 768px) {
    width: 100%;
  }
}

.chargeable-weight.is-paid {
  width: 11rem;

  @media (min-width: 768px) {
    width: 25%;
  }
}

.no-stt-for-modal {
  width: 176.33px;
}

.estimation-date-for-modal {
  width: fit-content;
}
</style>
