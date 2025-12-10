<template>
  <div
    class="bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative w-full"
  >
    <div
      v-show="isAdvancedFilterOpened"
      class="fixed right-0 h-full z-20"
      :style="
        `background-color:rgba(0,0,0,0.3); top: 9rem; width: calc(100% - ${
          isAdvancedFilterOpened && isCollapseSidebar ? `60px` : `264px`
        });`
      "
    ></div>
    <Header class="items-center">
      <div class="flex gap-x-4">
        <div
          class="font-semibold text-20px whitespace-nowrap text-black-lp-200 capitalize"
        >
          {{ $route?.meta.name }}
        </div>
        <Search
          :onInput="onSearch"
          :onClear="clearSearch"
          :value="searchValue"
          style="width: 260px;"
          placeholder="Cari No STT atau No Kendala"
        />
        <AdvancedFilter
          v-if="isAbleToAdvanceFilter"
          :model-value="advancedFilterData"
          isPeriode
          periodeTitle=""
          isCustomDropdown
          titleCustomDropdown="Urutkan"
          :customDropdownList="ticketSort"
          :isDisabled="false"
          @change="onChangeAdvancedFilter"
          @opened="onOpenedAdvancedFilter"
          @reset="onResetAdvancedFilter"
          :addSumFilter="addSumFilter"
        >
          <div class="px-1 pb-6 border-b border-gray-lp-400">
            <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-2">
              Kategori Kendala
            </div>
            <CustomDropdown
              v-model:isExpand="categoryOpened"
              :options="categroies"
              @select="setCategories"
              placeholder="Pilih"
              class="w-full custom-select"
              isCustomWidth
              :selectedItem="advancedFilterData.category"
            />
        </div>
        </AdvancedFilter>
      </div>
      <lp-button
        v-if="ableToCreate"
        @click="toCreate"
        title="Laporkan Kendala"
        textColor="white"
      />
    </Header>

    <!-- menu tabs -->
    <Tabs v-model:modelValue="activeMenu" @change="onChangeTabs" :data="tabs" class="mt-4">
      <ErrorMessage
        v-if="isError"
        :errorType="errorCause"
        :onTryAgain="onRequest"
        class="mt-12"
      />
      <ErrorMessage
        v-else-if="!listData.data.length && !isFirstRequest"
        errorType="notfound"
        :onTryAgain="onRequest"
        class="mt-12"
      />
      <EmptyState 
        class="mt-12"
        data="data pusat resolusi" 
        customHeaderMessage="Belum Ada Kendala yang Dilaporkan"
        customMessage="Jika Anda mengalami kendala, kami selalu siap membantu!"
        v-else-if="!listData.data.length && isFirstRequest" 
      />
      <div v-else class="space-y-6 mb-24 pr-1 overflow-auto">
        <div v-for="(item, index) in listData.data" :key="index">
          <PRCard :data="item" />
        </div>
      </div>
      <PaginationV3
        v-if="listData.data.length > 0"
        v-model:pagination="listData.pagination"
        @set-page="toPageV3"
        :renderedData="listData.data.length"
        paginationWidth="w-full"
        class="absolute bottom-0"
      />
    </Tabs>
  </div>
</template>

<script lang="ts">
import { PusatResolusiList, PusatResolusiStatus } from "@/domain/entities/PusatResolusi";
import debounce from "lodash/debounce";
import { Options, Vue } from "vue-class-component";
import { AccountController } from "../../controllers/AccountController";
import { PusatResolusiController } from "../../controllers/PusatResolusiController";
import PRCard from "./components/card.vue";
import PaginationV3 from "@/app/ui/components/pagination-v3/index.vue";
import { checkRolePermission } from "@/app/infrastructures/misc/Utils";
import { FlagsPermissionPusatResolusi } from "@/feature-flags/flags-pusat-resolusi";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";
import { PusatResolusiListRequest, PusatResolusiStatusRequest } from "@/data/payload/api/PusatResolusiApiRequest";
import { Pagination } from "@/domain/entities/Pagination";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { NotificationController } from "../../controllers/NotificationController";
import { getNewPusatResolusi, setNewPusatResolusi } from "@/app/infrastructures/misc/Cookies";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";

@Options({
  components: {
    PRCard,
    PaginationV3
  }
})
export default class PusatResolusiDataList extends Vue {
  created() {
    NotificationController.setIsOpen(true);
    this.assignIsNewPusatResolusi();
  }
  // permission
  get ableToCreate() {
    return FlagsPermissionPusatResolusi.permission_pusat_resolusi_v1_create.isEnabled();
  }

  get dataProfile() {
    return AccountController.accountData;
  }

  assignIsNewPusatResolusi() {
    let newData = [];
    if(getNewPusatResolusi()) {
      if(!JSON.parse(getNewPusatResolusi()).includes(this.dataProfile.account_id)) {
        newData = JSON.parse(getNewPusatResolusi());
        newData.push(this.dataProfile.account_id);
        setNewPusatResolusi(JSON.stringify((newData)))
      }
    } else {
      setNewPusatResolusi(JSON.stringify(([this.dataProfile.account_id])))
    }
  }


  mounted() {
    this.getTabs();
    this.getCategories();
    this.getPusatResolusi();
  }

  activeMenu = "in_handling";
  tabs: any[] = [];

  async getTabs() {
    const getData = await PusatResolusiController.getPusatResolusiStatus(new PusatResolusiStatusRequest({
      search: this.searchValue,
      createdDateStart: this.advancedFilterData.periodeStart,
      createdDateEnd: this.advancedFilterData.periodeEnd,
      category: this.advancedFilterData.category.value
    }));
    this.tabs = getData.data.map((item: PusatResolusiStatus) => {
      return {
        value: item.status,
        title: `${this.tabMap(item.status)} (${item.total})`
      }
    })
  }

  tabMap(value: string) {
    const tabData: any = {
      "in_handling": "Dalam Penanganan",
      "need_reply": "Butuh Balasan Anda",
      "done": "Selesai",
      "all": "Semua"
    }

    return tabData[value];
  }

  categroies: any[] = [];
  async getCategories() {
    const getData = await PusatResolusiController.getCategories();
    const allCategories = [{
      value: "",
      name: "Semua"
    }]
    this.categroies = allCategories.concat(getData.data);
  }
  categoryOpened = false;
  setCategories(item: any) {
    this.advancedFilterData.category = item;
    this.categoryOpened = item.name;
    this.listData.pagination.page = 1;
    this.setFirstRequest(false);
    this.getPusatResolusi();
    this.getTabs();
    this.addSumFilter = 1;
  }

  addSumFilter = 0;
  
  isAbleToAdvanceFilter() {
    return true;
  }
  isAdvancedFilterOpened = false;

  onChangeAdvancedFilter = debounce((event) => {
    this.advancedFilterData.periodeStart = event.periodeStart ? new Date(event.periodeStart).toLocaleDateString("fr-CA") : "";
    this.advancedFilterData.periodeEnd = event.periodeEnd ? new Date(event.periodeEnd).toLocaleDateString("fr-CA") : "";
    this.advancedFilterData.sort = event.customDropdown.value;
    this.listData.pagination.page = 1;
    this.setFirstRequest(false);
    this.getPusatResolusi();
    this.getTabs();
  }, 500);
  onOpenedAdvancedFilter(event: any) {
    this.isAdvancedFilterOpened = event;
  }
  onResetAdvancedFilter = debounce(() => {
    this.advancedFilterData = {
      periodeStart: "",
      periodeEnd: "",
      sort: "desc",
      category: {
        value: "",
        name: ""
      }
    }
    this.listData.pagination.page = 1;
    this.setFirstRequest(false);
    this.addSumFilter = 0;
    this.getPusatResolusi();
    this.getTabs();
  }, 500);
  advancedFilterData = {
    periodeStart: "",
    periodeEnd: "",
    sort: "desc",
    category: {
      value: "",
      name: ""
    }
  }
  get isCollapseSidebar() {
    return AccountController.isCollapseSidebar;
  }

  get ticketSort() {
    return [
      { name: "Terbaru", value: "desc" },
      { name: "Terlama", value: "asc" }
    ];
  }

  toCreate() {
    dataLayer("laporkan_kendala_pusat_resolusi_clicked", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
    this.$router.push("/pusat-resolusi/create");
  }

  onChangeTabs(value: string) {
    const tab: any = {
        "in_handling": "dalam_penanganan_submenu",
        "need_reply": "butuh_balasan_anda_submenu",
        "done": "selesai_submenu",
        "all": "semua_submenu"
    }
    this.listData.pagination.page = 1;
    this.setFirstRequest(true);
    this.getPusatResolusi();
    GTMCommonEvent(tab[value])
  }

  searchValue = "";
  onSearch(value: string) {
    this.searchValue = value;
    this.listData.pagination.page = 1;
    this.setFirstRequest(false);
    this.getPusatResolusi();
    this.getTabs();
  }

  clearSearch() {
    this.searchValue = "";
    this.listData.pagination.page = 1;
    this.setFirstRequest(false);
    this.getPusatResolusi();
    this.getTabs();
  }

  listData = new PusatResolusiList(new Pagination(1, 20, 0), []);
  isFirstRequest = true;
  isLoading = false;
  isError = false;
  errorCause = "";
  async getPusatResolusi() {
    MainAppController.showLoading();
    this.isError = false;
    this.errorCause = "";
    try {
      this.listData = await PusatResolusiController.getPusatResolusiList(
        new PusatResolusiListRequest({
          page: this.listData.pagination.page,
          limit: this.listData.pagination.limit,
          search: this.searchValue,
          createdDateStart: this.advancedFilterData.periodeStart,
          createdDateEnd: this.advancedFilterData.periodeEnd,
          sort: this.advancedFilterData.sort,
          status: this.activeMenu,
          category: this.advancedFilterData.category.value
        })
      );
    } catch (err) {
      this.isError = true;
      this.errorCause = parsingErrorResponse(err).type;
    } finally {
      MainAppController.closeLoading();
    }
  }

  onRequest() {
    this.getPusatResolusi();
    this.getTabs();
  }

  setFirstRequest(status: boolean) {
    this.isFirstRequest = status;
  }

  toPageV3(value: number) {
    if (value === this.listData.pagination.page) {
      return;
    }
    this.listData.pagination.page = value;
    this.getPusatResolusi();
  }
  
}
</script>
