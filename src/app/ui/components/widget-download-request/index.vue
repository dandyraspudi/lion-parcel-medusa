<template>
  <div
    class="fixed w-fit z-20 bottom-0 right-0 flex flex-col rounded-t-lg"
    :class="{'pb-4': isShowRunningText}"
    style="box-shadow: 0px 0px 15px rgba(26, 20, 33, 0.15);"
  >
    <div
      class="w-full px-6 py-3 text-white bg-red-lp-300 text-16px font-semibold space-x-6 flex items-center cursor-pointer rounded-t-lg"
      @click="onToggleMenu"
    >
      <span class="flex-grow whitespace-nowrap">
        {{ customTitle || $t("report.cards.reportSearch") }}
      </span>

      <Icons
        v-if="isCloseable"
        name="close"
        class="w-4 text-white"
        @click="onClose"
      />

      <img
        alt="chevron"
        class="w-5"
        :src="
          require(`@/app/ui/assets/svg/chevron-${
            isOpen ? 'down' : 'up'
          }-white.svg`)
        "
      />
    </div>
    <div v-show="isOpen" class="w-full py-3 bg-white">
      <div
        v-show="downloadRequestList.length > 0"
        class="flex flex-col overflow-y-auto"
        style="max-height: 450px;"
      >
        <template
          v-for="(group, index) of downloadRequestList"
          :key="`${index}`"
        >
          <template v-for="(item, itemIndex) of group" :key="`${itemIndex}`">
            <div
              v-show="itemIndex === 0"
              class="pl-6 text-black-lp-300 font-semibold bg-gray-lp-200 text-12px"
            >
              {{ item.dateString }}
            </div>
            <div
              class="px-6 flex flex-col space-y-2 item-hovered"
              :class="itemIndex === group.length - 1 ? 'pt-4 pb-6' : 'py-4'"
            >
              <div class="flex space-x-3 items-center">
                <div
                  class="flex-grow truncate text-black-lp-300 text-14px"
                  :class="
                    `${
                      item.title.length > 37
                        ? 'cursor-pointer'
                        : 'cursor-default'
                    }`
                  "
                  :style="
                    item.status === 'failed'
                      ? 'text-decoration: line-through;'
                      : ''
                  "
                  v-tooltip.bottom="
                    `${item.title.length > 37 ? item.title : ''}`
                  "
                >
                  {{ item.title }}
                </div>
              </div>
              <div
                v-if="item.status === 'waiting'"
                class="flex space-x-2 items-center cursor-wait"
              >
                <img
                  alt="loading"
                  class="w-4 loader"
                  :src="require(`@/app/ui/assets/svg/loading-gray.svg`)"
                />
                <span class="text-12px text-gray-lp-800">
                  Generate
                  {{
                    item.type === "progressive-commission-report" ||
                    item.type === "mutation-saldo-report" ||
                    item.type === "hold_balance_history"
                      ? "xlsx"
                      : "csv"
                  }}
                  {{ numberOfFiles(item) }}
                </span>
              </div>
              <div
                v-else-if="item.url === 'no-data'"
                class="flex space-x-1 items-center cursor-default"
              >
                <img
                  alt="failed"
                  class="w-5"
                  :src="
                    require(`@/app/ui/assets/svg/x-circle-outline-gray.svg`)
                  "
                />
                <span class="text-12px text-gray-lp-800"
                  >{{ $t('Data tidak ditemukan') }}</span
                >
              </div>
              <div
                v-else-if="item.status === 'success' && item.url"
                class="flex space-x-2 items-center cursor-pointer"
                @click="onDownload(item)"
              >
                <img
                  alt="download"
                  class="w-4"
                  :src="require(`@/app/ui/assets/svg/download-new.svg`)"
                />
                <span class="text-12px text-red-lp-300"
                  >Download {{ numberOfFiles(item) }}</span
                >
              </div>
              <div v-else class="flex space-x-1 items-center cursor-default">
                <img
                  alt="failed"
                  class="w-5"
                  :src="
                    require(`@/app/ui/assets/svg/x-circle-outline-gray.svg`)
                  "
                />
                <span class="text-12px text-gray-lp-800">{{ $t('report.cards.generateFailed') }}</span>
              </div>
            </div>
            <div v-if="itemIndex < group.length - 1" class="px-6">
              <hr />
            </div>
          </template>
        </template>
        <div id="infinite-scroll"></div>
        <div v-show="isLoading" class="px-6 flex flex-col space-y-2">
          <skeleton width="100%" height="20px" />
          <skeleton width="90%" height="20px" />
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import {
  directDownloadFile,
  reportTypeToTitle,
  sleep
} from "@/app/infrastructures/misc/Utils";
import { ReportController } from "@/app/ui/controllers/ReportController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import groupBy from "lodash/groupBy";
import { Options, Vue, prop } from "vue-class-component";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import { FlagsMedusa } from '@/feature-flags/flags-misc-medusa';
import downloadFile from "@/app/infrastructures/misc/common-library/DownloadFile";

class Props {
  customTitle = prop<string>({
    default: "",
    type: String
  });
  isCloseable = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  components: {
    Skeleton
  },
  emits: ["close"]
})
export default class DownloadRequest extends Vue.with(Props) {
  get listDownloadReport() {
    return ReportController.listDownloadReport.data;
  }

  unmounted() {
    clearInterval(this.requestInInterval);
  }

  requestInInterval: any = null;

  initiateGetListDownloadReport() {
    ReportController.onGetListDownloadReport();
    this.requestInInterval = setInterval(
      () => {
        if (this.findWaitingAndToday()) {
          ReportController.onGetListDownloadReport();
        }
      },
      10000 // interval every 10 seconds
    );
  }

  findWaitingAndToday() {
    const checkWaitingAndToday = this.listDownloadReport.findIndex(
      (data: any) => {
        return (
          data.status === "waiting" &&
          new Date(data.createdAt).getDate() === new Date().getDate()
        );
      }
    );
    return checkWaitingAndToday > -1;
  }

  get isOpen() {
    return ReportController.isOpenDownloadRequest;
  }

  get isLoading() {
    return ReportController.isLoading;
  }

  onToggleMenu() {
    ReportController.setOpenDownloadRequest(!this.isOpen);
  }
  async onDownload(item: any) {
    const files = item.url.split(",");
    for (const file of files) {
      if (file) {
        if (item.isRequireToken) {
          downloadFile(file, `report_${item.type}_${new Date(item.createdAt).getTime()}`, ".xlsx", true, 60000, "GET");
        } else {
          directDownloadFile(file);
        }
        await sleep(500);
      }
    }
  }
  numberOfFiles(item: any) {
    const files = item.url.split(",");
    return files.length ? `(${files.length})` : "";
  }

  mounted() {
    ReportController.listDownloadReport.pagination.limit = 20;
    this.initiateInfiniteScroll();
    this.initiateGetListDownloadReport();
  }

  initiateInfiniteScroll() {
    const getNewData = () => {
      ReportController.listDownloadReport.pagination.limit += 10;
      ReportController.onGetListDownloadReport();
    };
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          getNewData();
        }
      });
    }, {});

    const element: any = document.querySelector("#infinite-scroll");
    observer.observe(element);
  }

  get downloadRequestList() {
    const data = ReportController.listDownloadReport.data.map(item => {
      const date = formatDate(item.createdAt)?.split(",")[0];
      const time = formatDate(item.createdAt)?.split(",")[1];
     
      const addition = {
        title: `${time?.split(" ")[1]} - ${this.reportTitle(item)}`,
        dateString: date
      };
      return { ...item, ...addition };
    });
    const grouped = groupBy(data, "dateString");
    return Object.keys(grouped).map(item => grouped[item]);
  }

  reportTitle(item: any) {
    if (this.isForeignAccount) {
      return `${item.type.includes("dashboard") ? "" : ""} ${reportTypeToTitle[item.type] || item.type} ${this.$t('Laporan')}`;
    } else {
      return `${item.type.includes("dashboard") ? "" : this.$t('Laporan')} ${reportTypeToTitle[item.type] || item.type}`;
    }
    
  }

  get isForeignAccount() {
    return AccountController.accountData.accountIsForeign;
  }

  get isShowRunningText() {
    return !!FlagsMedusa.information_running_text.getValue().replace(" | ", "");
  }

  onClose(e: any) {
    e.stopPropagation();
    ReportController.setOpenDownloadRequest(false);
    this.$emit("close");
  }
}
</script>
<style scoped>
.item-hovered:hover {
  background-color: rgba(196, 196, 196, 0.15);
}
</style>
