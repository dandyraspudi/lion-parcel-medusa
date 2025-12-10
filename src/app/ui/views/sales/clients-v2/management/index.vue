<template>
  <div
    class="bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative"
  >
    <div
      v-show="isAdvancedFilterOpened"
      class="fixed right-0 h-full z-20"
      :style="
        `background-color:rgba(0,0,0,0.3); top: 12.6rem; width: calc(100% - ${
          isAdvancedFilterOpened && isCollapseSidebar ? `60px` : `264px`
        });`
      "
    ></div>
    <Header class="items-center">
      <div class="flex w-9/12 gap-x-2">
        <Search
          class="w-4/12"
          :onInput="onSearch"
          :onClear="clearSearch"
          :value="searchValue"
          placeholder="Cari nama klien / alias / kode"
        />
        <advanced-filter
          :model-value="advancedFilterData"
          :isScroll="false"
          :addSumFilter="countFilter"
          @change="onChangeAdvancedFilter"
          @opened="onOpenedAdvancedFilter"
          @reset="onResetAdvancedFilter"
          class="client"
        >
          <div class="px-1 py-3 border-b border-gray-lp-400">
            <div
              class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-2"
            >
              Tipe klien
            </div>
            <Select
              :dataSelect="typeData"
              :onOpenSelect="onOpenTypeSelect"
              :onCloseSelect="onCloseTypeSelect"
              :onChooseSelect="onSelectType"
              :value="typeName"
              :isOpenMenu="typeSelect"
              class="w-full"
            />
          </div>
          <div class="px-1 py-3 border-b border-gray-lp-400">
            <div
              class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-2"
            >
              Status Harga
            </div>
            <Select
              :dataSelect="statusRates"
              :onOpenSelect="onOpenStatusSelect"
              :onCloseSelect="onCloseStatusSelect"
              :onChooseSelect="onSelectStatus"
              :value="statusName"
              :isOpenMenu="statusSelect"
              class="w-full"
            />
          </div>
          <div class="px-1 py-3 border-b border-gray-lp-400">
            <div
              class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-2"
            >
              Status Client
            </div>
            <Select
              :dataSelect="statusDataRenewal"
              :onOpenSelect="onOpenStatusSelectRenewal"
              :onCloseSelect="onCloseStatusSelectRenewal"
              :onChooseSelect="onSelectStatusRenewal"
              :value="statusNameRenewal"
              :isOpenMenu="statusSelectRenewal"
              class="w-full"
            />
          </div>
        </advanced-filter>
      </div>
    </Header>
    <ErrorMessage
      v-if="isError && !isLoading"
      :errorType="errorCause"
      :onTryAgain="onRequest"
    />
    <EmptyState
      data="data Client"
      v-else-if="clientManagement.length === 0 && firstRequest && !isLoading"
    />
    <TableV2
      v-else
      v-model:pagination="pagination"
      :loading="isLoading"
      :columns="isActionAble ? columns : columns.slice(0, -1)"
      :data="clientManagement"
      paginationStyle="v3"
      class="my-2"
      @request="onRequest"
      @click="onClickRow"
      :isDetailAble="isDetailAble"
      :totalColumnFreeze="1"
      :isRightFreeze="isActionAble"
      pinnedSubstractHeight="290px"
    />
  </div>
  <freeze-unfreeze-popup
    v-if="freezeUnFreezeModal"
    v-model="freezeUnFreezeModal"
    v-bind="clientSelected"
    @success="onRequest"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import EmptyState from "@/app/ui/components/empty-list/index.vue";
import { ellipsisString, formatDateWithoutTime } from "@/app/infrastructures/misc/Utils";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";
import { translateStatusClient } from "@/app/ui/views/sales/clients/client-management/utils-client-management";
import FreezeUnfreezePopup from "@/app/ui/views/sales/clients/client-management/component/freeze-unfreeze-popup.vue";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { FlagsPermissionClient } from "@/feature-flags/flags-permission-client";

@Options({
  components: {
    EmptyState,
    FreezeUnfreezePopup
  },

  computed: {
    isDetailAble() {
      return FlagsPermissionClient.permission_client_management_detail_view.isEnabled();
    },
    isActionAble() {
      return FlagsPermissionClient.permission_client_management_detail_edit.isEnabled();
    }
  }
})
export default class ClientManagementV2 extends Vue {
  mounted() {
    ClientManagementController.initClientManagement();
  }
  onRequest() {
    ClientManagementController.fetchClientManagementList();
  }
  get firstRequest() {
    return ClientManagementController.firstRequest;
  }
  get clientManagement() {
    return ClientManagementController.clientManagementData.data;
  }

  // filter Search
  onSearch(value: string) {
    ClientManagementController.searchAction(value);
  }
  get searchValue() {
    return ClientManagementController.search;
  }
  clearSearch() {
    ClientManagementController.clear();
  }

  // rates
  statusSelect = false;
  statusName = "";
  statusRates = [
    { name: "Semua Harga", value: "" },
    { name: "Active", value: "active" },
    { name: "Pending", value: "pending" },
    { name: "Nearly Expired", value: "nearly_expired" },
    { name: "Expired", value: "expired" }
  ];
  onOpenStatusSelect() {
    this.statusSelect = true;
  }
  onCloseStatusSelect() {
    this.statusSelect = false;
  }
  onSelectStatus(name: string, value: string) {
    ClientManagementController.selectStatusRatesAction({
      name: name,
      value: value
    });
    this.statusName = name;
    this.onCloseStatusSelect();
  }

  // renewal
  statusSelectRenewal = false;
  statusNameRenewal = "";
  statusDataRenewal = [
    { name: "Semua Status Client", value: "" },
    { name: "Dibekukan", value: "freeze" },
    { name: "Aktif", value: "non-freeze" }
  ];
  onOpenStatusSelectRenewal() {
    this.statusSelectRenewal = true;
  }
  onCloseStatusSelectRenewal() {
    this.statusSelectRenewal = false;
  }
  onSelectStatusRenewal(name: string, value: string) {
    ClientManagementController.selectStatusRenewalAction({
      name: name,
      value: value
    });
    this.statusNameRenewal = name;
    this.onCloseStatusSelectRenewal();
  }

  // type client
  typeSelect = false;
  typeName = "";
  onOpenTypeSelect() {
    this.typeSelect = true;
  }
  onCloseTypeSelect() {
    this.typeSelect = false;
  }
  onSelectType(name: string, value: string) {
    ClientManagementController.selectTypeAction({
      name: name,
      value: value
    });
    this.typeName = name;
    this.onCloseTypeSelect();
  }

  // advance filter
  isAdvancedFilterOpened = false;
  onChangeAdvancedFilter = () => null;
  onOpenedAdvancedFilter(event: any) {
    this.isAdvancedFilterOpened = event;
  }
  onResetAdvancedFilter() {
    this.onSelectStatus("", "");
    this.onSelectStatusRenewal("", "");
    this.onSelectType("", "");
  }
  advancedFilterData: any = null;

  get isCollapseSidebar() {
    return AccountController.isCollapseSidebar;
  }

  typeData = [
    { name: "Semua tipe klien", value: "" },
    { name: "Klien induk", value: "parent" },
    { name: "Klien cabang", value: "branch" }
  ];

  get countFilter() {
    return (
      (ClientManagementController.filterStatusRates ? 1 : 0) +
      (ClientManagementController.filterStatusRenewal ? 1 : 0) +
      (ClientManagementController.filterType ? 1 : 0)
    );
  }

  // handling
  get isLoading() {
    return ClientManagementController.isLoading;
  }
  get isError() {
    return ClientManagementController.isError;
  }
  get errorCause() {
    return ClientManagementController.isErrorCause;
  }
  onClickRow(item: any) {
    this.$router.push(
      `/client/client-management/${item.clientId}?params=${item.clientCode}`
    );
  }
  get pagination() {
    return ClientManagementController.clientManagementData.pagination;
  }

  statusRenewalChips(status: string) {
    switch (status) {
      case "approved":
        return "check-circle";
      case "requested":
        return "timer";
      case "rejected":
        return "x-circle";
      default:
        return "check-circle";
    }
  }

  iconRenewalChip(status: string) {
    return require(`@/app/ui/assets/svg/${this.statusRenewalChips(
      status
    )}.svg`);
  }

  columns = [
    {
      name: "Klien ID",
      styleHead: "w-24 text-left whitespace-no-wrap",
      styleBody: "text-red-lp-200 text-center",
      render: (item: any) => {
        return `<span class='text-left text-red-lp-200 flex justify-center'>${item.clientId}</span>`;
      }
    },
    {
      name: "Nama klien",
      styleHead: "w-60 text-left whitespace-no-wrap",
      styleBody: "",
      render: (item: any) => {
        return `<span class="overflow-ellipsis text-black-lp-300 break-all">${item.clientCompanyName}</span>`;
      }
    },
    {
      name: "Alias",
      styleHead: "w-32 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<span class="overflow-ellipsis text-black-lp-300 truncate">${ellipsisString(item.clientAlias, 10) || "-"}</span>`;
      }
    },
    {
      name: "Kode klien",
      styleHead: "w-32 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<span class="overflow-ellipsis text-black-lp-300">${item.clientCode}</span>`;
      }
    },
    {
      name: "Tipe klien",
      styleHead: "w-36 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<span class="overflow-ellipsis text-black-lp-300">${item.clientType.toLowerCase() === "client induk" ? "Klien induk" : "Klien cabang"}</span>`;
      }
    },
    {
      name: "Periode harga",
      styleHead: "w-80 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class='flex text-black-lp-300'>${formatDateWithoutTime(
          item.rateVersionStartDate
        )} - ${formatDateWithoutTime(item.rateVersionEndDate)}</div>`;
      }
    },
    {
      name: "Status kontrak",
      styleHead: "w-50 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `
          <div class="flex">
        <div
          class="rounded-full px-2 py-0 text-center ${
            translateStatusClient(item.clientStatus).color
          } ${translateStatusClient(item.clientStatus).textColor}"
        ><span class="capitalize">${
          translateStatusClient(item.clientStatus).label
        }</span></div></div>`;
      }
    },
    {
      name: "Status harga",
      styleHead: "w-50 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `
          <div class="flex">
        <div
          class="rounded-full px-2 py-0 text-center ${
            translateStatusClient(item.rateVersionStatus.toLowerCase()).color
          } ${
          translateStatusClient(item.rateVersionStatus.toLowerCase()).textColor
        }"
        ><span class="capitalize">${
          translateStatusClient(item.rateVersionStatus.toLowerCase()).label
        }</span></div></div>`;
      }
    },
    {
      name: "Status pembaruan",
      styleHead: "w-50 text-left whitespace-no-wrap",
      render: (item: any) => {
        if (item.rateVersionStatusRenewal !== "") {
          return `
          <div class="flex">
        <div
          class="rounded-full px-2 py-0 text-center ${
            translateStatusClient(item.rateVersionStatusRenewal.toLowerCase())
              .color
          } ${
            translateStatusClient(item.rateVersionStatusRenewal.toLowerCase())
              .textColor
          }"
        ><span class="capitalize">${
          translateStatusClient(item.rateVersionStatusRenewal.toLowerCase())
            .label
        }</span></div></div>`;
        } else {
          return ``;
        }
      }
    },
    {
      name: "Action",
      key: "button_column",
      styleHead: "w-36 text-left",
      styleButton: (item: any) => {
        if (item.clientStatus === "freeze") {
          return {
            iconLeft: "circle-green",
            textColor: "green-lp-100",
            flat: true,
            compact: true,
            title: "Unfreeze",
            customClass: ``,
            clickFunction: (e: any) => {
              MainAppController.setSnackbar(false);
              this.clientSelected = {
                id: e.clientId,
                name: e.clientCompanyName,
                type: e.clientType,
                status: true
              };
              this.freezeUnFreezeModal = true;
            }
          };
        }
        return {
          flat: true,
          compact: true,
          iconLeft: "circle-red",
          class: "w-full",
          textColor: "red-lp-100",
          customClass: ``,
          title: "Freeze",
          clickFunction: (e: any) => {
            MainAppController.setSnackbar(false);
            this.clientSelected = {
              id: e.clientId,
              name: e.clientCompanyName,
              type: e.clientType,
              status: false
            };
            this.freezeUnFreezeModal = true;
          }
        };
      }
    }
  ];

  // freeze un freeze
  freezeUnFreezeModal = false;
  clientSelected: any = "";
}
</script>
<style scoped>
.client ::v-deep(.select) {
  @apply px-4;
}
</style>
