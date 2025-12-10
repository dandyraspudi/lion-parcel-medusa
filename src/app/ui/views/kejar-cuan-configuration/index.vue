<template>
  <div
    class="bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative"
  >
    <Header
      :current-routes="currentRoutes"
      :is-button-action="ableToCreate"
      :button-action="goToAdd"
      buttonText="Buat Program"
    />
    <ErrorMessage
      v-if="isError && !isLoading"
      :errorType="errorCause"
      :onTryAgain="fetchKejarCuanConfigurationList"
    />
    <EmptyState
      v-else-if="
        !isError &&
          !isLoading &&
          kejarCuanConfigList.length === 0 &&
          pagination.page === 1
      "
      customMessage="Oops.. Belum ada data yang dapat ditampilkan"
    />
    <div v-else class="h-full overflow-auto">
      <TableV2
        :columns="columns"
        :data="kejarCuanConfigList"
        :loading="isLoading"
        v-model:pagination="pagination"
        @request="fetchKejarCuanConfigurationList"
        :errorCause="errorCause"
        :isDetailAble="ableToViewDetail"
        @click="onClickRow"
        :border-bottom="false"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import EmptyState from "@/app/ui/components/empty-list/index.vue";
import { KejarCuanConfigurationController } from "@/app/ui/controllers/KejarCuanConfigurationController";
import {
  formatDate,
  formatDateWithoutTime
} from "@/app/infrastructures/misc/Utils";

@Options({
  components: {
    EmptyState
  }
})
export default class KejearCuanConfiguration extends Vue {
  mounted() {
    KejarCuanConfigurationController.initKejarCuanConfigurationList();
  }

  get currentRoutes() {
    return this.$route.meta.title;
  }

  // permission
  get ableToCreate() {
    return true;
  }
  get ableToViewDetail() {
    return true;
  }

  goToAdd() {
    this.$router.push("/admin/kejar-cuan-configuration/add");
  }

  // data table
  fetchKejarCuanConfigurationList() {
    KejarCuanConfigurationController.getKejarCuanConfigurationList({
      page: this.pagination.page,
      limit: this.pagination.limit,
      status: "",
      search: ""
    });
  }
  get columns() {
    return [
      {
        name: "ID Program",
        styleHead: "w-1/12 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class='text-black-lp-200'>${item.id}</div>`;
        }
      },
      {
        name: "Nama Program",
        styleHead: "w-2/12 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="text-black-lp-300">${item.name}</div>`;
        }
      },
      {
        name: "Tanggal Berlaku",
        styleHead: "w-2/12 text-left",
        render: (item: any) => {
          return `<div class='text-black-lp-300'>${formatDateWithoutTime(
            item.startDate
          )} - ${formatDateWithoutTime(item.endDate)}</div>`;
        }
      },
      {
        name: "Tanggal Dibuat",
        styleHead: "w-2/12 text-left",
        render: (item: any) => {
          return `<div class="flex flex-col">
        <div class='text-black-lp-300'>${formatDate(item.createdAt)}</div>
        <div class="text-gray-lp-500">${item.createdBy}</div>
        </div>`;
        }
      },
      {
        name: "Status",
        styleHead: "w-1/12 text-left",
        render: (item: any) => {
          let statusStyles = "";
          switch (item.status.toLowerCase()) {
            case "active":
              statusStyles = "bg-green-lp-300 text-green-lp-200";
              break;
            case "waiting":
              statusStyles = "bg-gray-lp-200 text-black-lp-300";
              break;
            default:
              statusStyles = "bg-red-lp-600 text-red-lp-500";

              break;
          }
          return `
          <div class="flex">
            <div class="rounded-full px-2 py-0 text-center font-medium ${statusStyles}">
          <span class="capitalize">${item.status}</span></div></div>`;
        }
      }
    ];
  }
  get isError() {
    return KejarCuanConfigurationController.isError;
  }
  get errorCause() {
    return KejarCuanConfigurationController.errorCause;
  }
  get isLoading() {
    return KejarCuanConfigurationController.isLoading;
  }
  get kejarCuanConfigList() {
    return KejarCuanConfigurationController.kejarCuanConfigurationList.data;
  }
  get pagination() {
    return KejarCuanConfigurationController.kejarCuanConfigurationList
      .pagination;
  }
  onClickRow(row: any) {
    this.$router.push(
      `/admin/kejar-cuan-configuration/${row.id}?params=${row.name}`
    );
  }
}
</script>
