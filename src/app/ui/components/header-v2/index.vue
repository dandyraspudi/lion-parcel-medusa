<template>
  <div>
    <div
      class="py-6 flex flex-row justify-between items-center border-b border-gray-lp-900"
    >
      <div class="flex flex-row text-12px xxl:text-14px items-center">
        <div
          class="font-semibold text-20px mr-4 whitespace-no-wrap text-black-lp-200 capitalize"
        >
          {{ currentRoutes.toLowerCase().includes('tarif') ? $t('shipmentRates.titleRouteName') : currentRoutes }}
        </div>
      </div>
      <div class="inline-flex" v-if="!isSenderAccount && isPosAccount">
        <LpButton
          @click="onButtonRight"
          outline
          :title="labelButtonRight"
          textColor="red-lp-100"
          iconV2
          icon="file-download"
          iconColor="red-lp-100"
        />
      </div>
    </div>
    <div v-show="isFilterShow">
      <div class="flex flex-col mt-6 mb-2 transition duration-1000 ease-linear">
        <slot v-if="hasSlotData" />
        <template v-else>
          <div class="flex flex-row justify-between">
            <div
              :class="`${isFilterAble ? 'w-1/2' : 'w-3/5'} flex flex-col mr-6`"
              v-if="!isSenderAccount"
            >
              <div class="text-black-lp-300 font-semibold text-12px xxl:text-14px mb-2">
                {{ $t("shipmentRates.titleAddressOriginDestination") }}
              </div>
              <div class="flex flex-row">
                <SelectSearch
                  :placeholder="placeholderOrigin"
                  :value="searchValueOrigin"
                  :dataSearch="selectSearchDataOrigin"
                  :onSearch="onSelectSearchOrigin"
                  :onOpenSearch="onOpenSelectSearchOrigin"
                  :onCloseSearch="onCloseSelectSearchOrigin"
                  :onChooseSearch="onChooseSelectSearchOrigin"
                  :isOpenSearch="statusSelectSearchOrigin"
                  :notFound="selectSearchOriginNotFound"
                  :noSpaceLeft="false"
                  :noSpaceRight="true"
                  class="w-full"
                />
                <SelectSearch
                  :placeholder="placeholderDestination"
                  :value="searchValueDestination"
                  :dataSearch="selectSearchDataDestination"
                  :onSearch="onSelectSearchDestination"
                  :onOpenSearch="onOpenSelectSearchDestination"
                  :onCloseSearch="onCloseSelectSearchDestination"
                  :onChooseSearch="onChooseSelectSearchDestination"
                  :isOpenSearch="statusSelectSearchDestination"
                  :notFound="selectSearchDestinationNotFound"
                  :noSpaceLeft="true"
                  :noSpaceRight="true"
                  class="w-full"
                />
              </div>
            </div>
            <div class="flex flex-wrap md:flex-row w-full" v-else>
              <div class="flex flex-col container-origin-destination w-full md:w-auto">
                <div class="text-black-lp-300 font-semibold text-12px xxl:text-14px mb-2">
                  {{ isScreenMD ? $t("shipmentRates.titleAddressOriginDestination") : $t("shipmentRates.titleAddressOrigin") }}
                </div>
                <div class="flex flex-col md:flex-row">
                  <SelectSearch
                      :placeholder="placeholderOrigin"
                      :value="searchValueOrigin"
                      :dataSearch="selectSearchDataOrigin"
                      :onSearch="onSelectSearchOrigin"
                      :onOpenSearch="onOpenSelectSearchOrigin"
                      :onCloseSearch="onCloseSelectSearchOrigin"
                      :onChooseSearch="onChooseSelectSearchOrigin"
                      :isOpenSearch="statusSelectSearchOrigin"
                      :notFound="selectSearchOriginNotFound"
                      :noSpaceLeft="false"
                      :noSpaceRight="isScreenMD"
                      class="w-full"
                  />

                  <div class="text-black-lp-300 font-semibold text-12px mt-2 mb-2 block md:hidden">
                    {{ $t("shipmentRates.titleAddressDestination") }}
                  </div>

                  <SelectSearch
                      :placeholder="placeholderDestination"
                      :value="searchValueDestination"
                      :dataSearch="selectSearchDataDestination"
                      :onSearch="onSelectSearchDestination"
                      :onOpenSearch="onOpenSelectSearchDestination"
                      :onCloseSearch="onCloseSelectSearchDestination"
                      :onChooseSearch="onChooseSelectSearchDestination"
                      :isOpenSearch="statusSelectSearchDestination"
                      :notFound="selectSearchDestinationNotFound"
                      :noSpaceLeft="isScreenMD"
                      :noSpaceRight="isScreenMD"
                      class="w-full"
                  />
                </div>
              </div>
              <div class="flex flex-row mt-2 md:mt-0" v-if="isSenderAccount">
                <div class="flex flex-col mr-6 mt-1 md:mt-0">
                  <div class="text-black-lp-300 font-semibold text-12px xxl:text-14px mb-1">
                    Berat/Paket
                  </div>
                  <InputAdornment
                      v-model:weight="form.weight"
                      @change="onChangeWeight"
                      :isError="form.weight > 400"
                  />
                  <div v-if="form.weight > 400" class="text-red-lp-100 text-12px">
                    {{$t('shipmentRates.errorMaximalWeight')}} 400 Kg
                  </div>
                </div>
                <div class="flex flex-col" v-if="isSenderAccount">
                  <DataWrapper label="Harga Barang">
                    <lp-input
                        v-model="form.price"
                        prefix="IDR"
                        :format="formatInputPrice"
                        placeholder="e.g 20.000"
                        @update:modelValue="onChangePrice"
                    />
                  </DataWrapper>
                </div>
              </div>
              <div class="w-full mt-6 block md:hidden" v-if="isSenderAccount">
                <ButtonFill
                    title="Cek Tarif"
                    :isLoading="isLoading"
                    :onClick="onFilter"
                    class="px-8 py-1"
                    :isDisabled="isDisabled"
                />
              </div>
            </div>
            <div
              :class="`${isFilterAble ? 'w-1/4' : 'w-2/5'} flex flex-col mr-6`"
              v-if="!isSenderAccount"
            >
              <div class="text-black-lp-300 font-semibold text-12px xxl:text-14px mb-2">
                {{ $t("shipmentRates.titleShipmentType") }}
              </div>
              <Select
                :dataSelect="productData"
                :onOpenSelect="onOpenProductSelect"
                :onCloseSelect="onCloseProductSelect"
                :onChooseSelect="onSelectProduct"
                :value="valueProduct"
                :isOpenMenu="productSelect"
                class="w-full z-20"
              />
            </div>
            <div v-if="isFilterAble && !isSenderAccount" class="w-1/4 flex flex-col">
              <div class="text-black-lp-300 font-semibold text-12px xxl:text-14px mb-2">
                Client/Partner
              </div>
              <SelectSearchV2
                v-if="isFilterAble"
                :key="form.client"
                @filter="fetchClientPartner"
                @focus="onGetListPartner"
                :isLoading="isLoadingClientPartner"
                :options="clientPartnerData"
                keyName="name"
                keyValue="code"
                placeholder="Ketik atau pilih client/partner"
                v-model="form.client"
                @change="onChangeClient"
                :isDisabled="isShowListClient"
              />
            </div>
            <div class="w-2/12 mt-6 hidden md:flex" v-if="isSenderAccount">
              <ButtonFill
                title="Cek Tarif"
                :isLoading="isLoading"
                :onClick="onFilter"
                class="px-8 py-1"
                :isDisabled="isDisabled"
              />
            </div>
          </div>
          <div class="flex flex-row pt-6 gap-6 items-end" v-if="!isSenderAccount">
            <div class="w-4/12 flex flex-col">
              <div class="text-black-lp-300 font-semibold text-12px xxl:text-14px mb-2">
                {{ $t("shipmentRates.titleCommodityType") }}
              </div>
              <SelectSearchV2
                @filter="fetchCommodity"
                @focus="onGetCommodityList"
                :isLoading="loadingCommodity"
                :options="commodityList"
                keyName="commodity_name"
                keyValue="commodity_id"
                :placeholder="$t('shipmentRates.placeholderSelectCommodity')"
                v-model="form.commodity"
                maxHeight="270px"
                useInfiniteScroll
                @scrolled="fetchCommodityListInfiniteScroll"
                idInput="commodity-booking"
                autoUpDown
                @change="onChangeCommodity"
              >
              <template v-slot:custom-option="{item}">
                <div class="w-full flex flex-row justify-between items-center">
                  <div>
                  {{ item.commodity_name }}
                  </div>
                  <div class="flex flex-row ml-1">
                    <span v-if="item.isQuarantine" class="bg-yellow-lp-200 rounded text-center text-yellow-lp-100 font-medium text-xs px-1">
                      K
                    </span>
                    <span v-if="item.isDangerousGoods" class="ml-1 bg-red-lp-600 rounded text-center text-red-lp-1600 font-medium text-xs px-1">
                      DG
                    </span>
                  </div>
                </div>
              </template>
              <template v-slot:selected-info="{selected}">
                <div class="flex flex-row ml-1">
                  <span v-if="selected && selected.isQuarantine" class="bg-yellow-lp-200 rounded text-center text-yellow-lp-100 font-medium text-xs px-1">
                    K
                  </span>
                  <span v-if="selected && selected.isDangerousGoods" class="ml-1 bg-red-lp-600 rounded text-center text-red-lp-1600 font-medium text-xs px-1">
                    DG
                  </span>
                </div>
              </template>
            </SelectSearchV2>
            </div>
            <div class="w-2/12 flex flex-col">
              <div class="text-black-lp-300 font-semibold text-12px xxl:text-14px mb-2">
                {{ $t("shipmentRates.titleWeight") }}
              </div>
              <InputAdornment
                v-model:weight="form.weight"
                @change="onChangeWeight"
                :isError="form.weight > 400"
              />
            </div>
            <DataWrapper class="w-3/12" :suffix="$t('shipmentRates.titleDimensionSuffix')" :label="$t('shipmentRates.titleDimensionPackage')" asterisk>
              <InputDimension
                v-model:length="form.length"
                v-model:width="form.width"
                v-model:height="form.height"
                @change="onChangeDimension"
              />
            </DataWrapper>
            <DataWrapper class="w-3/12 -mb-1.5" :label="$t('shipmentRates.titleItemPrice')" asterisk>
              <lp-input
                v-model="form.price"
                :prefix="isInternalOutsideID && searchValueOrigin ? 'RM' : $t('shipmentRates.titlePrefixItemPrice')"
                :format="formatInputPrice"
                :placeholder="isInternalOutsideID && searchValueOrigin ? 'e.g 6.00' :$t('shipmentRates.placeholderItemPrice')"
                @update:modelValue="onChangePrice"
              />
            </DataWrapper>
            <div class="w-2/12">
              <ButtonFill
                :title="$t('shipmentRates.titleButtonCheckRates')"
                :isLoading="isLoading"
                :onClick="onFilter"
                class="px-8 py-1"
                :isDisabled="isDisabled"
              />
            </div>
          </div>
        </template>
      </div>
      <div class="flex justify-end mb-4">
        <LpButton
          v-if="isReset"
          @click="onReset"
          flat
          dense
          title="Reset Filter"
          textColor="red-lp-100"
          fontWeight="semibold"
        />
      </div>
    </div>
    <div class="flex justify-end border-t border-gray-lp-400">
      <button
        class="focus:outline-none flex flex-row items-center text-black-lp-200 text-12px px-4 py-2 mr-6 border-l border-b border-r border-gray-lp-400 rounded-b shadow"
        @click="() => setFilterShow(!isFilterShow)"
      >
        <div>{{ isFilterShow ? $t('shipmentRates.titleToggleFilterOpen') : $t('shipmentRates.titleToggleFilterClose') }} Filter</div>
        <svg
          v-if="isFilterShow"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          class="w-4 ml-2"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M11.9646 9.07133L8.5946 5.75533C8.26527 5.43133 7.7326 5.43133 7.40326 5.75533L4.0346 9.07133C3.70526 9.39466 3.70526 9.91933 4.0346 10.2433C4.3626 10.5673 4.8966 10.5673 5.2246 10.2433L7.99993 7.514L10.7733 10.2433C11.1026 10.5673 11.6353 10.5673 11.9646 10.2433C12.1286 10.082 12.2106 9.86933 12.2106 9.65733C12.2106 9.44533 12.1286 9.23266 11.9646 9.07133Z"
            fill="currentColor"
          />
        </svg>
        <svg
          v-else
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          class="w-4 ml-2"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M11.9639 5.75466C11.6359 5.43066 11.1019 5.43066 10.7739 5.75466L7.99924 8.48399L5.22591 5.75466C4.89657 5.43066 4.36391 5.43066 4.03457 5.75466C3.87057 5.91666 3.78857 6.12866 3.78857 6.34066C3.78857 6.55266 3.87057 6.76532 4.03457 6.92666L7.40457 10.2427C7.73391 10.5667 8.26657 10.5667 8.59591 10.2427L11.9646 6.92666C12.2932 6.60332 12.2932 6.07866 11.9639 5.75466Z"
            fill="currentColor"
          />
        </svg>
      </button>
    </div>
  </div>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { PropType } from "vue";
import { Options, Vue, prop } from "vue-class-component";
import SelectSearch from "@/app/ui/components/select-search-origin-destination/index.vue";
import SelectSearchV2 from "@/app/ui/components/select-search/index.vue";
import InputDimension from "@/app/ui/components/input-dimension/index.vue";
import InputAdornment from "@/app/ui/components/input-adornment/index.vue";
import debounce from "lodash/debounce";
import { ClientController } from "../../controllers/ClientController";
import { CommodityController } from "../../controllers/CommodityController";
import { SHIPMENT_CEK_TARIF } from "@/app/infrastructures/misc/RolePermission";
import { AccountController } from "../../controllers/AccountController";
import {
  checkRolePermission,
  formatInputMoney,
  formatInputNumberOnlyV2,
  IS_SENDER_ACCOUNT,
  parseInputFloatToFloat,
} from "@/app/infrastructures/misc/Utils";
import { RequestListCommodity } from "@/data/payload/api/CommodityApiRequest";
import { TariffController } from "../../controllers/TariffController";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { LocationController } from "../../controllers/LocationController";
import { Commodity } from "@/domain/entities/Commodity";

class Props {
  isLoadin = prop<boolean>({
    default: false,
    type: Boolean
  });
  isDisabled = prop<boolean>({
    default: true,
    type: Boolean
  });
  isReset = prop<boolean>({
    default: false,
    type: Boolean
  });
  labelButtonRight = prop<string>({
    default: "Download Tarif",
    type: String
  });
  // origin
  placeholderOrigin = prop<string>({
    default: "",
    type: String
  });
  searchValueOrigin = prop<string>({
    default: "",
    type: String
  });
  selectSearchDataOrigin = prop<any[]>({
    default: [],
    type: Array
  });
  onSelectSearchOrigin = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  onOpenSelectSearchOrigin = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  onCloseSelectSearchOrigin = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  onChooseSelectSearchOrigin = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  statusSelectSearchOrigin = prop<boolean>({
    default: false,
    type: Boolean
  });
  selectSearchOriginNotFound = prop<boolean>({
    default: false,
    type: Boolean
  });
  // destination
  placeholderDestination = prop<string>({
    default: "",
    type: String
  });
  searchValueDestination = prop<string>({
    default: "",
    type: String
  });
  selectSearchDataDestination = prop<any[]>({
    default: [],
    type: Array
  });
  onSelectSearchDestination = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  onOpenSelectSearchDestination = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  onCloseSelectSearchDestination = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  onChooseSelectSearchDestination = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  statusSelectSearchDestination = prop<boolean>({
    default: false,
    type: Boolean
  });
  selectSearchDestinationNotFound = prop<boolean>({
    default: false,
    type: Boolean
  });
  // product
  valueProduct = prop<string>({
    default: "",
    type: String
  });
  productSelect = prop<boolean>({
    default: false,
    type: Boolean
  });
  productData = prop<any[]>({
    default: [{ name: "", value: "" }],
    type: Array
  });
  onOpenProductSelect = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  onCloseProductSelect = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  onSelectProduct = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  // client
  clientValue = prop<string>({
    default: ""
  });
  // commodity
  valueCommodity = prop<string>({
    default: ""
  });
  // berat/paket
  weight = prop<string>({
    default: ""
  });
  // dimension
  length = prop<string>({
    default: ""
  });
  width = prop<string>({
    default: ""
  });
  height = prop<string>({
    default: ""
  });
  price = prop<string>({
    default: ""
  });
}
@Options({
  components: {
    SelectSearch,
    InputDimension,
    InputAdornment,
    SelectSearchV2,
  },
  emits: ["onButtonRight", "filter", "reset", "onToggleShowFilter"],
})
export default class Header extends Vue.with(Props) {
  isScreenMD = true;
  dataListCommodities: Commodity[] = [];

  get hasSlotData() {
    return !!this.$slots.default;
  }

  get detailDistrict() {
    return LocationController.districtDetailTariff;
  }

  get isInternal() {
    return AccountController.accountData.isInternalAccount;
  }

  get isSenderAccount() {
    return IS_SENDER_ACCOUNT;
  }

  get isPosAccount() {
    return AccountController.accountData.isPosAccount;
  }

  get isAccountCountryOutsideID() {
    return AccountController.accountData.account_type_detail.countryCode.toLowerCase() !== 'id';
  }

  // permission
  get isFilterAble() {
    return checkRolePermission(SHIPMENT_CEK_TARIF.FILTER);
  }
  get isShowListClient() {
    if (AccountController.accountData.account_type.toLowerCase() === "client") {
      this.form.client = AccountController.accountData.account_type_detail.company_name;
      return true;
    }
    return false;
  }

  mounted() {
    this.checkScreenSize()
    this.$emit("onToggleShowFilter", this.isFilterShow);
    window.addEventListener('resize', this.checkScreenSize)
  }

  checkScreenSize() {
    // Cek ukuran layar saat ini
    if (window.innerWidth >= 768) {
      // Jika layar lebih besar dari 768px (breakpoint md di Tailwind)
      this.isScreenMD = true;
    } else {
      // Jika layar lebih kecil dari 768px
      this.isScreenMD = false;
    }
  }

  // client/partner
  onChangeClient(value: any) {
    this.form.client = value;
    this.$emit("update:clientValue", value);
  }
  onGetListPartner(search: string) {
    ClientController._onGetListPartner({
      page: 1,
      limit: 10,
      search: search,
      partnerType: "client",
    });
  }

  fetchClientPartner = debounce((search: string) => {
    this.onGetListPartner(search);
  }, 250);

  get clientPartnerData() {
    return ClientController.clientPartnerData;
  }

  get isLoadingClientPartner() {
    return ClientController.isLoading;
  }

  get isInternalOutsideID() {
    return this.isInternal && this.detailDistrict.countryCode.toLowerCase() === 'my';
  }

  // commodity
  commodityValueSearch = "";
  onChangeCommodity(value: any) {
    this.form.commodity = value;
    this.$emit("update:valueCommodity", value.commodity_id);
  }
  async onGetCommodityList(search: string) {
    const commodities = await CommodityController.getCommodityList(
      new RequestListCommodity({
        search: search,
        page: 1,
        limit: 20,
        commodityStatus: "active"
      })
    );
    this.dataListCommodities = commodities.data;
  }
  fetchCommodity = debounce((search: string) => {
    this.commodityValueSearch = search;
    this.onGetCommodityList(search);
  }, 250);

  async fetchCommodityListInfiniteScroll(search = "") {
    CommodityController.commodities.pagination.page++;
    const commodities = await CommodityController.getCommodityList(
      new RequestListCommodity({
        search,
        page: CommodityController.commodities.pagination.page,
        limit: 20,
        commodityStatus: "active"
      })
    );
    this.dataListCommodities.push(...commodities.data);
  }

  get commodityList() {
    const data = this.dataListCommodities
    .filter(key => this.isAccountCountryOutsideID || (this.isInternalOutsideID && this.searchValueOrigin) ? !!key.commodity_name_en : true)
    .map((key)=> ({...key, commodity_name: this.isAccountCountryOutsideID || (this.isInternalOutsideID && this.searchValueOrigin) ? key.commodity_name_en : key.commodity_name}))
    if (this.commodityValueSearch) return data;
    else return [{ commodity_name: "All Commodity", commodity_id: "all" }, ...data];
  }

  get loadingCommodity() {
    return CommodityController.isLoading;
  }

  // current routes
  get currentRoutes() {
    return this.$route?.meta.name;
  }

  // show filter
  isFilterShow = true;
  setFilterShow(value: boolean) {
    this.isFilterShow = value;
    this.$emit("onToggleShowFilter", value);
  }

  get commodityGeneralOthersId() {
    return FlagsMedusa.config_commodity_general_others_id.getValue();
  }

  get commodityGeneralOthersName() {
    return FlagsMedusa.config_commodity_general_others_name.getValue();
  }
  // misc variable
  form = {
    client: "",
    commodity: {
      commodity_name: this.commodityGeneralOthersName,
      commodity_id: this.commodityGeneralOthersId,
    },
    weight: 1,
    length: 30,
    width: 20,
    height: 10,
    price: "",
  };

  // format input price
  formatInputPrice(value: string) {
    return formatInputMoney(formatInputNumberOnlyV2(value));
  }

  onChangePrice(value: string) {
    this.$emit("update:price", parseInputFloatToFloat(value));
  }

  // weight
  onChangeWeight(value: any) {
    this.$emit("update:weight", value);
  }

  // dimension
  onChangeDimension({ length, width, height }: any) {
    this.$emit("update:length", length);
    this.$emit("update:width", width);
    this.$emit("update:height", height);
  }

  onReset() {
    this.$emit("reset");
  }

  get isLoading() {
    return TariffController.isLoading;
  }
  onFilter() {
    this.$emit("filter");
  }

  onButtonRight() {
    this.$emit("onButtonRight");
  }
}
</script>
<style scoped>

.container-origin-destination {
  @media (min-width: 768px) {
    @apply mr-6;
  }
}

.select {
  padding: 0 5px;
}
</style>
