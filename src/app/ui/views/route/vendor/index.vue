<template>
  <div class="h-screen flex flex-col font-montserrat relative">
    <div class="flex flex-col bg-white">
      <Header
        :isSearchable="true"
        placeholder="Cari nama atau kode vendor"
        :currentRoutes="getCurrentRoute"
        :isSelectStatus="true"
        :clearSearch="clearSearch"
        :searchValue="search"
        :searchAction="onSearch"
        :statusData="statusData"
        :onOpenStatusSelect="onOpenStatusSelect"
        :onCloseStatusSelect="onCloseStatusSelect"
        :onSelectStatus="onSelectStatus"
        :valueStatus="statusName"
        :statusSelect="statusSelect"
      />
    </div>
    <TableLazyLoad v-show="isLoading" :columns="columns" />
    <ErrorMessage
      v-show="
        vendors.length === 0 &&
          !isLoading &&
          pagination === 1 &&
          !isFirstRequest
      "
      errorType="notfound"
    />
    <ErrorMessage
      v-show="isError && !isLoading"
      :errorType="errorCause"
      :onTryAgain="getListVendor"
    />
    <div
      v-show="
        vendors.length === 0 &&
          !isLoading &&
          pagination !== 1 &&
          !isFirstRequest
      "
      class="w-full h-full bg-white justify-center items-center flex flex-col mx-auto my-20 text-12px xxl:text-14px overflow-hidden"
    >
      <ErrorMessage errorType="lastPage" />
      <div class="absolute w-full bottom-0 mb-12">
        <Pagination
          :onNext="nextPage"
          :onPrevious="prevPage"
          :page="pagination"
          :toPage="toPage"
        />
      </div>
    </div>
    <div
      class="w-full h-full bg-white justify-center items-center flex flex-col mx-auto text-12px xxl:text-14px overflow-hidden border-t border-gray-lp-200"
      v-show="
        vendors.length === 0 &&
          !isLoading &&
          pagination === 1 &&
          searchValue === '' &&
          !isError &&
          isFirstRequest
      "
    >
      <img
        src="@/app/ui/assets/svg/noData_empty.svg"
        class="w-32 mt-8 mx-auto"
        alt="empty"
      />
      <p class="text-gray-lp-300 py-2">
        Belum ada data vendor yang dapat ditampilkan
      </p>
    </div>
    <div
      v-show="isShowTable"
      class="border-t border-gray-lp-200 border-b overflow-y-auto h-screen pb-24"
    >
      <TableV1
        :columns="columns"
        :data="vendors"
        class="my-8"
        @click="onClickRow"
        :isDetailAble="isDetailAble"
      />
    </div>
    <div class="absolute w-full bottom-0 mb-12" v-show="isShowTable">
      <Pagination
        :onNext="nextPage"
        :onPrevious="prevPage"
        :page="pagination"
        :isButtonNext="vendors.length >= limit"
        :toPage="toPage"
        :totalData="vendors.length"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import TableV1 from "@/app/ui/components/table/index.vue";
import { VendorController } from "@/app/ui/controllers/VendorController";
import debounce from "lodash/debounce";
import { checkRolePermission } from "@/app/infrastructures/misc/Utils";
import { ROUTE_VENDOR } from "@/app/infrastructures/misc/RolePermission";

@Options({
  components: {
    TableV1
  }
})
export default class Vendor extends Vue {
  get getCurrentRoute() {
    return this.$route.meta.title;
  }
  get isShowTable() {
    return this.vendors.length > 0 && !this.isLoading && !this.isError;
  }
  get isDetailAble() {
    return checkRolePermission(ROUTE_VENDOR.DETAIL);
  }

  statusSelect = false;
  statusName = "";
  search = "";
  page = 1;

  statusData = [
    { name: "Semua Status", value: "" },
    { name: "Active", value: "active" },
    { name: "Inactive", value: "inactive" }
  ];

  columns = [
    {
      name: "ID Vendor",
      key: "id",
      styleHead: "w-1/12 text-center whitespace-no-wrap",
      styleBody: "text-red-lp-200 text-center",
      render: (item: any) => {
        return `<span class='text-center text-red-lp-200 flex justify-center'>${item.id}</span>`;
      }
    },
    {
      name: "Nama Vendor",
      key: "Vendor Name",
      styleHead: "w-1/12 text-left",
      styleBody: "text-left rounded py-0",
      render: (item: any) => {
        return `<div class='flex flex-col'>${item.name}
        <p class="text-gray-lp-500 text-12px xxl:text-14px font-normal mt-1">${item.code}</p>
        </div>`;
      }
    },
    {
      name: "Alamat",
      key: "Alamat",
      styleHead: "w-1/6 text-left",
      styleBody: "text-left rounded py-0",
      render: (item: any) => {
        return `<div>${
          item.address.length > 60
            ? `${item.address.substr(0, 60)}...`
            : item.address
        }</div>`;
      }
    },
    {
      name: "Email",
      key: "Email",
      styleHead: "w-1/12 text-left",
      styleBody: "text-left rounded py-0",
      render: (item: any) => {
        return `<div>${item.email}</div>`;
      }
    },
    {
      name: "No. Telepon",
      styleHead: "w-1/12 text-left whitespace-no-wrap",
      styleBody: "",
      render: (item: any) => {
        return `<span class="whitespace-no-wrap">
              ${item.phone_number !== "" ? item.phone_number : "-"}</span>`;
      }
    },
    {
      name: "Status Vendor",
      key: "status",
      styleHead: "w-1/12 text-left",
      styleBody: "",
      render: (item: any) => {
        return `
        <div class="flex">
      <div
        class="rounded-full px-2 py-0 ${
          item.status.toLowerCase() === "active"
            ? "bg-green-lp-300"
            : "bg-red-300"
        } ${
          item.status.toLowerCase() === "active"
            ? "text-green-lp-200"
            : "text-red-lp-200"
        }"
      ><span class="capitalize">${item.status.toLowerCase()}</span></div></div>`;
      }
    }
  ];

  created() {
    VendorController.initRequest();
    this.firstPage();
    VendorController.setStatus("");
  }

  getListVendor() {
    return VendorController.fetchVendorList();
  }

  get isFirstRequest() {
    return VendorController.firstRequest;
  }

  firstPage() {
    return VendorController.setFirstPage();
  }

  get vendors() {
    return VendorController.vendorData.data;
  }

  get isLoading() {
    return VendorController.isLoading;
  }

  get pagination() {
    return VendorController.page;
  }

  get limit() {
    return VendorController.limit;
  }

  nextPage() {
    VendorController.setNextPage();
  }

  prevPage() {
    VendorController.setPrevPage();
  }

  toPage = debounce(value => {
    VendorController.setPageAction(value);
  }, 500);

  onOpenStatusSelect() {
    this.statusSelect = true;
  }

  onCloseStatusSelect() {
    this.statusSelect = false;
  }

  get status() {
    return VendorController.status;
  }

  onSelectStatus(name: string, value: string) {
    VendorController.selectStatusAction(value);
    this.onCloseStatusSelect();
    this.statusName = name;
    this.firstPage();
  }

  get searchValue() {
    return VendorController.search;
  }

  onSearch(value: string) {
    VendorController.searchAction(value);
    this.firstPage();
    this.search = value;
  }

  clearSearch() {
    VendorController.clear();
    this.search = "";
    this.firstPage();
  }

  onClickRow(item: any) {
    this.$router.push(`/network/vendor/${item.id}`);
  }

  get isError() {
    return VendorController.isError;
  }

  get errorCause() {
    return VendorController.errorCause;
  }
}
</script>

<style></style>
