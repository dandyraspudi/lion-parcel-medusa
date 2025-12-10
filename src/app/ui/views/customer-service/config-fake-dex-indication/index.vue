<template>
  <div
    class="bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative font-montserrat"
  >
    <Header class="items-center">
      <div
        class="font-semibold self-center mr-10 text-20px whitespace-no-wrap text-black-lp-200 capitalize"
      >
        {{ title }}
      </div>
    </Header>
    <div class="flex flex-row justify-between items-center pt-8 pb-4">
      <div class="w-1/6 whitespace-nowrap">
        <CustomDropdown
          v-model:selectedItem="params.status"
          :options="statusData"
          placeholder="Status"
          @select="onSelectStatus"
        />
      </div>
    </div>
    <div class="overflow-auto h-full">
      <TableV2
        :loading="listData.loading"
        :borderTop="false"
        :borderBottom="false"
        :columns="columns"
        :data="listData.data"
        :isEmpty="!listData.data.length && !params.status.value"
        emptyHeaderMessage="Tidak Ada Konfigurasi Automasi Indikasi DEX Palsu"
        emptyMessage="Mulai buat Konfigurasi Automasi Indikasi DEX Palsu dan cek daftarnya disini"
        class="my-2"
        @click="onClickRow"
        :isDetailAble="isDetailAble"
        v-model:pagination="listData.pagination"
        @request="fetchList"
        :onTryAgain="fetchList"
        paginationStyle="v3"
      />
    </div>
  </div>
</template>

<script lang="ts">
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import statusListData from "@/app/infrastructures/misc/common-library/StatusListData";
import { Vue } from "vue-class-component";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { ConfigFakeDexIndicationController } from "@/app/ui/controllers/ConfigFakeDexIndicationController";
import { ApiRequestList, OptionsClass } from "@/domain/entities/MainApp";
import { ConfigFakeDexIndicationDetail } from "@/domain/entities/ConfigFakeDexIndication";
import { ChipsStyles } from "@/app/ui/components/chips-v2/modules";
import { FlagsPermissionConfigFakeDexIndication } from "@/feature-flags/flags-permission-config-fake-dex-indication";

export default class List extends Vue {
  mounted() {
    this.fetchList();
  }
  get title(): string {
    return (this.$route as any)?.meta?.title;
  }

  params = {
    status: new OptionsClass()
  };

  get statusData(): OptionsClass[] {
    return statusListData(["active", "inactive"]);
  }
  onSelectStatus(): void {
    this.listData.pagination.page = 1;
    this.fetchList();
  }

  listData: ResponsePayloadV2 = new ResponsePayloadV2();
  async fetchList() {
    this.listData.loading = true;
    try {
      this.listData = await ConfigFakeDexIndicationController.getList(
        new ApiRequestList({
          page: this.listData.pagination.page,
          limit: this.listData.pagination.limit,
          status: this.params.status.value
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
      styleHead: "w-3/20 text-left",
      render: (item: ConfigFakeDexIndicationDetail) =>
        `<span class='text-left text-black-lp-300 flex'>${item.dfdcId}</span>`
    },
    {
      name: "Nama Konfigurasi",
      styleHead: "w-3/20 text-left",
      render: (item: ConfigFakeDexIndicationDetail) =>
        `<span class='text-left text-black-lp-300 flex'>${item.dfdcName}</span>`
    },
    {
      name: "Deskripsi Konfigurasi",
      styleHead: "w-1/5 text-left",
      render: (item: ConfigFakeDexIndicationDetail) =>
        `<span class='text-left text-black-lp-300 flex'>${item.dfdcDescription}</span>`
    },
    {
      name: "Tanggal Dibuat",
      styleHead: "w-1/5 text-left",
      render: (item: ConfigFakeDexIndicationDetail) =>
        `<span class='text-black-lp-300 flex'>${formatDate(
          item.dfdcCreatedAt
        )}</span>
        <div class="capitalize text-gray-lp-500">${item.dfdcCreatedBy}</div>`
    },
    {
      name: "Tanggal Diperbarui",
      styleHead: "w-1/5 text-left",
      render: (item: ConfigFakeDexIndicationDetail) =>
        `<span class='text-black-lp-300 flex'>${formatDate(
          item.dfdcUpdatedAt
        )}</span>
        <div class="capitalize text-gray-lp-500">${item.dfdcUpdatedBy}</div>`
    },
    {
      name: "Status",
      styleHead: "w-2/20 text-left text-black-lp-300",
      render: (item: ConfigFakeDexIndicationDetail) =>
        ChipsStyles({ status: item.dfdcStatus })
    }
  ];

  onClickRow(item: ConfigFakeDexIndicationDetail) {
    this.$router.push(`${this.$route.path}/${item.dfdcId}`);
  }

  get isDetailAble() {
    return FlagsPermissionConfigFakeDexIndication.permission_config_fake_dex_indication_enable.isEnabled();
  }
}
</script>
