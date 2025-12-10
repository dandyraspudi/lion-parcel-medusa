<template>
  <ModalForm
    v-if="modelValue"
    :title="data.title"
    :onClose="onClose"
    modalWidth="w-1/2"
    :isFooter="false"
    stylesContent="px-0"
    :isScroll="false"
  >
    <template #content>
      <div class="grid grid-cols-2 gap-4 search-popup py-4">
        <DataWrapper v-if="isPosParentOptions" :label="$t('report.cards.colPartnerName')">
          <LpInput
            v-if="isShowPosParentDefault"
            v-model="dataProfile.name"
            disabled
          />
          <SelectSearch
            v-else
            :options="posParentOrBranch"
            @focus="onSearchPosParent"
            @filter="onSearchPosParent"
            keyName="name"
            keyValue="id"
            placeholder="Ketik atau pilih pos induk"
            v-model="posParentOrBranchSelected"
            :isLoading="isLoadingPosParentOrBranch"
            class="my-2"
          />
        </DataWrapper>
          <DataWrapper v-if="showDataTypes" :label="$t('report.cards.reportTypeData')">
          <div class="flex flex-row py-4">
            <div
              v-for="(item, index) in dataTypes"
              :key="index"
              class="w-1/2 p-field-radiobutton gap-x-3 flex flex-row lp-radio"
            >
              <RadioButton
                :id="`radio-${item.value}`"
                name="report-type"
                :value="item.value"
                v-model="dataType"
                @change="onGetListDownloadReport"
              />
              <label :for="`radio-${item.value}`">{{ item.name }}</label>
            </div>
          </div>
        </DataWrapper>
        <DataWrapper v-if="isShowReportType" :label="$t('report.cards.reportType')">
          <div class="flex flex-row py-4">
            <div
              v-for="(item, index) in reportTypeList"
              :key="index"
              class="w-1/2 p-field-radiobutton gap-x-3 flex flex-row lp-radio"
            >
              <RadioButton
                :id="`radio-${item.value}`"
                name="report-type"
                :value="item.value"
                v-model="reportType"
                :disabled="isReportTypeDisabled && reportType !== item.value"
              />
              <label :for="`radio-${item.value}`">{{ item.name }}</label>
            </div>
          </div>
        </DataWrapper>
        <DataWrapper v-if="isShowBookedFor" label="STT Dibuat untuk">
          <div class="w-full py-2">
            <Select
              :value="bookedFor"
              :dataSelect="bookedForList"
              :onOpenSelect="onOpenSelectBookedFor"
              :onCloseSelect="onCloseSelectBookedFor"
              :onChooseSelect="onSelectBookedFor"
              class="w-full"
              :isOpenMenu="openSelectBookedFor"
              :longTrim="17"
              :isDisabled="isAccountDataEntry"
            />
          </div>
        </DataWrapper>
        <DataWrapper
          v-if="isShowClientPartner"
          :label="`${clientPartnerTitle}`"
          asterisk
        >
          <SelectSearch
            v-if="!isShowClientPartnerDefault"
            :isDisabled="isClientNameDisabled"
            :placeholder="clientPartnerPlaceholder"
            v-model="clientNameDisplay"
            :options="clientNameList"
            @focus="onSearchClientName"
            @filter="onSearchClientName"
            keyName="name"
            keyValue="id"
            :isLoading="isLoadingPartnerClient"
            class="my-2"
            style="width: 100%"
          />
        </DataWrapper>
        <DataWrapper v-if="isShowPartner" :label="`${clientPartnerTitle}`">
          <LpInput
            v-if="isShowClientPartnerDefault"
            v-model="dataProfile.name"
            disabled
          />
          <SelectSearch
            v-else-if="isShowPosParent"
            :options="posParentOrBranch"
            @filter="onSearchPosBranch"
            keyName="name"
            keyValue="id"
            placeholder="Ketik atau pilih pos induk/cabang"
            v-model="posParentOrBranchSelected"
            :isLoading="isLoadingPosParentOrBranch"
            class="my-2"
          />
          <SelectSearch
            v-else
            placeholder="Pilih"
            v-model="partnerNameDisplay"
            :options="partnerNameList"
            @focus="onSearchPartnerName"
            @filter="onSearchPartnerName"
            keyName="name"
            keyValue="id"
            :isLoading="isLoadingPartner"
            class="my-2"
            style="width: 100%"
          />
        </DataWrapper>
        <DataWrapper
          v-if="data.description === 'Misroute'"
          label="Jenis Misroute"
        >
          <div class="py-2">
            <Select
              :value="misrouteValue"
              :dataSelect="misrouteData"
              :onOpenSelect="onOpenMisrouteSelect"
              :onCloseSelect="onCloseMisrouteSelect"
              :onChooseSelect="onSelectMisroute"
              class="w-full"
              :isOpenMenu="misrouteSelect"
              :longTrim="17"
            />
          </div>
        </DataWrapper>
        <DataWrapper v-if="data.description === 'Scrap'" label="Jenis Scrap">
          <div class="py-2">
            <Select
              :value="scrapValue"
              :dataSelect="scrapData"
              :onOpenSelect="onOpenScrapSelect"
              :onCloseSelect="onCloseScrapSelect"
              :onChooseSelect="onSelectScrap"
              class="w-full"
              :isOpenMenu="scrapSelect"
              :longTrim="17"
            />
          </div>
        </DataWrapper>
        <DataWrapper
          v-if="data.description === 'Shortland'"
          label="Jenis Shortland"
        >
          <div class="py-2">
            <Select
              :value="shortlandValue"
              :dataSelect="shortlandData"
              :onOpenSelect="onOpenshortlandSelect"
              :onCloseSelect="onCloseshortlandSelect"
              :onChooseSelect="onSelectshortland"
              class="w-full"
              :isOpenMenu="shortlandSelect"
              :longTrim="17"
            />
          </div>
        </DataWrapper>
        <DataWrapper
          v-if="data.description === 'Pembatalan STT'"
          label="Pembatalan berdasarkan"
        >
          <div class="py-2">
            <Select
              :value="cancelValue"
              :dataSelect="cancelData"
              :onOpenSelect="onOpenCancelSelect"
              :onCloseSelect="onCloseCancelSelect"
              :onChooseSelect="onSelectCancel"
              class="w-full"
              :isOpenMenu="cancelSelect"
              :longTrim="17"
            />
          </div>
        </DataWrapper>
        <!-- internal, pos, console (origin city) -->
        <DataWrapper v-if="isShowOriginCity" :label="$t('report.cards.colCity')">
          <LpInput v-if="isShowOriginDefault" v-model="originCity" disabled />
          <SelectSearch
            v-else
            placeholder="Pilih kota"
            v-model="cityDisplay"
            :options="cityList"
            @focus="onSearchCity"
            @filter="onSearchCity"
            keyName="name"
            keyValue="code"
            :isLoading="isLoadingCity"
            class="my-2"
            style="width: 100%"
            :isDisabled="isAccountDataEntry"
          />
        </DataWrapper>
         <DataWrapper v-if="isInternal" :label="$t('report.cards.sttBookedBy')">
          <SelectSearch
            placeholder="Pilih akun"
            v-model="sttBookedByValue"
            :options="sttBookedByList"
            @focus="onSearchBookedBy"
            @filter="onSearchBookedBy"
            keyName="name"
            keyValue="code"
            :isLoading="isLoadingCity"
            class="my-2"
            style="width: 100%"
            :isDisabled="isDisabledSttBookedBy || isAccountDataEntry"
          />
        </DataWrapper>
        <!-- internal, pos, console (origin city) -->
        <DataWrapper
          v-if="data.description === 'STT Manual'"
          label="STT Status"
        >
          <div class="py-2">
            <Select
              :value="sttStatusValue"
              :dataSelect="sttStatusData"
              :onOpenSelect="onOpenSttStatusSelect"
              :onCloseSelect="onCloseSttStatusSelect"
              :onChooseSelect="onSelectSttStatus"
              class="w-full"
              :isOpenMenu="sttStatusSelect"
              :longTrim="17"
            />
          </div>
        </DataWrapper>
        <DataWrapper v-if="data.description === 'Top Up'" label="Jenis Top Up">
          <div class="py-2">
            <Select
              :value="topupTypeValue"
              :dataSelect="topupTypeData"
              :onOpenSelect="onOpenTopupTypeSelect"
              :onCloseSelect="onCloseTopupTypeSelect"
              :onChooseSelect="onSelectTopupType"
              class="w-full"
              :isOpenMenu="topupTypeSelect"
              :longTrim="17"
            />
          </div>
        </DataWrapper>
        <DataWrapper v-if="isDeliveryBy" label="Pengiriman Oleh">
          <div class="flex flex-row py-4">
            <div
              v-for="(item, index) in deliveryByOptions"
              :key="index"
              class="w-1/3 p-field-radiobutton gap-x-3 flex flex-row lp-radio"
            >
              <RadioButton
                :id="`delivery-by-radio-${item.value}`"
                name="delivery-by-radio"
                :value="item.value"
                v-model="deliveryBy"
                @change="partnerNameDisplay = ''"
              />
              <label :for="`delivery-by-radio-${item.value}`">{{
                item.name
              }}</label>
            </div>
          </div>
        </DataWrapper>
         <DataWrapper v-if="isFetchPartner" :label="$t('report.cards.colPartnerName')">
          <div v-if="!isInternal" style="margin-top: 0.15rem">
            <LpInput
              v-model="dataProfile.account_type_detail.company_name"
              disabled
            />
          </div>
          <SelectSearch
            v-else
            :placeholder="`Pilih ${deliveryByNameSelected}`"
            v-model="partnerNameDisplay"
            :options="fetchPartnerOptions"
            @focus="fetchPartner"
            @filter="filterFetchPartner"
            keyName="name"
            keyValue="id"
            :isLoading="isLoadingFetchPartner"
            class="my-2"
          />
        </DataWrapper>
        <DataWrapper
          v-if="data.description === 'STT' && !isInternal"
          :label="$t('report.cards.labelLastSyncData')"
        >
          <div class="flex text-green-lp-100 mt-3">
            <Icons name="cycle-time" width="14px" />
            <p class="pl-1">
              {{ loadingSyncSttManual ? `${$t('Loading')}...` : lastSyncSttManual }}
            </p>
          </div>
          <p class="text-red-lp-300 mt-1">
            {{ $t('report.cards.descLastSyncData') }}
          </p>
        </DataWrapper>
        <DataWrapper :label="$t('report.cards.colDate')">
          <div class="py-2">
            <TimeRangePicker
              v-if="isUsingDateRange"
              style="width: 100%"
              @select="setPeriode"
              :default="defaultDateRange"
              :showOptions="rangeOptions()"
              :customTotalMaxDate="rangeLimit"
              :maxDate="maxRangeDatePicker"
              @dayClick="setDay"
              :isOptionDisabled="!isStartDate"
              @cancelRangePick="cancelRangePick"
              @validateSelectPerMonth="validateSelectPerMonth"
            />
            <DatePicker
              v-else
              v-model="startDate"
              :max-date="new Date()"
              class="w-full mb-1 picker"
            />
            <div
              v-if="
                isErrorDateSelectedPerMonth &&
                  data.description === 'Bonus Komisi'
              "
              class="text-red-lp-100 text-12px xxl:text-14px pl-1 py-2 flex gap-x-2"
            >
              Tanggal mulai harus dimulai dari tanggal 01 sampai tanggal 30/31.
              Mohon ubah tanggal.
            </div>
          </div>
        </DataWrapper>
        <DataWrapper
          v-if="data.description === 'STT' && isInternal"
          :label="$t('report.cards.labelLastSyncData')"
        >
          <div class="flex text-green-lp-100 mt-3">
            <Icons name="cycle-time" width="14px" />
            <p class="pl-1">
              {{ loadingSyncSttManual ? `${$t('Loading')}...` : lastSyncSttManual }}
            </p>
          </div>
          <p class="text-red-lp-300 mt-1">
            {{ $t('report.cards.descLastSyncData') }}
          </p>
        </DataWrapper>
      </div>
      <div :class="`flex ${isOnProgressFetchDataReport || isProcessing ? 'flex-row gap-x-5 justify-center' : 'justify-end'} items-center pb-6 mt-5`">
        <div
          v-show="isOnProgressFetchDataReport || isProcessing"
          class="px-4 py-3 flex flex-row items-center rounded-lg w-full"
          style="
            background-color: #f5f5f5;
            box-shadow: 0px 1px 4px 0px rgba(26, 20, 33, 0.15);
          "
        >
          <Icons
            width="24"
            height="24"
            class="mr-2"
            name="warning-circle"
            color="#C64D51"
          />
          <p class="text-14px font-normal font-montserrat text-gray-lp-300">
            {{$t('report.cards.waitingDownload')}}
          </p>
        </div>
        <LpButton
          @click="() => onDownloadCsv(true)"
          customClass="px-10 py-2"
          textColor="white"
          :title="$t('Cari')"
          :disabled="isDisabled || isOnProgressFetchDataReport || isProcessing"
        />
      </div>

      <!-- Result of search -->
      <transition name="download">
        <div v-if="isSearch" class="border-t border-gray-lp-400 px-8">
          <ErrorMessage
            v-if="isError"
            errorImage="data-not-found"
            errorTitle="Data tidak ditemukan"
            errorMessage="Maaf, data yang Anda cari tidak ditemukan."
          />
          <div v-else class="text-14 text-gray-lp-600 space-y-6 py-6">
            <div class="">Menampilkan pencarian laporan</div>
            <div class="flex flex-row justify-between items-center">
              <div class="space-x-2 flex flex-row">
                <img
                  src="@/app/ui/assets/svg/report-red.svg"
                  class="w-12"
                  alt="report-red"
                />
                <div class="flex flex-col">
                  <div class="text-16 text-black-lp-300 font-semibold">
                    Laporan {{ data.description }}
                  </div>
                  <div class="text-12">
                    {{ converDate }}
                  </div>
                </div>
              </div>
              <div>
                <LpButton
                  @click="() => onDownloadCsv(false)"
                  customClass="px-2 py-2"
                  textColor="white"
                  iconLeft="document-download-outline-white"
                  title="Download"
                />
              </div>
            </div>
          </div>
        </div>
      </transition>
    </template>
  </ModalForm>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import ModalForm from "@/app/ui/components/modal-form/index.vue";
import RadioButton from "primevue/radiobutton";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { ClientController } from "@/app/ui/controllers/ClientController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { ReportController } from "@/app/ui/controllers/ReportController";
import dateToDateString from "@/app/infrastructures/misc/common-library/DateToDateString";
import { reportTypeToTitle } from "@/app/infrastructures/misc/Constants";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";

import {
  ClientMappingList,
  RequestApiClientMappingList
} from "@/domain/entities/Client";
import { PartnerController } from "@/app/ui/controllers/PartnerController";
import { ReportApiRequest } from "@/domain/entities/Report";
import debounce from "lodash/debounce";
import { PosController } from "@/app/ui/controllers/PosController";
import { RequestListPartner } from "@/data/payload/api/PartnerApiRequest";
import { PosData } from "@/domain/entities/Pos";
import { 
  showClientPartner,
  showPartner,
  showReportType,
  showOriginCity,
  clientPartnerTitle,
  validationMonthlySelected,
  disableBasedOnDescription,
  usingDateRange
} from "./modules/conditions"
import { FlagsPermissionReport } from "@/feature-flags/flag-report";
import { UserController } from "@/app/ui/controllers/UserController";
import { RequestListUser } from "@/data/payload/api/UserApiRequest";

interface Data {
  description: string;
  color: string;
}
class Props {
  modelValue = prop<boolean>({
    type: Boolean,
    default: false
  });
  data = prop<Data>({
    type: Object,
    default: null
  });
}

@Options({
  emits: ["update:modelValue"],
  components: {
    ModalForm,
    RadioButton
  }
})
export default class ModalDownload extends Vue.with(Props) {
  onClose() {
    this.$emit("update:modelValue", false);
    this.onReset();
  }

  mounted() {
    this.onReset();

  }
  updated() {
    if (this.isInternal || this.isClient) {
      this.bookedFor = "client";
    } else if (this.isInternal || this.isPos) {
      this.bookedFor = "pos";
    }
    if (this.isAccountDataEntry) {
      this.sttBookedByValue = this.accountDataEntryUsername;
      this.cityDisplay = { id: 0, name: "ALL", code: "all" };
    }
    this.reportType = "outbound";
    this.isSearch = false;
    if (this.showDataTypes) this.dataType = "detail";
  }

  onReset() {
    this.bookedFor = "";
    this.reportType = "";
    this.isSearch = false;
    this.shortlandName = "";
    this.shortlandValue = "";
    this.cityDisplay = "";
    this.cityValue = 0;
    this.citySearchValue = "";
    this.clientNameDisplay = "";
    this.scrapValue = "";
    this.cancelValue = "";
    this.misrouteValue = "";
    this.startDate = "";
    this.sttStatusValue = "";
    this.sttStatusName = "";
    this.partnerNameDisplay = "";
    this.topupTypeValue = "";
    this.isErrorDateSelectedPerMonth = false;
    this.posParentOrBranchSelected = "";
    this.sttBookedByValue = "";
    this.sttBookedBySearchValue = "";
  }

  // get profile account
  get dataProfile() {
    return AccountController.accountData;
  }

  // get account type
  get isInternal() {
    return this.dataProfile.isInternalAccount || this.dataProfile.isCustomerService;
  }
  get isClient() {
    return this.dataProfile.isAllClient;
  }
  get isClientParent() {
    return this.dataProfile.isClientParentAccount;
  }
  get isPos() {
    return this.dataProfile.isPosAccount;
  }
  get isConsole() {
    return this.dataProfile.isConsoleAccount;
  }

  get isSubConsole() {
    return this.dataProfile.isSubConsoleAccount;
  }

  get isPosBranch() {
    return this.dataProfile.isPosChildAccount;
  }

  get isPosParent() {
    return this.dataProfile.isPosParentAccount;
  }

  get isKomisiAffiliatePos() {
    return this.data.description === "Komisi Affiliate" && this.isPos;
  }

  // show component
  // booked for
  get isShowBookedFor() {
    const reportType = ["stt", "transaksi", "fpr", "stt manual"];

    if (this.data.description === "Shortland") {
      return false;
    }
    return (
      this.isInternal &&
      reportType.includes(this.data.description.toLowerCase())
    );
  }
  // client partner
  get isShowClientPartner() {
    if (showClientPartner(this.data.description)) {
      return false;
    }
    return (this.isClient && this.isClientParent) || this.isInternal;
  }
  get isShowClientPartnerDefault() {
    if (this.data.description === "Shortland") {
      return false;
    }
    return (
      (this.isClient && !this.isClientParent)
    );
  }

  get isShowPosParentDefault() {
    return this.isPosParent;
  }

  get isShowPosParent() {
    return this.isPos;
  }

  // partner only
  get isShowPartner() {
    if (showPartner(this.data.description) || this.isKomisiAffiliatePos) {
      return false;
    }
    return this.isInternal || this.isConsole || this.isPosBranch;
  }

  // report type
  get isShowReportType() {
    if (showReportType(this.data.description)) {
      return false;
    }
    return this.isInternal || this.isConsole;
  }

  // origin city
  get isShowOriginCity() {
    if (this.data.description === "Misroute" && this.isInternal) {
      return true;
    } else if (showOriginCity(this.data.description, this.isConsole, this.isInternal)) {
      return false;
    }
    return this.isInternal || (this.isShowOriginDefault && this.data.description !== 'STT');
  }
  get isShowOriginDefault() {
    if (this.data.description === "Misroute") {
      return false;
    }
    return this.isConsole || this.isPos;
  }

  // booked for
  bookedFor = "";
  get bookedForList() {
    return [
      { name: "Pilih pembuat STT", value: "" },
      {
        name:
          this.data.description === "STT Manual" ? "Klien Cabang" : "Klien",
        value: "client"
      },
      { name: "POS", value: "pos" }
    ];
  }
  onBookedFor() {
    this.clientNameDisplay = "";
  }

  get configMaxRangeDaySTTReport() {
    return FlagsPermissionReport.config_maximum_range_day_stt_report.getValue();
  }

  // partner name
  partnerNameDisplay: any = "";
  partnerNameSearchValue = "";
  onSearchPartnerName(value: string) {
    this.isSearch = false;

    if (!value || value.length >= 3) {
      this.clientNameSearchValue = value;
      if (this.isClientParent) {
        ClientController._onGetCLientMappingList(
          new RequestApiClientMappingList({
            page: 1,
            limit: 10,
            search: value,
            isBranch: this.isClientParent
          })
        );
      } else {
        ClientController._onGetListPartner({
          page: 1,
          limit: 10,
          search: value,
          partnerType: "pos",
          type: "partner",
          isBranch: this.isClientParent,
          isParent: this.isClientParent
        });
      }
    }
  }
  get partnerNameList() {
    const allOptions = [
      { id: 0, name: `Semua Partner`, code: "all", type: "" }
    ];

    const data = this.isClientParent
      ? this.mappedDateClient
      : ClientController.clientPartnerData;

    if (!this.clientNameSearchValue && data.length) {
      return [...allOptions, ...data];
    } else if (this.clientNameSearchValue) {
      return data;
    }
    return [];
  }
  get isLoadingPartner() {
    return ClientController.isLoading;
  }

  // Client Name
  get clientPartnerTitle() {
    if (clientPartnerTitle(this.data.description, this.isPos, this.isConsole)) {
      return this.$t('report.cards.colPartnerName');
    } else if (this.isClient) {
      if (this.data.description === "STT Manual") {
        return "Nama Client";
      }
      return "Dibooking Untuk";
    }
    return this.bookedFor === "pos" ? "Nama Partner" : "Nama Klien";
  }

  get clientPartnerPlaceholder() {
    return this.bookedFor === "pos" ? "Pilih Partner" : "Pilih Klien";
  }

  clientNameDisplay = "";
  clientNameSearchValue = "";
  get isClientNameDisabled() {
    return !this.bookedFor || this.isConsole;
  }
  get cityCodeAssigned3lc() {
    return AccountController.accountData.assigned3lc || "";
  }
  get accountDataEntryUsername() {
    return {id: AccountController.accountData.account_id, name: AccountController.accountData.username, code: AccountController.accountData.account_id}
  }
  onSearchClientName(value: string) {
    this.isSearch = false;
    if (!value || value.length >= 3) {
      this.clientNameSearchValue = value;
      if (this.isAccountDataEntry) {
        PartnerController.getClientNamePOS({
          search: value,
          page: 1,
          limit: 100,
          isBranch: true,
          isApiCbp: false,
          packageType: "",
          cityCode: this.cityCodeAssigned3lc,
          isDirectory: false
        });
        return;
      }
      if (this.isClientParent) {
        ClientController._onGetCLientMappingList(
          new RequestApiClientMappingList({
            page: 1,
            limit: 10,
            search: value,
            isBranch: this.isClientParent
          })
        );
      } else {
        ClientController._onGetListPartner({
          page: 1,
          limit: 10,
          search: value,
          partnerType: this.bookedFor,
          type: this.bookedFor === "pos" ? "partner" : this.bookedFor,
          isBranch:
            this.data.description.toLowerCase() === "stt manual" &&
            this.bookedFor === "client"
              ? true
              : this.isClientParent,
          isParent: this.isClientParent,
          orderBy: "name",
          sortBy: "asc"
        });
      }
    }
  }
  get mappedDateClient() {
    return ClientController.clientMappingData.map(
      (client: ClientMappingList) => ({
        id: client.clientId,
        name: client.clientName,
        code: client.clientCode
      })
    );
  }
  get clientNameList() {
    const {
      isClientParent,
      isAccountDataEntry,
      bookedFor,
      clientNameSearchValue,
    } = this;

    const dataExisting = isClientParent
      ? this.mappedDateClient
      : ClientController.clientPartnerData;

    const dataClientPOS = PartnerController.clientDataNamePOS.data.map((item: any) => ({
      id: item.clientId,
      name: item.clientName,
      code: item.clientCode,
    }));

    const data = isAccountDataEntry ? dataClientPOS : dataExisting;

    const allClientPOS = {
      id: 0,
      name: bookedFor === "client"
        ? this.$t("report.cards.labelAllClient")
        : this.$t("report.cards.labelAllPOS"),
      code: "all",
    };

    // Tentukan hasil akhir
    if (!clientNameSearchValue && data.length) {
      return isAccountDataEntry ? [...data] : [allClientPOS, ...data];
    }

    if (clientNameSearchValue) {
      return data;
    }

    return [];
  }

  get isLoadingPartnerClient() {
    return ClientController.isLoading;
  }

  // report type
  reportType = "";
  get isReportTypeDisabled() {
    return this.isPos || this.isClient;
  }
  get reportTypeList() {
    const defaultList = { name: "Outbound", value: "outbound" };
    if (!this.isReportTypeDisabled) {
      return [defaultList, { name: "Inbound", value: "inbound" }];
    }
    return [defaultList];
  }

  // data type
  dataType = "";
  get dataTypes() {
    return [
      { name: "Detail STT", value: "detail" },
      { name: "Detail biaya", value: "cost" }
    ]
  }

  get showDataTypes() {
    return (this.isPos || this.isConsole || this.isSubConsole || this.isClient || this.isInternal) && this.data.description === 'STT';
  }

  onGetListDownloadReport = debounce(async (_: string) => {
    ReportController.onGetListDownloadReport();
  }, 250);

  get listDownloadReport() {
    return ReportController.listDownloadReport.data;
  }

  get isOnProgressFetchDataReport() {
    const isWaiting = this.listDownloadReport.filter((item: any) => item.status === "waiting" && new Date(item.createdAt).getDate() === new Date().getDate() && (item.type.toLowerCase() === 'detail-stt' || item.type.toLowerCase() === 'cost-stt'))
    return isWaiting.length > 0 && this.data.description === 'STT';
  }

  // city
  get originCity() {
    return `${this.dataProfile.account_location.city_code} - ${this.dataProfile.account_location.city_name}`;
  }
  cityDisplay: any = "";
  cityValue = 0;
  citySearchValue = "";
  onSearchCity(search: string) {
    this.isSearch = false;
    search = search || "";
    search = search.split(" - ").length > 1 ? search.split(" - ")[1] : search;
    this.citySearchValue = search;

    if (!search.length || search.length > 2) {
      LocationController.getCityList({
        page: 1,
        limit: 10,
        search: search,
        status: "",
        code: this.isAccountDataEntry ? this.cityCodeAssigned3lc : "",
      });
    }
  }
  get cityList() {
    const allOptions = [{ id: 0, name: "ALL", code: "all" }];
    const listData = LocationController.cityData.cityData
      .filter(item => item.name !== "")
      .map(item => {
        return { ...item, name: `${item.code} - ${item.name}` };
      });

    if (!this.citySearchValue && listData.length) {
      return this.isAccountDataEntry ? [...listData] : [...allOptions, ...listData];
    } else if (this.citySearchValue) {
      return listData;
    }
    return [];
  }
  get isLoadingCity() {
    return LocationController.isLoading;
  }

  // date
  startDate = "";
  endDate = "";
  get periodeStart() {
    return this.startDate;
  }
  get periodeEnd() {
    return this.endDate;
  }
  setPeriode(value: Array<any>) {
    this.minDate = null;
    this.maxDate = null;
    this.isSearch = false;
    this.startDate = value[0];
    this.endDate = value[1];
  }
  get converDate() {
    return `${dateToDateString(this.startDate, true)}`;
  }

  get minDateRange() {
    const current = new Date();
    return current.setDate(new Date().getDate() - 30);
  }

  // filter date
  minDate: any = null;
  maxDate: any = null;
  tempStartDate: any = null;
  tempEndDate: any = null;
  isStartDate = true;
  get rangeLimit() {
    switch (this.data.description) {
      case "STT":
        return this.configMaxRangeDaySTTReport;
      case "Pengiriman Keluar (Kota Asal)":
        return 2;
      default:
        return 6;
    }
  }
  setDay(day: any) {
    if (this.isStartDate) {
      const rangeLimit = this.rangeLimit;
      this.tempStartDate = this.startDate;
      this.tempEndDate = this.endDate;
      this.startDate = "";
      this.endDate = "";
      this.minDate = new Date(
        new Date(day.id).setDate(new Date(day.id).getDate() - rangeLimit)
      );
      this.isStartDate = false;
    } else {
      this.endDate && (this.isStartDate = true);
    }
  }
  rangeOptions() {
    if (this.data.description === "STT") {
      return this.validateRangeOptionsSTTByConfig();
    } else if (this.data.description === "Pengiriman Keluar (Kota Asal)") {
      return "custom, kemarin, hari ini, 3 hari terakhir";
    } else if (this.data.description === "Bonus Komisi") {
      return "custom";
    } else {
      return "custom, kemarin, hari ini, 7 hari terakhir";
    }
  }

  validateRangeOptionsSTTByConfig(): string {
    let options = "";
    if (this.configMaxRangeDaySTTReport >= 30) {
      options = `${this.$t("custom")}, ${this.$t("kemarin")}, ${this.$t(
        "hari ini"
      )}, ${this.$t("7 hari terakhir")}, ${this.$t("30 hari terakhir")}`;
    } else if (
      this.configMaxRangeDaySTTReport < 30 &&
      this.configMaxRangeDaySTTReport >= 7
    ) {
      options = `${this.$t("custom")}, ${this.$t("kemarin")}, ${this.$t(
        "hari ini"
      )}, ${this.$t("7 hari terakhir")}`;
    } else if (this.configMaxRangeDaySTTReport < 7) {
      options = `${this.$t("custom")}, ${this.$t("kemarin")}, ${this.$t(
        "hari ini"
      )}`;
    }
    return options;
  }

  get maxRangeDatePicker() {
    if (this.maxDate === null) {
      if (this.data.description === "Bonus Komisi") {
        return this.$moment(new Date()).endOf("month");
      } else {
        return new Date();
      }
    }
    return this.$moment(this.maxDate).isAfter(this.$moment())
      ? new Date()
      : this.maxDate;
  }

  isErrorDateSelectedPerMonth = false;
  validateSelectPerMonth() {
    if (this.data.description === "Bonus Komisi" && this.startDate) {
      const startDate = this.$moment(this.startDate).date();
      const endDate = this.$moment(this.endDate).date();

      const startMonth = this.$moment(this.startDate).month();
      const endMonth = this.$moment(this.endDate).month();

      const startYear = this.$moment(this.startDate).year();
      const endYear = this.$moment(this.endDate).year();

      const lastDateOfTheMonth = this.$moment(this.startDate)
        .endOf("month")
        .date();

      const allDate = {
        startDate,
        endDate,
        lastDateOfTheMonth,
        startMonth,
        endMonth,
        startYear,
        endYear
      }

      if (validationMonthlySelected(allDate)) {
        this.isErrorDateSelectedPerMonth = false;
      } else {
        this.isErrorDateSelectedPerMonth = true;
      }
    }
  }

  cancelRangePick() {
    if (!this.isStartDate) {
      this.minDate = null;
      this.maxDate = null;
      this.isStartDate = true;
      this.startDate = this.tempStartDate;
      this.endDate = this.tempEndDate;
      this.tempStartDate = null;
      this.tempEndDate = null;
    }
  }

  // download search
  isSearch = false;
  isError = false;

  get isProcessing() {
    const data = ReportController.listDownloadReport.data.map(item => {
      const addition = {
        title: `${reportTypeToTitle[item.type] || item.type}`
      };
      return { ...item, ...addition };
    });
    return !!data.find(
      item => item.title === this.data.description && item.status === "waiting"
    );
  }

  get _servicePayloadValue() {
    return this.data.description === "Top Up" ? "gober" : "hydra";
  }

  get _missRouteBasePayloadValue() {
    return this.misrouteValue === "all" ? "" : this.misrouteValue;
  }

  get _extensionPayloadValue() {
    return this.data.description === "Top Up" ? "xlsx" : "csv";
  }

  get _manualSttForTypePayloadValue() {
    return this.bookedFor === "pos" ? "partner" : this.bookedFor;
  }

  get _bookedyPosBranchIdPayloadValue() {
    return this.posParentOrBranchSelected?.posType === "POS Cabang"
      ? String(this.posParentOrBranchSelected?.id)
      : this.posParentOrBranchSelected?.posType === "All"
      ? "all"
      : "0";
  }

  get _createdByPayloadValue() {
    if (this.isInternal) {
      return this.sttBookedByValue.code || "all";
    }

    return "";
  }

  get defaultPayload() {
    return new ReportApiRequest({
      service: this._servicePayloadValue,
      startDate: new Date(this.startDate).toLocaleDateString("fr-CA"),
      endDate: new Date(
        this.isUsingDateRange ? this.endDate : this.startDate
      ).toLocaleDateString("fr-CA"),
      reportType: this.reportType,
      bookedForType: this.bookedFor,
      status: this.shortlandValue,
      scrapBased: this.scrapValue,
      missRouteBase: this._missRouteBasePayloadValue,
      type: this.topupTypeValue,
      extension: this._extensionPayloadValue,
      manualSttForType: this._manualSttForTypePayloadValue,
      bookedByPosBranchId: this._bookedyPosBranchIdPayloadValue,
      dataType: this.dataType,
      createdBy: this._createdByPayloadValue
    });
  }

  async onDownloadCsv(isCheck: boolean) {
    const clientPartner: any = this.clientNameDisplay;
    const partner: any = this.partnerNameDisplay;
    let city =
      typeof this.cityDisplay === "object"
        ? this.cityDisplay.code
        : this.dataProfile.account_location.city_code;
        
    if (this.dataProfile.isClientParentAccount) {
      city = "";
    }
    const originCity = this.cancelValue === "origin" ? city : "";
    const destinationCity = this.cancelValue === "destination" ? city : "";
    let title = "";
    let fileName = "";

    let async = false;
    let version = "1";

    switch (this.data.description) {
      case "STT":
        title = "stt";
        version = "4";
        isCheck = false;
        async = true;
        break;
      case "STT Manual":
        title = "manual-stt";
        this.reportType = "";
        this.shortlandValue = this.sttStatusValue;
        version = "2";
        isCheck = false;
        async = true;
        break;
      case "FPR":
        title = "fpr";
        break;
      case "Transaksi":
        title = "transaksi";
        break;
      case "Misroute":
        title = "missing-route";
        fileName = "misroute";
        this.reportType = "";
        this.bookedFor = "";
        version = "3";
        isCheck = false;
        async = true;
        break;
      case "Shortland":
        title = "shortland";
        this.reportType = "";
        this.bookedFor = "";
        version = "2";
        isCheck = false;
        async = true;
        break;
      case "Scrap":
        title = "scrap";
        this.reportType = "";
        this.bookedFor = "";
        version = "2";
        isCheck = false;
        async = true;
        break;
      case "Pengiriman":
        title = "shipment";
        version = "2";
        isCheck = false;
        async = true;
        break;
      case "Pengiriman Keluar (Kota Asal)":
        title = "shipment-outgoing";
        this.reportType = "";
        this.bookedFor = "";
        version = "3";
        isCheck = false;
        async = true;
        break;
      case "Pengiriman Masuk (Kota Tujuan)":
        title = "sti-dest";
        fileName = "destination_incoming";
        this.reportType = "";
        this.bookedFor = "";
        version = "2";
        isCheck = false;
        async = true;
        break;
      case "Pembatalan STT":
        title = "cancel";
        version = "2";
        isCheck = false;
        async = true;
        break;
      case "Top Up":
        title = "top_up";
        this.reportType = "";
        this.bookedFor = "";
        break;
      case "Komisi Pengiriman":
        title = "dtpol-fee";
        isCheck = false;
        version = "2";
        async = true;
        break;
      case "DTPOL Tier X":
        title = "tier-x";
        version = "2";
        isCheck = false;
        async = true;
        break;
      case "STT Client":
        title = "simple-stt";
        version = "2";
        isCheck = false;
        async = true;
        break;
      case "Referral POS":
        this.reportType = "";
        this.bookedFor = "";
        title = "referral-report";
        isCheck = false;
        async = true;
        break;
      case "Bonus Komisi":
        title = "progressive-commission-report";
        this.reportType = "";
        version = "2";
        isCheck = false;
        async = true;
        break;
      case "Komisi Affiliate":
        title = "pos-affiliate";
        version = "2";
        isCheck = false;
        async = true;
        break;
      case "Komisi POS Induk":
        title = "pos-parent";
        version = "1";
        isCheck = false;
        async = true;
        break;
      default:
        break;
    }

    let bookedForId = "";
    if (!this.isConsole && this.isShowClientPartnerDefault) {
      bookedForId = String(this.dataProfile.account_type_detail.id);
    } else if (this.isShowPosParent) {
      bookedForId = String(this.dataProfile.account_type_detail.id);
    } else if (clientPartner?.code?.toLowerCase() === "all") {
      bookedForId = clientPartner.code;
    } else if (clientPartner.id) {
      bookedForId = String(clientPartner.id);
    }

    let paramsRequest: ReportApiRequest;
    switch (title) {
      case "dtpol-fee":
        paramsRequest = new ReportApiRequest({
          title: title,
          startDate: new Date(this.startDate).toLocaleDateString("fr-CA"),
          endDate: new Date(this.endDate).toLocaleDateString("fr-CA"),
          deliveredByType: this.isInternal
            ? this.deliveryBy
            : this.dataProfile.account_type_detail.type,
          deliveredById: this.isInternal
            ? this.partnerNameDisplay?.id || ""
            : this.dataProfile.account_type_detail.id,
          cityDestinationCode: city,
          version: version,
          async: async
        });
        break;
      case "tier-x":
        paramsRequest = new ReportApiRequest({
          title: title,
          startDate: new Date(this.startDate).toLocaleDateString("fr-CA"),
          endDate: new Date(this.endDate).toLocaleDateString("fr-CA"),
          version: version,
          async: async
        });
        break;
      case "simple-stt":
        paramsRequest = new ReportApiRequest({
          title: title,
          startDate: new Date(this.startDate).toLocaleDateString("fr-CA"),
          endDate: new Date(
            this.isUsingDateRange ? this.endDate : this.startDate
          ).toLocaleDateString("fr-CA"),
          bookedForId: bookedForId,
          async: async,
          version: version
        });
        break;
      case "referral-report":
        paramsRequest = new ReportApiRequest({
          service: "horde",
          title: title,
          startDate: new Date(this.startDate).toLocaleDateString("fr-CA"),
          endDate: new Date(
            this.isUsingDateRange ? this.endDate : this.startDate
          ).toLocaleDateString("fr-CA"),
          bookedForId: bookedForId,
          async: async,
          version: version,
          feature: "partner"
        });
        break;
      case "progressive-commission-report":
        paramsRequest = new ReportApiRequest({
          service: "hydra",
          title: title,
          startDate: new Date(this.startDate).toLocaleDateString("fr-CA"),
          endDate: new Date(
            this.isUsingDateRange ? this.endDate : this.startDate
          ).toLocaleDateString("fr-CA"),
          async: async,
          version: version,
          posId: partner.id || "",
          extension: "xlsx"
        });
        break;
      case "pos-parent":
        paramsRequest = new ReportApiRequest({
          service: "hydra",
          title: title,
          startDate: new Date(this.startDate).toLocaleDateString("fr-CA"),
          endDate: new Date(
            this.isUsingDateRange ? this.endDate : this.startDate
          ).toLocaleDateString("fr-CA"),
          async: async,
          version: version,
          posParentId: this.isInternal
            ? this.posParentOrBranchSelected?.id
            : this.dataProfile.account_type_detail.id,
          extension: "xlsx"
        });
        break;
      case "pos-affiliate":
        paramsRequest = new ReportApiRequest({
          service: "hydra",
          title: title,
          startDate: new Date(this.startDate).toLocaleDateString("fr-CA"),
          endDate: new Date(
            this.isUsingDateRange ? this.endDate : this.startDate
          ).toLocaleDateString("fr-CA"),
          async: async,
          version: version,
          partnerId: partner.id || ""
        });
        break;
      default:
        paramsRequest = new ReportApiRequest({
          ...this.defaultPayload,
          title: title,
          isCheck: isCheck,
          fileName: fileName,
          bookedForId: bookedForId,
          cityCode: city === "all" ? "" : city,
          originCity: originCity === "all" ? "" : originCity,
          destinationCity: destinationCity === "all" ? "" : destinationCity,
          partnerId: partner.id || "",
          version: version,
          manualSttForId: bookedForId,
          async: async
        });
        break;
    }

    const res: any = await ReportController.getDownloadReport(paramsRequest);

    // check data
    if (res) {
      this.isSearch = true;
      this.isError = res.code !== 200;
    }

    // download file success
    if (!isCheck) {
      this.onClose();
    }
  }

  // cancel based
  cancelName = "";
  cancelValue = "";
  cancelData = [
    { name: "Pilih jenis", value: "" },
    { name: "Origin City", value: "origin" },
    { name: "Destination City", value: "destination" }
  ];
  cancelSelect = false;
  onOpenCancelSelect() {
    this.isSearch = false;
    this.cancelSelect = true;
  }
  onCloseCancelSelect() {
    this.cancelSelect = false;
  }
  onSelectCancel(name: string, value: string) {
    this.cancelName = name;
    this.cancelValue = value;
    this.onCloseCancelSelect();
  }

  // shortland based
  shortlandName = "";
  shortlandValue = "";
  shortlandData = [
    { name: "Pilih jenis", value: "" },
    { name: "Origin City", value: "origin_city" },
    { name: "Destination City", value: "destination_city" },
    { name: "Shortland City", value: "shortland_city" }
  ];
  shortlandSelect = false;
  onOpenshortlandSelect() {
    this.isSearch = false;
    this.shortlandSelect = true;
  }
  onCloseshortlandSelect() {
    this.shortlandSelect = false;
  }
  onSelectshortland(name: string, value: string) {
    this.shortlandName = name;
    this.shortlandValue = value;
    this.onCloseshortlandSelect();
  }

  // misroute based
  misrouteName = "";
  misrouteValue = "";
  misrouteData = [
    { name: "Pilih tipe", value: "" },
    { name: "Origin City", value: "origin" },
    { name: "Destination City", value: "destination" },
    { name: "Misroute City", value: "misroute_city" }
  ];
  misrouteSelect = false;
  onOpenMisrouteSelect() {
    this.isSearch = false;
    this.misrouteSelect = true;
  }
  onCloseMisrouteSelect() {
    this.misrouteSelect = false;
  }
  onSelectMisroute(name: string, value: string) {
    this.misrouteName = name;
    this.misrouteValue = value;
    this.onCloseMisrouteSelect();
  }

  openSelectBookedFor = false;

  onOpenSelectBookedFor() {
    this.openSelectBookedFor = true;
  }

  onCloseSelectBookedFor() {
    this.openSelectBookedFor = false;
  }

  onSelectBookedFor(_name: string, value: string) {
    this.bookedFor = value;
    this.onBookedFor();

    if (value === "pos") {
      this.sttBookedByValue = { id: 0, name: "Semua", code: "all" };
    } else {
      this.sttBookedByValue = "";
    }
  }

  // scrap based
  scrapName = "";
  scrapValue = "";
  scrapData = [
    { name: "Pilih jenis", value: "" },
    { name: "Origin City", value: "origin" },
    { name: "Destination City", value: "destination" }
  ];
  scrapSelect = false;
  onOpenScrapSelect() {
    this.isSearch = false;
    this.scrapSelect = true;
  }
  onCloseScrapSelect() {
    this.scrapSelect = false;
  }
  onSelectScrap(name: string, value: string) {
    this.scrapName = name;
    this.scrapValue = value;
    this.onCloseScrapSelect();
  }

  // top up type
  topupTypeName = "";
  topupTypeValue = "";
  topupTypeData = [
    { name: "Pilih jenis", value: "" },
    { name: "Top Up Virtual Account", value: "top_up" },
    { name: "Top Up Manual", value: "top_up_manual_approved" }
  ];
  topupTypeSelect = false;
  onOpenTopupTypeSelect() {
    this.isSearch = false;
    this.topupTypeSelect = true;
  }
  onCloseTopupTypeSelect() {
    this.topupTypeSelect = false;
  }
  onSelectTopupType(name: string, value: string) {
    this.topupTypeName = name;
    this.topupTypeValue = value;
    this.onCloseTopupTypeSelect();
  }

  // STT Status
  sttStatusName = "";
  sttStatusValue = "";
  sttStatusData = [
    { name: "Pilih tipe", value: "" },
    { name: "Used", value: "used" },
    { name: "Unused", value: "unused" }
  ];
  sttStatusSelect = false;
  onOpenSttStatusSelect() {
    this.isSearch = false;
    this.sttStatusSelect = true;
  }
  onCloseSttStatusSelect() {
    this.sttStatusSelect = false;
  }
  onSelectSttStatus(name: string, value: string) {
    this.sttStatusName = name;
    this.sttStatusValue = value;
    this.onCloseSttStatusSelect();
  }

  get disabledForInternal() {
    const clientPos: any = this.clientNameDisplay;
    const city: any = this.cityDisplay;
    const isDate = !this.periodeStart;
    return (
      !this.bookedFor ||
      !clientPos.code ||
      !this.reportType ||
      !city.code ||
      !this.sttBookedByValue.code ||
      isDate
    );
  }

  // disabled button search
  get isDisabled() {
    const clientPos: any = this.clientNameDisplay;
    const partnerPos: any = this.partnerNameDisplay;
    const city: any = this.cityDisplay;
    const isDate = !this.periodeStart;
    const description = this.data.description?.toLowerCase();
    const isClientBranch = this.isClient && !this.isClientParent;

    if (description === "stt" || description === "stt client") {
      if (this.isInternal) {
        return this.disabledForInternal
      } else if (this.isConsole || isClientBranch) {
        return (
          !this.dataProfile.name ||
          (!isClientBranch && (!this.reportType || !this.originCity)) ||
          isDate
        );
      } else if (this.isPos) {
        const validatePos = this.isPosBranch || this.isPosParent
          ? false
          : !this.posParentOrBranchSelected;
        return (
          !this.dataProfile.name || !this.originCity || isDate || validatePos
        );
      } else {
        return (!clientPos.code && !this.isSubConsole) || !this.reportType || isDate;
      }
      // if have select status / type
    } else if (disableBasedOnDescription(description)) {
      return (
        (this.isInternal ? !city.code : !this.originCity) ||
        !(this.cancelValue || this.scrapValue || this.shortlandValue) ||
        isDate
      );
      // if no select status / type
    } else if (description.includes("pengiriman")) {
      if (description === "Komisi Pengiriman") {
        if (this.isInternal) {
          return !partnerPos.id || !city.code;
        }
        return false;
      }
      return (this.isInternal ? !city.code : !this.originCity) || isDate;
    } else if (description === "misroute") {
      return (
        (this.isInternal ? !city.code : !this.originCity) || !this.misrouteValue
      );
    } else if (description === "stt manual") {
      return (
        !this.sttStatusValue ||
        (!this.bookedFor && !this.isConsole) ||
        (!clientPos.code && this.isInternal) ||
        isDate
      );
    } else if (description === "top up") {
      return isDate || !partnerPos.code || !this.topupTypeValue;
    } else if (description === "DTPOL Tier X") {
      return isDate;
    } else if (description === "Referral POS") {
      return isDate;
    } else if (description === "bonus komisi") {
      if (this.isInternal) {
        return isDate || !partnerPos.code || this.isErrorDateSelectedPerMonth;
      } else {
        return isDate || this.isErrorDateSelectedPerMonth;
      }
    } else if (description === "komisi affiliate") {
      if (this.isInternal) {
        return !partnerPos.name;
      }
    } else if (description === "komisi pos induk") {
      if (this.isInternal) {
        return !this.posParentOrBranchSelected || isDate;
      } else {
        return !this.dataProfile.name || isDate;
      }
    }
    return false;
  }

  get isDisabledSttBookedBy() {
    return this.bookedFor === "pos";
  }

  // delivery by
  deliveryBy = "pos";
  get isDeliveryBy() {
    return this.isInternal && this.data.description === "Komisi Pengiriman";
  }
  get deliveryByOptions() {
    return [
      { name: "Console", value: "console" },
      { name: "Sub Console", value: "sub-console" },
      { name: "POS", value: "pos" }
    ];
  }
  get deliveryByNameSelected() {
    return (
      this.deliveryByOptions.find(
        item =>
          item.value ===
          (this.isInternal
            ? this.deliveryBy
            : this.dataProfile.account_type_detail.type)
      )?.name || ""
    );
  }

  // fetch partners
  isLoadingFetchPartner = false;
  listPartner: any = [];
  get isFetchPartner() {
    return (
      this.data.description === "Komisi Pengiriman" ||
      (this.data.description === "DTPOL Tier X" && this.isConsole)
    );
  }
  async fetchPartner(search: string) {
    this.isLoadingFetchPartner = true;
    this.listPartner = await PartnerController.fetchPartnerApi({
      page: 1,
      limit: 10,
      search: search,
      type: this.deliveryBy,
      cityCode: this.cityDisplay ? this.cityDisplay.code.toUpperCase() : ""
    });
    this.isLoadingFetchPartner = false;
  }
  filterFetchPartner = debounce(async (search: string) => {
    await this.fetchPartner(search);
  }, 250);
  get fetchPartnerOptions() {
    if (this.listPartner.length === 0) {
      return [];
    }
    return [
      {
        name: `All ${this.deliveryByNameSelected}`,
        id: "0"
      },
      ...this.listPartner
    ];
  }

  get defaultDateRange() {
    if (this.data.description === "Pengiriman Keluar (Kota Asal)") {
      return "3 hari terakhir";
    } else if (this.data.description === "Bonus Komisi") {
      return "satu bulan";
    } else {
      return this.$t('7 hari terakhir')
    }
  }

  get isUsingDateRange() {
    return (usingDateRange(this.data.description));
  }

  get lastSyncSttManual() {
    return formatDate(ReportController.lastSync.lastUpdatedAt);
  }

  get loadingSyncSttManual() {
    return ReportController.isLoading;
  }

  posParentOrBranchSelected: any = "";
  onSearchPosBranch = debounce((search: string) => {
    PosController.getPosList(
      new RequestListPartner({
        page: 1,
        limit: 10,
        type: "pos",
        search: search,
        posType: "branch",
        posParentId: this.dataProfile.account_type_detail.id
      })
    );
  }, 250);

  get isLoadingPosParentOrBranch() {
    return PosController.isLoading;
  }

  get posParentOrBranch() {
    const defaultOptions = [
      {
        id: "all",
        name: this.$t('report.cards.labelAllPOS'),
        posType: "All"
      },
      {
        id: this.dataProfile.account_type_detail.id,
        name: this.dataProfile.name,
        posType: "POS Parent"
      }
    ];

    const pos = PosController.posList.data.map((item: PosData) => ({
      id: item.id,
      name: item.name,
      posType: item.posType
    }));

    return this.data.description === "Komisi POS Induk"
      ? pos
      : [...defaultOptions, ...pos];
  }

  // pos parent
  get isPosParentOptions() {
    return this.data.description === "Komisi POS Induk";
  }

  onSearchPosParent = debounce((search: string) => {
    PosController.getPosList(
      new RequestListPartner({
        page: 1,
        limit: 10,
        type: "pos",
        search: search,
        posType: "parent"
      })
    );
  }, 250);

  sttBookedByValue: any = "";
  sttBookedBySearchValue = "";
  onSearchBookedBy = debounce((search: string) => {
    this.isSearch = false;
    search = search || "";
    search = search.split(" - ").length > 1 ? search.split(" - ")[1] : search;
    this.sttBookedBySearchValue = search;

    if (!search.length || search.length > 2) {
      UserController.getUserList(
        new RequestListUser({
          version: "2",
          isTotalData: false,
          limit: 20,
          page: 1,
          search: search,
          accountType: "internal"
        })
      );
    }
  }, 250)

  get sttBookedByList() {
    const allOptions = [{ id: 0, name: "Semua", code: "all" }]
    const listData = UserController.userData.data
      .filter(item => item.account_name !== "")
      .map(item => {
        return { name: item.account_name, code: item.account_id };
      });

    if (!this.sttBookedBySearchValue && listData.length) {
      return [...allOptions, ...listData];
    } else if (this.sttBookedBySearchValue) {
      return listData;
    }
    return [];
  }

  get isAccountDataEntry() {
    return AccountController.accountData.role_type?.toLowerCase() === "data entry konsolidator";
  }
}
</script>

<style scoped>
/* radio button */
.lp-radio ::v-deep(.p-radiobutton .p-radiobutton-box.p-highlight) {
  border-color: #B82025;
  background: #fff;
}
.lp-radio
  ::v-deep(.p-radiobutton
    .p-radiobutton-box:not(.p-disabled):not(.p-highlight):hover) {
  border-color: #B82025;
}
.lp-radio ::v-deep(.p-radiobutton-box.p-highlight .p-radiobutton-icon) {
  background: #B82025;
}
.lp-radio ::v-deep(.p-radiobutton .p-radiobutton-box:not(.p-disabled).p-focus) {
  box-shadow: 0 0 0 0.2rem rgba(0, 0, 0, 0);
}
.lp-radio-disabled ::v-deep(.p-radiobutton .p-radiobutton-box.p-highlight) {
  border-color: #a7a8aa;
  background: #fff;
}
.lp-radio-disabled
  ::v-deep(.p-radiobutton-box.p-highlight .p-radiobutton-icon) {
  background: #a7a8aa;
}
.lp-radio-disabled ::v-deep(.p-radiobutton-box) {
  border-color: #d4d5d8;
  background: #a7a8aa;
}

/* datepicker */
.search-popup ::v-deep(.time-range-picker-content) {
  transform: scale(0.7);
  top: -47px;
  left: -87px;
}
.search-popup ::v-deep(#time-range-picker) {
  width: 269px;
}
@media only screen and (max-width: 1366px) {
  .search-popup ::v-deep(.time-range-picker-content) {
    top: calc(calc(100vh / var(--viewport-scale)) - 715px);
    transform: scale(0.6);
    left: -110px;
  }
}

/* animation slide */
.download-enter-active,
.download-leave-active {
  transition: all 0.5s ease-out;
}
.download-enter-from,
.download-leave-to {
  transform: translateY(-100px);
  opacity: 0;
}
</style>
