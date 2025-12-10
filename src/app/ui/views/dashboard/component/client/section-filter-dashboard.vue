<template>
  <div class="filter-container">
    <div class="datepicker">
      <TimeRangePicker
        :startDate="filterClientDashboard.startDate"
        :endDate="filterClientDashboard.endDate"
        @select="setDateRange"
        v-bind="timeRangePickerAttributes"
      />
      <div
        v-if="isErrorTimeRange"
        class="text-red-lp-300 text-12px absolute font-normal"
      >
        Tanggal tidak boleh lebih dari 365 hari
      </div>
    </div>
    <CustomDropdown
      class="product-filter"
      :options="optionProduct"
      @select="selectProduct"
      placeholder="Pilih layanan"
      isCustomWidth
      :selectedItem="filterClientDashboard.product"
    />
    <CustomDropdown
      class="delivery-filter"
      :options="optionDeliveryType"
      @select="selectDeliveryType"
      placeholder="Pilih pengiriman"
      isCustomWidth
      :selectedItem="filterClientDashboard.deliveryType"
    />
    <advance-filter
      class="responsive-mobile"
      :optionDeliveryType="optionDeliveryType"
      :optionProduct="optionProduct"
      :labelProduct="labelProduct"
      @change="onChangeAdvancedFilter"
    />
    <div class="responsive-mobile ">
      <DatePickerBottomSheet
        type="range-1"
        placeholder="Pilih Tanggal"
        :modelValue="{
          start: filterClientDashboard.startDate,
          end: filterClientDashboard.endDate
        }"
        :maxDate="new Date()"
        @change="(e) => setDateRange([e.start, e.end])"
      />
      <div
        v-if="isErrorTimeRange"
        class="text-red-lp-300 text-12px absolute font-normal"
      >
        Tanggal tidak boleh lebih dari 365 hari
      </div>
    </div>
    <CustomDropdown
      v-if="isClientParent"
      class="w-56"
      :options="mappedDataClient"
      @select="selectBranch"
      placeholder="Pilih pengiriman"
      isCustomWidth
      :selectedItem="filterClientDashboard.branch"
    />
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { ClientController } from "@/app/ui/controllers/ClientController";
import {
  ClientMappingList,
  RequestApiClientMappingList
} from "@/domain/entities/Client";
import { IS_SENDER_ACCOUNT } from "@/app/infrastructures/misc/Utils";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { ProductController } from "@/app/ui/controllers/ProductController";
import { ApiRequestList, OptionsClass } from "@/domain/entities/MainApp";
import { ProductSender } from "@/domain/entities/Product";
import DatePickerBottomSheet from "@/app/ui/components/date-picker-bottomsheet/index.vue";
import AdvanceFilter from "./component/advance-filter.vue";

@Options({
  emits: ["onFilter"],
  components: {
    DatePickerBottomSheet,
    AdvanceFilter
  }
})
export default class SectionFilterDashboard extends Vue {
  created() {
    DashboardController.resetFilterCorporateDashboard();
    if (!IS_SENDER_ACCOUNT) {
      this.fetchProducts();
    } else {
      this.getProductSenderList();
    }
    if (this.isClientParent) {
      this.fetchClientBranch("");
    }
  }
  get dataProfile() {
    return AccountController.accountData;
  }
  get isClient() {
    return this.dataProfile.account_type === "client";
  }
  get isClientParent() {
    if (IS_SENDER_ACCOUNT) {
      return false;
    }
    return this.isClient && !this.dataProfile.account_type_detail.parentId;
  }
  get filterClientDashboard() {
    return DashboardController.filterCorporateDashboard;
  }
  // filter date
  isErrorTimeRange = false;
  get timeRangePickerAttributes() {
    return {
      maxDate: new Date(),
      default: "7 hari terakhir",
      showOptions:
        "custom, hari ini, kemarin, 7 hari terakhir, bulan ini, tahun ini",
      isCloseDateAfterSelect: true,
      isConvertName: true,
      advanceStyle: {
        width: "600px",
        fontSize: "text-lg"
      }
    };
  }
  setDateRange(value: Array<any>) {
    this.filterClientDashboard.startDate = value[0];
    this.filterClientDashboard.endDate = value[1];
    const differenceDate = this.$moment(value[1]).diff(
      this.$moment(value[0]),
      "days"
    );
    if (differenceDate < 365) {
      this.isErrorTimeRange = false;
      this.$emit("onFilter");
      return;
    }
    this.isErrorTimeRange = true;
  }

  // filter products
  selectProduct(item: any) {
    if (this.filterClientDashboard.product.value === item.value) return;
    this.filterClientDashboard.product = item;
    this.$emit("onFilter");
  }
  fetchProducts() {
    BookingController.getProductsDelivery({
      search: "",
      page: 1,
      limit: 99,
      status: "active"
    });
  }
  get labelProduct() {
    return this.optionProduct.map(opt => opt.name)
  }
  get optionProduct() {
    if (IS_SENDER_ACCOUNT) {
      return [
        new OptionsClass({
          name: "Semua Layanan",
          value: "all"
        }),
        ...this.productOptions
      ];
    }
    return [
      {
        name: "Semua Layanan",
        value: "all"
      },
      ...BookingController.productsDelivery.data.map((e: any) => ({
        name: e.name,
        value: e.name
      }))
    ];
  }
  productOptions: OptionsClass[] = [];
  async getProductSenderList(): Promise<void> {
    const res: ResponsePayloadV2 = await ProductController.getProductSenderList(
      new ApiRequestList({
        page: 1,
        limit: 100,
        isNoLimit: true,
        status: "active"
      })
    );
    if (res.data.length) {
      this.productOptions = res.data.map(
        (item: ProductSender) =>
          new OptionsClass({
            name: item.productTypeCode,
            value: item.productTypeCode
          })
      );
      ProductController.setProductSenderList(this.productOptions);
    }
  }

  // filter delivery type
  optionDeliveryType = [
    {
      name: "Semua Pengiriman",
      value: "all"
    },
    { name: "COD", value: "cod" },
    { name: "Non COD", value: "non_cod" }
  ];
  selectDeliveryType(item: any) {
    if (this.filterClientDashboard.deliveryType.value === item.value) return;
    this.filterClientDashboard.deliveryType = item;
    this.$emit("onFilter");
  }

  // filter client branch
  fetchClientBranch(value: string) {
    ClientController._onGetCLientMappingList(
      new RequestApiClientMappingList({
        page: 1,
        limit: 100,
        search: value,
        isBranch: true
      })
    );
  }
  get mappedDataClient() {
    return [
      { id: 0, name: "Semua Cabang", value: "all" },
      ...ClientController.clientMappingData.map(
        (client: ClientMappingList) => ({
          id: client.clientId,
          name: client.clientName,
          value: client.clientId
        })
      )
    ];
  }
  selectBranch(item: any) {
    if (this.filterClientDashboard.branch.value === item.value) return;
    this.filterClientDashboard.branch = item;
    this.$emit("onFilter");
  }

  // advance filter
  onChangeAdvancedFilter() {
    this.$emit("onFilter");
  }
}
</script>
<style scoped>
.filter-container {
  @apply flex gap-4 items-center flex-row flex-nowrap;

  @media (max-width: 599px) {
    @apply flex-col; 
  }
}
.filter-container .datepicker {
  @media (max-width: 599px) {
    @apply hidden; 
  }

  @media (max-width: 700px) {
    @apply hidden; 
  }

  @media (max-width: 975px) {
    @apply hidden; 
  }
}
.filter-container .product-filter {
  @apply w-56;

  @media (max-width: 599px) {
    @apply hidden; 
  }

  @media (max-width: 700px) {
    @apply hidden; 
  }

  @media (max-width: 975px) {
    @apply hidden; 
  }
}
.filter-container .delivery-filter {
  @apply w-56;
  
  @media (max-width: 599px) {
    @apply hidden; 
  }

  @media (max-width: 700px) {
    @apply hidden;
  }

  @media (max-width: 975px) {
    @apply hidden;
  }
}
.filter-container .responsive-mobile {
  @apply hidden w-full;

  @media (max-width: 599px) {
    @apply block;
  }

  @media (max-width: 700px) {
   @apply block; 
  }

  @media (max-width: 975px) {
   @apply block; 
  }
}
</style>
