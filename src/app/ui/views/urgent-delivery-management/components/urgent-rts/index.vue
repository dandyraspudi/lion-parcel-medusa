<template>
  <section class="pt-4">
    <div class="flex flex-row justify-between">
      <div class="flex flex-row w-3/4">
        <Search
          placeholder="Cari no. STT"
          :value="parameters.search"
          :onInput="onSearch"
          :onClear="clearSearch"
          class="w-full"
        />
        <CustomDropdown
          :selectedItem="parameters.caseType"
          :options="caseTypeData"
          placeholder="Tipe kasus"
          @select="selectCaseType"
          class="mr-4 w-full"
        />
        <lp-button
          id="btnSort"
          title="Urutkan"
          icon="sort-filter"
          :textColor="sortButtonStyle.textColor"
          :customClass="sortButtonStyle.customClass"
          :color="sortButtonStyle.color"
          outline
          small
          @click="
            () => {
              parameters.onSort = !parameters.onSort;
              fetchList(true);
            }
          "
          class="w-full"
        />
      </div>
      <lp-button
        icon-left="download-new"
        title="Download"
        textColor="red-lp-300"
        customClass="w-44"
        outline
        small
        class="right-0"
        @click="onDownload()"
      />
    </div>
    <div class="rts-table">
      <TableV2
        v-if="controller.RTSList.length"
        v-model:pagination="pagination"
        :loading="controller.isLoading"
        :columns="columns"
        :data="controller.RTSList"
        paginationStyle="v3"
        pinnedSubstractHeight="300px"
        @request="() => fetchList()"
        @click="goToDetail"
        isDetailAble
      />
      <EmptyState
        v-if="!controller.RTSList.length"
        :customHeaderMessage="emptyStateData.headerMessage"
        :customMessage="emptyStateData.message"
        :icon="emptyStateData.icon"
      />
    </div>
  </section>
  <Detail
    v-show="modalDetail"
    :data="urgentDeliveryManagementDetailData"
    :close="closeDetail"
  />
</template>

<script lang="ts">
import { formatDateNormal } from "@/app/infrastructures/misc/Utils";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { UrgentDeliveryManagementController } from "@/app/ui/controllers/UrgentDeliveryManagementController";
import { ApiStateData } from "@/domain/entities/Api";
import { ErrorMessageEntities, OptionsClass } from "@/domain/entities/MainApp";
import {
  UrgentDeliveryManagementDetailData,
  UrgentDeliveryManagementRTSData,
  UrgentDeliveryManagementRTSListRequest,
  UrgentDeliveryManagementRTSListRequestDownload
} from "@/domain/entities/UrgentDeliveryManagement";
import { Options, Vue } from "vue-class-component";
import Detail from "../detail.vue";

@Options({
  components: {
    Detail,
  },
})
export default class UrgentRTS extends Vue {
  controller = UrgentDeliveryManagementController;
  parameters = {
    search: "",
    onSort: false,
    caseType: new OptionsClass(),
  };
  modalDetail = false;
  apiDetailData = new ApiStateData();
  urgentDeliveryManagementDetailData = new UrgentDeliveryManagementDetailData();

  columns = [
    {
      name: "No",
      styleHead: "text-left head-no",
      render: (item: UrgentDeliveryManagementRTSData, i: number) =>
        `<span class="${
          this.getStyleByFlag(item.pdFlag).class
        } font-normal text-black-lp-300 whitespace-nowrap">${i +
          1 +
          this.pagination.limit * (this.pagination.page - 1)}</span>`
    },
    {
      name: "No.STT",
      styleHead: "text-left head-no-stt",
      render: (item: UrgentDeliveryManagementRTSData) =>
        `<div class="flex flex-col gap-1 text-sm text-black-lp-100">
          <div>
            ${item.pdSTTNo}
          </div>
          ${item.pdFlag ? 
            `<div class="flex flex-row gap-1">
              <img src="${require(`@/app/ui/assets/svg/${
                this.getStyleByFlag(item.pdFlag).icon
              }`)}" class="text-red-lp-100" width="16" />
              <div class="font-medium ${
                this.getStyleByFlag(item.pdFlag).textClass
              }">${item.pdFlag}</div>
            </div>` : ""
          }
        </div>`
    },
    {
      name: "Batas akhir RTS",
      styleHead: "text-left head-deadline",
      render: (item: UrgentDeliveryManagementRTSData) =>
        `<div class="font-normal text-sm text-black-lp-100">${this.getDeadlineFormatDate(
          item.pdDeadlineReturn
        )}</div>`
    },
    {
      name: "Tipe kasus",
      styleHead: "text-left head-case-type",
      render: (item: UrgentDeliveryManagementRTSData) =>
        `<div class="font-normal text-sm badge">${item.pdCaseType}</div>`
    },
    {
      name: "Alasan",
      styleHead: "text-left head-reason",
      render: (item: UrgentDeliveryManagementRTSData) =>
        `<div class="font-normal text-sm text-black-lp-100">${item.pdReason}</div>`
    },
    {
      name: "Kota Asal",
      styleHead: "text-left head-origin",
      render: (item: UrgentDeliveryManagementRTSData) =>
        `<div class="font-normal text-sm text-black-lp-100">${item.sttOriginCityId} - ${item.sttOriginCityName}</div>`
    },
    {
      name: "Status terakhir",
      styleHead: "text-left head-last-status",
      render: (item: UrgentDeliveryManagementRTSData) =>
        `<div class="font-normal text-sm text-black-lp-100">${item.sttLastStatusId}</div>`
    },
  ];

  mounted(): void {
    this.fetchList(true);
  }

  fetchList(reset = false): void {
    if (reset) {
      this.controller.paginationData.page = 1;
    }

    this.controller.getRTSList(
      new UrgentDeliveryManagementRTSListRequest({
        sortBy: this.parameters.onSort ? "asc" : "desc",
        sttNo: this.parameters.search,
        caseType: this.parameters.caseType.value,
        page: this.controller.paginationData.page,
        limit: this.controller.paginationData.limit
      })
    );
  }

  onSearch(value:string) {
    if (!value.length || value.length >= 3) {
      this.parameters.search = value;
      this.fetchList(true);
    }
  }

  clearSearch() {
    this.parameters.search = "";
    this.fetchList(true);
  } 


  getStyleByFlag(
    flag: string
  ): {
    class: string;
    icon: string;
    textClass: string;
  } {
    if (flag.toLowerCase().includes("hari ini")) {
      return {
        class: "today",
        icon: "clock-normal-red.svg",
        textClass: "text-red-lp-100"
      };
    }
    if (flag.toLowerCase().includes("lewat")) {
      return {
        class: "overdue",
        icon: "clock-exclamation.svg",
        textClass: "text-yellow-lp-100"
      };
    }
    else {
      return {
        class: "normal",
        icon: "clock-normal.svg",
        textClass: "text-gray-lp-500"
      };
    }
  }

  getDeadlineFormatDate(date: string): string {
    const currentDate = new Date().toISOString();

    if (formatDateNormal(currentDate) === formatDateNormal(date)) {
      return "Hari Ini";
    } else return formatDateNormal(date, "DD MMMM YYYY");
  }

  get sortButtonStyle() {
    return this.parameters.onSort
      ? {
          textColor: "red-lp-300",
          customClass: "w-full mr-4 bg-red-lp-1300 btn-active",
          color: "red-lp-300"
        }
      : {
          textColor: "gray-lp-500",
          customClass: "w-full mr-4",
          color: ""
        };
  }

  get emptyStateData(): {
    headerMessage: string;
    message: string;
    icon: string
  } {
    if (this.parameters.search.length) {
      return {
        headerMessage: "Filter tidak ditemukan",
        message: "Cek dan atur ulang filter yang Anda cari.",
        icon: "noData_filter"
      }
    } else {
      return {
        headerMessage: "Belum ada kiriman penting",
        message: "Yuk! Mulai masukkan/scan nomor STT pada menu STI DEST.",
        icon: "noData_empty"
      }
    }
  }

  // caseType
  get caseTypeData(): OptionsClass[] {
    return [
      new OptionsClass({
        name: "DEX",
        value: "DEX"
      }),
      new OptionsClass({
        name: "CODREJ",
        value: "CODREJ"
      }),
      new OptionsClass({
        name: "Permintaan Customer",
        value: "Permintaan Customer"
      }),
    ];
  }

  get pagination() {
    return this.controller.paginationData;
  }

  selectCaseType(data: OptionsClass) {
    Object.assign(this.parameters, { caseType: data });
    this.fetchList(true);
  }


  async onDownload() {
    await this.controller.downloadUrgentRTSList(
      new UrgentDeliveryManagementRTSListRequestDownload({
        sortBy: this.parameters.onSort ? "asc" : "desc",
        sttNo: this.parameters.search,
        caseType: this.parameters.caseType.value,
      })
    );
  }

  async goToDetail(item: UrgentDeliveryManagementRTSData) {
    await this.getDetailData(item.pdId);
  }

  closeDetail() {
    this.modalDetail = false;
  }

  async getDetailData(id: number) {
    MainAppController.showLoading();
    try {
      this.urgentDeliveryManagementDetailData = await UrgentDeliveryManagementController.getPriorityDeliveryManagementDetail(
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
}
</script>
<style class="sass" scoped>
::v-deep #btnSort span {
  @apply flex flex-row justify-between w-full font-normal;
}

::v-deep #btnSort.btn-active {
  background-color: #FEE8E8;
}

::v-deep #btnSort.btn-active span {
  font-weight: 600;
}

::v-deep #btnSort.btn-active span img {
  transform: rotateX(180deg);
  filter: invert(50);
}

::v-deep tr:has(.today) {
  @apply bg-red-lp-1300 hover:bg-red-lp-1300;
}

::v-deep tr:has(.overdue) {
  @apply bg-yellow-lp-400 hover:bg-yellow-lp-400;
}

::v-deep tr:has(.normal) {
  @apply bg-white hover:bg-white;
}

thead tr {
  @apply bg-white;
}

.rts-table {
  @apply pt-4;
}

::v-deep .head-no {
  width: 40px;
}

::v-deep .head-no-stt {
  width: 145px;
}

::v-deep .head-deadline {
  width: 120px;
}

::v-deep .head-case-type {
  width: 180px;
}

::v-deep .head-reason {
  width: 140px;
}

::v-deep .head-origin {
  width: 140px;
}

::v-deep .head-last-status {
  width: 120px;
}

::v-deep .badge {
  @apply bg-gray-lp-300;
  @apply text-gray-lp-1000;
  padding: 0 8px;
  border-radius: 16px;
}
</style>
