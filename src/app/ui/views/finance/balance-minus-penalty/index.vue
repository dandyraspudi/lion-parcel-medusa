<template>
  <div
    class="bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative font-montserrat"
  >
    <Header>
      <div class="flex flex-row text-12px xxl:text-14px items-center w-full">
        <div
          class="font-semibold text-20px mr-8 whitespace-nowrap text-black-lp-200 capitalize"
        >
          {{ title }}
        </div>
        <div class="w-1/6 whitespace-nowrap">
          <CustomDropdown
            :options="statusData"
            placeholder="Pilih status"
            :selectedItem="params.statusData"
            @select="onSelectStatus"
          />
        </div>
      </div>
    </Header>
    <div class="overflow-auto h-full">
      <TableV2
        :loading="listData.loading"
        :borderTop="false"
        :borderBottom="false"
        :columns="columns"
        :data="listData.data"
        :isEmpty="!listData.data.length && !params.statusData.value"
        emptyHeaderMessage="Tidak Ada Denda Saldo Minus"
        emptyMessage="Mulai buat Denda Saldo Minus dan cek daftarnya disini"
        class="my-2"
        @click="goToDetail"
        v-model:pagination="listData.pagination"
        @request="fetchList"
        :onTryAgain="fetchList"
        paginationStyle="v3"
        isDetailAble
      />
    </div>
  </div>
</template>

<script lang="ts">
import { parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import statusListData from "@/app/infrastructures/misc/common-library/StatusListData";
import { ChipsStyles } from "@/app/ui/components/chips-v2/modules";
import { BalanceMinusPenaltyController } from "@/app/ui/controllers/BalanceMinusPenaltyController";
import { ApiRequestList, OptionsClass } from "@/domain/entities/MainApp";
import { BalanceMinusPenaltyDetail } from "@/domain/entities/BalanceMinusPenalty";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { Vue } from "vue-class-component";

export default class BalanceMinusPenalty extends Vue {
  mounted() {
    this.fetchList();
  }

  get title(): string {
    return (this.$route as any)?.meta?.title;
  }

  params: ApiRequestList = new ApiRequestList({
    statusData: new OptionsClass({
      name: "Semua Status",
      value: "",
      code: "",
      key: "",
      id: 0,
      label: ""
    })
  });

  get statusData(): OptionsClass[] {
    return statusListData(["active", "inactive"]);
  }

  onSelectStatus(status: OptionsClass): void {
    this.params.statusData = status;
    this.listData.pagination.page = 1;
    this.fetchList();
  }

  listData: ResponsePayloadV2 = new ResponsePayloadV2();
  async fetchList() {
    this.listData.loading = true;
    try {
      this.listData = await BalanceMinusPenaltyController.getList(
        new ApiRequestList({
          page: this.listData.pagination.page,
          limit: this.listData.pagination.limit,
          status: this.params.statusData.value
        })
      );
    } catch (err) {
      this.listData.message = parsingErrorResponse(err).type;
    } finally {
      this.listData.loading = false;
    }
  }

  columns = [
    {
      name: "ID",
      styleHead: "w-2/20 text-left whitespace-nowrap",
      render: (item: BalanceMinusPenaltyDetail) =>
        `<span class='text-left text-red-lp-200 flex justify-center'>${item.id}</span>`
    },
    {
      name: "Nama Denda",
      styleHead: "w-1/5 text-left whitespace-nowrap",
      render: (item: BalanceMinusPenaltyDetail) =>
        `<span class='text-left text-black-lp-300 flex justify-center'>${item.name}</span>`
    },
    {
      name: "Deskripsi",
      styleHead: "w-1/4 text-left",
      render: (item: BalanceMinusPenaltyDetail) =>
        `<span class='text-left text-black-lp-300 flex justify-center'>${item.description}</span>`
    },
    {
      name: "Berlaku untuk",
      styleHead: "w-1/5 text-left whitespace-nowrap",
      render: (item: BalanceMinusPenaltyDetail) =>
        `<span class='text-left text-black-lp-300 flex justify-center'>${item.appliedTo}</span>`
    },
    {
      name: "Tipe Partner",
      styleHead: "w-1/5 text-left whitespace-nowrap",
      render: (item: BalanceMinusPenaltyDetail) =>
        `<span class='text-left text-black-lp-300 flex justify-center'>${item.partnerType}</span>`
    },
    {
      name: "Status",
      styleHead: "w-2/20 text-left text-black-lp-300 whitespace-nowrap",
      render: (item: BalanceMinusPenaltyDetail) =>
        ChipsStyles({ status: item.status })
    }
  ];

  goToDetail(item: BalanceMinusPenaltyDetail) {
    this.$router.push(`/finance/balance-minus-penalty/${item.id}`);
  }
}
</script>
