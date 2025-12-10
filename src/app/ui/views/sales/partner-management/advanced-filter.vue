<template>
  <div
    :class="
      `advanced-filter inline-block relative bottom-0 left-0 text-12px xxl:text-14px mr-2 ${openFilter &&
        'w-300px'}`
    "
    v-click-outside="
      () => {
        if (isChevron) {
          openFilter = true;
          isChevron = false;
        } else if (openFilter) {
          openFilter = false;
        }
      }
    "
  >
    <div
      :class="
        `bg-white ${
          openFilter && !isDisabled ? 'rounded-t' : 'rounded'
        } border text-black-lp-300 leading-tight px-3 py-2.5 xxl:py-2.5 pr-8 font-normal`
      "
      style="cursor:pointer"
      @click="
        () => {
          openFilter = !openFilter;
        }
      "
    >
      <div class="flex flex-row">
        <span :class="isDisabled && 'opacity-50'">
          Filter
          <span class="text-red-lp-100"
            >{{ sumFilter !== 0 ? `(${sumFilter})` : "" }}
          </span>
        </span>
      </div>
      <div
        class="absolute inset-y-0 right-0 flex items-center px-2"
        style="cursor: pointer"
      >
        <img
          v-if="openFilter"
          src="@/app/ui/assets/svg/chevron-up.svg"
          :class="`w-4  ${sumFilter > 0 ? 'arrow-red' : ''}`"
          alt="up"
        />
        <img
          v-else
          src="@/app/ui/assets/svg/chevron-down.svg"
          :class="`w-4  ${sumFilter > 0 ? 'arrow-red' : ''}`"
          @click="
            () => {
              isChevron = true;
            }
          "
          alt="down"
        />
      </div>
    </div>
    <div
      :class="
        `select w-full bg-white absolute border border-t-0 border-gray-lp-400 rounded-b-md px-4 z-50 overflow-x-show`
      "
      style="max-height:80vh"
      v-show="openFilter && !isDisabled"
    >
      <div v-show="sumFilter > 0" @click="resetFilter" class="relative cursor-pointer w-full mb-4">
        <span class=" text-red-lp-100 absolute top-0 right-0 mt-2 mr-2"
          >Reset</span
        >
      </div>
      <div class="px-1 py-3 border-b border-gray-lp-400" v-if="!isHubList">
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-2"
        >
          Status Kontrak
        </div>
        <Select
          class="w-full"
          :dataSelect="statusContract"
          :onOpenSelect="() => (openStatusContract = true)"
          :onCloseSelect="() => (openStatusContract = false)"
          :onChooseSelect="
            (name, val) => {
              filterData.statusContract = val;
              openStatusContract = false;
              onChange();
            }
          "
          :value="filterData.statusContract"
          :isOpenMenu="openStatusContract"
        />
      </div>
      <div class="px-1 py-3 border-b border-gray-lp-400" v-if="!isHubList">
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-2"
        >
          Status Partner
        </div>
        <Select
          class="w-full"
          :dataSelect="statusPartner"
          :onOpenSelect="() => (openStatusPartner = true)"
          :onCloseSelect="() => (openStatusPartner = false)"
          :onChooseSelect="
            (name, val) => {
              filterData.statusPartner = val;
              openStatusPartner = false;
              onChange();
            }
          "
          :value="filterData.statusPartner"
          :isOpenMenu="openStatusPartner"
        />
      </div>
      <div
        class="px-1 py-3 border-b border-gray-lp-400"
        v-if="routerName === 'pos'"
      >
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-2"
        >
          Tipe POS
        </div>
        <Select
          class="w-full"
          :dataSelect="posType"
          :onOpenSelect="() => (openTypePos = true)"
          :onCloseSelect="() => (openTypePos = false)"
          :onChooseSelect="
            (name, val) => {
              filterData.posType = val;
              openTypePos = false;
              onChange();
            }
          "
          :value="filterData.posType"
          :isOpenMenu="openTypePos"
        />
      </div>
      <div class="px-1 py-3 border-b border-gray-lp-400" v-if="!isHubList">
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-2"
        >
          Kota Asal
        </div>
        <div class="flex flex-row space-x-2">
          <div class="w-2/5">
            <SelectSearch
              @chevron="e => (isChevron = e)"
              @filter="e => fetchOriginDestination(e, 'code')"
              @focus="() => fetchOriginDestination('', 'code')"
              :isLoading="loadingOriginDestination"
              :options="originList"
              keyName="code"
              keyValue="code"
              placeholder="Kode"
              v-model="filterData.originCity"
              @update:modelValue="onChange"
              class="mb-2"
              isShowIconEmpty
            />
          </div>
          <div class="w-full">
            <SelectSearch
              @chevron="e => (isChevron = e)"
              @filter="e => fetchOriginDestination(e, 'name')"
              @focus="() => fetchOriginDestination('', 'name')"
              :isLoading="loadingOriginDestination"
              :options="originList"
              keyName="name"
              keyValue="code"
              placeholder="Pilih kota asal"
              v-model="filterData.originCity"
              @update:modelValue="onChange"
              class="mb-2"
            />
          </div>
        </div>
      </div>
      <div class="px-1 py-3 border-b border-gray-lp-400" v-if="isHubList">
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-2"
        >
          Status
        </div>
        <Select
          class="w-full"
          :dataSelect="status"
          :onOpenSelect="() => (openStatus = true)"
          :onCloseSelect="() => (openStatus = false)"
          :onChooseSelect="
            (name, val) => {
              filterData.status = val;
              openStatus = false;
              onChange();
            }
          "
          :value="filterData.status"
          :isOpenMenu="openStatus"
        />
      </div>
      <div class="px-1 py-3 border-b border-gray-lp-400" v-if="isHubList">
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-2"
        >
          Consolidator
        </div>
        <div class="flex flex-row space-x-2">
          <div class="w-full">
            <SelectSearch
              @chevron="e => (isChevron = e)"
              @filter="e => fetchListConsolidator(e, 'name')"
              @focus="() => fetchListConsolidator('', 'name')"
              :isLoading="loadingConsolidator"
              :options="consolidatorList"
              keyName="name"
              keyValue="id"
              placeholder="Pilih consolidator"
              v-model="filterData.consolidator"
              @update:modelValue="onChange"
              class="mb-2"
            />
          </div>
        </div>
      </div>
      <div class="px-1 py-3 border-b border-gray-lp-400" v-if="isHubList">
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-2"
        >
          Kota Hub
        </div>
        <div class="flex flex-row space-x-2">
          <div class="w-full">
            <SelectSearch
              @chevron="e => (isChevron = e)"
              @filter="e => fetchOriginDestination(e, 'code')"
              @focus="() => fetchOriginDestination('', 'code')"
              :isLoading="loadingOriginDestination"
              :options="originListHub"
              keyName="name"
              keyValue="code"
              placeholder="Pilih kota hub"
              v-model="filterData.originCity"
              @update:modelValue="onChange"
              class="mb-2"
            />
          </div>
        </div>
      </div>
      <slot></slot>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import { LocationController } from "@/app/ui/controllers/LocationController";
import debounce from "lodash/debounce";
import { ConsolidatorController } from "@/app/ui/controllers/ConsolidatorController";

class Prop {
  modelValue = prop<any>({
    type: Object,
    required: true
  });
  isDisabled = prop<boolean>({
    type: Boolean,
    default: false
  });
  isHubList = prop<boolean>({
    type: Boolean,
    default: false
  });
}

@Options({
  emits: ["reset", "update:modelValue", "filter"],
  components: {},
  directives: {
    "click-outside": {
      beforeMount: function(el, binding) {
        const ourClickEventHandler = (event: any) => {
          if (!el.contains(event.target) && el !== event.target) {
            binding.value(event);
          }
        };
        el.__vueClickEventHandler__ = ourClickEventHandler;
        document.addEventListener("click", ourClickEventHandler);
      },
      unmounted: function(el) {
        document.removeEventListener("click", el.__vueClickEventHandler__);
      }
    }
  }
})
export default class AdvancedFilter extends Vue.with(Prop) {
  isChevron = false;
  openFilter = false;

  resetFilter() {
    this.filterData = {
      statusContract: "",
      statusPartner: "",
      posType: "",
      originCity: "",
      status: "",
      consolidator: ""
    };
    this.onChange();
  }

  filterData = {
    statusContract: "",
    statusPartner: "",
    posType: "",
    originCity: "",
    status: "",
    consolidator: ""
  };

  get routerName() {
    return this.$route.name;
  }

  // status contract
  openStatusContract = false;
  statusContract = [
    { name: "Pilih status", value: "" },
    { name: "Active", value: "active" },
    { name: "Waiting", value: "waiting" },
    { name: "Nearly Expired", value: "nearly-expired" },
    { name: "Expired", value: "expired" }
  ];

  // status partner
  openStatusPartner = false;
  statusPartner = [
    { name: "Pilih status", value: "" },
    { name: "Freeze", value: "banned" },
    { name: "-", value: "not-banned" }
  ];

  // status pos
  openTypePos = false;
  posType = [
    { name: "Pilih tipe", value: "" },
    { name: "POS Parent", value: "parent" },
    { name: "POS Child", value: "branch" },
    { name: "POS Dipickup", value: "pickup" }
  ];

  // status contract
  openStatus = false;
  status = [
    { name: "Pilih status", value: "" },
    { name: "Aktif", value: "active" },
    { name: "Tidak Aktif", value: "inactive" }
  ];

  get sumFilter() {
    return (
      (this.filterData.statusContract ? 1 : 0) +
      (this.filterData.statusPartner ? 1 : 0) +
      (this.filterData.posType ? 1 : 0) +
      (this.filterData.originCity ? 1 : 0) +
      (this.filterData.status ? 1 : 0) +
      (this.filterData.consolidator ? 1 : 0)
    );
  }

  onChange() {
    this.$emit("update:modelValue", this.filterData);
    this.$emit("filter");
  }

  // Origin destination
  fetchOriginDestination = debounce((search: string, type: string) => {
    const length: number = type === "code" ? 2 : 3;
    search = search.split("-")[0];
    if (!search.length) {
      this.filterData.originCity = "";
      LocationController.getCityList({
        search: "",
        status: "",
        page: 1,
        limit: 10
      });
    } else if (search.length > length) {
      LocationController.getCityList({
        search: search,
        status: "",
        page: 1,
        limit: 10
      });
    }
  }, 250);
  get loadingOriginDestination() {
    return LocationController.isLoading;
  }
  get originList() {
    return LocationController.cityData.cityData.map(city => ({
      name: city.name,
      code: city.code
    }));
  }
  get originListHub() {
    return LocationController.cityData.cityData.map(city => ({
      name: `${city.code} - ${city.name}`,
      code: city.code
    }));
  }

  // Consolidator
  fetchListConsolidator = debounce((search: string, type: string) => {
    const length: number = type === "code" ? 2 : 3;
    search = search.split("-")[0];
    if (!search.length) {
      this.filterData.consolidator = "";
      ConsolidatorController.getConsolidatorList({
        page: 1,
        limit: 10,
        search: "",
        status: "",
        cityCode: "",
        contractStatus: ""
      });
    } else if (search.length > length) {
      ConsolidatorController.getConsolidatorList({
        page: 1,
        limit: 10,
        search: search,
        status: "",
        cityCode: "",
        contractStatus: ""
      });
    }
  }, 250);
  get loadingConsolidator() {
    return ConsolidatorController.isLoading;
  }
  get consolidatorList() {
    return ConsolidatorController.consolidatorData.data.map(item => ({
      name: item.name,
      code: item.code,
      id: item.id
    }));
  }
}
</script>
