<template>
  <div
    class="bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative w-full"
  >
    <div class="flex z-20 items-center justify-between mt-6 mb-2">
      <div class="flex">
        <div
          class="font-semibold text-20px mr-4 whitespace-no-wrap text-black-lp-200 capitalize"
        >
          {{ getCurrentRoute }}
        </div>
        <Select
          v-if="statusList.length"
          :dataSelect="statusList"
          :onOpenSelect="onOpenStatusSelect"
          :onCloseSelect="onCloseStatusSelect"
          :onChooseSelect="onSelectStatus"
          :value="statusName"
          :isOpenMenu="statusSelect"
          :class="'w-48'"
        />
        <time-range-picker
          :startDate="startDate"
          :endDate="endDate"
          @select="setDateRange"
          :default="$t('7 hari terakhir')"
          :showOptions="
            `${$t('custom')}, ${$t('hari ini')}, ${$t('7 hari terakhir')}, ${$t(
              '14 hari terakhir'
            )}`
          "
          :minDate="minDate"
          :maxDate="maxDate"
          @dayClick="setDay"
        />
      </div>
      <lp-button
        @click="goToCreate"
        title="Update Status"
        textColor="white"
      />
    </div>
    <EmptyState
      data="Custom Process"
      v-if="isFirstRequest && !isLoading && customProcessList.length === 0"
    />
    <TableV2
      v-else
      :columns="columns"
      :data="customProcessList"
      :loading="isLoading"
      v-model:pagination="pagination"
      :border-top="false"
      @request="fetchCustomProcessList"
      :errorCause="errorCause"
      :isDetailAble="isDetailAble"
      @click="goToDetail"
    />
  </div>
  <div class="hidden">
    <Print ref="print" />
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { CustomProcessController } from "@/app/ui/controllers/CustomProcessController";
import EmptyState from "@/app/ui/components/empty-list/index.vue";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import { CUSTOM_PROCESS } from "@/app/infrastructures/misc/RolePermission";
import Print from "./modules/print.vue";
import router from "../../router";
import { formatDate } from "@/app/infrastructures/misc/Utils";

@Options({
  components: {
    EmptyState,
    Print
  },
  computed: {
    getCurrentRoute() {
      return this.$route.meta.title;
    },
    isDetailAble() {
      return checkRolePermission(CUSTOM_PROCESS.DETAIL);
    }
  }
})
export default class CustomProcess extends Vue {
  beforeMount() {
    CustomProcessController.setFilter({
      startDate: "",
      endDate: "",
      status: ""
    });
  }
  mounted() {
    CustomProcessController.initCustomProcessList();
    this.getReason();
    this.refs = this.$refs;
  }

  refs: any = "";

  fetchCustomProcessList() {
    CustomProcessController.fetchCustomProcessList();
  }

  // loading
  get isLoading() {
    return CustomProcessController.isLoading;
  }

  // error cause
  get errorCause() {
    return CustomProcessController.errorCause;
  }

  // filter date
  minDate: any = null;
  maxDate: any = null;
  isStartDate = true;
  setDay(day: any) {
    if (this.isStartDate) {
      CustomProcessController.setStartDate(null);
      CustomProcessController.setEndDate(null);
      this.minDate = new Date(
        new Date(day.id).setDate(new Date(day.id).getDate() - 13)
      );
      this.maxDate = new Date(
        new Date(day.id).setDate(new Date(day.id).getDate() + 13)
      );
      this.isStartDate = false;
    } else {
      this.endDate && (this.isStartDate = true);
    }
  }

  get startDate() {
    return CustomProcessController.filter.startDate;
  }

  get endDate() {
    return CustomProcessController.filter.endDate;
  }

  setDateRange(value: Array<any>) {
    CustomProcessController.setStartDate(value[0]);
    CustomProcessController.setEndDate(value[1]);
    value[0] && value[1] && this.fetchCustomProcessList();
  }

  // filter status
  statusSelect = false;
  onOpenStatusSelect() {
    this.statusSelect = true;
  }
  onCloseStatusSelect() {
    this.statusSelect = false;
  }
  statusName = "";
  get status() {
    return CustomProcessController.filter.status;
  }
  onSelectStatus(name: any, value: any) {
    CustomProcessController.setStatus(value);
    this.statusName = name;
    this.fetchCustomProcessList();
  }

  getReason() {
    CustomProcessController.fetchCustomProcessReasonList();
  }
  get statusList() {
    return CustomProcessController.customProcessReasonListStatus;
  }

  // Table
  get columns() {
    return [
      {
        name: "No.",
        styleHead: "w-24 text-left whitespace-no-wrap",
        render: (item: any, index: number) => {
          return `<div class="overflow-ellipsis text-left">${index + 1}</div>`;
        }
      },
      {
        name: "Total STT",
        styleHead: "w-40 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="overflow-ellipsis text-left">${item.totalStt}</div>`;
        }
      },
      {
        name: this.$t("Total Koli"),
        styleHead: "w-40 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="overflow-ellipsis text-left">${item.totalPiece}</div>`;
        }
      },
      {
        name: this.$t("Status Terbaru"),
        styleHead: "w-52 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="text-black-lp-300">${item.latestStatus}</div>`;
        }
      },
      {
        name: "Remarks",
        styleHead: "w-60 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="text-black-lp-300">${item.remarks}</div>`;
        }
      },
      {
        name: this.$t("Tanggal Diubah"),
        styleHead: "w-56 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="overflow-ellipsis text-left capitalize">${formatDate(
            item.updatedAt
          )}</div>
            <div class="capitalize text-gray-lp-500 text-12px xxl:text-14px">${
              item.updatedBy
            }</div>`;
        }
      },
      {
        name: "Action",
        key: "button_column",
        styleHead: "w-50 text-left",
        styleButton: (item: any) => {
          return {
            outline: true,
            title: "Print",
            textColor: "black-lp-300",
            color: "gray-lp-400",
            class: "text-center",
            small: false,
            clickFunction: () => {
              this.refs.print.printManifest(item.id);
            }
          };
        }
      }
    ];
  }

  get pagination() {
    return CustomProcessController.customProcessList.pagination;
  }

  get customProcessList() {
    return CustomProcessController.customProcessList.data;
  }

  goToCreate() {
    router.push("/custom-status/update");
  }

  get isFirstRequest() {
    return CustomProcessController.isFirstRequest;
  }

  goToDetail(item: any) {
    this.$router.push(`/custom-status/${item.id}`);
  }
}
</script>
