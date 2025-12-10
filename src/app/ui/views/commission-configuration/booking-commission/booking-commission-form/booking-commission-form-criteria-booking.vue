<template>
  <div class="space-y-6">
    <Title label="Kriteria Booking" />
    <div class="grid grid-cols-2 gap-y-4 gap-x-6 px-4">
      <template v-if="formType === 'edit'">
        <DataWrapper label="ID Config.">
          <LpInput :disabled="true" v-model="form.commissionId" />
        </DataWrapper>
        <DataWrapper label="Kode">
          <LpInput :disabled="true" v-model="form.commissionCode" />
        </DataWrapper>
      </template>
      <DataWrapper label="Sumber Booking">
        <Select
          :is-disabled="isInputDisabled"
          :onOpenSelect="onOpenSelectBookingSource"
          :onCloseSelect="onCloseSelectBookingSource"
          :isOpenMenu="isOpenSelectBookingSource"
          :value="form.commissionBookingSource"
          :onChooseSelect="onSelectBookingSource"
          :dataSelect="bookingSourceOptions"
          class="w-full mt-1.5"
        />
      </DataWrapper>
      <DataWrapper label="Komisi Untuk">
        <Select
          :is-disabled="!form.commissionBookingSource || isInputDisabled"
          :onOpenSelect="onOpenSelectCommissionFor"
          :onCloseSelect="onCloseSelectCommissionFor"
          :isOpenMenu="isOpenSelectCommissionFor"
          :value="form.commissionFor"
          :onChooseSelect="onSelectCommissionFor"
          :dataSelect="commissionForOptions"
          class="w-full mt-1.5"
        />
      </DataWrapper>
    </div>
    <div class="grid grid-cols-1 gap-x-6 px-4">
      <DataWrapper label="Shipment ID">
        <ComponentSelectShipmentId
          v-if="isShipmentIdMandatory"
          :disabled="isInputDisabled"
          class="mt-1.5"
          v-model="form.commissionShipmentId"
        />
        <LpInput v-else :disabled="true" :model-value="'-'" />
      </DataWrapper>
    </div>
    <div class="grid grid-cols-2 gap-y-4 gap-x-6 px-4">
      <DataWrapper label="Kota Asal">
        <SelectSearch
          :is-disabled="isInputDisabled"
          @focus="fetchCity"
          class="mt-1.5"
          @filter="filterCity"
          :isLoading="isLoadingCity"
          :options="cityOptions"
          keyName="name"
          keyValue="id"
          placeholder="Pilih kota asal"
          v-model="form.commissionOriginCity"
        />
      </DataWrapper>
      <DataWrapper label="Kota Tujuan">
        <SelectSearch
          :is-disabled="isInputDisabled"
          @focus="fetchCity"
          class="mt-1.5"
          @filter="filterCity"
          :isLoading="isLoadingCity"
          :options="cityOptions"
          keyName="name"
          keyValue="id"
          placeholder="Pilih kota tujuan"
          v-model="form.commissionDestinationCity"
        />
      </DataWrapper>
      <DataWrapper label="Produk">
        <SelectSearch
          :is-disabled="isInputDisabled"
          @focus="fetchProduct"
          class="mt-1.5"
          @filter="filterProduct"
          :isLoading="isLoadingProduct"
          :options="productOptions"
          keyName="name"
          keyValue="name"
          placeholder="Pilih produk"
          v-model="form.commissionProduct"
        />
      </DataWrapper>
      <DataWrapper label="Komoditas">
        <SelectSearch
          id="select-search_komoditas_buat-konfigurasi-komisi"
          :is-disabled="isInputDisabled"
          @focus="fetchCommodity"
          class="mt-1.5"
          @filter="filterCommodity"
          :isLoading="isLoadingCommodity"
          :options="commodityOptions"
          keyName="name"
          keyValue="code"
          placeholder="Pilih komoditas"
          v-model="form.commissionCommodity"
          useInfiniteScroll
          @scrolled="fetchCommodityListInfiniteScroll"
        >
          <template v-slot:custom-option="{item}">
            <div class="w-full flex flex-row justify-between items-center">
              <div>
              {{ item.name }}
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
        </SelectSearch>
      </DataWrapper>
    </div>
    <div class="pr-6">
      <hr />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import ComponentSelectShipmentId from "@/app/ui/views/commission-configuration/booking-commission/booking-commission-form/component-select-shipment-id.vue";
import { BookingCommissionController } from "@/app/ui/controllers/BookingCommissionControllers";
import debounce from "lodash/debounce";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { CommodityController } from "@/app/ui/controllers/CommodityController";
import {
  COMMISSION_FOR_OPTIONS,
  COMMISSION_FOR_CLIENT_OPTIONS,
  COMMISSION_BOOKING_SOURCE
} from "@/app/ui/views/commission-configuration/booking-commission/BookingCommissionUtils";
import { RequestListCommodity } from "@/data/payload/api/CommodityApiRequest";
import { Commodity } from "@/domain/entities/Commodity";

@Options({
  components: {
    Title,
    ComponentSelectShipmentId
  },
  props: {
    formType: {
      default: "add",
      type: String
    }
  }
})
export default class BookingCommissionFormCriteriaBooking extends Vue {
  props: any = this.$props;
  get form() {
    return BookingCommissionController.bookingCommissionForm;
  }
  get isInputDisabled() {
    return this.props.formType === "edit";
  }

  // booking source
  get bookingSourceOptions() {
    return COMMISSION_BOOKING_SOURCE;
  }
  isOpenSelectBookingSource = false;
  onOpenSelectBookingSource() {
    this.isOpenSelectBookingSource = true;
  }
  onCloseSelectBookingSource() {
    this.isOpenSelectBookingSource = false;
  }
  onSelectBookingSource(name: string, value: string) {
    this.form.commissionBookingSource = value;
    this.form.commissionFor = "";
    this.onCloseSelectBookingSource();
  }

  // commission for
  get commissionForOptions() {
    if (this.form.commissionBookingSource === "pos") {
      return COMMISSION_FOR_OPTIONS;
    }
    return COMMISSION_FOR_CLIENT_OPTIONS;
  }
  isOpenSelectCommissionFor = false;
  onOpenSelectCommissionFor() {
    this.isOpenSelectCommissionFor = true;
  }
  onCloseSelectCommissionFor() {
    this.isOpenSelectCommissionFor = false;
  }
  onSelectCommissionFor(name: string, value: string) {
    this.form.commissionFor = value;
    this.form.commissionPriceTierReference = "";
    this.form.commissionPriceReference = "";
    this.form.commissionShipmentId = [];
    this.onCloseSelectCommissionFor();
  }

  // origin & destination city
  fetchCity(search: string) {
    LocationController.getCityList({
      search: search,
      status: "active",
      page: 1,
      limit: 10
    });
  }
  filterCity = debounce((search: string) => {
    if (search.length > 2 || !search) this.fetchCity(search);
  }, 250);
  get cityOptions() {
    return [
      {
        id: 0,
        name: "All",
        value: "all"
      },
      ...LocationController.cityData.cityData.map(e => ({
        id: e.id,
        name: `${e.code} - ${e.name}`,
        value: `${e.code}`
      }))
    ];
  }
  get isLoadingCity() {
    return LocationController.isLoading;
  }

  // product
  fetchProduct(search: string) {
    BookingController.getProductsDelivery({
      search: search,
      page: 1,
      limit: 99,
      status: "active"
    });
  }
  filterProduct = debounce((search: string) => {
    this.fetchProduct(search);
  }, 250);
  get productOptions() {
    return [
      {
        id: 0,
        name: "All"
      },
      ...BookingController.productsDelivery.data.map((e: any) => ({
        id: e.id,
        name: e.name
      }))
    ];
  }
  get isLoadingProduct() {
    return BookingController.loadingProductsDelivery;
  }

  // commodities

  dataListCommodities: Commodity[] = [];
  async fetchCommodity(search: string) {
    const commodities = await CommodityController.getCommodityList(
      new RequestListCommodity({
        search: search,
        page: 1,
        limit: 10,
        commodityStatus: "active"
      })
    );
    this.dataListCommodities = commodities.data
  }

  async fetchCommodityListInfiniteScroll(search = "") {
    CommodityController.commodities.pagination.page++;
    const commodities = await CommodityController.getCommodityList(
      new RequestListCommodity({
        search,
        page: CommodityController.commodities.pagination.page,
        limit: 10,
        commodityStatus: "active"
      })
    );
    this.dataListCommodities.push(...commodities.data);
  }
  filterCommodity = debounce((search: string) => {
    this.fetchCommodity(search);
  }, 250);
  get commodityOptions() {
    return [
      {
        id: 0,
        name: "All",
        code: "all",
        isDangerousGoods: false,
        isQuarantine: false
      },
      ...this.dataListCommodities.map(item => {
        return {
          id: item.commodity_id,
          name: item.commodity_name,
          code: item.commodity_code,
          isDangerousGoods: item.isDangerousGoods,
          isQuarantine: item.isQuarantine
        };
      })
    ];
  }
  get isLoadingCommodity() {
    return CommodityController.isLoading;
  }

  get isShipmentIdMandatory() {
    return (
      (this.form.commissionShipmentId.length > 0 ||
        this.props.formType === "add") &&
      this.form.commissionBookingSource === "pos" &&
      this.form.commissionFor === "shipment"
    );
  }
}
</script>
