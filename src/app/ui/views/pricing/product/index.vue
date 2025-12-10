<template>
  <div
    class="bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative"
  >
    <Header
      :currentRoutes="getCurrentRoute"
      :isSelectStatus="true"
      :isButtonAction="isCreateAble"
      :statusData="statusData"
      :onOpenStatusSelect="onOpenStatusSelect"
      :onCloseStatusSelect="onCloseStatusSelect"
      :onSelectStatus="onSelectStatus"
      :valueStatus="statusName"
      :statusSelect="statusSelect"
      :buttonText="`Buat Produk Baru`"
      :buttonAction="toPageAdd"
    />
    <TableLazyLoad v-show="isLoading" :columns="columns" />

    <!-- Handle Error Data Not Found, Connection, System -->
    <ErrorMessage
      v-if="((listData.length === 0 && page !== 1) || isError) && !isLoading"
      :errorType="isError ? errorCause : 'notfound'"
      :onTryAgain="isError && getProductList()"
    />
    <div
      v-if="((listData.length === 0 && page !== 1) || isError) && !isLoading"
      class="absolute w-full bottom-0"
      v-show="page !== 1 && !isError"
    >
      <Pagination
        :onNext="nextPage"
        :onPrevious="prevPage"
        :page="page"
        :toPage="toPage"
      />
    </div>

    <!-- Is No Error -->
    <div v-else class="w-full h-full">
      <div
        class="w-full h-full bg-white justify-center items-center flex flex-col mx-auto text-12px xxl:text-14px overflow-hidden border-t border-gray-lp-200"
        v-show="listData.length === 0 && !isLoading && page === 1"
      >
        <img
          src="@/app/ui/assets/svg/noData_empty.svg"
          class="w-32 mt-8 mx-auto"
          alt="noData_empty"
        />
        <p class="text-gray-lp-300 py-2">
          Belum ada data embargo yang dapat ditampilkan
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
        class="border-t border-gray-lp-200 border-b overflow-y-auto h-screen pb-52"
        v-show="listData.length !== 0 && !isLoading"
      >
        <TableV1
          :columns="columns"
          :data="listData"
          class="my-2 table-fixed"
          @click="onClickRow"
          :isDetailAble="isDetailAble"
        />
      </div>
      <div
        class="absolute w-full bottom-0"
        v-show="listData.length !== 0 && !isLoading"
      >
        <Pagination
          :onNext="nextPage"
          :onPrevious="prevPage"
          :page="page"
          :isButtonNext="listData.length >= limit"
          :totalData="listData.length"
          :toPage="toPage"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import TableV1 from "@/app/ui/components/table/index.vue";
import router from "@/app/ui/router";
import { ProductController } from "@/app/ui/controllers/ProductController";
import debounce from "lodash/debounce";
import { checkRolePermission } from "@/app/infrastructures/misc/Utils";
import { PRICING_PRODUCT } from "@/app/infrastructures/misc/RolePermission";

@Options({
  components: {
    TableV1
  },
  computed: {
    getCurrentRoute() {
      return this.$route.meta.title;
    },
    isShowTable() {
      return this.listData.length > 0 && !this.isLoading && !this.isError;
    },
    isCreateAble() {
      return checkRolePermission(PRICING_PRODUCT.CREATE) && !this.isError;
    },
    isDetailAble() {
      return checkRolePermission(PRICING_PRODUCT.DETAIL);
    }
  }
})
export default class LegManagement extends Vue {
  // Breadcrumb
  breadcrumb: Array<string> = [];

  // Filter
  statusData = [
    { name: "Semua Status", value: "" },
    { name: "Active", value: "active" },
    { name: "Inactive", value: "inactive" }
  ];
  statusSelect = false;
  statusName = "";
  statusValue = "";

  onOpenStatusSelect() {
    this.statusSelect = true;
  }
  onCloseStatusSelect() {
    this.statusSelect = false;
  }
  onSelectStatus(name: string, value: string) {
    this.onCloseStatusSelect();
    ProductController.selectStatusAction(value);
    this.firstPage();
    this.statusName = name;
    this.statusValue = value;
  }

  created() {
    this.getProductList();
    this.firstPage();
  }

  getProductList() {
    return ProductController.getProductList({
      search: "",
      status: "",
      page: 1,
      limit: 10,
      productCode: ""
    });
  }

  firstPage() {
    return ProductController.setFirstPage();
  }

  get listData() {
    return ProductController.productData.data;
  }

  columns = [
    {
      name: "ID Produk",
      key: "id",
      styleHead: "w-1/12 text-center whitespace-no-wrap",
      styleBody: "",
      render: (item: any) => {
        return `<div class="flex justify-center"><span class='text-center text-red-lp-200'>${item.id}</span></div>`;
      }
    },
    {
      name: "Tipe Produk",
      key: "productType",
      styleHead: "w-2/12 text-center whitespace-no-wrap",
      styleBody: "",
      render: (item: any) => {
        return `<div class='flex justify-center whitespace-normal break-all'>${item.name}</div>`;
      }
    },
    {
      name: "eCargo Product",
      key: "productType",
      styleHead: "w-2/12 text-left whitespace-no-wrap",
      styleBody: "",
      render: (item: any) => {
        return `<div class='flex text-left whitespace-normal break-all'>${
          item.eCargoProduct === "" ? "-" : item.eCargoProduct
        }</div>`;
      }
    },
    {
      name: "Deskripsi",
      key: "description",
      styleHead: "w-6/12 xxl:w-5/12 text-left",
      styleBody: "text-left break-words",
      render: (item: any) => {
        return `<div class='ellipsis-2'>${
          item.description === "" ? "-" : item.description
        }</div>`;
      }
    },
    {
      name: "Status",
      key: "status",
      styleHead: "w-2/12 text-center",
      styleBody: "",
      render: (item: any) => {
        return `
        <div class="flex justify-center">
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

  // To Detail
  onClickRow(item: any) {
    router.push(`/master-data/product/${item.id}`);
  }

  // to Add Page
  toPageAdd() {
    router.push(`/master-data/product/add`);
  }

  //Loading
  get isLoading() {
    return ProductController.isLoading;
  }

  //Error
  get isError() {
    return ProductController.isError;
  }

  //Error Cause
  get errorCause() {
    return ProductController.errorCause;
  }

  // Pagination
  get page() {
    return ProductController.page;
  }
  get limit() {
    return ProductController.limit;
  }
  nextPage() {
    ProductController.setNextPage();
  }

  prevPage() {
    ProductController.setPrevPage();
  }

  toPage = debounce(value => {
    ProductController.setPageAction(value);
  }, 500);
}
</script>
