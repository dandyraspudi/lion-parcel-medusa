<template>
  <div
    class="bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative"
  >
    <Header class="items-center">
      <div class="flex w-9/12 gap-x-4">
        <Search
          class="w-4/12"
          :onInput="onSearch"
          :onClear="clearSearch"
          :value="searchValue"
          placeholder="Cari nama client"
        />
        <Select
          :dataSelect="typeData"
          :onOpenSelect="onOpenTypeSelect"
          :onCloseSelect="onCloseTypeSelect"
          :onChooseSelect="onSelectType"
          :value="typeName"
          :isOpenMenu="typeSelect"
          class="w-4/12"
        />
        <Select
          :dataSelect="statusData"
          :onOpenSelect="onOpenStatusSelect"
          :onCloseSelect="onCloseStatusSelect"
          :onChooseSelect="onSelectStatus"
          :value="statusName"
          :isOpenMenu="statusSelect"
          class="w-4/12"
        />
      </div>
      <lp-button
        v-if="isCreateAble"
        @click="togglePanel"
        title="Buat Client Baru"
        textColor="white"
        :icon="panelVisible ? 'chevron-up-white' : 'chevron-down-white'"
      />
      <OverlayPanel ref="op" appendTo="body" style="width: auto;">
        <LpButton
          @click="
            event => {
              goAdd('add-client-parent');
              togglePanel(event);
            }
          "
          class="w-60"
          flat
          dense
          title="Induk Client"
        />
        <hr />
        <LpButton
          @click="
            event => {
              goAdd('add-client-branch');
              togglePanel(event);
            }
          "
          class="w-60"
          flat
          dense
          title="Cabang Client"
        />
      </OverlayPanel>
    </Header>
    <ErrorMessage
      v-if="isError && !isLoading"
      :errorType="errorCause"
      :onTryAgain="onRequest"
    />
    <EmptyState
      data="data Client"
      v-else-if="client.length === 0 && firstRequest && !isLoading"
    />
    <TableV2
      v-else
      v-model:pagination="pagination"
      :loading="isLoading"
      :columns="columns"
      :data="client"
      class="my-2"
      @request="onRequest"
      @click="onClickRow"
      :isDetailAble="isDetailAble"
    />
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import { CLIENT } from "@/app/infrastructures/misc/RolePermission";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import formatDateWithoutTime from "@/app/infrastructures/misc/common-library/FormatDateWithoutTime";
import EmptyState from "@/app/ui/components/empty-list/index.vue";
import OverlayPanel from "primevue/overlaypanel";

@Options({
  components: {
    EmptyState,
    OverlayPanel
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    ClientRegistrationController.setSnackbarSuccess("");
    ClientRegistrationController.setSnackbarFailed("");
    next();
  },
  computed: {
    getCurrentRoute() {
      return "Client Registration";
    },
    isDetailAble() {
      return checkRolePermission(CLIENT.REGISTRATION_DETAIL);
    },
    isCreateAble() {
      return checkRolePermission(CLIENT.REGISTRATION_CREATE);
    }
  }
})
export default class ClientRegistration extends Vue {
  mounted() {
    this.refs = this.$refs;
    ClientRegistrationController.initClient();
  }

  onRequest() {
    ClientRegistrationController.fetchClientList();
  }

  get firstRequest() {
    return ClientRegistrationController.firstRequest;
  }

  get client() {
    return ClientRegistrationController.clientRegistrationData.data;
  }

  //Filter Search
  onSearch(value: string) {
    ClientRegistrationController.searchAction(value);
  }
  get searchValue() {
    return ClientRegistrationController.search;
  }
  clearSearch() {
    ClientRegistrationController.clear();
  }

  statusData = [
    { name: "Semua Status", value: "" },
    { name: "Rejected", value: "rejected" },
    { name: "Pending", value: "waiting" }
  ];
  statusSelect = false;
  statusName = "";
  onOpenStatusSelect() {
    this.statusSelect = true;
  }
  onCloseStatusSelect() {
    this.statusSelect = false;
  }
  onSelectStatus(name: string, value: string) {
    ClientRegistrationController.selectStatusAction({
      name: name,
      value: value
    });
    this.statusName = name;
    this.onCloseStatusSelect();
  }

  typeData = [
    { name: "Semua Tipe Client", value: "" },
    { name: "Client Induk", value: "parent" },
    { name: "Client Cabang", value: "branch" }
  ];
  typeSelect = false;
  typeName = "";
  onOpenTypeSelect() {
    this.typeSelect = true;
  }
  onCloseTypeSelect() {
    this.typeSelect = false;
  }
  onSelectType(name: string, value: string) {
    ClientRegistrationController.selectTypeAction({
      name: name,
      value: value
    });
    this.typeName = name;
    this.onCloseTypeSelect();
  }

  // Table
  columns = [
    {
      name: "ID Client",
      styleHead: "w-1/12 text-left whitespace-no-wrap",
      styleBody: "text-red-lp-200 text-center",
      render: (item: any) => {
        return `<span class='text-left text-red-lp-200 flex justify-center'>${item.id}</span>`;
      }
    },
    {
      name: "Nama Client",
      styleHead: "w-3/12 text-left whitespace-no-wrap",
      styleBody: "",
      render: (item: any) => {
        return `<span class="overflow-ellipsis text-black-lp-300">${item.clientName}</span>`;
      }
    },
    {
      name: "Kode Client",
      styleHead: "w-1/12 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<span class="overflow-ellipsis text-black-lp-300">${item.clientCode}</span>`;
      }
    },
    {
      name: "Tipe Client",
      styleHead: "w-2/12 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<span class="overflow-ellipsis text-black-lp-300">${item.clientType}</span>`;
      }
    },
    {
      name: "Periode Rates",
      styleHead: "w-3/12 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class='flex text-black-lp-300'>${formatDateWithoutTime(
          item.clientStartDate
        )} - ${formatDateWithoutTime(item.clientEndDate)}</div>`;
      }
    },
    {
      name: "Status Client",
      styleHead: "w-2/12 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `
          <div class="flex">
        <div
          class="rounded-full px-2 py-0 text-center ${this.extractColor(item)}"
        ><span class="capitalize">${
          item.clientStatus.toLowerCase() === "waiting" ? "Pending" : "Rejected"
        }</span></div></div>`;
      }
    }
  ];
  onClickRow(item: any) {
    this.$router.push(`/client/client-registration/${item.id}`);
  }
  goAdd(route: string) {
    this.$router.push(`/client/client-registration/${route}`);
  }

  // Pagination Table
  get pagination() {
    return ClientRegistrationController.clientRegistrationData.pagination;
  }

  //Loading
  get isLoading() {
    return ClientRegistrationController.isLoading;
  }

  //Error
  get isError() {
    return ClientRegistrationController.isError;
  }

  //Error Cause
  get errorCause() {
    return ClientRegistrationController.isErrorCause;
  }

  refs: any = {};
  togglePanel(event: any) {
    const refs: any = this.$refs;
    refs["op"].toggle(event);
  }
  get panelVisible() {
    return this.refs.op?.visible;
  }

  extractColor(item: any) {
    const color: any = {
      "approved": "bg-green-lp-300 text-green-lp-200",
      "waiting": "bg-yellow-lp-200 text-yellow-lp-100"
    }

    return color[item.clientStatus.toLowerCase()] ?? "bg-red-300 text-red-lp-200"
  }
}
</script>
