<template>
  <div
    class="bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative"
  >
    <Header class="items-center">
      <div
        class="font-semibold self-center mr-10 text-20px whitespace-no-wrap text-black-lp-200 capitalize"
      >
        {{ getTitle }}
      </div>
    </Header>
    <div class="flex flex-row justify-between items-center">
      <div class="flex z-20 w-3/5 gap-x-3 pt-8 pb-4">
        <Search
          class="w-full self-center"
          :onInput="onSearch"
          :onClear="() => onSearch('')"
          :value="bannerApiList.request.search"
          placeholder="Cari nama Banner"
          :minChar="1"
          :timeout="1000"
        />
        <Select
          :dataSelect="statusData"
          :onOpenSelect="() => onOpenStatus(true)"
          :onCloseSelect="() => onOpenStatus(false)"
          :onChooseSelect="onSelectStatus"
          :value="bannerApiList.request.status"
          :isOpenMenu="statusSelect"
          class="w-full"
        />
      </div>
      <lp-button
        v-show="isCreateAble"
        class="pt-6"
        @click="goToButtonCreate"
        title="Buat Banner"
        textColor="white"
      />
    </div>
    <div class="relative flex justify-center overflow-auto h-screen">
      <div class="overflow-auto">
        <TableV2
          class="my-2"
          :borderTop="false"
          :isEmpty="isEmpty"
          :isFilter="isFilter"
          :columns="columns"
          :data="bannerApiList.response.data"
          :errorCause="apiListData.errorType"
          :onTryAgain="fetchData"
          :loading="apiListData.loading"
          v-model:pagination="bannerApiList.response.pagination"
          @request="fetchData"
          :isDetailAble="isDetailAble"
          @click="goToDetail"
          paginationStyle="v3"
          isPinnedScrollBottom
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue } from "vue-class-component";
import { CMSBannerController } from "@/app/ui/controllers/CMSBannerController";
import {
  BannerApiList,
  BannerConfigData,
  RequestBannerListApi
} from "@/domain/entities/BannerConfig";
import { ChipsStyles } from "@/app/ui/components/chips-v2/modules";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { CMS_BANNER } from "@/app/infrastructures/misc/RolePermission";
import { ApiStateData } from "@/domain/entities/Api";

export default class CMSBanner extends Vue {
  get isCreateAble() {
    return checkRolePermission(CMS_BANNER.CREATE);
  }
  get isDetailAble() {
    return checkRolePermission(CMS_BANNER.DETAIL);
  }

  mounted() {
    this.fetchData();
  }
  get getTitle() {
    return this.$route.meta.title;
  }

  apiListData = new ApiStateData();
  bannerApiList = new BannerApiList();

  firstPagination() {
    this.bannerApiList.response.pagination.page = 1;
  }
  async fetchData() {
    try {
      this.apiListData.loading = true;
      this.bannerApiList.response = await CMSBannerController.getBannerList(
        new RequestBannerListApi({
          page: this.bannerApiList.response.pagination.page,
          limit: this.bannerApiList.response.pagination.limit,
          search: this.bannerApiList.request.search,
          status: this.bannerApiList.request.status
        })
      );
      this.apiListData.errorType = "";
    } catch (error) {
      this.apiListData.errorType = parsingErrorResponse(error).type;
    } finally {
      this.apiListData.loading = false;
    }
  }
  get isEmpty() {
    return (
      !this.bannerApiList.response.data.length && !this.apiListData.loading
    );
  }
  get isFilter() {
    return (
      !!this.bannerApiList.request.search && !!this.bannerApiList.request.status
    );
  }

  columns = [
    {
      name: "ID",
      styleHead: "w-1/20 text-left",
      render: (item: BannerConfigData) => {
        return `<div class="text-black-lp-300">${item.id}</div>`;
      }
    },
    {
      name: "Nama Banner",
      styleHead: "w-1/4 text-left",
      render: (item: BannerConfigData) => {
        return `<div class="text-black-lp-300">${item.name}</div>`;
      }
    },
    {
      name: "Tanggal Mulai",
      styleHead: "w-1/5 text-left",
      render: (item: BannerConfigData) => {
        return `<div class='text-black-lp-300  flex flex-row'>
                ${item.formatStartDate}
                </div>`;
      }
    },
    {
      name: "Tanggal Berakhir",
      styleHead: "w-1/5 text-left",
      render: (item: BannerConfigData) => {
        return `<div class='text-black-lp-300  flex flex-row'>
                ${item.formatEndDate}
                </div>`;
      }
    },
    {
      name: "Priority",
      styleHead: "w-3/20 text-left",
      render: (item: BannerConfigData) => {
        return `<div class="text-black-lp-300">${item.priority}</div>`;
      }
    },
    {
      name: "Status",
      styleHead: "w-2/20 text-left",
      render: (item: BannerConfigData) => ChipsStyles({ status: item.status })
    }
  ];

  // filter search
  onSearch(value: string) {
    if (!value.length || value.length >= 3) {
      this.bannerApiList.request.search = value;
      this.firstPagination();
      this.fetchData();
    }
  }
  // status
  statusData = [
    { name: "Pilih Status", value: "" },
    { name: "Active", value: "active" },
    { name: "Inactive", value: "inactive" },
    { name: "Waiting", value: "waiting" }
  ];
  statusSelect = false;
  onOpenStatus(value: boolean) {
    this.statusSelect = value;
  }
  onSelectStatus(_: string, value: string) {
    this.bannerApiList.request.status = value;
    this.onOpenStatus(false);
    this.firstPagination();
    this.fetchData();
  }

  //button create
  goToButtonCreate() {
    this.$router.push("/cms-banner/create");
  }

  goToDetail(item: BannerConfigData) {
    this.$router.push(`/cms-banner/${item.id}`);
  }
}
</script>

<style></style>
