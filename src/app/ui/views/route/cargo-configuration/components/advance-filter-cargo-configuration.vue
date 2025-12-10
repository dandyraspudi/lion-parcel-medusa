<template>
  <div
    :class="
      `advanced-filter inline-block relative width-advance-filter bottom-0 left-0 text-12px xxl:text-14px mr-2 ${openFilter &&
        'w-300px'}`
    "
    v-click-outside="
      () => {
        if (isChevron) {
          openFilter = true;
          $emit('opened', true);
          isChevron = false;
        } else if (openFilter) {
          $emit('opened', false);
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
          $emit('opened', openFilter);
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
      <div
        v-if="sumFilter > 0"
        @click="resetFilter"
        class="relative cursor-pointer w-full mb-4"
      >
        <span class=" text-red-lp-100 absolute top-0 right-0 mt-2 mr-2"
          >Reset</span
        >
      </div>

      <div class="px-1 py-4 border-b border-gray-lp-400">
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-4"
        >
          Status Kargo
        </div>
        <Select
          :dataSelect="statusData"
          :onOpenSelect="onOpenStatusSelect"
          :onCloseSelect="onCloseStatusSelect"
          :onChooseSelect="onSelectStatus"
          :value="filterData.status"
          :isOpenMenu="statusSelect"
          class="whitespace-nowrap"
        />
      </div>

      <div class="px-1 py-4 border-b border-gray-lp-400">
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-4"
        >
          Transportasi
        </div>
        <CustomDropdown
          v-model:selectedItem="transportType"
          :options="transportTypeData"
          placeholder="Pilih Transportasi"
          @select="(val) => onChangePagination(1, val)"
        />
      </div>

      <div class="px-1 py-4 border-b border-gray-lp-400">
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-4"
        >
          Klien
        </div>
        <SelectSearch
          :isLoading="isLoadingClientPartner"
          :options="mappedDataClient"
          keyName="display"
          keyValue="id"
          placeholder="Nama Klien Induk"
          v-model="clientValue"
          @update:modelValue="onChangeClient"
          :server-side="false"
        />
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { OptionsClass } from "@/domain/entities/MainApp";
import { CityData } from "@/domain/entities/Location";
import { CargoConfigurationController } from "@/app/ui/controllers/CargoConfigurationController";
import { CargoConfigListRequest } from "@/data/payload/api/CargoConfigurationApiRequest";
import { parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import { ClientController } from "@/app/ui/controllers/ClientController";
import { ClientParentData } from "@/domain/entities/Client";

class Prop {
  isDisabled = prop<boolean>({
    type: Boolean,
    default: false
  });
}

@Options({
  emits: ["opened"],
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
export default class AdvanceFilterCargoConfig extends Vue.with(Prop) {
  isChevron = false;
  openFilter = false;
  get filterData() {
    return CargoConfigurationController.filterData;
  }
  get cargoConfigList() {
    return CargoConfigurationController.cargoConfigList;
  }
  mounted() {
    ClientController._onGetListParent();
  }
  async fetchListCargoConfig() {
    CargoConfigurationController.setIsLoading(true);
    CargoConfigurationController.setErrorCause("");
    const origin = this.filterData.origin as CityData;
    const destination = this.filterData.destination as CityData;
    try {
      const result = await CargoConfigurationController.GetListCargoConfig(
        new CargoConfigListRequest({
          page: this.cargoConfigList.pagination.page,
          limit: this.cargoConfigList.pagination.limit,
          originCode: origin.code,
          destinationCode: destination.code,
          status: this.filterData.status,
          transportType: this.transportType.value,
          clientParentId: this.filterData.clientId
        })
      );
      CargoConfigurationController.setCargoConfigList(result);
    } catch (err) {
      CargoConfigurationController.setErrorCause(
        parsingErrorResponse(err).type
      );
    } finally {
      CargoConfigurationController.setIsLoading(false);
    }
  }

  get roleAccount() {
    return (
      AccountController.accountData.account_type_detail.type ||
      AccountController.accountData.account_type
    );
  }
  get isClientParent() {
    return AccountController.accountData.account_type_detail.parentId === 0;
  }

  resetFilter() {
    this.transportType = new OptionsClass();
    this.filterData.status = "";
    this.clientValue = "";
    this.filterData.clientId = 0;
    this.filterData.clientName = "";
    this.cargoConfigList.pagination.page = 1;
    CargoConfigurationController.setTransportType(new OptionsClass());
    this.fetchListCargoConfig();
  }

  get sumFilter() {
    return (
      (this.transportType.value !== "" ? 1 : 0) +
      (this.filterData.status !== "" ? 1 : 0) +
      (this.clientValue !== "" ? 1 : 0)
    );
  }

  // transport type
  transportType = new OptionsClass();
  transportTypeData = [
    new OptionsClass({
      name: "Kapal",
      value: "ship"
    }),
    new OptionsClass({
      name: "Kereta",
      value: "train"
    }),
    new OptionsClass({
      name: "Pesawat",
      value: "plane"
    }),
    new OptionsClass({
      name: "Truk",
      value: "truck"
    })
  ];

  onChangePagination(newPage: number, val: any) {
    this.cargoConfigList.pagination.page = newPage;
    CargoConfigurationController.setTransportType(val);
    this.fetchListCargoConfig();
  }

  // filter status
  statusData = [
    { name: "Semua Status", value: "" },
    { name: "Active", value: "active" },
    { name: "Inactive", value: "inactive" }
  ];
  statusSelect = false;
  statusName = "";
  onOpenStatusSelect() {
    this.statusSelect = true;
  }
  onCloseStatusSelect() {
    this.statusSelect = false;
  }
  onSelectStatus(name: string, value: string) {
    this.filterData.status = value;
    this.cargoConfigList.pagination.page = 1;
    this.onCloseStatusSelect();
    this.fetchListCargoConfig();
  }

  clientValue: any = "";
  get isLoadingClientPartner() {
    return ClientController.isLoading;
  }

  get mappedDataClient() {
    return ClientController.clientParentData.map(
      (client: ClientParentData) => ({
        id: client.id,
        name: client.name,
        code: client.code,
        display: `${client.code}-${client.name?.toUpperCase()}`,
        isActive: false
      })
    );
  }

  onChangeClient(value: any) {
    this.filterData.clientId = value.id;
    this.filterData.clientName = value.display;
    this.cargoConfigList.pagination.page = 1;
    this.fetchListCargoConfig();
  }
}
</script>

<style scoped>
@media only screen and (max-width: 1024px) {
  .width-advance-filter {
    @apply w-full;
  }
}
</style>
