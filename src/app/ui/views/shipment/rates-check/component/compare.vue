<template>
  <div class="modal-download-rate">
    <ModalForm
      :onClose="onClose"
      :onSubmit="goDownload"
      :title="$t('shipmentRates.titleMenuDownload')"
      :isScroll="false"
      :isFooter="true"
      :isIcon="true"
      v-if="isShow"
      icons="document-download-outline-white"
      :buttonTitle="'Download'"
      :isDisabled="isDisabled"
    >
      <template #content>
        <div class="space-y-2">
          <div class="text-12px xxl:text-14px text-gray-lp-500 w-full pt-2">
            {{ $t("shipmentRates.subtitleMenuDownload") }}
          </div>

          <div class="w-full flex flex-col gap-2 md:gap-0 md:flex-row py-5">
            <div class="w-full md:w-9/12 lg:w-6/12">
              <div
                class="text-black-lp-300 font-semibold text-12px xxl:text-14px mb-2"
              >
                {{ $t("shipmentRates.titleShipmentType") }}
              </div>
              <div class="lg:mr-6 custom-input-product">
                <Select
                  :dataSelect="productListData"
                  :onOpenSelect="() => onOpenProductSelect(true)"
                  :onCloseSelect="() => onOpenProductSelect(false)"
                  :onChooseSelect="onSelectProduct"
                  :value="productName"
                  :isOpenMenu="productSelect"
                  class="w-full z-20"
                />
              </div>
            </div>

            <div class="w-full lg:w-6/12">
              <div
                class="text-black-lp-300 font-semibold text-12px xxl:text-14px md:mb-2 lg:ml-6 mb-2"
              >
                {{ $t("shipmentRates.titleCommodityType") }}
              </div>
              <div class="lg:ml-6">
                <SelectSearch
                  @focus="onGetCommodityList"
                  @filter="fetchCommodity"
                  :isLoading="loadingCommodity"
                  :options="commodityList"
                  keyName="commodity_name"
                  keyValue="commodity_id"
                  :placeholder="$t('shipmentRates.placeholderSelectCommodity')"
                  v-model="filterData.commodity"
                  @change="onChangeCommodity"
                  class="w-full z-20"
                />
              </div>
            </div>
          </div>
        </div>
      </template>
    </ModalForm>
  </div>

  <Modal
    v-show="isTerminated"
    :onSubmit="outBack"
    :onClose="outCancel"
    title="Yakin ingin keluar?"
    message="Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar halaman ini."
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
    class="px-8"
  />
</template>
<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import ModalForm from "@/app/ui/components/modal-form/index.vue";
import { RouteController } from "@/app/ui/controllers/RouteController";
import { ProductController } from "@/app/ui/controllers/ProductController";
import { CommodityController } from "@/app/ui/controllers/CommodityController";
import InputAdornment from "@/app/ui/components/input-adornment/index.vue";
import InputDimension from "@/app/ui/components/input-dimension/index.vue";
import debounce from "lodash/debounce";
import { TariffController } from "@/app/ui/controllers/TariffController";
import { RequestListCommodity } from "@/data/payload/api/CommodityApiRequest";
import { AccountController } from "@/app/ui/controllers/AccountController";

class Props {
  isShow = prop<boolean>({
    type: Boolean,
    default: false,
  });
  hiddenProduct = prop<boolean>({
    type: Boolean,
    default: false,
  });
}

@Options({
  components: {
    ModalForm,
    RouteController,
    CommodityController,
    InputAdornment,
    InputDimension,
  },
})
export default class extends Vue.with(Props) {
  /* eslint-disable @typescript-eslint/camelcase */

  mounted() {
    this.filterData.commodity = {
        commodity_id: "",
        commodity_name: this.defaultOptionCommodity,
      };
    this.filterData.commodityId = this.defaultOptionCommodity;
    this.filterData.productName = this.defaultOptionProduct;
  }
  isTerminated = false;
  filterData = {
    commodity: {
      commodity_id: "",
      commodity_name: "",
    },
    commodityId: "",
    productName: "Semua Produk",
  };

  goDownload() {
    TariffController.downloadTariff({
      commodityId:
        this.filterData.commodityId === this.defaultOptionCommodity
          ? ""
          : this.filterData.commodityId,

      productType:
        this.filterData.productName === this.defaultOptionProduct
          ? ""
          : this.filterData.productName,
    });
  }

  onClose() {
    this.isTerminated = true;
    this.$emit("update:isShow", false);
  }

  outCancel() {
    this.isTerminated = false;
    this.$emit("update:isShow", true);
  }

  outBack() {
    this.productName = this.defaultOptionProduct;
    this.filterData.commodity = {
      commodity_id: "",
      commodity_name: "Semua Komoditas",
    };
    this.isTerminated = false;
    this.$emit("update:isShow", false);
  }

  get isDisabled() {
    return !this.productName;
  }

  get defaultOptionProduct() {
    return this.$t("shipmentRates.defaultOptionProduct");
  }

  get defaultOptionCommodity() {
    return this.$t("shipmentRates.defaultOptionCommodity");
  }

  // product section
  get productListData() {
    const defaultOption = {
      name: this.defaultOptionProduct,
      value: "Semua Produk",
    };
    const products = ProductController.productData.data;
    if (products.length > 0) {
      const newPrducts = [defaultOption, ...products];
      const result = this.hiddenProduct
        ? newPrducts.filter((e: any) => e.name !== "  ONEPACK")
        : newPrducts;
      return this.isAccountCountryOutsideID
        ? [{ name: "INTERPACK", value: "INTERPACK" }]
        : result;
    } else return [defaultOption];
  }

  productSelect = false;
  onOpenProductSelect(value: boolean) {
    this.productSelect = value;
  }

  productName = "Semua Produk";
  onSelectProduct(name: string) {
    this.productName = name;
    this.filterData.productName = name;
    this.onOpenProductSelect(false);
  }

  // commodity
  onGetCommodityList(search: string) {
    CommodityController.getCommodityList(
      new RequestListCommodity({
        search: search,
      })
    );
  }
  fetchCommodity = debounce((search: string) => {
    this.onGetCommodityList(search);
  }, 250);

  get loadingCommodity() {
    return CommodityController.isLoading;
  }

  get isAccountCountryOutsideID() {
    return (
      AccountController.accountData.account_type_detail.countryCode.toLowerCase() !==
      "id"
    );
  }

  get commodityList() {
    return [
      {
        commodity_id: "",
        commodity_name: this.defaultOptionCommodity,
      },
      ...CommodityController.commodities.data
        .filter((key) =>
          this.isAccountCountryOutsideID ? !!key.commodity_name_en : true
        )
        .map((key) => ({
          ...key,
          commodity_name: this.isAccountCountryOutsideID
            ? key.commodity_name_en
            : key.commodity_name,
        })),
    ];
  }

  onChangeCommodity(value: any) {
    if (!value) {
      this.filterData.commodity = {
        commodity_id: "",
        commodity_name: this.defaultOptionCommodity,
      };
      this.filterData.commodityId = "";
    } else {
      this.filterData.commodity = value;
      this.filterData.commodityId = value.commodity_id;
    }
  }
}
</script>
<style scoped>
@media only screen and (max-width: 1000px) {
  .modal-download-rate > ::v-deep(div > div > div) {
    min-width: 405px;
  }
  .custom-input-product > ::v-deep(div > div > input) {
    width: 100%;
  }
}
@media only screen and (max-width: 768px) {
  .modal-download-rate
    > ::v-deep(div > div > div > div:nth-last-child(1) > button:nth-child(2)) {
    width: 100%;
  }
  .custom-input-product > ::v-deep(div > div) {
    margin-right: 0;
  }
}
@media only screen and (max-width: 450px) {
  .modal-download-rate > ::v-deep(div > div > div) {
    min-width: 300px;
  }
}
</style>
