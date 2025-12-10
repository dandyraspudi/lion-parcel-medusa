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
      <!-- Partner Name -->
      <div class="px-1 py-4 border-b border-gray-lp-400">
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-4"
        >
          Nama Partner
        </div>
        <SelectSearch
          @filter="fetchPartnerList"
          @focus="fetchPartnerList"
          :isLoading="loadingPartnerList"
          :options="partnerList"
          keyName="name"
          keyValue="id"
          placeholder="Pilih nama partner"
          :model-value="filterData.partner"
          @update:model-value="onSelectPartner"
        />
      </div>

      <!-- Topup Status -->
      <div class="px-1 py-4 border-b border-gray-lp-400">
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-4"
        >
          Status
        </div>
        <Select
          class="w-full"
          :dataSelect="topUpStatusOptions"
          :onOpenSelect="() => (topUpStatusOpened = true)"
          :onCloseSelect="() => (topUpStatusOpened = false)"
          :onChooseSelect="onSelectTopUpStatus"
          :value="filterData.status"
          :isOpenMenu="topUpStatusOpened"
        />
      </div>

      <!-- Bank Name -->
      <div class="px-1 py-4 border-b border-gray-lp-400">
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-4"
        >
          Nama Bank Penerima
        </div>
        <Select
          :onOpenSelect="onOpenSelectBank"
          :onCloseSelect="onCloseSelectBank"
          :isOpenMenu="isOpenBank"
          :value="filterData.bank"
          :onChooseSelect="onSelectBank"
          :dataSelect="bankList"
          class="w-full"
        />
      </div>

      <!-- Verification topup by -->
      <div class="px-1 py-4 border-b border-gray-lp-400">
        <div
          class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-4"
        >
          Diverifikasi Oleh
        </div>
        <Select
          :onOpenSelect="onOpenSelectVerifier"
          :onCloseSelect="onCloseSelectVerifier"
          :isOpenMenu="isOpenVerifier"
          :value="filterData.verifiedBy"
          :onChooseSelect="onSelectVerifier"
          :dataSelect="verifierList"
          class="w-full"
        />
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import debounce from "lodash/debounce";
import { PartnerController } from "@/app/ui/controllers/PartnerController";
import { TopUpVerificationController } from "@/app/ui/controllers/TopUpVerificationController";

class Prop {
  modelValue = prop<any>({
    type: Object,
    required: true
  });
  isDisabled = prop<boolean>({
    type: Boolean,
    default: false
  });
}

@Options({
  emits: ["reset", "update:modelValue", "filter", "opened"],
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
export default class TopUpVerificationListFilter extends Vue.with(Prop) {
  mounted() {
    this.fetchBankList();
    this.fetchListVerifier();
  }

  isChevron = false;
  openFilter = false;

  resetFilter() {
    this.filterData = {
      partner: "",
      status: "",
      bank: "",
      verifiedBy: ""
    };
    this.onChange();
  }

  filterData = {
    partner: "",
    status: "",
    bank: "",
    verifiedBy: ""
  };

  get sumFilter() {
    return (
      (this.filterData.partner !== "" ? 1 : 0) +
      (this.filterData.status !== "" ? 1 : 0) +
      (this.filterData.bank !== "" ? 1 : 0) +
      (this.filterData.verifiedBy !== "" ? 1 : 0)
    );
  }

  onChange() {
    this.$emit("update:modelValue", this.filterData);
    this.$emit("filter");
  }

  // topup status
  topUpStatusOpened = false;
  selectedTopUpStatus = "";
  get topUpStatusOptions() {
    return [
      { name: "Pilih status", value: "" },
      { name: "Pending", value: "pending" },
      { name: "Verified", value: "verified" },
      { name: "Approved", value: "approved" },
      { name: "Verification Rejected", value: "verification_rejected" },
      { name: "Rejected", value: "rejected" }
    ];
  }
  onSelectTopUpStatus(name: string, value: string) {
    if (this.filterData.status === value) {
      this.filterData.status = "";
    } else {
      this.filterData.status = value;
    }
    this.topUpStatusOpened = false;
    this.onChange();
  }

  // partner list
  partnerList: Array<any> = [];
  loadingPartnerList = false;
  fetchPartnerList = debounce(async (search: string) => {
    this.loadingPartnerList = true;
    this.partnerList = await PartnerController.fetchListPartnerOptions({
      page: 1,
      limit: 10,
      search: search
    });
    this.loadingPartnerList = false;
  });
  onSelectPartner(items: any) {
    this.filterData.partner = items;
    this.onChange();
  }

  // bank
  bankOptions: string[] = [];
  async fetchBankList() {
    this.bankOptions = await TopUpVerificationController.getListBank();
  }
  get bankList() {
    const bankList: any[] = [
      {
        name: "Pilih bank penerima",
        value: ""
      }
    ];
    const bankListFromApi = this.bankOptions.map((item: any) => {
      return {
        name: item,
        value: item
      };
    });
    return [...bankList, ...bankListFromApi];
  }
  isOpenBank = false;
  onOpenSelectBank() {
    this.isOpenBank = true;
  }
  onCloseSelectBank() {
    this.isOpenBank = false;
  }
  onSelectBank(key: string, value: string) {
    this.onCloseSelectBank();
    this.filterData.bank = value;
    this.onChange();
  }

  // verifier
  verifierOptions: Array<any> = [];
  async fetchListVerifier() {
    this.verifierOptions = await TopUpVerificationController.getListVerifier();
  }
  get verifierList() {
    const verifierList: any[] = [
      {
        name: "Pilih nama",
        value: ""
      }
    ];
    const verifierListFromApi = this.verifierOptions.map((item: any) => {
      return {
        name: item.actorName,
        value: item.actorId
      };
    });
    return [...verifierList, ...verifierListFromApi];
  }
  isOpenVerifier = false;
  onOpenSelectVerifier() {
    this.isOpenVerifier = true;
  }
  onCloseSelectVerifier() {
    this.isOpenVerifier = false;
  }
  onSelectVerifier(key: string, value: string) {
    this.onCloseSelectVerifier();
    this.filterData.verifiedBy = value;
    this.onChange();
  }
}
</script>
