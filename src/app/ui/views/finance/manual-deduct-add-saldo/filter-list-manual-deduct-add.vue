<template>
  <div
    :class="
      `advanced-filter inline-block relative bottom-0 left-0 text-12px xxl:text-14px mr-2 ${openFilter &&
        'w-400px'}`
    "
    v-click-outside="
      () => {
        if (isChevron) {
          openFilter = true;
          $emit('opened', true);
          isChevron = false;
        } else if (openFilter) {
          openFilter = false;
          $emit('opened', false);
        }
      }
    "
  >
    <div
      :class="
        `bg-white ${
          openFilter && !isDisabled ? 'rounded-t' : 'rounded'
        } border border-gray-lp-400 text-black-lp-300 leading-tight px-3 py-2.5 xxl:py-2.5 pr-8 font-normal`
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
          alt="up"
          v-if="openFilter"
          src="@/app/ui/assets/svg/chevron-up.svg"
          :class="`w-4  ${sumFilter > 0 ? 'arrow-red' : ''}`"
        />
        <img
          v-else
          alt="down"
          src="@/app/ui/assets/svg/chevron-down.svg"
          :class="`w-4  ${sumFilter > 0 ? 'arrow-red' : ''}`"
          @click="
            () => {
              isChevron = true;
            }
          "
        />
      </div>
    </div>
    <div
      class="w-full absolute z-50"
      style="border-bottom: 85px solid transparent"
      v-show="openFilter && !isDisabled"
    >
      <div
        :class="
          `select bg-white border border-t-0 border-gray-lp-400 rounded-b-md px-1 ${isScroll &&
            'overflow-y-auto'} overflow-x-show`
        "
        style="max-height: 80vh"
      >
        <div v-if="sumFilter > 0" class="flex justify-end p-2">
          <div
            @click="resetFilter"
            class="cursor-pointer flex-initial items-end text-red-lp-100"
          >
            Reset
          </div>
        </div>
        <div class="px-2 py-3 border-b border-gray-lp-400">
          <DataWrapper label="Tipe Transaksi">
            <Select
              :onOpenSelect="onOpenSelectTransactionType"
              :onCloseSelect="onCloseSelectTransactionType"
              :isOpenMenu="isOpenTransactionType"
              :value="advanceFilter.type"
              :onChooseSelect="onSelectTransactionType"
              :dataSelect="transactionTypeList"
              class="w-full whitespace-no-wrap my-1.5"
            />
          </DataWrapper>
        </div>
        <div class="px-2 py-3 border-b border-gray-lp-400">
          <div
            class="font-semibold text-black-lp-300 text-12px xxl:text-14px mb-2"
          >
            Nama Partner/Client
          </div>
          <div class="flex flex-row gap-y-4 my-2 lp-radio">
            <div class="p-field-radiobutton gap-x-3 flex flex-row">
              <RadioButton
                id="type1"
                name="city-exclude"
                value="partner"
                :model-value="advanceFilter.clientPartnerType"
                @update:model-value="onChangeClientPartnerType('partner')"
                :disabled="isClientPartnerTypeDisabled"
              />
              <label for="type1" class="cursor-pointer">Partner</label>
            </div>
            <div class="p-field-radiobutton ml-2 gap-x-3 flex flex-row">
              <RadioButton
                id="type2"
                name="city-exclude"
                value="client"
                :model-value="advanceFilter.clientPartnerType"
                @update:model-value="onChangeClientPartnerType('client')"
                :disabled="isClientPartnerTypeDisabled"
              />
              <label for="type2" class="cursor-pointer">Client</label>
            </div>
          </div>
          <SelectSearch
            class="my-1"
            @filter="fetchClientPartner"
            :isLoading="loadingClientPartner"
            :options="partnerClientData"
            keyName="name"
            keyValue="id"
            placeholder="Pilih client/partner"
            v-model="advanceFilter.clientPartner"
            @change="onChange"
            :isDisabled="advanceFilter.clientPartnerType === ''"
          />
        </div>
        <div class="px-2 py-3">
          <DataWrapper label="Created By">
            <SelectSearch
              placeholder="Pilih"
              v-model="advanceFilter.createdBy"
              :options="listCreatedBy"
              @filter="fetchCreatedBy"
              keyName="createdName"
              keyValue="createdId"
              :isLoading="isLoadingCreatedBy"
              class="my-1.5"
            />
          </DataWrapper>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Options, Vue } from "vue-class-component";
import SelectSearchV2 from "@/app/ui/components/select-search/index.vue";
import Checkbox from "primevue/checkbox";
import CustomDropdown from "@/app/ui/components/custom-dropdown/index.vue";
import RadioButton from "primevue/radiobutton";
import { ClientController } from "@/app/ui/controllers/ClientController";
import debounce from "lodash/debounce";
import { ManualDeductAddSaldoController } from "@/app/ui/controllers/ManualDeductAddSaldoController";

@Options({
  emits: ["opened"],
  components: {
    SelectSearchV2,
    Checkbox,
    CustomDropdown,
    RadioButton
  },
  props: {
    isDisabled: {
      default: false,
      type: Boolean
    },
    isScroll: {
      default: true,
      type: Boolean
    }
  },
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
export default class FilterListManualDeductAdd extends Vue {
  mounted() {
    this.fetchCreatedBy("");
  }
  isChevron = false;
  props: any = this.$props;
  openFilter = false;
  fetchManualDeductAddSaldoList() {
    ManualDeductAddSaldoController.setFirstPage();
    ManualDeductAddSaldoController.getManualDeductAddSaldoList();
  }
  onChange = debounce(() => {
    this.fetchManualDeductAddSaldoList();
  }, 500);
  resetFilter = debounce(() => {
    ManualDeductAddSaldoController.setAdvanceFilterData({
      clientPartnerType: "",
      clientPartner: "",
      createdBy: "",
      type: ""
    });
  }, 0);
  get advanceFilter() {
    return ManualDeductAddSaldoController.advanceFilterData;
  }
  get sumFilter() {
    this.onChange();
    return (
      (this.advanceFilter.type ? 1 : 0) +
      (this.advanceFilter.clientPartner ? 1 : 0) +
      (this.advanceFilter.createdBy ? 1 : 0)
    );
  }

  //radio
  get isClientPartnerTypeDisabled() {
    return (
      this.advanceFilter.type === "stt_deduct_adjustment_saldo_cod" ||
      this.advanceFilter.type === "stt_add_adjustment_saldo_cod" ||
      this.advanceFilter.type === ""
    );
  }
  onChangeClientPartnerType(value: string) {
    if (value !== this.advanceFilter.clientPartnerType) {
      this.advanceFilter.clientPartner = "";
      this.fetchClientPartner("");
    }
    this.advanceFilter.clientPartnerType = value;
  }

  // client/partner
  fetchClientPartner = debounce((search: string) => {
    ClientController._onGetListPartner({
      page: 1,
      limit: 50,
      search: search,
      partnerType:
        this.advanceFilter.clientPartnerType === "partner" ? "pos" : "",
      type:
        this.advanceFilter.clientPartnerType === "partner"
          ? "partner"
          : "client",
      isParent: this.advanceFilter.clientPartnerType != "partner"
    });
  }, 250);
  get loadingClientPartner() {
    return ClientController.isLoading;
  }
  get partnerClientData() {
    return ClientController.clientPartnerData.map(e => ({
      id: e.id,
      name: `${e.name}`,
      code: e.code
    }));
  }

  // transaction type
  transactionTypeList = [
    {
      name: "Pilih",
      value: ""
    },
    {
      name: "Rekonsiliasi Pengurangan Saldo",
      value: "stt_deduct_adjustment_saldo"
    },
    {
      name: "Rekonsiliasi Penambahan Saldo",
      value: "stt_add_adjustment_saldo"
    },
    {
      name: "Rekonsiliasi Pengurangan Penghasilan COD",
      value: "stt_deduct_adjustment_saldo_cod"
    },
    {
      name: "Rekonsiliasi Penambahan Penghasilan COD",
      value: "stt_add_adjustment_saldo_cod"
    }
  ];
  isOpenTransactionType = false;
  onOpenSelectTransactionType() {
    this.isOpenTransactionType = true;
  }
  onCloseSelectTransactionType() {
    this.isOpenTransactionType = false;
  }
  transactionTypeName: any = "";
  onSelectTransactionType(key: string, value: string) {
    const theType: any = this.transactionTypeList.find(
      (item: any) => item.value === value
    );
    this.transactionTypeName = theType.name;
    this.onCloseSelectTransactionType();
    this.advanceFilter.type = value;
    if (
      value === "stt_deduct_adjustment_saldo_cod" ||
      value === "stt_add_adjustment_saldo_cod"
    ) {
      this.onChangeClientPartnerType("client");
    }
  }

  // created by
  fetchCreatedBy = debounce((search: string) => {
    return ClientController.getListOfActor(search);
  }, 250);
  get listCreatedBy() {
    return ClientController.actors;
  }
  get isLoadingCreatedBy() {
    return ClientController.isLoadingActor;
  }
}
</script>
<style scoped>
.advanced-filter ::v-deep(.select::-webkit-scrollbar) {
  background: transparent;
  width: 4px;
  left: -10px;
}
.advanced-filter ::v-deep(.select::-webkit-scrollbar-track) {
  background: transparent;
}
.advanced-filter ::v-deep(.select::-webkit-scrollbar-thumb) {
  width: 3px;
  background: #d4d5d8;
  @apply rounded-lg;
}
.advanced-filter ::v-deep(.select::-webkit-scrollbar-corner) {
  background-color: transparent;
}
.lp-radio ::v-deep(.p-radiobutton .p-radiobutton-box.p-highlight) {
  border-color: #B82025;
  background: #fff;
}
.lp-radio
  ::v-deep(.p-radiobutton
    .p-radiobutton-box:not(.p-disabled):not(.p-highlight):hover) {
  border-color: #B82025;
}
.lp-radio ::v-deep(.p-radiobutton-box.p-highlight .p-radiobutton-icon) {
  background: #B82025;
}
.lp-radio ::v-deep(.p-radiobutton .p-radiobutton-box:not(.p-disabled).p-focus) {
  box-shadow: 0 0 0 0.2rem rgba(0, 0, 0, 0);
}
</style>
