<template>
  <div
    class="bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative"
  >
    <Header class="items-center">
      <div
        class="font-semibold self-center mr-10 text-20px whitespace-no-wrap text-black-lp-200 capitalize"
      >
        {{ getTitle }}
      </div>
      <lp-button
        title="Buat permintaan"
        textColor="white"
        @click="onShowModalRequestUrgentDelivery"
      />
    </Header>
    <div class="flex flex-row justify-between items-center" v-if="!(isEmpty && !isFiltered)">
      <div class="flex pt-4 pb-4 w-full justify-between">
        <div class="flex">
          <Search
            :onInput="onSearch"
            :onClear="() => onSearch('')"
            :value="filter.search"
            placeholder="Cari No. STT"
          />
          <TimeRangePicker
            :startDate="filter.startDate"
            :endDate="filter.endDate"
            @select="setDateRange"
            default="7 hari terakhir"
            isCloseDateAfterSelect
            placeholder="Tanggal dibuat"
            ref="dateRangeFilter"
            class="mr-4"
          />
          <lp-button
            id="btnSort"
            title="Urutkan"
            icon="sort-filter"
            :textColor="getActiveSortButton.textColor"
            :customClass="getActiveSortButton.customClass"
            :color="getActiveSortButton.borderColor"
            outline
            small
            @click="() => toggleSortButton()"
          />
          <AdvancedFilter
            custom-max-height="60vh"
            :model-value="filter"
            :isScroll="false"
            :isDisabled="false"
            @opened="onOpenedAdvancedFilter"
            @reset="onResetAdvancedFilter"
            :addSumFilter="sumFilter"
            :showResetText="true"
          >
            <div class="space-y-3 px-2 pb-4">
              <DataWrapper label="Tipe permintaan">
                <CustomDropdown
                  :isDisabled="isPosAccount"
                  :disableBackground="isPosAccount"
                  :selectedItem="filter.requestType"
                  :options="requestTypeData"
                  placeholder="Pilih tipe permintaan"
                  @select="selectRequestType"
                  class="mt-2"
                />
              </DataWrapper>
              <DataWrapper label="Status terakhir">
                <CustomDropdown
                  :selectedItem="filter.lastStatus"
                  :options="lastStatusData"
                  placeholder="Pilih status terakhir"
                  @select="selectLastStatus"
                  class="mt-2"
                />
              </DataWrapper>
              <DataWrapper label="Status permintaan">
                <CustomDropdown
                  :selectedItem="filter.requestStatus"
                  :options="requestStatusData"
                  placeholder="Pilih status permintaan"
                  @select="selectRequestStatus"
                  class="mt-2"
                />
              </DataWrapper>
              <DataWrapper label="Diajukan oleh">
                <CustomDropdown
                  :isDisabled="isPosAccount"
                  :disableBackground="isPosAccount"
                  :selectedItem="filter.requestBy"
                  :options="requestByData"
                  placeholder="Pilih diajukan oleh"
                  @select="selectRequestBy"
                  class="mt-2"
                />
              </DataWrapper>
            </div>
          </AdvancedFilter>
        </div>
        <lp-button
          id="btnDowloadUrgentDelivery"
          icon="download-new"
          title="Download"
          textColor="red-lp-300"
          customClass="w-44"
          outline
          small
          @click="() => onDownload('request-priority-delivery/download')"
          class="right-0"
        />
      </div>
    </div>
    <div class="relative flex justify-center overflow-auto h-screen">
      <div class="overflow-auto">
        <TableV2
          class="my-2"
          :borderTop="false"
          :isFilter="isFiltered"
          :isEmpty="isEmpty"
          emptyHeaderMessage="Belum ada permintaan"
          emptyMessage="Yuk! Mulai buat permintaan dan cek statusnya di sini."
          :columns="columns"
          :data="urgentDeliveryApiList.response.data"
          :errorCause="apiListData.errorType"
          :onTryAgain="fetchData"
          :loading="apiListData.loading"
          v-model:pagination="urgentDeliveryApiList.response.pagination"
          @request="fetchData"
          @click="goToDetail"
          isDetailAble
          paginationStyle="v3"
          isPinnedScrollBottom
          :isRightFreeze="true"
          :totalColumnFreeze="isPosAccount ? 1 : 0"
        />
      </div>
    </div>
  </div>
  <ModalV2
    v-if="showModalRequestUrgentDelivery"
    width="w-7/12"
    :showFooter="false"
    title="Permintaan kiriman penting"
    :onClose="() => onShowModalRequestUrgentDelivery()"
  >
    <template #content>
      <div class="gap-y-4 flex flex-col" :fontSize="14">
        <DataWrapper label="No STT">
          <lp-input
            v-model="form.sttNo"
            placeholder="Masukkan No STT"
            :errorIcon="false"
            :errorCaption="error.captionError"
            :showMaxLength="false"
            :maxLength="17"
            :error="error.sttNo"
            @update:modelValue="onInputSttNo"
            @blur="onBlurSttNo"
            @change="onChangeSttNo"
          />
          <div v-if="captionWarning" class="flex flex-row items-center">
            <Icons
              width="18"
              height="18"
              class="mr-2"
              name="warning-circle"
              color="#F5A324"
            />
            <p class="text-yellow-lp-500 text-14px font-montserrat font-normal">
              STT ini sudah ditandai sebagai {{ captionWarning }}, ubah nomor
              stt lainnya.
            </p>
          </div>
        </DataWrapper>
        <DataWrapper label="Tipe Permintaan" :fontSize="14">
          <div class="flex flex-row gap-x-8 mt-3">
            <template v-for="item in requestTypes" :key="item.value">
              <div
                :class="
                  `flex flex-row gap-x-2 items-center ${
                    item.disabled
                      ? 'cursor-not-allowed opacity-50'
                      : 'cursor-pointer'
                  }`
                "
              >
                <RadioButton
                  v-model="form.requestType"
                  :id="item.value"
                  :value="item.value"
                  :label="item.name"
                  :disabled="item.disabled"
                  @update:modelValue="onChangeRadioButton"
                />
                <label
                  :for="item.value"
                  class="text-gray-lp-300 text-12px font-semibold"
                  :class="
                    item.disabled ? 'cursor-not-allowed' : 'cursor-pointer'
                  "
                >
                  {{ item.value }}
                </label>
              </div>
            </template>
          </div>
        </DataWrapper>
        <div v-show="showPenaltyMessage" class="flex flex-row rounded-md bg-pink-lp-200 py-3 px-4 justify-start items-center gap-3">
          <Icons name="warning-circle" class="w-6 text-red-lp-500" />
          <div class="text-14px text-red-lp-500">{{ getPenaltyMessage }}</div>
        </div>
        <DataWrapper label="Alasan" :fontSize="14">
          <Select
            v-if="showSelectTypes"
            :onOpenSelect="onOpenSelectReasonTypes"
            :onCloseSelect="onCloseSelectReasonTypes"
            :isOpenMenu="isOpenSelectReasonTypes"
            :value="form.reasonType"
            :onChooseSelect="onSelectReasonTypes"
            :isDisabled="!form.requestType.length"
            :dataSelect="reasonTypes"
            class="w-full whitespace-no-wrap my-2 z-10"
          />
          <lp-input
            v-else
            v-model="form.reasonType"
            disabled
            disableBackground
            isInputBlack
          />
        </DataWrapper>
        <DataWrapper label="Catatan" :fontSize="14">
          <LpInput
            v-model="form.remarks"
            type="textarea"
            placeholder="Masukkan catatan"
            :minLength="1"
            :maxLength="255"
            showMaxLength
          />
        </DataWrapper>
        <DataWrapper label="Link data pendukung" optional :fontSize="16">
          <div class="mt-2 w-full inline-block relative">
            <MultiselectSearchTag
              tag-placeholder="Tekan enter atau spasi untuk menambah link data pendukung"
              placeholder="Masukkan link, pisahkan dengan spasi jika lebih dari satu."
              isTextArea
              open-direction="below"
              :showNoOptions="false"
              :options="linkOptions"
              multiple
              taggable
              :maxLength="20"
              :height="100"
              v-model="form.links"
              allowSpaceAsEnter
            />
          </div>
        </DataWrapper>
        <DataWrapper label="Upload bukti" optional :fontSize="14">
          <UploadFileUrgentDelivery :maxPhoto="4" />
        </DataWrapper>
        <div class="flex flex-row items-center justify-center gap-x-4 mt-4">
          <LpButton
            outline
            isWidthFull
            title="Batal"
            textColor="red-lp-300"
            @click="onShowModalRequestUrgentDelivery"
          />
          <LpButton
            @click="onSave"
            isWidthFull
            title="Simpan"
            textColor="white"
            :disabled="isDisabled"
          />
        </div>
      </div>
    </template>
  </ModalV2>
  <Detail
    v-show="modalDetail"
    :data="urgentDeliveryDetailData"
    :close="closeDetail"
  />
  <!--Delete-->
  <Modal
    v-show="openModalcancel"
    :onSubmit="handlerCancel"
    :onClose="onCloseModalCancel"
    title="Batalkan permintaan HAL untuk STT ini?"
    message="Jika permintaan HAL dibatalkan, POS akan tetap dikenakan penalti."
    image="badge-confirmation-general"
    textSuccess="Ya, batalkan"
    textCancel="Kembali"
    class="px-8"
  />
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import {
  UrgentDeliveryApiList,
  UrgentDeliveryData,
  RequestUrgentDeliveryListApi,
  UrgentDeliveryDetail,
  UrgentDeliveryDetailData,
  RequestUrgentDeliveryListApiDownload,
} from "@/domain/entities/UrgentDelivery";
import { UrgentDeliveryController } from "@/app/ui/controllers/UrgentDeliveryController";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { ApiStateData } from "@/domain/entities/Api";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import ellipsisString from "@/app/infrastructures/misc/common-library/EllipsisString";
import formatDateNumber from "@/app/infrastructures/misc/common-library/FormatDateNumber";
import { ErrorMessageEntities, OptionsClass } from "@/domain/entities/MainApp";
import Detail from "./components/detail.vue";
import UploadFileUrgentDelivery from "./components/upload-file-urgent-deilvery/index.vue";
import { RequestPriorityDeliveryController } from "../../controllers/RequestPriorityDeliveryController";
import { MainAppController } from "../../controllers/MainAppController";
import {
  CancelRequestPriorityDelivery,
  CreateRequestPriorityDelivery,
  RequestPriorityDelivery,
} from "@/domain/entities/RequestPriorityDelivery";
import {
  ELIGIBLE_DELIVERY_ULANG,
  ELIGIBLE_HAL,
  ELIGIBLE_KIRIMAN_PENTING,
  ELIGIBLE_RTS,
} from "./urgent-delivery";
import RadioButton from "primevue/radiobutton";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { AccountController } from "../../controllers/AccountController";
import { FlagPermissionUrgentDeliveryRequests } from "@/feature-flags/flag-permission-urgent-delivery-requests";
import formatPrice from "@/app/infrastructures/misc/common-library/FormatPrice";

@Options({
  components: {
    UploadFileUrgentDelivery,
    RadioButton,
    Detail,
  },
})
export default class UrgentDelivery extends Vue {
  showModalRequestUrgentDelivery = false;
  mounted() {
    if (this.isPosAccount) {
      this.filter.requestType = new OptionsClass({
        name: "HAL",
        value: "HAL",
      });
      this.filter.requestBy = new OptionsClass({
        name: "POS",
        value: "pos",
      });
    }
    this.fetchData();
    this.fetchSTTStatusData();
  }
  get getTitle() {
    return this.$route.meta.title;
  }
  get isPosAccount() {
    return AccountController.accountData.isPosAccount;
  }

  apiListData = new ApiStateData();
  apiDetailData = new ApiStateData();
  urgentDeliveryDetailData = new UrgentDeliveryDetailData();
  urgentDeliveryApiList = new UrgentDeliveryApiList();

  lastStatusData: OptionsClass[] = [];

  firstPagination() {
    this.urgentDeliveryApiList.response.pagination.page = 1;
  }
  async fetchData() {
    try {
      this.apiListData.loading = true;
      this.urgentDeliveryApiList.response = await UrgentDeliveryController.getUrgentDeliveryList(
        new RequestUrgentDeliveryListApi({
          page: this.urgentDeliveryApiList.response.pagination.page,
          limit: this.urgentDeliveryApiList.response.pagination.limit,
          sttNo: this.filter.search,
          startDate: formatDateNumber(this.filter.startDate),
          endDate: formatDateNumber(this.filter.endDate),
          requestType: this.filter.requestType.value,
          lastStatus: this.filter.lastStatus.value,
          requestStatus: this.filter.requestStatus.value,
          requestBy: this.filter.requestBy.value,
          orderBy: this.filter.orderBy,
          sortBy: this.filter.sortBy,
        })
      );
      this.apiListData.errorType = "";
    } catch (error) {
      this.apiListData.errorType = parsingErrorResponse(error).type;
    } finally {
      this.apiListData.loading = false;
    }
  }
  async getDetailData(id: number) {
    MainAppController.showLoading();
    try {
      this.urgentDeliveryDetailData = await UrgentDeliveryController.getUrgentDeliveryDetail(
        id
      );
      this.modalDetail = true;
      this.apiDetailData.errorType = "";
    } catch (error) {
      MainAppController.closeLoading();
      MainAppController.showErrorMessage(
        new ErrorMessageEntities({
          type: "client-error",
          title: "Gagal mendapatkan detail!",
          onClose: () => {
            MainAppController.closeErrorMessage();
          },
        })
      );
    } finally {
      MainAppController.closeLoading();
    }
  }
  async fetchSTTStatusData() {
    const resp = await UrgentDeliveryController.getUrgentDeliverySTTStatusList();
    this.lastStatusData = resp.data.map(
      (status) =>
        new OptionsClass({
          name: status.name,
          value: status.name,
        })
    );
  }
  get isEmpty() {
    return (
      !this.urgentDeliveryApiList.response.data.length &&
      !this.apiListData.loading
    );
  }

  get columns () {
    if (this.isPosAccount) {
      return [...this.columnsOne, ...this.columnsTwo, ...this.columnsThree, ...this.columnAction]
    } else {
      return [...this.columnsOne, ...this.columnsTwo, ...this.columnsThree]
    }
  }

  columnsOne = [
    {
      name: "No",
      styleHead: "w-16 text-left",
      render: (item: UrgentDeliveryData, index: number) => {
        return `<div class="text-black-lp-300">${
        index + 1 + this.urgentDeliveryApiList.response.pagination.limit * (this.urgentDeliveryApiList.response.pagination.page - 1)
        }</div>`;
      },
    },
    {
      name: "No. STT",
      styleHead: "w-48 text-left",
      render: (item: UrgentDeliveryData) => {
        return `<div class="text-black-lp-300">${item.rpdSttNo}</div>`;
      },
    },
    {
      name: "Tipe permintaan",
      styleHead: "w-36 text-left",
      render: (item: UrgentDeliveryData) => {
        return `<div class="text-black-lp-300">${item.rpdRequestType}</div>`;
      },
    },
    {
      name: "Alasan",
      styleHead: "w-52 text-left",
      render: (item: UrgentDeliveryData) => {
        return `<div class="text-black-lp-300">${item.rpdReason}</div>`;
      },
    },
  ];

  columnsTwo = [
    {
      name: "Batas waktu",
      styleHead: "w-48 text-left",
      render: (item: UrgentDeliveryData) => {
        return `<div class='text-black-lp-300  flex flex-row'>
                ${item.formatDeadline}
                </div>`;
      },
    },
    {
      name: "Tujuan",
      styleHead: "w-36 text-left",
      render: (item: UrgentDeliveryData) => {
        return `<div class="text-black-lp-300">${item.sttDestinationCity}</div>`;
      },
    },
    {
      name: "Status terakhir",
      styleHead: "w-36 text-left",
      render: (item: UrgentDeliveryData) => {
        return `<div class="text-black-lp-300">${item.sttLastStatusId}</div>`;
      },
    },
    {
      name: "Diajukan oleh",
      styleHead: "w-36 text-left",
      render: (item: UrgentDeliveryData) => {
        return `<div class="text-black-lp-300">${this.formatRequestByData(item.rpdRequestBy)}</div>`;
      },
    },
  ]

  columnsThree = [
    {
      name: "Status permintaan",
      styleHead: "w-36 text-left",
      render: (item: UrgentDeliveryData) => {
        return `<div class="text-black-lp-300 flex">
                    <div class="${this.mapRequestStatusData(
                      item.rpdRequestStatus
                    ).style}">
                        ${this.mapRequestStatusData(item.rpdRequestStatus).text}
                    </div>
                  </div>`;
      },
    },
    {
      name: "Tanggal dibuat",
      styleHead: "w-60 text-left",
      render: (item: UrgentDeliveryData) => {
        return `<div class="text-black-lp-300 break-all">${formatDate(
          item.formatCreatedAt
        )}</div>
          <div class="capitalize text-gray-lp-500 break-all">${ellipsisString(
            item.rpdCreatedBy || "-",
            20
          )}</div>`;
      },
    },
    {
      name: "Tanggal diubah",
      styleHead: "w-60 text-left",
      render: (item: UrgentDeliveryData) => {
        return `<div class="text-black-lp-300 break-all">${item.formatUpdatedAt
        }</div>
          <div class="capitalize text-gray-lp-500 break-all">${ellipsisString(
            item.rpdUpdatedBy || "-",
            20
          )}</div>`;
      },
    },
  ]

  columnAction = [
    {
      name: "Action",
      key: "button_column",
      styleHead: "w-50 text-left",
      styleButton: (item: UrgentDeliveryData) => {
        return {
          outline: true,
          title: "Batalkan",
          textColor: "gray-lp-300",
          color: "gray-lp-600",
          class: "text-center",
          small: false,
          disabled: !item.rpdIsAllowCancel,
          clickFunction: () => this.openCancelModal(item.rpdId)
        };
      }
    }
  ]

  filter = {
    search: "",
    startDate: "",
    endDate: "",
    requestType: new OptionsClass(),
    lastStatus: new OptionsClass(),
    requestStatus: new OptionsClass(),
    requestBy: new OptionsClass(),
    orderBy: "",
    sortBy: "desc",
  };
  get sumFilter(): number {
    return (
      (!this.isPosAccount && this.filter.requestType.value ? 1 : 0) +
      (this.filter.lastStatus.value ? 1 : 0) +
      (this.filter.requestStatus.value ? 1 : 0) +
      (!this.isPosAccount && this.filter.requestBy.value ? 1 : 0)
    );
  }
  //advanced filter
  isAdvancedFilterOpened = false;
  onOpenedAdvancedFilter(event: any) {
    this.isAdvancedFilterOpened = event;
  }
  onChangeAdvancedFilter() {
    this.firstPagination();
    this.fetchData();
  }
  async onResetAdvancedFilter() {
    this.apiListData.loading = true;
    Object.assign(this.filter, {
      requestType: this.isPosAccount ? new OptionsClass({
        name: "HAL",
        value: "HAL",
      }) : new OptionsClass(),
      lastStatus: new OptionsClass(),
      requestStatus: new OptionsClass(),
      requestBy: this.isPosAccount ? new OptionsClass({
        name: "POS",
        value: "pos",
      }) : new OptionsClass(),
    });

    this.firstPagination();
    await this.fetchData();
  }
  // filter search
  onSearch(value: string) {
    if (!value.length || value.length >= 3) {
      // this.urgentDeliveryApiList.request.search = value;
      this.filter.search = value;
      this.firstPagination();
      this.fetchData();
      this.isFiltered = true;
    }
  }
  // date
  isFiltered = false
  countDatePicker = 0;
  setDateRange(value: any[]) {
    this.countDatePicker++;
    this.filter.startDate = value[0];
    this.filter.endDate = value[1];

    if (value[0] && value[1]) {
      if (this.countDatePicker > 1) {
        this.isFiltered = true;
      }
      this.firstPagination();
      this.fetchData();
    }
  }
  // requestType
  get requestTypeData(): OptionsClass[] {
    return [
      new OptionsClass({
        name: "Semua",
        value: "",
      }),
      new OptionsClass({
        name: "Kiriman penting",
        value: "Kiriman Penting",
      }),
      new OptionsClass({
        name: "Delivery ulang",
        value: "Delivery Ulang",
      }),
      new OptionsClass({
        name: "RTS",
        value: "RTS",
      }),
      new OptionsClass({
        name: "HAL",
        value: "HAL",
      }),
    ];
  }
  selectRequestType(data: OptionsClass) {
    Object.assign(this.filter, { requestType: data });
    this.onChangeAdvancedFilter();
    this.isFiltered = true;
  }

  selectLastStatus(data: OptionsClass) {
    Object.assign(this.filter, { lastStatus: data });
    this.onChangeAdvancedFilter();
    this.isFiltered = true;
  }

  // requestType
  get requestStatusData(): OptionsClass[] {
    return [
      new OptionsClass({
        name: "Berhasil",
        value: "success",
      }),
      new OptionsClass({
        name: "Dibatalkan",
        value: "canceled",
      }),
    ];
  }
  selectRequestStatus(data: OptionsClass) {
    Object.assign(this.filter, { requestStatus: data });
    this.onChangeAdvancedFilter();
    this.isFiltered = true;
  }

  // requestBy
  get requestByData(): OptionsClass[] {
    return [
      new OptionsClass({
        name: "Semua",
        value: "",
      }),
      new OptionsClass({
        name: "POS",
        value: "pos",
      }),
      new OptionsClass({
        name: "Internal",
        value: "internal",
      }),
    ];
  }
  selectRequestBy(data: OptionsClass) {
    Object.assign(this.filter, { requestBy: data });
    this.onChangeAdvancedFilter();
    this.isFiltered = true;
  }

  //toggle button
  isToggleSortButtonActive = false;

  toggleSortButton() {
    this.isToggleSortButtonActive = !this.isToggleSortButtonActive;
    this.isToggleSortButtonActive
      ? (this.filter.sortBy = "asc")
      : (this.filter.sortBy = "desc");
    this.firstPagination();
    this.fetchData();
  }

  get getActiveSortButton() {
    return this.isToggleSortButtonActive
      ? {
          textColor: "red-lp-300",
          borderColor: "red-lp-300",
          customClass: "w-40 mr-4 btn-active",
        }
      : {
          textColor: "gray-lp-500",
          borderColor: "",
          customClass: "w-40 mr-4",
        };
  }

  async onDownload() {
    await UrgentDeliveryController.getUrgentDeliverySTTDownload(
      new RequestUrgentDeliveryListApiDownload({
          sttNo: this.filter.search,
          startDate: formatDateNumber(this.filter.startDate),
          endDate: formatDateNumber(this.filter.endDate),
          requestType: this.filter.requestType.value,
          lastStatus: this.filter.lastStatus.value,
          orderBy: this.filter.orderBy,
          sortBy: this.filter.sortBy,
        })
    );
  }

  modalDetail = false;
  async goToDetail(item: UrgentDeliveryData) {
    await this.getDetailData(item.rpdId);
  }
  closeDetail() {
    this.modalDetail = false;
  }
  form = {
    sttNo: "",
    requestType: "",
    reasonType: "" as any,
    remarks: "",
    links: [] as OptionsClass[],
  };
  linkOptions = [];
  captionWarning = "";
  detailSTT = new RequestPriorityDelivery({});
  error = {
    sttNo: false,
    captionError: "",
  };

  get isDisabled() {
    return (
      this.form.sttNo.length < 17 ||
      !this.form.requestType ||
      !this.form.reasonType ||
      !this.form.remarks ||
      this.error.sttNo ||
      !!this.captionWarning
    );
  }
  get attachments() {
    return RequestPriorityDeliveryController.attachments.map(
      (key: any) => key.source
    );
  }
  onBlurSttNo() {
    if (this.form.sttNo.length < 17) {
      this.error.sttNo = true;
      this.error.captionError = "Nomor STT tidak valid, cek & ubah lagi.";
    }
    // to do on blur
  }
  onInputSttNo() {
    if (this.form.sttNo.length === 17) this.getDetailSttNo();
    // to do on input
  }
  onChangeSttNo() {
    this.error.sttNo = false;
    this.error.captionError = "";
    this.captionWarning = "";
    if (this.isPosAccount) {
      this.requestTypes[3].disabled = false
    } else {
      this.requestTypes.forEach((element: any) => {
        element.disabled = false;
      });
    }
    this.detailSTT = new RequestPriorityDelivery({});
  }
  get isDEXOrCODREJ() {
    return (
      this.detailSTT.sttLastStatusId === "DEX" ||
      this.detailSTT.sttLastStatusId === "CODREJ"
    );
  }
  onChangeRadioButton() {
    if (this.form.requestType === "Delivery Ulang" && this.isDEXOrCODREJ) {
      this.form.reasonType = this.detailSTT.deliveryReasonTitle;
    } else if (this.form.requestType === "Delivery Ulang" && this.detailSTT.sttLastStatusId === "HAL") {
      this.form.reasonType = "Permintaan customer paket ditahan di lokasi HUB"
    } else {
      this.form.reasonType =
        (this.form.requestType === "RTS" && !this.isDEXOrCODREJ)
          ? "Permintaan retur dari customer"
          : ""
    }
    this.showPenaltyMessage = this.form.requestType === "HAL" && this.isPosAccount
  }
  async getDetailSttNo() {
    try {
      MainAppController.showLoading();
      const resp = await RequestPriorityDeliveryController.getDetailRpd(
        this.form.sttNo
      );
      if (!resp.rpdRequestType.length) {
        this.detailSTT = resp;
        this.onCheckDetailSTT(this.detailSTT.sttLastStatusId); // check last status eligible or not for validate input sttno
        // check product type jumbopackh2h
        if (this.detailSTT.sttProductType.toUpperCase() === 'JUMBOPACKH2H') {
          this.error.sttNo = true;
          this.error.captionError = "Paket Jumbopack akan diambil oleh penerima";
        }
        this.onSetDisableOptionRequestType(); //disabled option by last status eligble or not
      } else {
        this.captionWarning = resp.rpdRequestType;
      }
    } catch (error) {
      this.error.sttNo = true;
      this.error.captionError = "Nomor STT tidak valid, cek & ubah lagi.";
    } finally {
      MainAppController.closeLoading();
      MainAppController.closeErrorMessage();
    }
  }
  onCheckDetailSTT(lastStatus: string) {
    const ALL_STATUS = [
      ...ELIGIBLE_KIRIMAN_PENTING,
      ...ELIGIBLE_DELIVERY_ULANG,
      ...ELIGIBLE_RTS,
      ...ELIGIBLE_HAL,
    ];
    const filterSTT = ALL_STATUS.filter(
      (key) => key.includes(lastStatus) || key === lastStatus
    );
    if (!filterSTT.length) {
      this.error.sttNo = true;
      this.error.captionError = "Nomor STT tidak valid, cek & ubah lagi.";
    }
  }
  onSetDisableOptionRequestType() {
    this.requestTypes[0].disabled = this.disabledOptionKirimanPenting;
    this.requestTypes[1].disabled = this.disabledOptionDeliveryUlang;
    this.requestTypes[2].disabled = this.disabledOptionRTS;
    this.requestTypes[3].disabled = this.disabledOptionHAL;
  }
  get disabledOptionKirimanPenting() {
    const result = [...ELIGIBLE_KIRIMAN_PENTING].filter(
      (key) =>
        key.includes(this.detailSTT.sttLastStatusId) ||
        key === this.detailSTT.sttLastStatusId
    );
    return (this.detailSTT.sttLastStatusId.length && !result.length) || this.isPosAccount;
  }
  get disabledOptionDeliveryUlang() {
    const result = [...ELIGIBLE_DELIVERY_ULANG].filter(
      (key) =>
        key.includes(this.detailSTT.sttLastStatusId) ||
        key === this.detailSTT.sttLastStatusId
    );
    return (this.detailSTT.sttLastStatusId.length && !result.length) || this.isPosAccount;
  }
  get disabledOptionRTS() {
    const result = [...ELIGIBLE_RTS].filter(
      (key) =>
        key.includes(this.detailSTT.sttLastStatusId) ||
        key === this.detailSTT.sttLastStatusId
    );
    return (this.detailSTT.sttLastStatusId.length && !result.length) || this.isPosAccount;
  }
  get disabledOptionHAL() {
    const result = [...ELIGIBLE_HAL].filter(
      (key) =>
        key.includes(this.detailSTT.sttLastStatusId) ||
        key === this.detailSTT.sttLastStatusId
    );
    return this.detailSTT.sttLastStatusId.length && !result.length;
  }

  async onSave() {
    try {
      MainAppController.showLoading();
      MainAppController.closeErrorMessage();
      const isEligible = this.detailSTT.isSttRetail && this.detailSTT.bookedBy == this.getPosId
      if (this.isPosAccount && !isEligible) {
        MainAppController.showMessageModal(
          new ModalMessageEntities({
            image: "circle-error",
            title: "Hanya untuk STT booking retail",
            message: `No. STT <b>“${this.form.sttNo}”</b> tidak diperkenankan. Cek & ubah menggunakan STT booking retail.`,
            textSuccess: "Oke",
            onSubmit: () => {
              MainAppController.closeMessageModal();
              this.firstPagination();
              this.fetchData();
            },
          })
        );
        return
      }
      const resp = await RequestPriorityDeliveryController.createRpd(
        new CreateRequestPriorityDelivery({
          rpdSttNo: this.form.sttNo,
          rpdRequestType: this.form.requestType,
          rpdReason: this.form.reasonType,
          rpdProofPhoto: this.attachments,
          rpdNotes: this.form.remarks,
          rpdLink: this.form.links.map(e => e.name)
        })
      );
      this.onShowModalRequestUrgentDelivery();
      this.filter = {
        search: "",
        startDate: "",
        endDate: "",
        requestType: new OptionsClass(),
        lastStatus: new OptionsClass(),
        requestStatus: new OptionsClass(),
        requestBy: new OptionsClass(),
        orderBy: "",
        sortBy: "desc",
      };
      this.isToggleSortButtonActive = false;
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          image: "image-modal-success",
          title: "Permintaan berhasil dibuat",
          message: `Permintaan kiriman penting <b>“No. STT ${resp.sttNumber}”</b> berhasil dibuat.`,
          textSuccess: "Oke",
          onSubmit: () => {
            MainAppController.closeMessageModal();
            this.firstPagination();
            this.fetchData();
          },
        })
      );
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, "Permintaan gagal dibuat", () =>
          this.onSave()
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }
  requestTypes: any = [
    { name: "Kiriman Penting", value: "Kiriman Penting", disabled: false },
    { name: "Delivery Ulang", value: "Delivery Ulang", disabled: false },
    { name: "RTS", value: "RTS", disabled: false },
    { name: "HAL", value: "HAL", disabled: false },
  ];

  captionSTT = {
    isWarning: false,
    isError: false,
    caption: "",
  };
  get showSelectTypes() {
    return (
      this.form.requestType === "Kiriman Penting" ||
      this.form.requestType === "HAL" ||
      (this.form.requestType === "RTS" &&
        (this.detailSTT.sttLastStatusId === "DEX" ||
          this.detailSTT.sttLastStatusId === "CODREJ"))
    );
  }
  get reasonTypes() {
    let result: any[] = [];
    switch (this.form.requestType) {
      case "Kiriman Penting":
        result = this.reasonTypeKirimanPenting;
        break;
      case "HAL":
        result = this.reasonTypeHal;
        break;
      case "RTS":
        result = [
          ...this.reasonTypeRTS,
          {
            name: this.detailSTT.deliveryReasonTitle,
            value: this.detailSTT.deliveryReasonTitle,
          },
          {
            name: "Permintaan retur dari customer",
            value: "Permintaan retur dari customer",
          },
        ];
        break;
      default:
        result = [
          {
            name: "Pilih Alasan",
            value: "",
          },
        ];
        break;
    }
    return result;
  }
  reasonTypeKirimanPenting = [
    {
      name: "Pilih Alasan",
      value: "",
    },
    {
      name: "Acara Khusus",
      value: "Acara Khusus",
    },
    {
      name: "Makanan",
      value: "Makanan",
    },
    {
      name: "Kiriman Obat",
      value: "Kiriman Obat",
    },
    {
      name: "Tanaman Hidup",
      value: "Tanaman Hidup",
    },
  ];
  reasonTypeHal = [
    {
      name: "Pilih Alasan",
      value: "",
    },
    {
      name: "Double STT",
      value: "Double STT",
    },
    {
      name: "Kurang Koli",
      value: "Kurang Koli",
    },
    {
      name: "Penerima Ambil Paket Sendiri",
      value: "Penerima Ambil Paket Sendiri",
    },
    {
      name: "Pengirim Kurang Bayar Customer Apps",
      value: "Pengirim Kurang Bayar Customer Apps",
    },
    {
      name: "Permintaan Perubahan Alamat",
      value: "Permintaan Perubahan Alamat",
    },
    {
      name: "Permintaan Retur Dari Customer",
      value: "Permintaan Retur Dari Customer",
    },
  ];
  reasonTypeRTS = [
    {
      name: "Pilih Alasan",
      value: "",
    },
  ];
  onShowModalRequestUrgentDelivery() {
    this.showModalRequestUrgentDelivery = !this.showModalRequestUrgentDelivery;
    this.onResetForm();
    this.disableRequestTypeInPosAccount();
    this.showPenaltyMessage = false
  }
  onResetForm() {
    RequestPriorityDeliveryController.deleteAttachment([]);
    this.form = {
      sttNo: "",
      requestType: "",
      reasonType: "",
      remarks: "",
      links: [],
    };
    this.linkOptions = [];
    this.error.sttNo = false;
    this.error.captionError = "";
    this.requestTypes.forEach((element: any) => {
      element.disabled = false;
    });
    this.detailSTT = new RequestPriorityDelivery({});
    this.captionWarning = "";
  }
  isOpenSelectReasonTypes = false;
  onOpenSelectReasonTypes() {
    this.isOpenSelectReasonTypes = true;
  }
  onCloseSelectReasonTypes() {
    this.isOpenSelectReasonTypes = false;
  }
  onSelectReasonTypes(_: string, value: string) {
    this.onCloseSelectReasonTypes();
    this.form.reasonType = value;
  }
  formatRequestByData(data: string) {
    switch (data) {
      case "pos":
        return "POS";
      case "internal":
        return "Internal";
      default:
        return "-";
    }
  }
  mapRequestStatusData(status: string) {
    let data = { style: "", text: ""}
    switch (status) {
      case "success":
        data = {
          text: "Berhasil",
          style: "rounded-2xl capitalize px-2 py-0 bg-green-lp-300 text-green-lp-400"
        };
        break;
      case "canceled":
        data = {
          text: "Dibatalkan",
          style: "rounded-2xl capitalize px-2 py-0 bg-red-lp-600 text-red-lp-1500"
        };
        break;
      default:
        data = {
          text: "-",
          style: ""
        };
        break;
    }
    return data
  }

  cancelId = 0
  openModalcancel = false

  openCancelModal(id: number) {
    this.cancelId = id
    this.setOpenModalCancel(true)
  }

  setOpenModalCancel(open: boolean) {
    this.openModalcancel = open
  }

  handlerCancel() {
    this.setOpenModalCancel(false);
    this._onCancel();
  }

  onCloseModalCancel() {
    this.setOpenModalCancel(false);
  }

  onCloseSuccess() {
    MainAppController.closeMessageModal();
    this.apiListData.loading = true;
    this.fetchData();
  }

  async _onCancel() {
    MainAppController.showLoading();
    try {
      await RequestPriorityDeliveryController.cancelRpd(
        new CancelRequestPriorityDelivery({
          rpdId: this.cancelId
        })
      );
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          image: "badge-success",
          title: "Permintaan HAL berhasil dibatalkan",
          message: "Permintaan HAL untuk STT ini berhasil dibatalkan & POS akan tetap dikenakan penalti.",
          textSuccess: "OK",
          onSubmit: this.onCloseSuccess,
        })
      );
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(error, "Gagal Membatalkan Kiriman", () => {
          MainAppController.closeErrorMessage();
          this.openCancelModal(this.cancelId);
        })
      );
    } finally {
        MainAppController.closeLoading();
    }
  }
  
  showPenaltyMessage = false

  get getConfigPosPenalty() {
    return JSON.parse(FlagPermissionUrgentDeliveryRequests.config_pos_penalty.getValue());
  }

  disableRequestTypeInPosAccount() {
    this.requestTypes[0].disabled = this.isPosAccount;
    this.requestTypes[1].disabled = this.isPosAccount;
    this.requestTypes[2].disabled = this.isPosAccount;
  }

  get getPenaltyMessage() {
    switch (this.getConfigPosPenalty.type) {
      case "percentage":
        return `POS akan dikenakan penalti ${this.getConfigPosPenalty.amount}% dari ongkir (min. ${formatPrice(this.getConfigPosPenalty.min)} & maks. ${formatPrice(this.getConfigPosPenalty.max)}).`;
      case "flat":
        return `POS akan dikenakan penalti ${formatPrice(this.getConfigPosPenalty.amount)} dari ongkir.`;
      default:
        return ""
    }
  }

  get getPosId() {
    return AccountController.accountData.account_type_detail.id;
  }
}
</script>

<style>
#btnSort span {
  width: 100%;
  justify-content: space-between;
  text-align: left;
  font-weight: 400;
}

#btnSort.btn-active {
  background-color: #fee8e8;
}

#btnSort.btn-active span {
  font-weight: 600;
}

#btnSort.btn-active span img {
  transform: rotateX(180deg);
  filter: invert(50);
}

#btnDowloadUrgentDelivery span {
  flex-direction: row-reverse;
}
</style>