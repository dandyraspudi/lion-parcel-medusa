<template>
  <div
    class="
      bg-white
      flex flex-col
      text-12px
      xxl:text-14px
      overflow-hidden
      h-screen
      relative
      font-montserrat
    "
  >
    <breadcrumb />
    <Header>
      <div class="flex flex-row text-12px xxl:text-14px items-center">
        <div
          class="
            font-semibold
            text-20px
            mr-8
            whitespace-no-wrap
            text-black-lp-200
            capitalize
          "
        >
          Klaim
        </div>
      </div>
    </Header>
    <div class="flex mt-4">
      <Search
        :onInput="onSearch"
        :onClear="clearSearch"
        :value="searchValue"
        placeholder="Cari No. Resi"
      />
      <advance-filter @openFilterPopUp="openFilterPopUp" />
    </div>
    <ErrorMessage
      v-if="isError && !isLoading"
      :errorType="errorCause"
      :onTryAgain="onRequest"
    />
    <EmptyState
      data="Klaim"
      v-else-if="dataClaims.length === 0 && firstRequest && !isLoading"
    />
    <div v-else class="overflow-auto mt-4">
      <TableV2
        :loading="isLoading"
        :borderTop="false"
        :borderBottom="false"
        :columns="columns"
        :data="dataClaims"
        class="my-2"
        @click="onClickRow"
        :isDetailAble="isDetailAble"
        v-model:pagination="pagination"
        @request="onRequest"
        :onTryAgain="onRequest"
        paginationStyle="v3"
      />
    </div>
  </div>
  <Dialog title="Status Klaim" v-model="dialogDetailClaim">
    <PagePopupDetail :dataDetailClaim="dataDetailClaim" />
  </Dialog>
  <BottomSheet v-model="isSheetOpen" title="Filter" :isUsingReset="true" :isReset="isAnyFilterSelected" @onFilterReset="resetClaimFilter">
    <div>
      <div class="flex flex-col">
        <div class="font-montserrat font-semibold text-14px text-gray-lp-300">
          Status Klaim
        </div>
        <div class="flex flex-col mt-2">
          <lp-radio
              name="claimStatus"
              :options="claimStatusOptions"
              :labels="claimStatusLabels"
              v-model="claimStatus"
              customClass="py-3 border-b border-gray-lp-400 items-center"
          ></lp-radio>
        </div>
        <div class="font-montserrat font-semibold text-14px text-gray-lp-300 mt-4">
          Kategori
        </div>
        <div class="flex flex-col mt-2">
          <lp-radio
              name="claimCategory"
              :options="claimCategoryOptions"
              :labels="claimCategoryLabels"
              v-model="claimCategory"
              customClass="py-3 border-b border-gray-lp-400 items-center"
          ></lp-radio>
        </div>
        <lp-button
            text-color="white"
            title="Terapkan"
            customClass="w-full mt-4 py-3"
            @click="onSelectClaimFilter"
        />
      </div>
    </div>
  </BottomSheet>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import AdvanceFilter from "./components/advance-filter.vue";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import { IS_SENDER_ACCOUNT } from "@/app/infrastructures/misc/Constants";
import { CLAIM } from "@/app/infrastructures/misc/RolePermission";
import { ClaimController } from "@/app/ui/controllers/ClaimController";
import { ClaimData, ClaimDetailData } from "@/domain/entities/Claim";
import PagePopupDetail from "@/app/ui/views/claim/page-popup-detail/index.vue";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import BottomSheet from "@/app/ui/components/bottom-sheet/index.vue";
import LpRadio from "@/app/ui/components/lp-radio/index.vue";

@Options({
  components: {
    LpRadio,
    BottomSheet,
    AdvanceFilter,
    PagePopupDetail
  },
  computed: {
    isDetailAble() {
      return IS_SENDER_ACCOUNT ? true : checkRolePermission(CLAIM.DETAIL);
    }
  }
})
export default class Claim extends Vue {
  isSheetOpen = false;

  openFilterPopUp() {
    this.isSheetOpen = true
    this.claimStatus = ClaimController.status
    this.claimCategory = ClaimController.category
  }

  // Claim Status
  claimStatus = "";

  get claimStatusOptions() {
    return ["submitted", "approved", "rejected", "finished"]
  }

  get claimStatusLabels() {
    return ["Diajukan", "Disetujui", "Ditolak", "Selesai"]
  }

  onSelectStatus() {
    ClaimController.setStatus(this.claimStatus);
  }

  // Claim Category
  claimCategory = "";

  get claimCategoryOptions() {
    return ["lost", "damaged", "mbg"]
  }

  get claimCategoryLabels() {
    return ["Hilang", "Rusak", "Keterlambatan"]
  }

  onSelectCategory() {
    ClaimController.setCategory(this.claimCategory);
  }

  onSelectClaimFilter() {
    this.onSelectCategory()
    this.onSelectStatus()
    this.isSheetOpen = false
    ClaimController.onSelectFilterClaim()
  }

  get isAnyFilterSelected() {
    return this.claimCategory != "" || this.claimStatus != ""
  }

  resetClaimFilter() {
    this.claimCategory = ""
    this.claimStatus = ""
  }

  get searchValue() {
    return ClaimController.searchValue;
  }
  onSearch(value: string) {
    if (value.length > 3 || value.length === 0) {
      ClaimController.onSearchValue(value);
    }
  }

  beforeUnmount() {
    ClaimController.setStatus("");
    ClaimController.setCategory("");
    ClaimController.setSearch("");
  }

  clearSearch() {
    ClaimController.onClearSearch();
  }

  created() {
    let defaultQueryObject: any = "";
    if (this.$route.query?.q) {
      const urlParams = new URLSearchParams(atob(String(this.$route.query.q)));
      defaultQueryObject = Object.fromEntries(urlParams.entries());
    }
    ClaimController.initDataClaimList(defaultQueryObject);
  }

  initClaim() {
    ClaimController.initDataClaimList();
  }

  get firstRequest() {
    return ClaimController.firstRequest;
  }

  get isLoading() {
    return ClaimController.isLoading;
  }

  get isError() {
    return ClaimController.isError;
  }

  get errorCause() {
    return ClaimController.errorCause;
  }

  get dataClaims() {
    return ClaimController.claimData.data;
  }

  columns = [
    {
      name: "No. Resi",
      key: "noResi",
      styleHead: "w-56 text-left whitespace-no-wrap",
      render: (item: ClaimData) => {
        return `<span class='text-left text-red-lp-200 flex justify-center'>${item.noResi}</span>`;
      }
    },
    {
      name: "Shipment ID",
      key: "shipmentId",
      styleHead: "w-32 text-left whitespace-no-wrap",
      render: (item: ClaimData) => {
        return `<span class='text-left text-black-lp-300 flex justify-center'>${item.shipmentId}</span>`;
      }
    },
    {
      name: "Produk",
      key: "produk",
      styleHead: "w-32 text-center",
      render: (item: ClaimData) => {
        return `
        <div class="text-black-lp-200 flex text-center">
            <div class="rounded px-2 py-0 bg-gray-lp-400">
              <span class="capitalize">${item.productType}</span>
            </div>
          </div>`;
      }
    },
    {
      name: "Kategori",
      key: "category",
      styleHead: "w-32 text-left whitespace-no-wrap",
      render: (item: ClaimData) => {
        return `<span class='text-left text-black-lp-300 flex'>${item.categoryName}</span>`;
      }
    },
    {
      name: "Status Klaim",
      key: "status",
      styleHead: "w-56 text-left text-black-lp-300 whitespace-no-wrap",
      render: (item: ClaimData) => {
        return `<div class='text-left text-black-lp-300 whitespace-no-wrap text-12px xxl:text-14px rounded-full capitalize px-2 py-0 bg-gray-lp-400 font-medium'>
                  ${item.statusName}
                </div>`;
      },
      toolTip: (item: ClaimData) => {
        return `<div class='flex text-black-lp-300'>Klaim ${item.statusName}</div>`;
      }
    },
    {
      name: "Tanggal Update Status",
      key: "statusDate",
      styleHead: "w-56 text-left whitespace-no-wrap",
      render: (item: ClaimData) => {
        return `<span class='text-black-lp-300 flex justify-center'>${formatDate(
          item.statusDate
        )}</span>`;
      }
    }
  ];

  onRequest() {
    ClaimController.loadDataClaimList();
  }

  dataDetailClaim: ClaimDetailData = new ClaimDetailData();
  dialogDetailClaim = false;
  async onClickRow(item: ClaimData) {
    MainAppController.showLoading();
    try {
      this.dataDetailClaim = await ClaimController.GetDetailClaim({
        sttNo: item.noResi
      });
      this.dialogDetailClaim = true;
    } catch (err) {
      MainAppController.showErrorMessage(parsingErrorResponse(err));
      this.dataDetailClaim = new ClaimDetailData();
    } finally {
      MainAppController.closeLoading();
    }
  }

  get pagination() {
    return ClaimController.claimData.pagination;
  }
}
</script>

<style>
.is-open {
  border-top: 30px solid transparent;
}
</style>
