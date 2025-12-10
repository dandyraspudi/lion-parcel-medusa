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

      <!-- tipe  akun -->
      <div class="px-1 py-4 border-b border-gray-lp-400">
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-4"
        >
          Tipe Akun
        </div>
        <Select
          class="w-full"
          :dataSelect="typeData"
          :onOpenSelect="onOpenTypeSelect"
          :onCloseSelect="onCloseTypeSelect"
          :onChooseSelect="onSelectType"
          :value="typeValue"
          :isOpenMenu="typeSelect"
        />
      </div>

      <!-- reference -->
      <div
        v-if="!typeValue.match(/^internal$|^customer-service$/)"
        class="px-1 py-4 border-b border-gray-lp-400"
      >
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-4"
        >
          Reference
        </div>
        <SelectSearch
          @filter="fetchListReference"
          @focus="focusListReference"
          :isLoading="loadingReference"
          :options="referenceDataList"
          keyName="name"
          keyValue="value"
          placeholder="Pilih reference"
          :model-value="referenceModelValue"
          @update:model-value="onSelectReference"
        />
      </div>

      <!-- Hub -->
      <div
        v-if="showHub"
        class="px-1 py-4 border-b border-gray-lp-400"
      >
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-4"
        >
          Hub
        </div>
         <SelectSearch
            :class="[{
              'disabled-hub-field': isReferenceEmptyHub
            
            }]"
            :isLoading="loadingHub"
            :options="listHubDataList"
            keyName="name"
            keyValue="value"
            placeholder="Pilih hub"
            :model-value="hubName"
            useInfiniteScroll
            @update:model-value="onSelectHub"
            :is-disabled="typeValue === '' || isReferenceEmptyHub"
            @scrolled="fetchListHubInfiniteScroll"
          />
      </div>

      <!-- Divisi -->
      <div
        v-if="roleAccount === 'internal' && (typeValue === 'internal' || typeValue === '')"
        class="px-1 py-4 border-b border-gray-lp-400"
      >
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-4"
        >
          Divisi
        </div>
         <SelectSearch
            @filter="fetchListDivision"
            @focus="focusListDivision"
            :isLoading="loadingDivision"
            :options="divisionDataList"
            keyName="name"
            keyValue="value"
            placeholder="Pilih divisi"
            :model-value="divisionName"
            @update:model-value="onSelectDivision"
          />
      </div>

      <!-- status -->
      <div class="px-1 py-4 border-b border-gray-lp-400">
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-4"
        >
          Status
        </div>
        <Select
          class="w-full"
          :dataSelect="statusData"
          :onOpenSelect="onOpenStatusSelect"
          :onCloseSelect="onCloseStatusSelect"
          :onChooseSelect="onSelectStatus"
          :value="status"
          :isOpenMenu="statusSelect"
        />
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import debounce from "lodash/debounce";
import { UserController } from "@/app/ui/controllers/UserController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { OptionsClass } from '@/domain/entities/MainApp';
import { RequestHubList, Hub } from '@/domain/entities/Hub';
import { HubController } from '@/app/ui/controllers/HubController';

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
export default class AdvanceFilterUserManagement extends Vue.with(Prop) {
  isChevron = false;
  openFilter = false;
  divisionName: any = "";
  loadingDivision = false;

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
    this.typeValue = "";
    this.referenceModelValue = "";
    this.statusName = "";
    this.hubName = new OptionsClass();
    UserController.resetFilter();
  }

  get sumFilter() {
    return (
      (this.typeValue !== "" ? 1 : 0) +
      (this.referenceModelValue !== "" ? 1 : 0) +
      (this.showHub && this.hubName.value ? 1 : 0) +
      (this.statusName !== "" ? 1 : 0)
    );
  }

  // filter type akun
  typeSelect = false;
  onOpenTypeSelect() {
    this.typeSelect = true;
  }
  onCloseTypeSelect() {
    this.typeSelect = false;
  }
  typeName = "";
  typeValue = "";
  onSelectType(name: string, value: string) {
    this.onCloseTypeSelect();
    this.isReferenceEmptyHub = false;
    if (this.typeValue !== value) {
      this.referenceModelValue = "";
    }
    this.typeValue = value;
    this.typeName = name;
    UserController.selectTypeAction(value);
  }
  get typeData() {
    switch (this.roleAccount) {
      case "internal":
        return [
          { name: "Pilih tipe akun", value: "" },
          { name: "Client Parent", value: "client_parent" },
          { name: "Client Branch", value: "client_branch" },
          { name: "Vendor", value: "vendor" },
          { name: "Console", value: "console" },
          { name: "Sub-Console", value: "sub-console" },
          { name: "POS", value: "pos" },
          { name: "Customer Service", value: "customer-service" }
        ];
      case "console":
        return [
          { name: "Pilih tipe akun", value: "" },
          { name: "Console", value: "console" }
        ];
      case "sub-console":
        return [
          { name: "Pilih tipe akun", value: "" },
          { name: "Sub-Console", value: "sub-console" }
        ];
      case "pos":
        return [
          { name: "Pilih tipe akun", value: "" },
          { name: "POS", value: "pos" }
        ];
      case "client":
        if (this.isClientParent) {
          return [
            { name: "Pilih tipe akun", value: "" },
            { name: "Client Parent", value: "client_parent" },
            { name: "Client Branch", value: "client_branch" }
          ];
        }
        return [
          { name: "Pilih tipe akun", value: "" },
          { name: "Client Branch", value: "client_branch" }
        ];
      default:
        return [{ name: "Pilih tipe akun", value: "" }];
    }
  }

  // filter status
  statusSelect = false;
  statusData = [
    { name: "Pilih status", value: "" },
    { name: "Active", value: "active" },
    { name: "Inactive", value: "inactive" }
  ];
  onOpenStatusSelect() {
    this.statusSelect = true;
  }
  onCloseStatusSelect() {
    this.statusSelect = false;
  }
  statusName = "";
  get status() {
    return UserController.status;
  }
  onSelectStatus(name: string, value: string) {
    this.statusName = value;
    const hubId = Number(this.hubName.value);
    UserController.selectStatusAction({value: value, hubId: hubId});
    this.onCloseStatusSelect();
  }

  // filter reference
  loadingReference = false;
  referenceModelValue: any = "";
  focusListReference() {
    this.loadingReference = true;
    this.fetchListReference("");
  }
  fetchListReference = debounce(async (search: string) => {
    this.loadingReference = true;
    await UserController.getReference(search);
    this.loadingReference = false;
  }, 250);
  get referenceDataList() {
    return UserController.referenceDataList;
  }
  
  get showHub() {
    return this.typeValue.match(/^console$/);
  }
  isReferenceEmptyHub = false;
  
  async onSelectReference(value: any) {
    this.isReferenceEmptyHub = false;
    if (value) {
      this.referenceModelValue = value;
      await this.fetchListHub();
      await this.$nextTick();
      this.hubName = new OptionsClass(); // reset hubName
      this.handleHubBySelectReference();
      UserController.selectReferenceAction(value.value);
    } else {
      this.referenceModelValue = "";
      this.hubName = new OptionsClass(); // reset hubName
    }
  }

  handleHubBySelectReference() {
    if (this.listHubDataList.length === 1) {
      this.hubName = this.listHubDataList[0];
    }

    if (!this.listHubDataList.length) {
      this.isReferenceEmptyHub = true;
    }
  }

  // filter hub
  hubPage = 1;
  hubName: OptionsClass = new OptionsClass();
  loadingHub = false;
  listHub: Hub[] = [];
  get listHubDataList() {
    return [
      ...this.listHub.map(hub => new OptionsClass({
        name: hub.hubName,
        value: hub.hubId.toString()
      }))
    ]
  }

  async fetchListHub() {
  if (!this.typeName.match(/^Console$/)) return;
  try {
    this.hubPage = 1;
    this.loadingHub = true;
    const hubList = await HubController.getHubList(new RequestHubList({
      page: this.hubPage,
      partnerId: this.referenceModelValue.value,
      city: this.referenceModelValue.partnerCityCode,
      status: 'active'
    }));

    this.listHub = hubList.data;

    if (this.hubName?.value) {
      const hubId = Number(this.hubName.value);
      const referenceId = this.referenceModelValue.value;

      UserController.selectHubAction({
        type: this.typeValue,
        hub: hubId,
        reference: referenceId
      });
    }
  } catch(err) {
    this.listHub = [];
  } finally {
    this.loadingHub = false;
  }
}


  async fetchListHubInfiniteScroll() {
    this.hubPage++
    try {
      this.loadingHub = true;
      const hubList = await HubController.getHubList(new RequestHubList({
        page: this.hubPage,
        partnerId: this.referenceModelValue.value,
        city: this.referenceModelValue.partnerCityCode,
        status: 'active'
      }))

      this.listHub.push(...hubList.data);
    } catch(err) {
      this.listHub = [];
    } finally {
      this.loadingHub = false;
    }
  }

  onSelectHub(value: OptionsClass) {
    if (!value) return this.hubName = new OptionsClass();
    this.hubName = value;
    const hubId = Number(value.value);
    const referenceId = this.referenceModelValue.value;
    UserController.selectHubAction({ 
      type: this.typeValue, 
      hub: hubId, 
      reference: referenceId 
    });
  }

  // Field Division
  focusListDivision() {
    this.loadingDivision = true;
    this.fetchListDivision("");
  }
  fetchListDivision = debounce(async (search: string) => {
    this.loadingDivision = true;
    await UserController.getDivision(search);
    this.loadingDivision = false;
  }, 250);
  
    get divisionDataList() {
    return UserController.divisionDataList.map(item => ({
      name: item.divisionName,
      value: item.divisionId
    }));
  }
  onSelectDivision(value: any) {
    if (value) {
      this.divisionName = value;
      const referenceId = this.referenceModelValue.value;
      UserController.selectDivisionAction({ 
      value: value.value,
      reference: referenceId
    });
    }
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
