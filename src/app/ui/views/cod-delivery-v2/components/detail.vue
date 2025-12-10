<template>
  <DetailLayout
    :onBack="goBack"
    :error="errorCause.length"
    :errorType="errorCause"
    :onTryAgain="fetchDetailCourier"
    :loading="detailCourierLoading"
    fullPage
  >
    <template #title>
      <span>{{ detail.title }}</span>
    </template>
    <template #data>
      <div class="h-full overflow-y-auto">
        <div class="flex flex-row justify-between items-center">
          <DatePicker
            v-model="filterDate"
            @selected="onFilterDate"
            :maxDate="maxDate"
          />
          <button
            v-if="pendingReconcileData.length"
            class="collect-remaining-button py-2 px-4 rounded-md text-red-lp-100 font-bold flex flex-row items-center"
            @click="onClickOpenPopupAmountDue"
          >
            Cek sisa setoran kemarin
            <Icons name="chevron-right" class="text-red-lp-100 ml-3" />
          </button>
        </div>
        <Card class="p-4 mb-4 mt-3" rounded="2xl">
          <div class="flex flex-row items-center justify-between">
            <div class="flex flex-row" style="margin-right: 40px;">
              <DataWrapper
                label="Nama Kurir"
                :value="
                  !detailCourierLoading &&
                    dashboardDeliveryCourierDetail.fullname
                "
              >
                <Skeleton
                  v-if="detailCourierLoading"
                  class="mt-2"
                  width="10rem"
                />
              </DataWrapper>
              <DataWrapper label="No. handphone" style="margin-left: 40px;">
                <button
                  v-if="!detailCourierLoading"
                  class="flex flex-row items-center text-xs xxl:text-sm"
                  @click="onClickWhatsapp"
                >
                  {{ dashboardDeliveryCourierDetail.phoneNumber }}
                  <img
                    class="ml-2"
                    src="@/app/ui/assets/svg/ics_f_whatsapp.svg"
                    alt="wa-icon"
                  />
                </button>
                <Skeleton v-else class="mt-2" width="10rem" />
              </DataWrapper>
              <DataWrapper
                label="Kurir ID"
                :value="
                  !detailCourierLoading &&
                    dashboardDeliveryCourierDetail.courierId
                "
                style="margin-left: 40px;"
              >
                <Skeleton
                  v-if="detailCourierLoading"
                  class="mt-2"
                  width="5rem"
                />
              </DataWrapper>
              <DataWrapper
                label="Partner"
                :value="!detailCourierLoading && partnerName"
                style="margin-left: 40px;"
              >
                <Skeleton
                  v-if="detailCourierLoading"
                  class="mt-2"
                  width="15rem"
                />
              </DataWrapper>
              <DataWrapper
                label="3LC"
                :value="!detailCourierLoading && courier3lc"
                style="margin-left: 40px;"
              >
                <Skeleton
                  v-if="detailCourierLoading"
                  class="mt-2"
                  width="10rem"
                />
              </DataWrapper>
            </div>
            <div class="flex flex-row">
              <lp-button
                outline
                title="Download detail kurir"
                text-color="red-lp-100"
                iconLeft="ics_o_download"
                @click="downloadDetail"
              />
              <lp-button
                v-if="showButtonDeposit"
                class="pl-3"
                :title="detail.setor"
                text-color="white"
                :iconV2="true"
                iconColor="white"
                iconLeft="icon-withdraw"
                iconGroupHoverColor=""
                @click="downloadDeposit"
              />
            </div>
          </div>
          <div
            class="my-4 flex flex-row px-6 py-4 total-stt-collect text-red-lp-100 font-semibold text-xl rounded-md"
          >
            <div
              class="flex flex-row items-center w-1/2 justify-between border-r border-pink-lp-300"
              style="padding-right: 30px;"
            >
              <div>Total uang harus disetor</div>
              <div class="text-2xl font-bold">
                {{ codAmountDepositPending }}
              </div>
            </div>
            <div
              class="flex flex-row items-center w-1/2 justify-between"
              style="padding-left: 30px;"
            >
              <div>Total STT harus disetor</div>
              <div class="font-semibold">
                <span class="font-bold text-2xl">{{ sttDepositTotal }} STT</span
                >{{ " " }}({{ sttDepositTotalPieces }}
                koli)
              </div>
            </div>
          </div>
          <div class="flex flex-row items-center text-base text-gray-lp-800">
            <div class="w-1/4">
              <div class="flex flex-row items-center">
                <img
                  class="mr-1"
                  src="@/app/ui/assets/svg/ics_o_cod_amount.svg"
                  alt="cod-amount-icon"
                />
                Total uang COD
              </div>
              <div class="text-gray-lp-300 font-bold text-xl mt-1">
                {{ totalCodAmount }}
              </div>
              <div
                class="flex flex-row items-center justify-between text-sm mt-2"
              >
                <div class="flex flex-col">
                  Harus disetor
                  <div class="font-bold text-red-lp-100">
                    {{ pendingCodAmount }}
                  </div>
                </div>
                <div class="flex flex-col">
                  Sudah disetor
                  <div class="font-bold text-gray-lp-300">
                    {{ collectedCodAmount }}
                  </div>
                </div>
              </div>
            </div>
            <div
              class="mx-4 border-r border-gray-lp-1400"
              style="height: 100px;"
            />
            <div class="w-1/4">
              <div class="flex flex-row items-center">
                <img
                  class="mr-1"
                  src="@/app/ui/assets/svg/ics_o_dex_package.svg"
                  alt="cod-amount-icon"
                />
                DEX
              </div>
              <div class="text-gray-lp-300 mt-1">
                <div class="text-xl font-bold inline">{{ totalDex }} STT</div>
                {{ " " }} ({{ totalPiecexDex }} koli)
              </div>
              <div
                class="flex flex-row items-center justify-between text-sm mt-2"
              >
                <div class="flex flex-col">
                  Harus disetor
                  <div class="text-red-lp-100 text-xs inline">
                    <div class="text-sm font-bold inline">
                      {{ pendingDex }} STT
                    </div>
                    {{ " " }} ({{ pendingPiecexDex }} koli)
                  </div>
                </div>
                <div class="flex flex-col">
                  Sudah disetor
                  <div class="text-gray-lp-300 text-xs inline">
                    <div class="text-sm font-bold inline">
                      {{ collectedDex }} STT
                    </div>
                    {{ " " }} ({{ collectedPiecexDex }} koli)
                  </div>
                </div>
              </div>
            </div>
            <div
              class="mx-4 border-r border-gray-lp-1400"
              style="height: 100px;"
            />
            <div class="w-1/4">
              <div class="flex flex-row items-center">
                <img
                  class="mr-1"
                  src="@/app/ui/assets/svg/ics_o_cod_rej.svg"
                  alt="cod-amount-icon"
                />
                CODREJ
              </div>
              <div class="text-gray-lp-300 mt-1">
                <div class="text-xl font-bold inline">
                  {{ totalCodrej }} STT
                </div>
                {{ " " }} ({{ totalPiecesCodrej }} koli)
              </div>
              <div
                class="flex flex-row items-center justify-between text-sm mt-2"
              >
                <div class="flex flex-col">
                  Harus disetor
                  <div class="text-red-lp-100 text-xs inline">
                    <div class="text-sm font-bold inline">
                      {{ pendingCodRej }} STT
                    </div>
                    {{ " " }} ({{ pendingPiecesCodrej }} koli)
                  </div>
                </div>
                <div class="flex flex-col">
                  Sudah disetor
                  <div class="text-gray-lp-300 text-xs inline">
                    <div class="text-sm font-bold inline">
                      {{ collectedCodrej }} STT
                    </div>
                    {{ " " }} ({{ collectedPieceCodrej }} koli)
                  </div>
                </div>
              </div>
            </div>
            <div
              class="mx-4 border-r border-gray-lp-1400"
              style="height: 100px;"
            />
            <div class="w-1/4 pr-4">
              <div class="flex flex-row items-center">
                <img
                  class="mr-1"
                  src="@/app/ui/assets/svg/ics_o_on_delivery.svg"
                  alt="cod-amount-icon"
                />
                Progress Pengiriman
              </div>
              <div class="text-gray-lp-300 mt-1">
                <div class="text-xl font-bold inline">
                  {{ totalInDelivery }} STT
                </div>
                {{ " " }} ({{ totalPiecesInDelivery }} koli)
              </div>
              <div
                class="flex flex-row items-center justify-between text-sm mt-2"
              >
                <div class="flex flex-col">
                  DEL
                  <div class="text-red-lp-100 text-xs inline">
                    <div class="text-sm font-bold inline">
                      {{ totalDelInDelivery }} STT
                    </div>
                    {{ " " }} ({{ totalPiecesDelInDelivery }} koli)
                  </div>
                </div>
                <div class="flex flex-col">
                  POD/CODREJ/DEX
                  <div class="text-gray-lp-300 text-xs inline">
                    <div class="text-sm font-bold inline">
                      {{ totalPodCodrejDex }} STT
                    </div>
                    {{ " " }} ({{ totalPiecesPodCodrejDex }} koli)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Tabs
          :modelValue="activeMenu"
          @change="onChangeTabs"
          :data="tabs"
          :rounded="false"
          :titleSize="16"
          :gap="10"
        >
          <template v-if="activeMenu === 'detail-stt'">
            <Accordion
              v-model="successDeliveryExpand"
              label="Pengiriman berhasil"
              class="font-montserrat font-semibold text-20px text-black-lp-200 mb-3"
              :border-header="
                `border border-green-lp-400 ${
                  successDeliveryExpand ? 'accordion-radius' : ''
                }`
              "
              mainBorderEdge=""
              border-body="accordion-body-radius "
              custom-class="p-4 rounded-xl rounded-t-xl py-4"
              :chevrons="['chevron-up', 'chevron-down']"
              customLabel
            >
              <template #custom-label>
                <div class="text-green-lp-400 font-semibold text-base">
                  Pengiriman berhasil:
                  <span class="font-bold"
                    >{{ successfulDeliverySummary.count }} STT</span
                  >
                  {{ " " }}
                  <span class="font-normal"
                    >({{ successfulDeliverySummary.pieces }} koli)</span
                  >
                </div>
              </template>
              <div
                class="overflow-auto relative cod-reconcile-detail-courier-table"
              >
                <TableV2
                  class="my-2"
                  :columns="columnSuccessful"
                  :data="successfulDelivery"
                  :isShowPagination="false"
                  isNoPaddingBottom
                  :borderBottom="false"
                  :borderTop="false"
                  :isSpaceTop="false"
                  :loading="successDeliveryLoading"
                  iconColor="green-lp-100"
                  pinnedSubstractHeight="220px"
                />
              </div>
              <EmptyState
                v-if="successfulDelivery.length === 0"
                customClass="text-sm text-center cod-reconcile-detail-empty-state"
                style="width: 320px"
                customHeaderMessage="Belum ada pengiriman"
                customMessage="Semua data pengiriman (Gagal, berhasil & 
  dalam pengiriman) akan tercatat disini!"
              />
            </Accordion>

            <Accordion
              v-model="failedDeliveryExpand"
              label="Pengiriman gagal"
              class="font-montserrat font-semibold text-20px text-black-lp-200 mb-3"
              :border-header="
                `border-failed-delivery ${
                  failedDeliveryExpand ? 'accordion-radius' : ''
                }`
              "
              mainBorderEdge=""
              border-body="accordion-body-radius "
              custom-class="p-4 rounded-xl rounded-t-xl py-4"
              :chevrons="['chevron-up', 'chevron-down']"
              customLabel
            >
              <template #custom-label>
                <div class="text-red-lp-100 font-semibold text-base">
                  Pengiriman gagal:
                  <span class="font-bold"
                    >{{ failedDeliverySummaryTotalStt }} STT</span
                  >
                  {{ " " }}
                  <span class="font-normal"
                    >({{ failedDeliverySummaryTotalPieces }} koli)</span
                  >
                </div>
              </template>
              <div
                class="overflow-auto relative cod-reconcile-detail-courier-table"
              >
                <TableV2
                  class="my-2"
                  :columns="columnFailed"
                  :data="failedDelivery"
                  :isShowPagination="false"
                  isNoPaddingBottom
                  :borderBottom="false"
                  :borderTop="false"
                  :isSpaceTop="false"
                  :loading="failedDeliveryLoading"
                  iconColor="green-lp-100"
                  pinnedSubstractHeight="150px"
                />
              </div>
              <EmptyState
                v-if="failedDelivery.length === 0"
                customClass="text-sm text-center cod-reconcile-detail-empty-state"
                style="width: 320px"
                customHeaderMessage="Belum ada pengiriman"
                customMessage="Semua data pengiriman (Gagal, berhasil & 
  dalam pengiriman) akan tercatat disini!"
              />
            </Accordion>

            <div class="h-full overflow-y-auto">
              <Accordion
                v-if="type === 'courier'"
                v-model="onDeliveryExpand"
                label="Dalam pengiriman"
                class="font-montserrat font-semibold text-20px text-black-lp-200"
                :border-header="
                  `border-on-delivery ${
                    onDeliveryExpand ? 'accordion-radius' : ''
                  }`
                "
                mainBorderEdge=""
                border-body="accordion-body-radius "
                custom-class="p-4 rounded-xl rounded-t-xl py-2"
                :chevrons="['chevron-up', 'chevron-down']"
                customWidthHeader="w-19/20"
                customLabel
              >
                <template #custom-label>
                  <div class="flex flex-row justify-between items-center">
                    <div class="text-gray-lp-300 font-semibold text-base">
                      Dalam pengiriman:
                      <span class="font-bold"
                        >{{ onDeliverySummary.count }} STT</span
                      >
                      {{ " " }}
                      <span class="font-normal"
                        >({{ onDeliverySummary.pieces }} koli)</span
                      >
                    </div>
                    <DatePicker
                      class="w-1/4"
                      v-model="onDeliveryFilterDate"
                      :maxDate="maxDate"
                      :showButtonBar="true"
                      @click="
                        (e) => {
                          e.stopPropagation();
                        }
                      "
                      @selected="onDeliveryDateSelected"
                      @clear="onDeliveryDateSelected"
                    />
                  </div>
                </template>
                <div
                  class="overflow-auto relative cod-reconcile-detail-courier-table"
                >
                  <TableV2
                    class="my-2"
                    :columns="columnOnDelivery"
                    :data="onDelivery"
                    :isShowPagination="false"
                    isNoPaddingBottom
                    :borderBottom="false"
                    :borderTop="false"
                    :isSpaceTop="false"
                    :loading="onDeliveryLoading"
                    iconColor="green-lp-100"
                    pinnedSubstractHeight="150px"
                  />
                </div>
                <EmptyState
                  v-if="onDelivery.length === 0"
                  customClass="text-sm text-center cod-reconcile-detail-empty-state"
                  style="width: 320px"
                  customHeaderMessage="Belum ada pengiriman"
                  customMessage="Semua data pengiriman (Gagal, berhasil & 
dalam pengiriman) akan tercatat disini!"
                />
              </Accordion>
            </div>
          </template>

          <!-- history amount -->
          <template v-else-if="activeMenu === 'riwayat-setor-uang'">
            <div
              :class="
                `${
                  dataHistoryAmount.length ? 'border border-1 rounded-lg' : ''
                }`
              "
            >
              <TableV2
                :columns="columns"
                :data="dataHistoryAmount"
                :loading="isLoading"
                @request="getHistoryAmount"
                :errorCause="errorCause"
                :isSpaceTop="false"
                isNoPaddingBottom
                bgHeader="bg-white"
                :borderBottom="false"
                :borderTop="false"
                hidePagination
              />
            </div>
          </template>

          <!-- history package -->
          <template v-else-if="activeMenu === 'riwayat-setor-paket'">
            <div
              :class="
                `${
                  dataHistoryPackage.length ? 'border border-1 rounded-lg' : ''
                }`
              "
            >
              <TableV2
                :columns="columnsPackage"
                :data="dataHistoryPackage"
                :loading="isLoading"
                @request="getHistoryPackage"
                :errorCause="errorCause"
                :isSpaceTop="false"
                isNoPaddingBottom
                bgHeader="bg-white"
                :borderBottom="false"
                :borderTop="false"
                hidePagination
              />
            </div>
          </template>
        </Tabs>
      </div>

      <PopupSetorHarian
        v-if="popupSetorHarianModelValue"
        v-model="popupSetorHarianModelValue"
        :detailDataCourier="detailDataCourier"
        :filterDate="dailyDepositDateFilterDateString"
        :isPicShuttle="type === 'pic'"
        :type="type"
        @close="onCloseDepositDaily"
      />
      <PopupHarusDisetor
        v-if="openPopupAmountDue"
        v-model="openPopupAmountDue"
        :detailDataCourier="detailDataCourier"
        :filterDate="filterDate"
        @deposit="openDailyDepositFromAmountDue"
        @close="closeAmountDue"
      />
      <WidgetDownload />
      <PopupBerhasilSetorPaket
        v-model:modelValue="modalPopUpBerhasilSetorPaket"
        :isSetorUang="activeMenu === 'riwayat-setor-uang'"
        :data="detailSetorUang"
      />
    </template>
  </DetailLayout>
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Accordion from "@/app/ui/components/accordion/index.vue";
import { getHubData } from "@/app/infrastructures/misc/Cookies";
import {
  formatDateNormal,
  formatPrice,
  formatPriceRP,
  whatsapp
} from "@/app/infrastructures/misc/Utils";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import {
  CourierPartnerCodDashboard,
  DetailCourierPerStatusCodDashboardData
} from "@/domain/entities/Dashboard";
import PopupSetorHarian from "../components/popup-setor-harian-kurir-v2.vue";
import { FlagsPermissionCodReconcile } from "@/feature-flags/cod-reconcile";
import { CodReconcileController } from "@/app/ui/controllers/CodReconcileController";
import {
  CourierDetailApiRequest,
  CourierDetailPendingReconcile,
  CourierSummary,
  SttInDelivery,
  CourierHistory
} from "@/domain/entities/CodReconcile";
import PopupHarusDisetor from "@/app/ui/views/cod-delivery-v2/components/popup-harus-disetor.vue";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { GetCourierNotes } from "@/data/payload/api/CodReconcileApiRequest";
import PopupBerhasilSetorPaket from "./popup-berhasil-setor-paket.vue";
import moment from "moment";
import { configDates } from "@/app/infrastructures/misc/common-library/modules/Date";

@Options({
  components: {
    Accordion,
    PopupSetorHarian,
    PopupHarusDisetor,
    PopupBerhasilSetorPaket
  }
})
export default class Detail extends Vue {
  successDeliveryExpand = false;
  failedDeliveryExpand = false;
  onDeliveryExpand = false;
  dailyDepositFromAmountDue = false;
  openPopupAmountDue = false;
  onDeliveryFilterDate?: Date = new Date();
  summaryDetail = new CourierSummary();
  deliverySummaryDetail = new CourierSummary();
  formatPrice = formatPrice;
  filterDate = new Date();
  pendingReconcileData: CourierDetailPendingReconcile[] = [];
  dailyDepositDateFilterDate: any = null;
  isFromPopupAmountDue = false;

  // loader
  successDeliveryLoading = false;
  failedDeliveryLoading = false;
  onDeliveryLoading = false;
  detailCourierLoading = false;

  errorCause = "";
  isLoading = false;

  dataHistoryAmount: any = [];
  dataHistoryPackage: any = [];
  modalPopUpBerhasilSetorPaket = false;
  detailSetorUang = new CourierHistory();

  mounted() {
    this.filterDate = this.date;
    this.dailyDepositDateFilterDate = this.date;
    DashboardController.setPhoneNumberCourier(this.driverPhone);
    DashboardController.setFilterDateCodDashboard(this.date);
    DashboardController.setSttDataCourierData([]);
    this.fetchDetailCourier();
  }
  get maxDate() {
    return new Date();
  }
  get driverPhone(): string {
    return decodeURIComponent(
      this.$route.query["driver-phone"] as string
    ).replaceAll("+", "");
  }
  get dashboardDeliveryCourierDetail() {
    return CodReconcileController.dashboardDeliveryCourierDetail;
  }

  get partnerName() {
    const splittedString = this.dashboardDeliveryCourierDetail.partnerName.split(
      " "
    );
    return splittedString.slice(0, splittedString.length - 1).join(" ");
  }

  get courier3lc() {
    const splittedString = this.dashboardDeliveryCourierDetail.partnerName.split(
      " "
    );

    const splitted3lc = splittedString[splittedString.length - 1].split("-");

    return splitted3lc[0].replace("[", "");
  }

  formattedDate(date: string) {
    if (!date) return "-";

    const timezone =
      AccountController.accountData.account_type_detail.partnerLocation?.city
        ?.timezone;
    const utcOffset = timezone.replace("GMT+", "+0").replace(":", "");
    const tzName = configDates(timezone)["id"];

    const formatDate = moment(date)
      .utcOffset(utcOffset)
      .format("DD MMM YYYY, HH.mm");

    return `${formatDate} ${tzName}`;
  }

  get columns() {
    return [
      {
        name: "Tanggal",
        styleHead: "w-20 text-left whitespace-no-wrap",
        render: (item: CourierHistory) => {
          return `<div class="overflow-ellipsis text-left">${this.formattedDate(
            item.updatedAt
          )}</div>`;
        }
      },
      {
        name: "Nominal uang",
        styleHead: "w-20 text-left whitespace-no-wrap",
        render: (item: CourierHistory) => {
          return `<div class="overflow-ellipsis text-left">${this.formatPrice(
            item.amount
          )}</div>`;
        }
      },
      {
        name: "Total STT",
        styleHead: "w-20 text-left whitespace-no-wrap",
        render: (item: CourierHistory) => {
          return `<div class="overflow-ellipsis text-left">
            <span class="font-bold">
              ${item.stt.length} STT
            </span>
            (${item.totalPiece} koli)
            </div>`;
        }
      },
      ...this.columnsEnd
    ];
  }

  get columnsEnd() {
    return [
      {
        name: "Catatan",
        styleHead: "w-50 text-left whitespace-no-wrap",
        render: (item: CourierHistory) => {
          return `<div class="overflow-ellipsis text-left break-all">${item?.note || "-"}</div>`;
        }
      },
      {
        name: "Detail",
        key: "button_column",
        styleHead: "w-20 text-left",
        styleButton: (item: CourierHistory) => {
          return {
            flat: true,
            compact: true,
            outline: false,
            title: "Lihat detail",
            textColor: "blue-lp-700",
            customClass: "font-semibold underline text-base",
            small: false,
            clickFunction: () => this.popUpBerhasilSetorPacket(item)
          };
        }
      }
    ];
  }

  get columnsPackage() {
    return [
      {
        name: "Tanggal",
        styleHead: "w-20 text-left whitespace-no-wrap",
        render: (item: CourierHistory) => {
          return `<div class="overflow-ellipsis text-left">${this.formattedDate(item.updatedAt)}</div>`;
        }
      },
      {
        name: "Total STT",
        styleHead: "w-20 text-left whitespace-no-wrap",
        render: (item: CourierHistory) => {
          return `<div class="overflow-ellipsis text-left">
            <span class="font-bold">
              ${item.stt.length} STT
            </span>
            (${item.totalPiece} koli)
            </div>`;
        }
      },
      ...this.columnsPackageEnd
    ];
  }

  get columnsPackageEnd() {
    return [
      {
        name: "Catatan",
        styleHead: "w-50 text-left whitespace-no-wrap",
        render: (item: CourierHistory) => {
          return `<div class="overflow-ellipsis text-left break-all">${item?.note || "-"}</div>`;
        }
      },
      {
        name: "Detail",
        key: "button_column",
        styleHead: "w-20 text-left",
        styleButton: (item: CourierHistory) => {
          return {
            flat: true,
            compact: true,
            outline: false,
            title: "Lihat detail",
            textColor: "blue-lp-700",
            customClass: "font-semibold underline text-base",
            small: false,
            clickFunction: () => this.popUpBerhasilSetorPacket(item)
          };
        }
      }
    ];
  }

  popUpBerhasilSetorPacket(data: CourierHistory) {
    this.modalPopUpBerhasilSetorPaket = !this.modalPopUpBerhasilSetorPaket;
    this.detailSetorUang = data;
  }

  fetchDetailCourier() {
    this.detailCourierLoading = true;
    this.errorCause = "";
    CodReconcileController.getDashboardDeliveryCourierDetail(this.driverPhone)
      .then(() => {
        this.fetchSummaryCodDashboard();
        this.getDetailSummaryByCourier();
        this.getDetailSummaryByCourier(true);
        this.getPendingReconcile();
        this.getHistoryAmount();
        this.getHistoryPackage();
      })
      .catch((err) => {
        this.errorCause = err.response ? "server" : "internet";
      })
      .finally(() => {
        this.detailCourierLoading = false;
      });
  }

  goBack() {
    this.$router.push(this.$route.meta.before as string);
  }
  downloadDeposit() {
    this.dailyDepositDateFilterDate = this.filterDate;
    const { fullname } = this.dashboardDeliveryCourierDetail;

    // Populate detailDataCourier with data from dashboardDeliveryCourierDetail
    this.detailDataCourier.courierId = String(
      this.dashboardDeliveryCourierDetail.courierId
    );
    this.detailDataCourier.courierName = this.dashboardDeliveryCourierDetail.fullname;
    this.detailDataCourier.courierPhone = this.dashboardDeliveryCourierDetail.phoneNumber;
    this.detailDataCourier.partnerName = this.dashboardDeliveryCourierDetail.partnerName;

    const state = { courier: JSON.stringify(this.detailDataCourier) };

    this.$router.push({
      name: "Detail shuttle",
      params: {
        phonenumber: Number(this.detailDataCourier.courierPhone) // path param
      },
      query: {
        date: moment(this.filterDate).format("YYYY-MM-DD") // query param
      },
      state
    });
  }
  downloadDetail() {
    DashboardController.setFilterDateCodDashboard(this.filterDate);
    // to do download detail
    DashboardController.getCourierDetailDownload({
      driverPhone: this.driverPhone,
      isPic: this.type !== "courier",
      version: "v2"
    });
  }
  async getHistoryAmount() {
    try {
      const resp = await CodReconcileController.getCourierHistory(
        new GetCourierNotes({
          courierId: Number(this.dashboardDeliveryCourierDetail.courierId),
          date: this.$moment(this.filterDate).format("YYYY-MM-DD") as string,
          reconcileFor: "COD_AMOUNT"
        })
      );

      this.dataHistoryAmount = resp;
    } catch (error) {
      console.error(error);
    }
  }
  async getHistoryPackage() {
    try {
      const resp = await CodReconcileController.getCourierHistory(
        new GetCourierNotes({
          courierId: Number(this.dashboardDeliveryCourierDetail.courierId),
          date: this.$moment(this.filterDate).format("YYYY-MM-DD") as string,
          reconcileFor: "PACKAGE"
        })
      );

      this.dataHistoryPackage = resp;
    } catch (error) {
      console.error(error);
    }
  }

  get detail() {
    const detail = {
      title: this.type === "courier" ? "Detail Kurir" : "Detail PIC Shuttle",
      name: this.type === "courier" ? "Nama Kurir" : "Nama PIC Shuttle",
      setor: this.type === "courier" ? "Setor harian" : "Setor harian"
    };

    return detail;
  }

  get isConsole() {
    return AccountController.accountData.isConsoleAccount;
  }

  get isSubConsole() {
    return AccountController.accountData.isSubConsoleAccount;
  }

  get type() {
    return this.$route.query["type"];
  }
  get date(): Date {
    return new Date(this.$route.query["date"] as string);
  }
  get showButtonDeposit() {
    return this.type === "courier"
      ? FlagsPermissionCodReconcile.permission_cod_reconcile_deposit.isEnabled() ||
          this.isConsole ||
          this.isSubConsole
      : FlagsPermissionCodReconcile.permission_cod_reconcile_pic_deposit.isEnabled();
  }

  get successfulDeliverySummary() {
    return (
      this.summaryDetail.sttInDelivery.find(
        (item) => item.status.toUpperCase() === "POD"
      ) || new SttInDelivery()
    );
  }

  get failedDeliverySummaryTotalStt() {
    return (
      (this.summaryDetail.sttInDelivery.find(
        (item) => item.status.toUpperCase() === "CODREJ"
      )?.count || 0) +
      (this.summaryDetail.sttInDelivery.find(
        (item) => item.status.toUpperCase() === "DEX"
      )?.count || 0)
    );
  }

  get failedDeliverySummaryTotalPieces() {
    return (
      (this.summaryDetail.sttInDelivery.find(
        (item) => item.status.toUpperCase() === "CODREJ"
      )?.pieces || 0) +
      (this.summaryDetail.sttInDelivery.find(
        (item) => item.status.toUpperCase() === "DEX"
      )?.pieces || 0)
    );
  }

  get onDeliverySummary() {
    return (
      this.deliverySummaryDetail.sttInDelivery.find(
        (item) => item.status.toUpperCase() === "DEL"
      ) || new SttInDelivery()
    );
  }

  get codAmountDepositPending() {
    return this.formatPrice(this.summaryDetail.codAmountDeposit.pending);
  }

  get sttDepositTotalPieces() {
    return this.summaryDetail.sttDeposit.reduce(
      (a, b) => a + b.pendingPieces,
      0
    );
  }

  get sttDepositTotal() {
    return this.summaryDetail.sttDeposit.reduce((a, b) => a + b.pending, 0);
  }

  get totalCodAmount() {
    return this.formatPrice(
      this.summaryDetail.codAmountDeposit.pending +
        this.summaryDetail.codAmountDeposit.collected
    );
  }

  get pendingCodAmount() {
    return this.formatPrice(this.summaryDetail.codAmountDeposit.pending);
  }

  get collectedCodAmount() {
    return this.formatPrice(this.summaryDetail.codAmountDeposit.collected);
  }

  // DEX
  get totalDex() {
    const totalDex = this.summaryDetail.sttDeposit.find(
      (item) => item.status.toUpperCase() === "DEX"
    );
    return (totalDex?.pending || 0) + (totalDex?.collected || 0);
  }

  get totalPiecexDex() {
    const totalDex = this.summaryDetail.sttDeposit.find(
      (item) => item.status.toUpperCase() === "DEX"
    );
    return (totalDex?.collectedPieces || 0) + (totalDex?.pendingPieces || 0);
  }

  get pendingDex() {
    const totalDex = this.summaryDetail.sttDeposit.find(
      (item) => item.status.toUpperCase() === "DEX"
    );

    return totalDex?.pending || 0;
  }

  get pendingPiecexDex() {
    const totalDex = this.summaryDetail.sttDeposit.find(
      (item) => item.status.toUpperCase() === "DEX"
    );

    return totalDex?.pendingPieces || 0;
  }

  get collectedDex() {
    const totalDex = this.summaryDetail.sttDeposit.find(
      (item) => item.status.toUpperCase() === "DEX"
    );

    return totalDex?.collected || 0;
  }

  get collectedPiecexDex() {
    const totalDex = this.summaryDetail.sttDeposit.find(
      (item) => item.status.toUpperCase() === "DEX"
    );

    return totalDex?.collectedPieces || 0;
  }

  // CODREJ
  get totalCodrej() {
    const totalCodrej = this.summaryDetail.sttDeposit.find(
      (item) => item.status.toUpperCase() === "CODREJ"
    );
    return (totalCodrej?.pending || 0) + (totalCodrej?.collected || 0);
  }

  get totalPiecesCodrej() {
    const totalCodrej = this.summaryDetail.sttDeposit.find(
      (item) => item.status.toUpperCase() === "CODREJ"
    );
    return (
      (totalCodrej?.collectedPieces || 0) + (totalCodrej?.pendingPieces || 0)
    );
  }

  get pendingCodRej() {
    const totalCodrej = this.summaryDetail.sttDeposit.find(
      (item) => item.status.toUpperCase() === "CODREJ"
    );

    return totalCodrej?.pending || 0;
  }

  get pendingPiecesCodrej() {
    const totalCodrej = this.summaryDetail.sttDeposit.find(
      (item) => item.status.toUpperCase() === "CODREJ"
    );

    return totalCodrej?.pendingPieces || 0;
  }

  get collectedCodrej() {
    const totalCodrej = this.summaryDetail.sttDeposit.find(
      (item) => item.status.toUpperCase() === "CODREJ"
    );

    return totalCodrej?.collected || 0;
  }

  get collectedPieceCodrej() {
    const totalCodrej = this.summaryDetail.sttDeposit.find(
      (item) => item.status.toUpperCase() === "CODREJ"
    );

    return totalCodrej?.collectedPieces || 0;
  }

  // in delivery
  get totalInDelivery() {
    return this.summaryDetail.sttInDelivery.reduce((a, b) => a + b.count, 0);
  }

  get totalPiecesInDelivery() {
    return this.summaryDetail.sttInDelivery.reduce((a, b) => a + b.pieces, 0);
  }

  get totalDelInDelivery() {
    return (
      this.summaryDetail.sttInDelivery.find(
        (item) => item.status.toUpperCase() === "DEL"
      )?.count || 0
    );
  }

  get totalPiecesDelInDelivery() {
    return (
      this.summaryDetail.sttInDelivery.find(
        (item) => item.status.toUpperCase() === "DEL"
      )?.pieces || 0
    );
  }

  get totalPodCodrejDex() {
    return this.summaryDetail.sttInDelivery
      .filter((item) => item.status.toUpperCase() !== "DEL")
      .reduce((a, b) => a + b.count, 0);
  }

  get totalPiecesPodCodrejDex() {
    return this.summaryDetail.sttInDelivery
      .filter((item) => item.status.toUpperCase() !== "DEL")
      .reduce((a, b) => a + b.pieces, 0);
  }

  listOfDetailPerStatus: DetailCourierPerStatusCodDashboardData[] = [
    new DetailCourierPerStatusCodDashboardData({
      status: "success",
      loading: true
    }),
    new DetailCourierPerStatusCodDashboardData({
      status: "failed",
      loading: true
    }),
    new DetailCourierPerStatusCodDashboardData({
      status: "onprogress",
      loading: true
    })
  ];
  async fetchSummaryCodDashboard(firstLoad = true) {
    // fetch success status
    this.successDeliveryLoading = true;
    CodReconcileController.getCourierDetailPerStatus({
      params: new CourierDetailApiRequest({
        driverPhone: this.driverPhone,
        filterDate: formatDateNormal(this.filterDate, "YYYY-MM-DD"),
        picPhone: this.driverPhone,
        status: "success",
        type: this.type as string,
        isAllType: true
      }),
      version: "v3"
    }).finally(() => {
      this.successDeliveryLoading = false;
    });

    // fetch failed status
    this.failedDeliveryLoading = true;
    CodReconcileController.getCourierDetailPerStatus({
      params: new CourierDetailApiRequest({
        driverPhone: this.driverPhone,
        filterDate: formatDateNormal(this.filterDate, "YYYY-MM-DD"),
        picPhone: this.driverPhone,
        status: "failed",
        type: this.type as string,
        isAllType: true
      }),
      version: "v3"
    }).finally(() => {
      this.failedDeliveryLoading = false;
    });

    if (firstLoad) {
      // fetch onprogress status
      this.onDeliveryLoading = true;
      CodReconcileController.getCourierDetailPerStatus({
        params: new CourierDetailApiRequest({
          driverPhone: this.driverPhone,
          filterDate: formatDateNormal(this.onDeliveryFilterDate, "YYYY-MM-DD"),
          picPhone: this.driverPhone,
          status: "onprogress",
          type: this.type as string,
          isAllType: true
        }),
        version: "v3"
      }).finally(() => {
        this.onDeliveryLoading = false;
      });
    }
  }

  get successfulDelivery() {
    return CodReconcileController.courierDetailListSuccess;
  }

  get failedDelivery() {
    return CodReconcileController.courierDetailListFailed;
  }

  get onDelivery() {
    return CodReconcileController.courierDetailListOnProgress;
  }

  getCodAmount(item: any) {
    return formatPriceRP(item.sttCodAmount);
  }

  columnData(params: {
    name: string;
    key: string;
    styleHead?: string;
    styleBody?: string;
  }) {
    const { name, key, styleHead, styleBody } = params;
    return {
      name,
      styleHead: `${styleHead} text-left whitespace-no-wrap`,
      styleBody: `${styleBody} text-center`,
      render: (item: any) => {
        return `<div class='text-left text-gray-lp-300'>${item[key]}</div>`;
      }
    };
  }
  get rowsData() {
    return [
      this.columnData({
        name: "No. STT",
        styleHead: "w-40 text-sm",
        key: "sttNo"
      }),
      this.columnData({
        name: "Status Terakhir",
        styleHead: "w-50 text-sm",
        key: "sttStatus"
      }),
      this.columnData({
        name: "Tipe Pembayaran COD",
        styleHead: "w-50 text-sm",
        key: "sttPaymentMethod"
      }),
      this.columnData({
        name: "Status setoran",
        styleHead: "w-50 text-sm",
        key: "sttCollectionStatus"
      })
    ];
  }
  get rows() {
    return [
      {
        name: "No.",
        styleHead: "w-20 text-left whitespace-no-wrap text-sm",
        styleBody: "text-center",
        render: (item: any, index: any) => {
          return `<div class='text-left text-gray-lp-300'>${index + 1}</div>`;
        }
      },
      ...this.rowsData,
      {
        name: "Nilai COD",
        styleHead: "w-50 text-left whitespace-no-wrap text-sm",
        styleBody: "text-center",
        render: (item: any) => {
          return this.renderCodAmount(item);
        }
      }
    ];
  }
  get columnSuccessful() {
    const courierName: any = {
      name: "Nama Kurir",
      styleHead: "w-50 text-left whitespace-nowrap",
      render: (item: any) => {
        return (
          `<div class='text-black-lp-300'>${item.sttDriverName}</div>` +
          `<div class='text-black-lp-300'>${item.sttDriverPhone}</div>`
        );
      },
      showButton: (item: any) => {
        return item.sttDriverPhone;
      },
      styleCustom: "items-end"
    };

    if (this.type === "pic") {
      return this.rows.splice(2, 0, courierName);
    }

    return this.rows;
  }

  get rowsFailed() {
    return [
      {
        name: "No.",
        styleHead: "w-20 text-left whitespace-no-wrap text-sm",
        styleBody: "text-center",
        render: (item: any, index: any) => {
          return `<div class='text-left text-gray-lp-300'>${index + 1}</div>`;
        }
      },
      this.columnData({
        name: "No. STT",
        styleHead: "w-40 text-sm",
        key: "sttNo"
      }),
      {
        name: "Status terakhir",
        styleHead: "w-50 text-left whitespace-no-wrap text-sm",
        styleBody: "text-center",
        render: (item: any) => {
          return `<div class='text-left text-gray-lp-300'>${item.sttStatus}</div>`;
        }
      },
      this.columnData({
        name: "Status setoran",
        styleHead: "w-50 text-sm",
        key: "sttCollectionStatus"
      }),
      this.columnData({
        name: "Alasan",
        styleHead: "w-50 text-sm",
        key: "sttReason"
      }),
      {
        name: "Nama Penerima",
        styleHead: "w-50 text-left whitespace-no-wrap text-sm",
        styleBody: "text-center",
        render: (item: any) => {
          return `
            <div>
              <div class='text-left text-gray-lp-300'>${
                item.sttRecipientName
              }</div>
              <div class="flex flex-row items-center font-semibold gap-2">
                <div class='text-left text-gray-lp-300'>${
                  item.sttRecipientPhone
                }</div>
                <img src="${require("@/app/ui/assets/svg/ics_f_whatsapp.svg")}" />
              </div>
            </div>
          `;
        },
        onClickValue: (item: any) => {
          window.open(
            `https://api.whatsapp.com/send?phone=${item.sttRecipientPhone}`,
            "_blank"
          );
        }
      }
    ];
  }
  get columnFailed() {
    const courierName: any = {
      name: "Nama Kurir",
      styleHead: "w-50 text-left whitespace-nowrap text-sm",
      render: (item: any) => {
        return (
          `<div class='text-black-lp-300'>${item.sttDriverName}</div>` +
          `<div class='text-black-lp-300'>${item.sttDriverPhone}</div>`
        );
      },
      showButton: (item: any) => {
        return item.sttDriverPhone;
      },
      styleCustom: "items-end"
    };

    if (this.type === "pic") {
      this.rowsFailed.splice(2, 0, courierName);
    }

    return this.rowsFailed;
  }

  onCLickWhatsapp() {
    return true;
  }

  columnOnDelivery = [
    {
      name: "No.",
      styleHead: "w-20 text-left whitespace-no-wrap text-sm",
      styleBody: "text-center",
      render: (item: any, index: any) => {
        return `<div class='text-left text-gray-lp-300'>${index + 1}</div>`;
      }
    },
    {
      name: "No. STT",
      styleHead: "w-40 text-left whitespace-no-wrap text-sm",
      styleBody: "text-center",
      render: (item: any) => {
        return `<div class='text-left text-gray-lp-300'>${item.sttNo}</div>`;
      }
    },
    {
      name: "Tanggal DEL",
      styleHead: "w-50 text-left whitespace-no-wrap text-sm",
      styleBody: "text-center",
      render: (item: any) => {
        return `<div class='text-left text-gray-lp-300'>${formatDateNormal(
          item.sttDeliveryDate,
          "DD MMMM YYYY"
        )}</div>`;
      }
    },
    {
      name: "Status terakhir",
      styleHead: "w-50 text-left whitespace-no-wrap text-sm",
      styleBody: "text-center",
      render: (item: any) => {
        return `<div class='text-left text-gray-lp-300'>${item.sttStatus}</div>`;
      }
    },
    {
      name: "Nilai COD",
      styleHead: "w-50 text-left whitespace-no-wrap text-sm",
      styleBody: "text-center",
      render: (item: any) => {
        return this.renderCodAmount(item);
      }
    },
    {
      name: "Nama Penerima",
      styleHead: "w-50 text-left whitespace-no-wrap text-sm",
      styleBody: "text-center",
      render: (item: any) => {
        return `
          <div>
            <div class='text-left text-gray-lp-300'>${
              item.sttRecipientName
            }</div>
            <div class="flex flex-row items-center font-semibold gap-2">
              <div class='text-left text-gray-lp-300'>${
                item.sttRecipientPhone
              }</div>
              <img src="${require("@/app/ui/assets/svg/ics_f_whatsapp.svg")}" />
            </div>
          </div>
        `;
      },
      onClickValue: (item: any) => {
        window.open(
          `https://api.whatsapp.com/send?phone=${item.sttRecipientPhone}`,
          "_blank"
        );
      }
    }
  ];

  renderCodAmount(item: any) {
    return `<div class='text-left text-gray-lp-300'>${this.getCodAmount(
      item
    )}</div>`;
  }

  // table
  get firstRowHeaderColumns() {
    const rows = [
      {
        name: "Performa Pengiriman",
        colSpan: 2,
        styleHead:
          "w-500px text-center whitespace-no-wrap border-horizontal-separation"
      },
      {
        name: "Dalam<br>Pengiriman",
        styleHead: "w-48 text-center whitespace-no-wrap"
      },
      {
        name: "Pengiriman Berhasil",
        colSpan: 3,
        styleHead:
          "w-500px text-left whitespace-no-wrap border-horizontal-separation"
      },
      {
        name: "Pengiriman Gagal",
        colSpan: 4,
        styleHead:
          "w-500px text-left whitespace-no-wrap border-horizontal-separation"
      }
    ];

    return this.type === "courier" ? rows : rows.slice(2);
  }
  get tooltipHeaderBelumSetor() {
    return (
      "<div class='text-black-lp-300 text-12px text-left'>" +
      "Total nilai COD dari STT COD yang telah berhasil dikirim (POD) tetapi belum disetor oleh kurir kepada admin POS." +
      "</div>"
    );
  }
  get tooltipHeaderSudahSetor() {
    return (
      "<div class='text-black-lp-300 text-12px text-left'>" +
      "Total nilai COD dari STT COD yang telah berhasil dikirim (POD) dan telah disetor oleh kurir kepada admin POS." +
      "</div>"
    );
  }
  // data table
  get dataCourierPartner() {
    return [
      {
        performance: 1,
        onProccess: 2
      }
    ];
  }

  onClickWhatsapp() {
    const templateMessage =
      `Halo ${this.dashboardDeliveryCourierDetail.fullname}\n` +
      `Kami menginformasikan ada STT COD perlu diselesaikan proses secepatnya:\n` +
      `${this.totalDelInDelivery +
        this.pendingDex} STT COD masih proses pengiriman\n` +
      `${this.pendingDex +
        this.pendingCodRej} STT COD harus dikembalikan ke POS\n` +
      `${this.totalCodAmount} Dana harus disetor ke POS\n` +
      `Harap langsung memproses pengiriman STT dan lakukan penyetoran
       Terima kasih`;

    whatsapp(this.driverPhone, templateMessage);
  }

  popupSetorHarianModelValue = false;
  detailDataCourier = new CourierPartnerCodDashboard();
  popUpSetorHarian(bool: boolean, data: CourierPartnerCodDashboard) {
    this.detailDataCourier = data;
    this.popupSetorHarianModelValue = bool;
  }

  get dailyDepositDateFilterDateString() {
    return formatDateNormal(this.dailyDepositDateFilterDate, "YYYY-MM-DD");
  }

  onDeliveryDateSelected(val: any) {
    this.onDeliveryFilterDate = val;
    this.onDeliveryLoading = true;
    CodReconcileController.getCourierDetailPerStatus({
      params: new CourierDetailApiRequest({
        driverPhone: this.driverPhone,
        filterDate: val
          ? formatDateNormal(this.onDeliveryFilterDate, "YYYY-MM-DD")
          : formatDateNormal(new Date(), "YYYY-MM-DD"),
        picPhone: this.driverPhone,
        status: "onprogress",
        type: this.type as string,
        isAllType: true
      }),
      version: "v3"
    }).finally(() => {
      this.onDeliveryLoading = false;
    });
    this.getDetailSummaryByCourier(true);
  }

  getDetailSummaryByCourier(isForDelivery = false) {
    MainAppController.showLoading();
    let filterDate: any = formatDateNormal(this.filterDate, "YYYY-MM-DD");

    if (isForDelivery) {
      filterDate = this.onDeliveryFilterDate
        ? formatDateNormal(this.onDeliveryFilterDate, "YYYY-MM-DD")
        : formatDateNormal(new Date(), "YYYY-MM-DD");
    }

    CodReconcileController.getCourierSummaryDetailV2({
      params: new CourierDetailApiRequest({
        driverPhone: this.driverPhone.replace(/^\+/, ""),
        type: this.type === "courier" ? "DRIVER" : (this.type as string),
        filterDate: filterDate,
        hubId: getHubData()?.hubId || 0
      }),
      version: "v3"
    })
      .then((res) => {
        if (isForDelivery) {
          this.deliverySummaryDetail = res;
        } else {
          this.summaryDetail = res;
        }
      })
      .finally(() => {
        MainAppController.closeLoading();
      });
  }

  getPendingReconcile() {
    CodReconcileController.getDetailCourierPendingReconcile({
      params: new CourierDetailApiRequest({
        filterDate: formatDateNormal(this.filterDate, "YYYY-MM-DD"),
        driverPhone: this.driverPhone
      }),
      version: "v3"
    }).then((res) => {
      this.pendingReconcileData = res;
    });
  }

  onFilterDate() {
    this.fetchSummaryCodDashboard(false);
    this.getDetailSummaryByCourier();
    this.getPendingReconcile();
    this.getHistoryAmount();
    this.getHistoryPackage();
  }

  openDailyDepositFromAmountDue(data: CourierDetailPendingReconcile) {
    this.$router.push({
      name: "Detail shuttle",
      params: {
        phonenumber: this.detailDataCourier.courierPhone // path param
      },
      query: {
        date: moment(data.dateGroup).format("YYYY-MM-DD") // query param
      },
      state: {
        courier: JSON.stringify(this.detailDataCourier)
      }
    });
  }

  onClickOpenPopupAmountDue() {
    this.openPopupAmountDue = true;
    this.detailDataCourier.courierId = String(
      this.dashboardDeliveryCourierDetail.courierId
    );
    this.detailDataCourier.courierName = this.dashboardDeliveryCourierDetail.fullname;
    this.detailDataCourier.courierPhone = this.driverPhone;
  }

  closeAmountDue(data: any) {
    this.openPopupAmountDue = data;
  }

  onCloseDepositDaily(success = false) {
    if (this.isFromPopupAmountDue && !success) {
      this.onClickOpenPopupAmountDue();
    }
    if (success) {
      this.fetchDetailCourier();
    }
  }

  activeMenu = "detail-stt";
  get tabs() {
    return [
      { value: "detail-stt", title: "Detail STT" },
      { value: "riwayat-setor-uang", title: "Riwayat setor uang" },
      { value: "riwayat-setor-paket", title: "Riwayat setor paket" }
    ];
  }

  onChangeTabs(value: string) {
    this.activeMenu = value;
  }
}
</script>
<style>
.accordion-radius {
  border-bottom-left-radius: unset;
  border-bottom-right-radius: unset;
}

.cod-reconcile-detail-courier-table table th {
  @apply bg-white border-b border-gray-lp-400;

  border-bottom-left-radius: unset;
  border-bottom-right-radius: unset;
}

.cod-reconcile-detail-courier-table table tbody td {
  @apply font-normal;
}

.cod-reconcile-detail-courier-table table tbody tr:last-child td {
  border-bottom: unset;
}

.accordion-body-radius {
  @apply border border-gray-lp-1400;

  border-bottom-left-radius: 1rem;
  border-bottom-right-radius: 1rem;
}

.border-failed-delivery {
  border: 1px solid theme("colors.red-lp.100") !important;
}

.border-on-delivery {
  border: 1px solid theme("colors.gray-lp.1400") !important;
}

.cod-reconcile-detail-empty-state > img {
  @apply mt-6;

  width: 112px;
}

.cod-reconcile-detail-empty-state {
  font-size: 10.77px;
  line-height: 13.13px;
  letter-spacing: -0.02em;
  text-align: center;
}

.cod-reconcile-detail-empty-state > span:nth-child(2) {
  padding-top: 6.15px;
}

.collect-remaining-button {
  background: linear-gradient(94.74deg, #fff9f7 0%, #ffb835 100%);
  border: 0.84px solid theme("colors.yellow-lp.500");
  line-height: 19.5px;
}

.collect-remaining-button svg {
  height: 12px;
}

.total-stt-collect {
  background: linear-gradient(94.74deg, #fff9f7 0%, #f7c9d2 100%);
  border: 0.84px solid theme("colors.pink-lp.300");
}
</style>
