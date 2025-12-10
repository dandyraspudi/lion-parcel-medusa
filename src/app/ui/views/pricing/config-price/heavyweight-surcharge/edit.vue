<template>
  <DetailLayout
    :onBack="goBack"
    :loading="isLoading"
    :onTryAgain="fetchDetail"
    title="Edit Configurable Price"
  >
    <template #data>
      <div class="w-10/12">
        <div class="font-semibold text-black-lp-300">
          Nama Configurable Price
        </div>
        <input
          type="text"
          :placeholder="dataDetail.configurablePriceName"
          :class="
            `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
              'bg-white'}`
          "
          :disabled="isDisabled"
        />
      </div>
      <div class="w-10/12">
        <div class="font-semibold text-black-lp-300">
          Deskripsi
          <span class="font-normal text-gray-lp-500">&nbsp;(optional)</span>
        </div>
        <div class="xxl:pt-4 xxl:pb-4 textarea-address">
          <textarea
            v-model="
              dataDetail.configurableHeavyWeight
                .heavy_weight_surcharge_description
            "
            maxlength="500"
            class="textarea-inside text-black-lp-300 w-full resize-none focus:outline-none"
          />
          <p class="text-12px text-right text-gray-lp-500 pt-2 pb-3">
            {{
              dataDetail.configurableHeavyWeight
                .heavy_weight_surcharge_description?.length
            }}/500
          </p>
        </div>
      </div>
      <div class="w-10/12">
        <div class="font-semibold text-black-lp-300 mb-1">
          Jenis Pengiriman
        </div>
        <MultipleSelectSearch
          :options="productOptions"
          v-model="productInclude"
          modalTitle="Pengecualian Produk"
          placeholder="Masukan atau pilih produk"
          :isLoading="isLoadingProductOptions"
          @filter="filterProductOptions"
        />
      </div>
      <div class="w-10/12">
        <div class="font-semibold text-black-lp-300 mb-1">
          Jenis Barang yang Dikecualikan
        </div>
        <MultipleSelectSearch
          :options="commodityListData"
          v-model="commodityExclude"
          modalTitle="Pengecualian Commodity"
          keyName="commodity_name"
          keyValue="commodity_code"
          :isLoading="isLoadingCommodity"
          placeholder="Masukan atau pilih komoditas"
          @filter="fetchCommodityList"
        />
      </div>
      <DataWrapper label="Tipe Heavyweight Surcharge" class="w-10/12">
        <Select
          class="w-full my-1.5"
          :dataSelect="typeHw"
          :onOpenSelect="onOpenTypeHwSelect"
          :onCloseSelect="onCloseTypeHwSelect"
          :isOpenMenu="typeHwSelect"
          :onChooseSelect="onSelectTypeHw"
          :value="dataDetail.heavyweightSurchargeType"
        />
      </DataWrapper>
      <div class="border-b-2 w-full"></div>
      <div class="text-xl text-black-lp-300 font-semibold">
        Daftar Biaya Tambahan
      </div>
      <div class="flex w-full flex-row gap-4 px-6">
        <div
          :class="
            `${
              isHwTypePercentage ? 'w-36' : 'w-56'
            } font-semibold text-12px xxl:text-14px`
          "
        >
          Minimum Berat
        </div>
        <div
          :class="
            `${
              isHwTypePercentage ? 'w-36' : 'w-56'
            } font-semibold text-12px xxl:text-14px`
          "
        >
          Maksimum Berat
        </div>
        <div
          :class="
            `${
              isHwTypePercentage ? 'w-36' : 'w-56'
            } font-semibold text-12px xxl:text-14px`
          "
        >
          Biaya Tambahan
        </div>
        <div
          class="w-4/12 font-semibold text-12px xxl:text-14px"
          v-if="isHwTypePercentage"
        >
          Objek Biaya Tambahan
        </div>
      </div>
      <div class="w-full">
        <div class="border-t"></div>
        <div
          v-for="(cost, index) in additionalCosts"
          :key="index"
          class="flex flex-row items-center gap-4 py-6 border-b"
          :class="cost?.length > 1 ? 'pl-6' : 'px-6'"
        >
          <div :class="`${isHwTypePercentage ? 'w-36' : 'w-56'}`">
            <div class="flex flex-row items-center">
              <input
                @input="onlyNumberAndFloat($event, index, 'weight_min')"
                v-model="cost.weight_min"
                class="py-2.5 xxl:py-3 border-gray-lp-400 px-4 rounded-l border focus:outline-none focus:shadow my-1 text-black-lp-300 w-10/12"
              />
              <div class="flex flex-row items-center relative w-full">
                <div
                  class="bg-gray-lp-700 rounded-r-md text-black-lp-300 text-center my-1.5 border-gray-lp-400 border-t border-b border-r outline-none focus:shadow items-center py-2.5 xxl:py-3 text-12px xxl:text-14px px-3"
                >
                  Kg
                </div>
              </div>
            </div>
          </div>
          <div :class="`${isHwTypePercentage ? 'w-36' : 'w-56'}`">
            <div class="flex flex-row items-center">
              <input
                @input="onlyNumberAndFloat($event, index, 'weight_max')"
                v-model="cost.weight_max"
                class="py-2.5 xxl:py-3 px-4 rounded-l border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-10/12"
              />
              <div class="flex flex-row items-center relative w-full">
                <div
                  class="bg-gray-lp-700 rounded-r-md text-black-lp-300 text-center my-1.5 border-gray-lp-400 border-t border-b border-r outline-none focus:shadow items-center py-2.5 xxl:py-3 text-12px xxl:text-14px px-3"
                >
                  Kg
                </div>
              </div>
            </div>
          </div>
          <div :class="`${isHwTypePercentage ? 'w-36' : 'w-56'}`">
            <div class="flex flex-row items-center" v-if="isHwTypePercentage">
              <input
                @input="
                  onlyNumberAndFloat(
                    $event,
                    index,
                    'additional_cost_percentage'
                  )
                "
                v-model="cost.additional_cost_percentage"
                class="py-2.5 xxl:py-3 px-4 rounded-l border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full"
              />
              <div class="flex flex-row items-center relative w-full">
                <div
                  class="bg-gray-lp-700 rounded-r-md text-black-lp-300 text-center my-1.5 border-gray-lp-400 border-t border-b border-r outline-none focus:shadow items-center py-2.5 xxl:py-3 text-12px xxl:text-14px px-3"
                >
                  %
                </div>
              </div>
            </div>
            <div class="flex flex-row items-center" v-else>
              <lp-input
                v-model="cost.additional_cost_flat"
                prefix="IDR"
                :format="formatPrice"
                @keydown.space.prevent
                placeholder="e.g 20.000"
              />
            </div>
          </div>
          <div class="w-4/12" v-if="isHwTypePercentage">
            <div class="flex flex-row items-center">
              <SelectBox
                class="self-center"
                v-model="cost.object_additional_costs"
                :dataSelect="objectAdditionalCosts"
                placeholder="Pilih Objek Biaya"
              />
            </div>
          </div>
          <div class="w-1/12">
            <div
              @click="onOpenRemoveConfirmation(index)"
              v-show="additionalCosts?.length > 1"
              @mouseenter="toggleTooltip"
              @mouseleave="toggleTooltip"
              class="self-center cursor-pointer ml-3"
            >
              <img
                style="height: 1.75rem; width: 1.75rem;"
                src="@/app/ui/assets/svg/x-red.svg"
                alt="x"
              />
            </div>
            <OverlayPanel ref="deleteOp" appendTo="body" style="width: auto;">
              <div class="text-12px">
                Hapus Daftar
              </div>
            </OverlayPanel>
          </div>
        </div>
      </div>
      <div class="flex flex-row justify-between text-12px xxl:text-14px px-6">
        <div
          @click="createAddOn"
          class="cursor-pointer flex gap-4 text-red-lp-300"
        >
          <img src="@/app/ui/assets/svg/plus-active.svg" alt="plus" />
          Tambah Daftar
        </div>
        <div class="text-gray-lp-500">
          Maksimal 10
        </div>
      </div>
      <div
        class="flex flex-col text-12px border-t border-gray-lp-400 my-6 py-6"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">
            Status Configurable Price
          </div>
          <div class="my-1 text-gray-lp-500 max-w-md">
            Anda bisa mengaktifkan status ini kapan saja
          </div>
        </div>
        <div
          class="flex flex-row text-12px xxl:text-14px items-center text-black-lp-300"
        >
          <div
            @click="() => onOpenStatus()"
            :class="
              `toggle-switch inline-block cursor-pointer ${
                isStatus ? 'toggle-active bg-red-lp-100' : 'bg-gray-lp-200'
              }`
            "
          >
            <div class="toggle-knob bg-white inline-block"></div>
          </div>
          <div class="ml-4">
            Configurable Price {{ isStatus ? "Aktif" : "Tidak Aktif" }}
          </div>
        </div>
      </div>
    </template>
    <template #sub-data>
      <div class="text-black-lp-300 text-12px xxl:text-14px">
        <div class="font-semibold">
          Status Configurable Price
        </div>
        <div class="my-1 font-normal">
          <div class="flex">
            <div
              :class="
                `rounded-full px-2 py-0 font-medium ${
                  isStatus ? 'bg-green-lp-300' : 'bg-red-lp-600'
                } ${isStatus ? 'text-green-lp-200' : 'text-red-lp-500'}`
              "
            >
              <span class="capitalize">
                {{ dataDetail.configurablePriceStatus.toLowerCase() }}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px">
        <div class="font-semibold">
          Tanggal Dibuat
        </div>
        <div class="my-1 font-normal">
          {{ createdAt }}
        </div>
        <div class="text-gray-lp-500">
          {{ dataDetail.configurablePriceCreatedBy }}
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px">
        <div class="font-semibold">
          Terakhir Diubah
        </div>
        <div class="my-1 font-normal">
          {{ updatedAt }}
        </div>
        <div class="text-gray-lp-500">
          {{ dataDetail.configurablePriceUpdatedBy }}
        </div>
      </div>
      <div>
        <div class="inline-flex">
          <lp-button
            @click="onOpenSave"
            title="Simpan"
            textColor="white"
            color="red-lp-100"
            :disabled="isValidated"
          />
        </div>
      </div>
    </template>
  </DetailLayout>

  <!-- Modal Confirmation Inactive -->
  <Modal
    v-show="openStatus"
    :onClose="onCloseStatus"
    :onSubmit="changeStatus"
    title="Non-aktifkan Configurable Price"
    message="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod."
    image="warning"
    textSuccess="Non-aktifkan"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Modal Confirmation remove add on -->
  <Modal
    v-show="openRemoveConfirmation"
    :onClose="onCLoseRemoveConfirmation"
    :onSubmit="removeAddOn"
    title="Hapus Biaya Tambahan"
    message="Pastikan kembali, data biaya yang dihapus tidak bisa dikembalikan."
    image="warning"
    textSuccess="Hapus"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Modal Success -->
  <Modal
    v-show="openSuccess"
    :onSubmit="onCloseSuccess"
    title="Perubahan Disimpan"
    :message="
      `Detail Versi “${dataDetail.configurablePriceName}” berhasil diubah`
    "
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />

  <!-- Close when changed -->
  <Modal
    v-show="isEditTerminated"
    :onSubmit="handlerClose"
    :onClose="handlerCancelClose"
    title="Yakin ingin keluar?"
    message="Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar halaman ini."
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Save data -->
  <Modal
    v-show="openModal"
    :onSubmit="_onEdit"
    :onClose="onCloseSave"
    title="Konfirmasi Perubahan Configurable Price"
    :message="
      `Anda yakin akan menyimpan perubahan untuk Detail “${dataDetail.configurablePriceName}“`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import SelectBox from "@/app/ui/components/multiple-select-box/index.vue";
import { formatDate, formatInputMoney } from "@/app/infrastructures/misc/Utils";
import { HeavyWeightSurchargeController } from "@/app/ui/controllers/HeavyWeightSurchargeController";
import debounce from "lodash/debounce";
import { ProductController } from "@/app/ui/controllers/ProductController";
import OverlayPanel from "primevue/overlaypanel";

@Options({
  components: {
    DetailLayout,
    SelectBox,
    OverlayPanel
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.openSuccess) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      HeavyWeightSurchargeController.setOpenModalSuccess(false);
      next();
    }
  }
})
export default class Edit extends Vue {
  /* eslint-disable @typescript-eslint/camelcase */
  get createdAt() {
    return formatDate(this.dataDetail.configurablePriceCreatedAt);
  }
  get updatedAt() {
    return formatDate(this.dataDetail.configurablePriceUpdatedAt);
  }

  mounted() {
    this.fetchDetail();
    this.filterProductOptions("");
    this.fetchCommodityList("");
  }

  //misc variable
  isDisabled = true;
  objectAdditionalCosts = [
    {
      name: "Publish Rate",
      type: "publish_rate"
    },
    {
      name: "Shipping Surcharge",
      type: "shipping_surcharge"
    },
    {
      name: "Origin District Rate",
      type: "origin_district_rate"
    },
    {
      name: "Destination District Rate",
      type: "destination_district_rate"
    }
  ];

  //main logic
  // logic detail
  fetchDetail() {
    this.getDetailHeavyWeightSurcharge(this.$route.params.id);
  }
  fetchCommodityList = debounce((searchVal: string) => {
    HeavyWeightSurchargeController.getCommodityList({
      search: searchVal,
      status: "active",
      page: 1,
      limit: 10
    });
  }, 250);
  //Loading
  get isLoading() {
    return HeavyWeightSurchargeController.isLoadingDetail;
  }

  getDetailHeavyWeightSurcharge(id: any) {
    return HeavyWeightSurchargeController.getDetailHeavyWeightSurcharge({ id });
  }
  get dataDetail() {
    return HeavyWeightSurchargeController.heavyWeightSurchargeDetail;
  }
  get configurableHeavyWeight(): any {
    return this.dataDetail.configurableHeavyWeight;
  }
  get additionalCosts() {
    if (this.configurableHeavyWeight) {
      return this.configurableHeavyWeight.heavy_weight_surcharge_additional_cost
        ?.additional_costs;
    }
    return [];
  }
  get commodityExclude() {
    if (this.configurableHeavyWeight) {
      return this.configurableHeavyWeight
        .heavy_weight_surcharge_commodity_exclude?.commodities;
    }
    return [];
  }
  get productExclude() {
    if (this.configurableHeavyWeight) {
      return this.configurableHeavyWeight.heavy_weight_surcharge_product_exclude
        ?.product_types;
    }
    return [];
  }
  get productInclude() {
    if (this.configurableHeavyWeight) {
      return this.configurableHeavyWeight.heavy_weight_surcharge_product_include
        ?.product_types;
    }
    return [];
  }

  _onEdit() {
    //to do on edit
    this.onCloseSave();
    HeavyWeightSurchargeController._onEdit({
      configPriceId: this.dataDetail.id,
      configPriceStatus: this.dataDetail.configurablePriceStatus,
      configPriceDescription: this.dataDetail.configurablePriceDescription,
      configPriceAdditionalCosts: this.convertAdditionalCosts(
        this.additionalCosts
      ),
      configPriceCommodityExclude: this.convertCommodity(this.commodityExclude),
      configPriceProductExclude: this.productExclude,
      configPriceProductInclude: this.productInclude,
      hwSurchargeType: this.dataDetail.heavyweightSurchargeType,
      hwSurchargeDescription: this.dataDetail.configurableHeavyWeight
        .heavy_weight_surcharge_description,
      hwSurchargeId: this.dataDetail.configurableHeavyWeight
        .heavy_weight_surcharge_id,
      hwSurchargeStatus: this.dataDetail.configurableHeavyWeight
        .heavy_weight_surcharge_status
    });
  }

  convertCommodity(data: any) {
    const temp: Array<any> = [];
    data?.map((e: any) => {
      temp.push({
        commodity_name: e.commodity_name,
        commodity_code: e.commodity_code
      });
    });
    return temp;
  }

  convertAdditionalCosts(data: any) {
    const temp: Array<any> = [];
    data?.map((e: any) => {
      temp.push({
        weight_min: parseFloat(e.weight_min),
        weight_max: parseFloat(e.weight_max),
        additional_cost_percentage: this.isHwTypePercentage
          ? parseFloat(e.additional_cost_percentage)
          : 0,
        additional_cost_flat: this.isHwTypePercentage
          ? 0
          : typeof e.additional_cost_flat === "string"
          ? Number(e.additional_cost_flat.replace(/[.]/g, ""))
          : e.additional_cost_flat,
        object_additional_costs: e.object_additional_costs
      });
    });
    return temp;
  }

  // Commodity Exclude
  get commodityListData() {
    return HeavyWeightSurchargeController.commodityOptionsData;
  }
  get isLoadingCommodity() {
    return HeavyWeightSurchargeController.isLoadingCommodity;
  }

  // Product Exclude
  filterProductOptions = debounce((search: string) => {
    ProductController.getProductList({
      search: search,
      page: 1,
      limit: 10,
      productCode: "",
      status: ""
    });
  }, 250);
  get productOptions() {
    return ProductController.productData?.data.map(e => {
      return e.name;
    });
  }
  get isLoadingProductOptions() {
    return ProductController.isLoading;
  }

  //validation form
  get isValidated(): boolean {
    this.onCheckValidated();
    return !!this.additionalCosts.find((item: any) => item.isError);
  }
  onCheckValidated(): void {
    if (this.additionalCosts.length > 1) {
      this.additionalCosts.forEach((item: any, index: number) => {
        if (index > 0) {
          const before = this.additionalCosts[index - 1];

          this.additionalCosts[index]["isError"] =
            Number(item.weight_min) <= Number(before.weight_max) ||
            Number(item.weight_min) >= Number(item.weight_max) ||
            parseFloat(item.weight_min) <= 0 ||
            parseFloat(item.weight_max) <= 0;
        }
      });
    }
  }

  onlyNumber(evt: any, index: number, field: string) {
    if (this.additionalCosts) {
      if (/^0/.test(this.additionalCosts[index][field])) {
        this.additionalCosts[index][field] = this.additionalCosts[index][
          field
        ].replace(/^0/, "");
      } else {
        this.additionalCosts[index][field] = String(
          this.additionalCosts[index][field]
        ).replace(/[\D]+/g, "");
      }
    }
  }

  onlyNumberAndFloat(evt: any, index: number, field: string) {
    if (this.additionalCosts) {
      if (/^0/.test(this.additionalCosts[index][field])) {
        this.additionalCosts[index][field] = this.additionalCosts[index][
          field
        ].replace(/^0/, "");
      } else {
        this.additionalCosts[index][field] = String(
          this.additionalCosts[index][field]
        ).replace(/[^0-9.]+/g, "");
      }
    }
  }

  // create and remove add on logic
  createAddOn() {
    if (this.additionalCosts) {
      if (this.additionalCosts.length > 9) {
        return;
      }
      this.additionalCosts.push({
        id: "",
        weight_min: "",
        weight_max: "",
        additional_cost_percentage: "",
        object_additional_costs: []
      });
    }
  }
  tempIndexToRemove = -1;
  removeAddOn() {
    if (this.tempIndexToRemove > -1) {
      this.onCLoseRemoveConfirmation();
      this.additionalCosts.splice(this.tempIndexToRemove, 1);
      this.tempIndexToRemove = -1;
    }
  }
  //confirmation when remove
  openRemoveConfirmation = false;
  onOpenRemoveConfirmation(index: number) {
    this.tempIndexToRemove = index;
    this.openRemoveConfirmation = true;
  }
  onCLoseRemoveConfirmation() {
    this.openRemoveConfirmation = false;
  }

  // Toggle Status
  openStatus = false;
  onOpenStatus() {
    if (this.isStatus) {
      this.openStatus = true;
    } else {
      this.changeStatus();
    }
  }
  onCloseStatus() {
    this.openStatus = false;
  }
  get isStatus() {
    return (
      this.dataDetail.configurableHeavyWeight.heavy_weight_surcharge_status.toLowerCase() ===
      "active"
    );
  }
  changeStatus() {
    if (this.isStatus) {
      this.onCloseStatus();
      this.dataDetail.configurableHeavyWeight.heavy_weight_surcharge_status =
        "Inactive";
    } else {
      this.dataDetail.configurableHeavyWeight.heavy_weight_surcharge_status =
        "Active";
    }
  }

  // navigation route
  goBack() {
    this.$router.push(
      `/tarif/configurable-price/heavyweight/${this.$route.params.id}`
    );
  }

  // Modal Success
  get openSuccess() {
    return HeavyWeightSurchargeController.openModalSuccess;
  }
  onCloseSuccess() {
    this.goBack();
  }

  // Save data
  openModal = false;
  onOpenSave() {
    this.openModal = true;
  }
  onCloseSave() {
    this.openModal = false;
  }

  // Close when changed
  isEditTerminated = false;
  newPath = "";
  answer = false;

  onOpenClosePage(to: any) {
    this.isEditTerminated = true;
    this.newPath = to.path;
  }

  handlerClose() {
    this.isEditTerminated = false;
    this.answer = true;
    this.$router.push(this.newPath);
  }

  handlerCancelClose() {
    this.answer = false;
    this.isEditTerminated = false;
  }

  //tooltip hapus daftar
  toggleTooltip(event: any) {
    const refs: any = this.$refs;
    refs?.deleteOp?.toggle(event);
  }
  typeHw = [
    { name: "Flat", value: "flat" },
    { name: "Percentage", value: "percentage" }
  ];
  typeHwSelect = false;
  onOpenTypeHwSelect() {
    this.typeHwSelect = true;
  }

  onCloseTypeHwSelect() {
    this.typeHwSelect = false;
  }

  onSelectTypeHw(_: string, value: string) {
    this.onCloseTypeHwSelect();
    this.dataDetail.heavyweightSurchargeType = value;
  }
  formatPrice(value: string) {
    return formatInputMoney(value.replace(/[\D]+/g, ""));
  }
  get isHwTypePercentage() {
    return this.dataDetail.heavyweightSurchargeType === "percentage";
  }
}
</script>

<style scoped>
.textarea-address {
  @apply pt-4 pl-4 pr-3 rounded border border-gray-lp-400 my-1.5;
}

.textarea-address:focus-within {
  @apply outline-none shadow;
}

.textarea-inside {
  min-height: 80px;
  max-height: 100%;
}

/* Toggle */
.toggle-switch,
.toggle-switch .toggle-knob {
  -moz-transition: all 0.2s ease-in;
  -webkit-transition: all 0.2s ease-in;
  -o-transition: all 0.2s ease-in;
  transition: all 0.2s ease-in;
}

.toggle-switch {
  height: 30px;
  width: 55px;
  margin: 2px;
  margin-bottom: 5px;
  border-radius: 30px;
  border: solid 1px #d2d6de;
  box-shadow: inset 1px 1px 9px -3px rgba(4, 4, 4, 0.08),
    1px 2px 6px -2px rgba(0, 0, 0, 0.01);
}

.toggle-switch .toggle-knob {
  width: 28px;
  height: 26px;
  border: solid 1px rgba(126, 126, 126, 0.07);
  box-shadow: 0 1px 3px rgba(107, 106, 106, 0.26),
    0 5px 1px rgba(107, 106, 106, 0.13);
  border-radius: 26px;
  margin: 1px 1px;
}

.toggle-switch.toggle-active {
  border: solid 1px transparent;
}

.toggle-switch.toggle-active .toggle-knob {
  margin-left: 24px;
}
</style>
