<template>
  <div class="w-full tracking-height overflow-y-auto pb-8 relative">
    <div class="w-full mt-8 flex flex-row justify-between items-center">
      <div class="flex items-center gap-x-3">
        <div class="w-350px">
          <lp-input
            placeholder="Cari No. STT"
            v-model="sttNo"
            @change="handleError"
            @enter="trackStt"
            :error="isError"
            :disabled="false"
            :errorIcon="false"
          />
        </div>
        <lp-button
          :disabled="!sttNo"
          title="Cari"
          textColor="white"
          @click="trackStt"
        />
      </div>
    </div>
    <EmptyState
      data="data STT"
      v-if="!isLoading && !showSttDetail && !isError"
    />
    <ErrorMessage
      v-if="!isLoading && isError"
      :errorType="errorCause"
      :errorImage="alertMessage.image"
      :errorTitle="alertMessage.title"
      :errorMessage="alertMessage.message"
    />
    <div class="w-full flex flex-col pt-8" v-if="isLoading">
      <skeleton width="600px" height="40px" />
      <skeleton class="mt-10" width="800px" height="40px" />
      <skeleton class="mt-3" width="700px" height="20px" />
      <skeleton class="mt-3" width="500px" height="20px" />
      <skeleton class="mt-3" width="800px" height="20px" />
    </div>
    <div
      v-if="showSttDetail && !isLoading && !isError"
      class="flex flex-col mt-8 gap-y-5"
    >
      <p class="col-span-2 text-black-lp-300 text-20px font-semibold">
        STT: {{ logStt.sttNo }}
      </p>
      <div
        v-if="showSttDetail && !isLoading && !isError"
        class="border border-gray-lp-400 shadow-sm rounded-xl p-5 overflow-y-auto"
      >
        <div class="grid grid-cols-2 gap-y-5">
          <p class="col-span-2 text-black-lp-300 text-20px font-semibold">
            Partner Log Hydra
          </p>
          <div class="col-span-2 text-black-lp-300 table">
            <TableV2
              style="margin-top:0"
              :columns="columns"
              :data="logStt.partnerlogHydra"
              :pagination="pagination"
              hidePagination
            />
          </div>
        </div>
      </div>
      <div
        v-if="showSttDetail && !isLoading && !isError"
        class="border border-gray-lp-400 shadow-sm rounded-xl p-5 overflow-y-auto"
      >
        <div class="grid grid-cols-2 gap-y-5">
          <p class="col-span-2 text-black-lp-300 text-20px font-semibold">
            Partner Log Gober
          </p>
          <div class="col-span-2 text-black-lp-300 table">
            <TableV2
              style="margin-top:0"
              :columns="columns"
              :data="logStt.partnerlogGober"
              :pagination="pagination"
              hidePagination
            />
          </div>
        </div>
      </div>
    </div>
    <div
      v-if="isShowAlertMessage"
      class="flex flex-row gap-x-3 absolute border border-gray-lp-400 shadow-md p-4 rounded-md items-start bg-white"
      style="top:6rem; right: 2px"
    >
      <img
        :src="require('@/app/ui/assets/svg/exclamation-yellow.svg')"
        class="w-6 max-w-none"
        alt="warning"
      />
      <div class="flex flex-col gap-y-2 text-14px max-w-xs">
        <p class="text-black-lp-300 font-semibold">{{ alertMessage.title }}</p>
        <p class="text-gray-lp-600" v-sanitize-html="alertMessage.message"></p>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import EmptyState from "@/app/ui/components/empty-list/index.vue";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import { IntegrationMonitoringController } from "@/app/ui/controllers/IntegrationMonitoringController";

@Options({
  components: {
    EmptyState,
    Skeleton
  }
})
export default class LogStt extends Vue {
  sttNo = "";

  mounted() {
    IntegrationMonitoringController.initLogStt();
  }

  get showSttDetail() {
    return IntegrationMonitoringController.showSttDetail;
  }

  handleError() {
    IntegrationMonitoringController.setError(false);
  }

  async trackStt() {
    if (this.sttNo) {
      await IntegrationMonitoringController.trackStt(this.sttNo);
    }
  }

  get isLoading() {
    return IntegrationMonitoringController.isLoading;
  }

  get isError() {
    return IntegrationMonitoringController.isError;
  }

  get errorCause() {
    return IntegrationMonitoringController.errorCause;
  }

  // table stt detail
  get columns() {
    return [
      {
        name: "Action",
        styleHead: "w-36 text-left whitespace-no-wrap align-top",
        render: (item: any) => {
          return `<div class="whitespace-no-wrap text-left">${item.action}</div>`;
        }
      },
      {
        name: "Request",
        styleHead: "w-64 text-left whitespace-no-wrap align-top",
        render: (item: any) => {
          return `<div class="text-left break-all">${item.request}</div>`;
        }
      },
      {
        name: "Response",
        styleHead: "w-64 text-left whitespace-no-wrap align-top",
        render: (item: any) => {
          return `<div class="text-left break-all">${item.response}</div>`;
        }
      }
    ];
  }

  pagination = {
    page: 1,
    limit: 100
  };

  //table shipment history
  get logStt() {
    return IntegrationMonitoringController.logStt;
  }

  get isShowAlertMessage() {
    return (
      this.isError &&
      (this.errorCause === "notfoundstt" || this.errorCause === "unusedstt")
    );
  }

  get alertMessage() {
    switch (this.errorCause) {
      case "notfoundstt":
        return {
          title: "Data Tidak Ditemukan",
          message: "Maaf, data yang Anda cari tidak ditemukan.",
          image: "data-not-found"
        };
      case "unusedstt":
        return {
          title: "STT Belum Digunakan",
          message: "STT yang Anda cari belum digunakan atau <i>unused</i>.",
          image: "data-not-found"
        };
      default:
        return {
          title: "",
          message: "",
          image: ""
        };
    }
  }
}
</script>
<style scoped>
.tracking-height {
  height: calc(calc(100vh / var(--viewport-scale)) - 120px);
}
.table > ::v-deep(div:first-child) {
  margin: 0;
  padding: 0;
  border-style: none;
}
.table ::v-deep(tr:last-child td) {
  border-bottom: 0;
}
.table ::v-deep(.koli) {
  width: 10%;
}
.table ::v-deep(#table-key) {
  margin: 0;
}
</style>
