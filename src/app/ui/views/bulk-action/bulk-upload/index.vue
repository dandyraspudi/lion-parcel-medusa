<template>
  <div
    class="bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative font-montserrat"
  >
    <Header
      currentRoutes="Bulk Upload"
      :isSearchable="true"
      :isSelectType="true"
      :isSelectStatus="true"
      :isButtonAction="isCreateAble"
      placeholder="Cari nama atau ID aktivitas"
      :searchValue="activityName"
      :searchAction="onSearch"
      :clearSearch="clearSearch"
      :typeData="typeData"
      :statusData="statusData"
      :onOpenTypeSelect="onOpenTypeSelect"
      :onCloseTypeSelect="onCloseTypeSelect"
      :onSelectType="onSelectType"
      :valueType="typeName"
      :typeSelect="typeSelect"
      :onOpenStatusSelect="onOpenStatusSelect"
      :onCloseStatusSelect="onCloseStatusSelect"
      :onSelectStatus="onSelectStatus"
      :valueStatus="statusName"
      :statusSelect="statusSelect"
      :isLoading="isLoadingListData"
      :buttonAction="onOpenUpload"
      :buttonText="`Upload Berkas`"
      class="z-20"
    />

    <TableLazyLoad v-show="isLoadingListData" :columns="columns" />
    <ErrorMessage
      v-if="isError && !isLoadingListData"
      :errorType="errorCause"
      :onTryAgain="getBulkList"
    />
    <div
      v-if="
        bulkListData.length === 0 &&
          !isLoadingListData &&
          (activityName !== `` || archiveType !== `` || status !== ``)
      "
      class="w-full h-screen bg-white justify-center items-center flex flex-col mx-auto py-20 text-12px xxl:text-14px overflow-hidden border-t border-gray-lp-200"
    >
      <img
        src="@/app/ui/assets/svg/data-not-found.svg"
        class="w-32 mt-8 mx-auto"
        alt="not_found"
      />
      <p class="text-gray-lp-300 py-2 font-bold">
        Tidak ada hasil yang ditemukan
      </p>
      <p class="text-gray-lp-300 py-2">
        Apa yang anda cari tidak ditemukan atau tidak ada
      </p>
    </div>
    <div
      v-if="
        bulkListData.length === 0 &&
          page !== 1 &&
          !isLoadingListData &&
          activityName === `` &&
          archiveType === `` &&
          status === ``
      "
      class="w-full h-screen bg-white justify-center items-center flex flex-col mx-auto py-20 text-12px xxl:text-14px overflow-hidden border-t border-gray-lp-200"
    >
      <img
        src="@/app/ui/assets/svg/data-not-found.svg"
        class="w-32 mt-8 mx-auto"
        alt="not_found"
      />
      <p class="text-gray-lp-300 py-2 font-bold">
        Data tidak ditemukan pada halaman ini
      </p>
      <div class="absolute w-full bottom-0">
        <Pagination
          :onNext="nextPage"
          :onPrevious="prevPage"
          :page="page"
          :toPage="toPage"
        />
      </div>
    </div>
    <div
      class="w-full h-screen bg-white justify-center items-center flex flex-col mx-auto py-20 text-12px xxl:text-14px overflow-hidden border-t border-gray-lp-200"
      v-if="
        bulkListData.length === 0 &&
          !isError &&
          activityName === `` &&
          archiveType === `` &&
          status === `` &&
          !isLoadingListData &&
          page === 1
      "
    >
      <img
        src="@/app/ui/assets/svg/noData_empty.svg"
        class="w-32 mt-8 mx-auto"
        alt="data_empty"
      />
      <p class="text-gray-lp-300 py-2">
        Belum ada bulk upload yang dapat ditampilkan
      </p>
      <button-fill
        type="submit"
        @click="onOpenUpload"
        class="text-white px-12 py-2 mt-4 text-12px xxl:text-14px font-bold rounded-md focus:outline-none bg-red-lp-200 flex flex-row"
      >
        <div
          v-if="isLoadingListData"
          class="loader rounded-full border-2 border-t-2 h-5 w-5 mx-auto"
        />
        <span v-if="!isLoadingListData">Upload Berkas Sekarang</span>
      </button-fill>
    </div>
    <div
      class="border-t border-gray-lp-200 border-b overflow-y-auto h-screen pb-40 relative"
      v-if="bulkListData.length !== 0 && !isLoadingListData && !isError"
    >
      <TableBulkUpload
        :columns="columns"
        :data="bulkListData"
        class="my-2"
        :onClick="toDetail"
        :onOpenAttachment="setOptionsAttachment"
        :isOpenAttachment="optionsAttachment"
        :clickOutside="toOriginal"
      />

      <!-- Options Attachment -->
      <div
        v-if="optionsAttachment && rowData.row === rowData.cacheRow"
        class="text-gray-lp-600 absolute right-0 top-0 hover:bg-red-200 lg:mr-20px xxl:mr-40px"
        :style="
          `width: 260px; margin-top: ${(screenFHD ? 152 : 153) +
            (screenFHD ? 87 : 88) * rowData.row}px`
        "
        @mouseleave="optionsAttachment = false"
      >
        <div
          class="p-4 bg-white rounded border border-gray-lp-400"
          style="box-shadow: 0 0 2px 0.5px #e0e0e0"
        >
          <div class="text-black-lp-300 flex flex-col w-full">
            <div
              class="cursor-pointer flex flex-row items-center font-medium text-gray-lp-300 hover:text-red-lp-100"
              @click="toOriginal"
              @mouseenter="originalHover = true"
              @mouseleave="originalHover = false"
            >
              <svg
                class="w-6 mr-2"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  :fill="originalHover ? '#B82025' : '#A7A8AA'"
                  fill-rule="evenodd"
                  d="M7 4c-.265 0-.52.105-.707.293C6.105 4.48 6 4.735 6 5v14c0 .265.105.52.293.707.187.188.442.293.707.293h10c.265 0 .52-.105.707-.293.188-.187.293-.442.293-.707V9.414L12.586 4H7zM4.879 2.879C5.44 2.316 6.204 2 7 2h5.586c.53 0 1.04.21 1.414.586m0 0L19.414 8c.375.375.586.883.586 1.414V19c0 .796-.316 1.559-.879 2.121-.562.563-1.325.879-2.121.879H7c-.796 0-1.559-.316-2.121-.879C4.316 20.56 4 19.796 4 19V5c0-.796.316-1.559.879-2.121M12 9c.552 0 1 .448 1 1v3.586l1.293-1.293c.39-.39 1.024-.39 1.414 0 .39.39.39 1.024 0 1.414l-3 3c-.39.39-1.024.39-1.414 0l-3-3c-.39-.39-.39-1.024 0-1.414.39-.39 1.024-.39 1.414 0L11 13.586V10c0-.552.448-1 1-1z"
                  clip-rule="evenodd"
                />
              </svg>
              Attachment Orginal File
            </div>
            <div
              class="pt-4 cursor-pointer flex flex-row items-center font-medium text-gray-lp-300 hover:text-red-lp-100"
              @click="toFailed"
              v-if="
                isAbleDownloadFailedAttachment(
                  rowData.status,
                  !!rowData.failedFile
                )
              "
              @mouseenter="failedHover = true"
              @mouseleave="failedHover = false"
            >
              <svg
                class="w-6 mr-2"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  :fill="failedHover ? '#B82025' : '#A7A8AA'"
                  fill-rule="evenodd"
                  d="M9.402 3.5c1.155-2 4.04-2 5.196 0l6.928 12c1.155 2-.288 4.5-2.598 4.5H5.072c-2.31 0-3.753-2.5-2.598-4.5l6.928-12zm1.732 1l-6.928 12c-.385.666.096 1.5.866 1.5h13.856c.77 0 1.25-.834.866-1.5l-6.928-12c-.385-.666-1.347-.666-1.732 0zM12 8c.552 0 1 .448 1 1v2c0 .552-.448 1-1 1s-1-.448-1-1V9c0-.552.448-1 1-1zm-1 7c0-.552.448-1 1-1h.01c.552 0 1 .448 1 1s-.448 1-1 1H12c-.552 0-1-.448-1-1z"
                  clip-rule="evenodd"
                />
              </svg>
              Attachment Failed File
            </div>
            <div
              class="arrow-top absolute z-10 right-0 mr-5"
              :style="`bottom: ${rowData.failedFile ? '88' : '50'}px`"
            />
          </div>
        </div>
      </div>
    </div>
    <div
      v-if="bulkListData.length !== 0 && !isLoadingListData && !isError"
      class="absolute w-full bottom-0"
    >
      <Pagination
        :onNext="nextPage"
        :onPrevious="prevPage"
        :page="page"
        :isButtonNext="bulkListData.length >= limit"
        :totalData="bulkListData.length"
        :toPage="toPage"
      />
    </div>
  </div>
  <UploadForm v-if="isOpenUpload" :page="page" />
  <Detail v-show="isOpenDetail" :onClose="onCloseDetail" />

  <ErrorMessage
    v-if="isErrorUpload && !isLoadingListData"
    :onCancel="handleErrorClose"
    :errorType="isErrorCauseUpload"
    :onTryAgain="handleErrorClose"
    modal
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Home from "@/app/ui/components/icons/modules/home.vue";
import UploadForm from "./component/upload-form.vue";
import { BulkController } from "@/app/ui/controllers/BulkController";
import TableBulkUpload from "./component/table.vue";
import { BulkUploadType, formatDate } from "@/app/infrastructures/misc/Utils";
import debounce from "lodash/debounce";
import OptionsAttachment from "./component/attachment.vue";
import Detail from "./component/detail.vue";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import downloadFile from "@/app/infrastructures/misc/common-library/DownloadFile";
import { BULK_UPLOAD } from "@/app/infrastructures/misc/RolePermission";

@Options({
  components: {
    Home,
    UploadForm,
    TableBulkUpload,
    OptionsAttachment,
    Detail
  },
  computed: {
    isCreateAble() {
      return checkRolePermission(BULK_UPLOAD.CREATE) && !this.isError;
    }
  }
})
export default class BulkUpload extends Vue {
  type = "";
  get typeData() {
    return BulkUploadType.filter(item => {
      if (!item.permission) return true;
      else if (typeof item.permission === "string") {
        return checkRolePermission(item.permission);
      }
      return item.permission.isEnabled();
    });
  }

  get columns() {
    return [
      {
        name: "Upload ID",
        key: "id",
        styleHead: "w-1/12 text-center whitespace-nowrap",
        styleBody: "text-red-lp-200",
        render: (item: any) => {
          return `<span class='text-center justify-center flex'>${item.id}</span>`;
        }
      },
      {
        name: "Nama Aktivitas",
        key: "namaAktivitas",
        styleHead: "w-2/12 lg:w-3/12 text-left px-4",
        styleBody: "text-center rounded px-2 py-0",
        render: (item: any) => {
          return `<div class='flex'>${item.activityName}</div>`;
        }
      },
      {
        name: "Tipe Berkas",
        key: "archiveType",
        styleHead: "w-2/12 text-left",
        styleBody: "",
        render: (item: any) => {
          return `<div class="text-black-lp-200 flex">
            <div class="rounded px-2 py-0 bg-gray-lp-400">
              <span class="capitalize whitespace-nowrap">${item.activityType}</span>
            </div>
          </div>`;
        }
      },
      {
        name: "Waktu Dibuat",
        key: "createdAt",
        styleHead: "w-3/12 text-left",
        styleBody: "",
        render: (item: any) => {
          return `<div class="flex flex-col"><span class="whitespace-nowrap">
              ${formatDate(item.createdAt)}</span>
            <span class="text-xs ${
              item.createdBy ? "text-gray-lp-500 inline-block" : "hidden"
            }">${item.createdBy || "User"}</span></div>`;
        }
      },
      {
        name: "Status",
        key: "status",
        styleHead: "w-2/12 text-left",
        styleBody: "",
        render: (item: any) => {
          return `
        <div class="flex"> <span class="capitalize text-center rounded-full text-12px xxl:text-14px px-2 whitespace-nowrap
              ${item.status.toLowerCase() === "success" &&
                "bg-green-lp-300 text-green-lp-200"}
                ${(item.status.toLowerCase() === "partially" ||
                  item.status.toLowerCase() === "waiting") &&
                  "bg-yellow-lp-200 text-yellow-lp-100"}
                 ${item.status.toLowerCase() === "failed" &&
                   "bg-red-300 text-red-lp-100"} ,
                 ${item.status.toLowerCase() === "uploading" &&
                   "bg-gray-lp-200 text-black-lp-300"}"
              >
              ${item.status} ${
            this.isShowCounting(item.status)
              ? item.dataProcessed + "/" + item.totalData
              : ""
          }</span></div>`;
        }
      },
      {
        name: "Lampiran",
        key: "lampiran",
        styleHead: "w-1/12 text-center whitespace-nowrap",
        styleBody: "mx-20",
        render: () => {
          return;
        }
      }
    ];
  }

  isShowCounting(status: string) {
    switch (status.toLowerCase()) {
      case "waiting":
      case "failed":
        return false;

      default:
        return true;
    }
  }

  isAbleDownloadFailedAttachment(status: string, isFailedFile: boolean) {
    let isShow = false;
    switch (status.toLowerCase()) {
      case "success":
      case "partially":
      case "failed":
        isShow = true;
        break;
    }

    return isFailedFile && isShow;
  }

  typeSelect = false;
  onOpenTypeSelect() {
    this.typeSelect = true;
  }
  onCloseTypeSelect() {
    this.typeSelect = false;
  }
  typeName = "";
  onSelectType(name: string, value: string) {
    BulkController.selectArchiveType(value);
    this.onCloseTypeSelect();
    this.setFirstPage();
    this.typeName = name;
  }

  statusData = [
    { name: "Semua Status", value: "" },
    { name: "Uploading", value: "Uploading" },
    { name: "Partially", value: "partially" },
    { name: "Success", value: "success" },
    { name: "Failed", value: "failed" }
  ];
  statusSelect = false;

  async created() {
    this.getBulkList();
    this.setFirstPage();
    await BulkController.searchActivity("");
    await BulkController.selectStatus("");
  }

  getBulkList() {
    BulkController.getBulkList({
      activityName: "",
      archiveType: "",
      status: "",
      page: 1,
      limit: 10
    });
  }

  public get bulkListData() {
    return BulkController.bulkData.bulkData;
  }

  public get isLoadingListData() {
    return BulkController.isLoadingListData;
  }

  public get page() {
    return BulkController.page;
  }

  public get limit() {
    return BulkController.limit;
  }

  public get activityName() {
    return BulkController.activity_name;
  }

  public get archiveType() {
    return BulkController.archive_type;
  }

  public get status() {
    return BulkController.status;
  }

  onSearch(value: string) {
    BulkController.search(value);
    this.setFirstPage();
  }

  public setFirstPage() {
    return BulkController.setFirstPage();
  }

  public clearSearch() {
    return BulkController.clear();
  }

  nextPage() {
    BulkController.setNextPage();
  }

  prevPage() {
    BulkController.setPrevPage();
  }

  onOpenStatusSelect() {
    this.statusSelect = true;
  }
  onCloseStatusSelect() {
    this.statusSelect = false;
  }
  statusName = "";
  onSelectStatus(name: string, value: string) {
    BulkController.selectStatusUpload(value);
    this.onCloseStatusSelect();
    this.setFirstPage();
    this.statusName = name;
  }

  get isOpenUpload() {
    return BulkController.isOpenUpload;
  }

  onOpenUpload() {
    BulkController.setIsOpenUpload(true);
  }

  public onClick() {
    window.open("_blank");
  }
  toPage = debounce(value => {
    BulkController.setPageAction(value);
  }, 500);

  //Error
  get isError() {
    return BulkController.isError;
  }

  //Error Cause
  get errorCause() {
    return BulkController.isErrorCause;
  }

  // Error upload
  get isErrorUpload() {
    return BulkController.isErrorUpload;
  }

  get isErrorCauseUpload() {
    return BulkController.errorUploadConnection;
  }

  handleErrorClose() {
    BulkController.handleError();
  }

  // Options Attachment
  optionsAttachment = false;
  rowData = {
    row: 0,
    cacheRow: 0,
    id: 0,
    activityName: "",
    status: "",
    archiveFile: "",
    failedFile: ""
  };
  originalHover = false;
  failedHover = false;
  setOptionsAttachment(item: any, index: number, isActive: boolean) {
    if (this.rowData.cacheRow === index) this.optionsAttachment = isActive;
    else this.optionsAttachment = true;

    this.rowData = {
      row: index,
      cacheRow: index,
      id: item.id,
      activityName: item.activityName,
      status: item.status,
      archiveFile: item.archive_file,
      failedFile: item.failed_file
    };
  }
  toOriginal() {
    const fileName = this.rowData.archiveFile;
    const fileNameSplited = fileName.split(".");
    const lengthOffileNameSplited = fileNameSplited.length;
    const extension = fileNameSplited[lengthOffileNameSplited - 1];

    downloadFile(
      this.rowData.archiveFile,
      this.rowData.activityName,
      `.${extension}`
    );
  }
  toFailed() {
    window.location.href = this.rowData.failedFile;
  }

  // Screen Size
  get screenFHD() {
    return window.matchMedia("(min-width: 1920px)").matches;
  }

  // Detail Page
  isOpenDetail = false;
  toDetail(data: any) {
    if (checkRolePermission(BULK_UPLOAD.DETAIL)) {
      this.optionsAttachment = false;
      this.isOpenDetail = true;
      BulkController._onGetDetail(data?.id);
    } else {
      this.isOpenDetail = false;
    }
  }
  onCloseDetail() {
    this.isOpenDetail = false;
  }
}
</script>
