<template>
  <section>
    <DetailLayout
      title="Daftar harus STI"
      :vertical-separator="false"
      full-page
      :onBack="
        () => {
          $route.query['isNow']
            ? $router.push('/booking')
            : $route.query['isSti']
            ? $router.push('/station-transit-in')
            : $router.push('/station-transit-in/update');
        }
      "
    >
      <template #data>
        <div class="flex flex-row justify-between">
          <div class="flex flex-row">
            <Search
              class="w-64 stt-due-list-search"
              :value="parameters.search"
              placeholder="Cari no. STT/bag/shipment"
              :onInput="onSearch"
              :onClear="onSearch"
            />
            <SelectSearch
              placeholder="Semua Partner"
              customWidth="w-52"
              :serverSide="false"
              :options="STIBookedListOptions"
              v-model="parameters.booked"
              :isDisabled="isAccountPOS"
              @change="
                () => {
                  controller.setFirstPageSTTDue();
                  fetchSttDueList();
                  fetchNeedStiSummary();
                }
              "
            />
            <button
              class="ml-4 btn-filter"
              :class="{ 'filter-active': parameters.isNow }"
              @click="
                () => {
                  controller.setFirstPageSTTDue();
                  parameters.isNow = !parameters.isNow;
                  parameters.isOverdue = false;
                  fetchSttDueList();
                }
              "
            >
              <div>Saat ini</div>
              <div class="counter">
                {{ controller.STISTTDueSummaryData.totalNow }}
              </div>
            </button>
            <button
              class="ml-2 btn-filter"
              :class="{ 'filter-active': parameters.isOverdue }"
              @click="
                () => {
                  parameters.isOverdue = !parameters.isOverdue;
                  parameters.isNow = false;
                  controller.setFirstPageSTTDue();
                  fetchSttDueList();
                }
              "
            >
              <div>Telat</div>
              <div class="counter">
                {{ controller.STISTTDueSummaryData.totalOverdue }}
              </div>
            </button>
          </div>
          <LpButton
            title="Download"
            outline
            textColor="red-lp-100"
            fontWeight="semibold"
            :disabled="!controller.sttDueListData.data.length"
            @click="downloadExcel"
          />
        </div>
        <div class="h-full w-full">
          <TableV2
            v-if="controller.sttDueListData.data.length || controller.isLoading"
            :columns="columns"
            :data="controller.sttDueListData.data"
            v-model:pagination="controller.sttDueListData.pagination"
            isRightFreeze
            isShowTryAgainBtn
            :errorCause="controller.errorCause"
            :onTryAgain="fetchSttDueList"
            pinnedSubstractHeight="300px"
            paginationStyle="v3"
            :borderTop="false"
            :borderBottom="false"
            :loading="controller.isLoading"
            :totalColumnFreeze="1"
            isNoPaddingBottom
            @request="fetchSttDueList"
          />
          <div
            v-if="
              !controller.isLoading && !controller.sttDueListData.data.length
            "
            class="h-full w-full m-auto flex flex-col pt-12"
          >
            <EmptyState />
          </div>
        </div>
      </template>
    </DetailLayout>
  </section>
</template>
<script lang="ts">
import { formatDateNormal } from "@/app/infrastructures/misc/Utils";
import { STIController } from "@/app/ui/controllers/STIController";
import {
  STISTTDueListRequest,
  STISTTDueSummaryListRequest
} from "@/data/payload/api/StiApiRequest";
import { OptionsClass } from "@/domain/entities/MainApp";
import { NeedToSTISTT } from "@/domain/entities/STI";
import { Vue } from "vue-class-component";
import { AccountController } from "@/app/ui/controllers/AccountController";

export default class NeedToSTIList extends Vue {
  controller = STIController;

  parameters = {
    bookedId: 0,
    bookedType: "",
    search: "",
    booked: "" as any,
    isNow: false,
    isOverdue: false
  };

  bookedOption = new OptionsClass();

  async beforeMount(): Promise<void> {
    this.parameters.bookedId = this.controller.STISTTDueSummaryData.id;
    if (this.$route.query["isNow"] === "true") {
      this.parameters.isNow = true;
    }
    if (this.$route.query["isOverdue"] === "true") {
      this.parameters.isOverdue = true;
    }
    this.bookedOption = new OptionsClass({
      name: this.controller.STISTTDueSummaryData.posName,
      value: this.controller.STISTTDueSummaryData.id.toString(),
      code: this.controller.STISTTDueSummaryData.type
    });
    if (this.isAccountPOS) {
      this.parameters.booked = new OptionsClass({
        name: AccountController.accountData.account_type_detail.company_name,
        value: AccountController.accountData.account_type_detail.id.toString(),
        code: AccountController.accountData.account_type_detail.type
      });
    } else {
      await this.controller.getStiBookedList().then(res => {
        const bookedData = res.data.find(
          booked =>
            booked.bookedId.toString() === this.parameters.bookedId.toString()
        );
        if (bookedData?.bookedId) {
          this.parameters.booked = new OptionsClass({
            name: bookedData.bookedName,
            value: bookedData.bookedId.toString(),
            code: bookedData.bookedType
          });
        } else {
          if (this.bookedOption.name) {
            this.parameters.booked = this.bookedOption;
          }
        }
      });
    }
    this.fetchNeedStiSummary();
    this.fetchSttDueList();
  }

  get STIBookedListOptions() {
    const options = this.controller.bookedListData.data.map(booked => {
      return new OptionsClass({
        name: booked.bookedName,
        value: booked.bookedId.toString(),
        code: booked.bookedType
      });
    });
    if (this.bookedOption.name) {
      return [...options, this.bookedOption];
    }
    return options;
  }

  get deadlinePayload() {
    if (this.parameters.isNow && this.parameters.isOverdue) return "";
    if (this.parameters.isNow) return "now";
    if (this.parameters.isOverdue) return "overdue";
    return "";
  }

  get columns() {
    return [
      {
        name: "No.",
        styleHead: "w-12 text-left",
        render: (_item: NeedToSTISTT, index: number) => {
          return (
            index +
            1 +
            this.controller.sttDueListData.pagination.limit *
              (this.controller.sttDueListData.pagination.page - 1)
          );
        }
      },
      {
        name: "No. bag",
        styleHead: "w-40 text-left",
        render: (item: NeedToSTISTT) => {
          return item.bagNo || "-";
        }
      },
      {
        name: "No. STT",
        styleHead: "w-40 text-left",
        render: (item: NeedToSTISTT) => {
          return item.sttNo
        }
      },
      {
        name: "No. referensi",
        styleHead: "w-40 text-left",
        render: (item: NeedToSTISTT) => {
          return item.refNo || "-";
        }
      },
      {
        name: "Status terakhir",
        styleHead: "w-32 text-left",
        render: (item: NeedToSTISTT) => {
          return `<div class="text-sm text-black-lp-300 px-1 bg-gray-lp-200 rounded">${item.sttLastStatusId}</div>`;
        }
      },
      {
        name: "Jenis pengiriman",
        styleHead: "w-40 text-left",
        render: (item: NeedToSTISTT) => {
          return `<div class="text-sm text-black-lp-300 px-1 bg-gray-lp-200 rounded">${item.sttProductType}</div>`;
        }
      },
      {
        name: "Total koli",
        styleHead: "w-32 text-left",
        render: (item: NeedToSTISTT) => {
          return item.sttTotalPiece;
        }
      },
      {
        name: "Total berat",
        styleHead: "w-32 text-left",
        render: (item: NeedToSTISTT) => {
          return `${item.sttGrossWeight} kg`;
        }
      },
      {
        name: "Kota tujuan",
        styleHead: "w-32 text-left",
        render: (item: NeedToSTISTT) => {
          return `<div class="text-sm text-black-lp-300 px-1 bg-gray-lp-200 rounded">${item.sttDestinationCityId}</div>`;
        }
      },
      {
        name: "Tanggal booking",
        styleHead: "w-48 text-left",
        render: (item: NeedToSTISTT) => {
          return `<div class="flex flex-col">
            <div>${formatDateNormal(
              item.sttBookedAt,
              "DD MMMM YYYY, HH:mm"
            )}</div> 
            <div class="text-sm text-gray-lp-600">${item.sttCreatedName || "-"}</div>
          </div>`;
        }
      },
      {
        name: "Nama Partner",
        styleHead: "w-48 text-left",
        render: (item: NeedToSTISTT) => {
          return item.sttBookedName;
        }
      },
      {
        name: "Batas waktu",
        styleHead: "w-48 text-left",
        render: (item: NeedToSTISTT) => {
          return item.deadline.toLowerCase() === "telat"
            ? `<div class="text-sm text-red-lp-510 bg-red-lp-600 rounded-full font-semibold px-3 py-1">${item.deadline}</div>`
            : `<div class="text-sm text-green-lp-400 bg-green-lp-300 rounded-full font-semibold px-3 py-1">${item.deadline}</div>`;
        }
      }
    ];
  }

  onSearch(val: string) {
    this.parameters.search = val;
    this.controller.setFirstPageSTTDue();
    this.fetchSttDueList();
  }

  get isAccountPOS() {
    return AccountController.accountData.isPosAccount;
  }

  async fetchSttDueList() {
    const payload = new STISTTDueListRequest({
      bookedId: this.parameters.booked?.value || "",
      bookedType: this.parameters.bookedType,
      deadline: this.deadlinePayload,
      page: this.controller.sttDueListData.pagination.page,
      limit: this.controller.sttDueListData.pagination.limit,
      search: this.parameters.search
    });

    await this.controller.getStiSttDueList(payload);
  }

  fetchNeedStiSummary() {
    const payload = new STISTTDueSummaryListRequest({
      bookedId: this.parameters.booked?.value || "",
      bookedType: this.parameters.booked?.code || ""
    });

    this.controller.getSTISTTDueSummary(payload);
  }

  downloadExcel() {
    const payload = new STISTTDueListRequest({
      bookedId: this.parameters.booked?.value || "",
      bookedType: this.parameters.booked?.code || "",
      deadline: this.deadlinePayload,
      search: this.parameters.search
    });

    this.controller.downloadSttDue(payload);
  }
}
</script>
<style scoped>
.btn-filter {
  @apply border border-gray-lp-400 px-4 flex flex-row gap-1 text-sm text-gray-lp-600 justify-center items-center;

  border-radius: 5px;
}

.btn-filter .counter {
  @apply flex justify-center items-center font-semibold text-white h-4 bg-red-lp-100 rounded-full;

  padding-right: 6px;
  padding-left: 6px;
  font-size: 8px;
}

.btn-filter.filter-active {
  @apply border-red-lp-100 bg-red-lp-50 text-red-lp-100;
}

::v-deep .stt-due-list-search input {
  height: 40px;

  @media (min-width: 1440px) {
    height: 43px;
  }
}
</style>
