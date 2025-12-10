<template>
  <ModalV2 title="Ubah Data Alamat" :onClose="closeModal">
    <template #content>
      <template v-if="posField">
        <div class="grid gap-6 grid-cols-2 w-full">
          <DataWrapper label="POS" asterisk>
            <SelectSearch
              @focus="filterPartners"
              @filter="filterPartners"
              :isLoading="isLoadingPartners"
              :options="partnersData"
              keyName="name"
              keyValue="id"
              placeholder="Pilih POS"
              v-model="selectedPartnerPos"
              @change="onChangePartner"
              class="mt-2"
              :isDisabled="isUserHasPartnerPos"
            />
          </DataWrapper>
        </div>
        <hr class="my-6 col-span-4 border-gray-lp-400" />
      </template>
      <div class="grid gap-6 grid-cols-4 w-12/12">
        <div v-if="!posField" class="col-span-4">
          <Title :fontSize="20" class="w-full pb-3" label="Detail Pengiriman" />
          <DataWrapper label="Produk Pengiriman" asterisk class="w-1/2">
            <SelectSearch
              :options="
                isHiddenOnepack
                  ? productsDeliveryWithoutOnePack
                  : productsDelivery
              "
              @filter="filterProductsDelivery"
              @focus="filterProductsDelivery"
              keyName="name"
              keyValue="name"
              placeholder="Pilih Produk"
              v-model="form.product"
              :isLoading="isLoadingProduct"
              @change="onSelectProduct"
              class="w-full whitespace-no-wrap mt-1.5 z-10"
            />
          </DataWrapper>
          <hr class="mt-6 w-full border-gray-lp-400" />
        </div>
        <DataWrapper label="Nama Pengirim" asterisk class="col-span-2">
          <lp-input v-model="dataSender.name" placeholder="John Doe" disabled />
        </DataWrapper>
        <DataWrapper label="Nama Penerima" asterisk class="col-span-2">
          <lp-input
            v-model="form.consigneeName"
            :disabled="
              isCodRetail || shipmentC1SpecialCod || shipmentFavoritCodDfod
            "
          />
        </DataWrapper>
        <DataWrapper label="Alamat Pengirim" asterisk class="col-span-2">
          <lp-input
            v-model="dataSender.address"
            placeholder="Jl. Puri Indah Raya No.8, RT.1/RW.8, Kembangan Sel., Kec. Kembangan, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11610"
            type="textarea"
            disabled
          />
        </DataWrapper>
        <DataWrapper label="Alamat Penerima" asterisk class="col-span-2">
          <lp-input
            v-model="form.consigneeAddress"
            type="textarea"
            :disabled="
              isCodRetail || shipmentC1SpecialCod || shipmentFavoritCodDfod
            "
          />
        </DataWrapper>
        <DataWrapper label="No. Telepon Pengirim" asterisk class="col-span-2">
          <lp-input
            prefix="+62"
            v-model="dataSender.phoneNumber"
            placeholder="899838833"
            disabled
          />
        </DataWrapper>
        <DataWrapper label="No. Telepon Penerima" asterisk class="col-span-2">
          <lp-input
            v-if="!isMultipleConsigneePhone"
            prefix="+62"
            :format="formatNumber"
            v-model="form.consigneePhone"
            :debounce="500"
            @change="validateConsigneePhone"
            :error="error.consigneePhone"
            errorCaption="Masukan No. Telepon dengan benar"
            maxLength="12"
            placeholder="81119600999"
            :disabled="
              isCodRetail || shipmentC1SpecialCod || shipmentFavoritCodDfod
            "
          />
            <CustomDropdown
              v-else
              class="my-1.5 w-full"
              :placeholder="$t('Pilih No. Telepon Penerima')"
              :options="multipleConsigneePhone"
              @select="onSelectConsigneePhone"
              :selectedItem="selectedItemConsigneePhone"
              isCustomWidth
              isCustomMaxHeight
            />
        </DataWrapper>
        <DataWrapper label="Kecamatan, Kota Asal" asterisk class="col-span-2">
          <lp-input
            v-model="dataSender.district"
            placeholder="Surabaya, Surabaya"
            disabled
          />
        </DataWrapper>
        <DataWrapper label="Kecamatan, Kota Tujuan" asterisk class="col-span-2">
          <select-district
            class="mt-1.5"
            placeholder="Pilih kota tujuan"
            v-model="form.destinationCity"
            :isShowErrorIndicator="isErrorCod || isForwardArea"
            :errorCaption="errorDistrictDestination"
            hideErrorIcon
            status="active"
            :paramsType="paramsType"
            :paramsExcludeCountry="paramsExcludeCountry"
            @change="onSelectDistrict"
            :key="form.product"
            :isDisabled="
              isCodRetail || shipmentC1SpecialCod || shipmentFavoritCodDfod
            "
          />
        </DataWrapper>
        <template v-if="isVisiblePostalCode">
          <DataWrapper :isDefault="false" class="col-span-2" />
          <DataWrapper label="Kode POS" asterisk class="col-span-2">
            <lp-input
              v-model="form.postalCode"
              placeholder="00000"
              type="number"
              maxLength="6"
            />
          </DataWrapper>
        </template>
        <DataWrapper :isDefault="false" class="col-span-2" />
        <DataWrapper label="Tipe Alamat" asterisk class="col-span-2">
          <AddressTypeSelect
            v-model="form.addressType"
            class="w-full"
            :isDisabled="isCodRetail && !sttCodCaRetail"
          />
        </DataWrapper>
        <template v-if="!posField">
          <hr class="mt-3 col-span-4 border-gray-lp-400" />
          <Title :fontSize="20" class="col-span-4" label="Detail Barang" />
          <DataWrapper label="Tipe Komoditas" asterisk class="col-span-2">
            <SelectSearch
              id="select-search_komoditas_update-custom-status"
              class="mt-1.5"
              :options="commodities"
              @filter="fetchCommodityList"
              @focus="fetchCommodityList"
              keyName="commodity_name"
              keyValue="commodity_code"
              placeholder="Ketik atau pilih nama komoditas"
              v-model="form.commodity"
              useInfiniteScroll
              @change="onSelectCommodity"
              @scrolled="fetchCommodityListInfiniteScroll"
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
            </SelectSearch>
          </DataWrapper>
          <DataWrapper
            label="Status Pengiriman"
            optional
            class="col-span-2"
            tooltipTitle="Status Pengiriman"
            tooltipDescription="Status pengiriman berlaku untuk pengiriman dari Kota Asal FTZ. Isi dengan kondisi barang yang akan dikirimkan."
          >
            <CustomDropdown
              class="mt-1.5 w-full"
              v-model:isExpand="isOpenSelectStatus"
              :options="listGoodsStatus"
              @select="onSelectStatus"
              placeholder="Pilih status pengiriman yang akan dikirim"
              isCustomWidth
              isCustomMaxHeight
              :selectedItem="form.goodsStatus"
            />
          </DataWrapper>
          <DataWrapper
            label="No Registrasi Pajak (NPWP)"
            optional
            class="col-span-2"
            tooltipTitle="No. Registrasi Pajak (NPWP)"
            tooltipDescription="Wajib Pajak bisa individu atau perusahaan sesuai dengan yang sudah terdaftar."
          >
            <lp-input
              v-model="form.taxNumber"
              :format="formattedNPWP"
              placeholder="00.000.000.0-000.000"
              maxLength="20"
              show-max-length
            />
          </DataWrapper>
        </template>
        <template v-if="form.isFtz">
          <hr class="mt-3 col-span-4 border-gray-lp-400" />
          <Title class="col-span-4" label="Free Trade Zone" />
          <DataWrapper
            label="Piece Per Pack"
            asterisk
            tooltipTitle="Piece Per Pack"
            tooltipDescription="Piece per pack adalah jumlah barang yang ada dalam satu koli."
            class="col-span-2"
            :disabled="!form.isFtzEditable"
          >
            <lp-input
              v-model="form.sttPiecePerPack"
              :format="formatPiecePerPack"
              placeholder="Masukan piece per pack"
            />
          </DataWrapper>
          <DataWrapper
            label="Komoditas Selanjutnya"
            asterisk
            tooltipTitle="Komoditas Selanjutnya"
            tooltipDescription="Isi dengan komoditas barang yang ada dalam satu koli."
            class="col-span-2"
          >
            <lp-input
              v-model="form.sttNextCommodity"
              placeholder="Masukan komoditas selanjutnya"
              :disabled="!form.isFtzEditable"
            />
          </DataWrapper>
        </template>
      </div>
    </template>
    <template #footer>
      <div class="items-center justify-end flex flex-row">
        <Estimation
          :form="form"
          @onSubmit="onSubmitEditAddress"
          :disabledSubmit="disabledSubmit"
          :key="estimationKey"
          :posIDForInternal="posIDForInternal"
        />
      </div>
    </template>
  </ModalV2>
</template>
<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import Estimation from "./estimation.vue";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import {
  CustomProcessEditAddressForm,
  RequestPatchReverseDestination,
} from "@/domain/entities/CustomProcess";
import { PatchReverseDestinationApiRequest } from "@/data/payload/api/CustomProcessApiRequest";
import { CustomProcessController } from "@/app/ui/controllers/CustomProcessController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import convertPhoneNumberV2 from "@/app/infrastructures/misc/common-library/ConvertPhoneNumberV2";
import { DistrictData } from "@/domain/entities/Location";
import { ClientPartnerOptions } from "@/domain/entities/CnManifest";
import debounce from "lodash/debounce";
import { PartnerController } from "@/app/ui/controllers/PartnerController";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { OptionsClass } from "@/domain/entities/MainApp";
import { CommodityController } from "@/app/ui/controllers/CommodityController";
import { RequestListCommodity } from "@/data/payload/api/CommodityApiRequest";
import { formattedNPWP } from "@/app/infrastructures/misc/Utils";
import { ProductDeliveryData } from "@/domain/entities/Booking";
import { Commodity } from "@/domain/entities/Commodity";
import { FlagsFeatureShipmentC1 } from "@/feature-flags/flags-shipment-c1";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { Pagination } from '@/domain/entities/Pagination';
import { FlagsPermissionBooking } from "@/feature-flags/flag-booking";

class Props {
  defaultStt = prop<CustomProcessEditAddressForm>({
    default: new CustomProcessEditAddressForm(),
  });
  posField = prop<boolean>({
    default: false,
  });
  posNameForInternal = prop<string>({
    default: "",
    type: String
  })
  posIDForInternal = prop<string>({
    default: "",
    type: String
  })
}

@Options({
  emits: ["close", "onSubmit"],
  components: {
    Estimation,
  },
})
export default class extends Vue.with(Props) {
  created() {
    this.form = JSON.parse(JSON.stringify(this.defaultStt));
  }

  mounted() {
    if (this.isMultipleConsigneePhone) {
      this.multipleConsigneePhone = this.form.consigneePhone;
       if (CustomProcessController.consigneePhone) {
        this.selectedItemConsigneePhone = CustomProcessController.consigneePhone;
       }
    }

    this.estimationKey++;
    this.fetchDetailPartner();
  }

  selectedItemConsigneePhone: any = "";

  multipleConsigneePhone: any = [];
  backupConsgineePhone: any = [];
  get accountData() {
    return AccountController.accountData;
  }

  onSelectConsigneePhone(data: any) {
   this.selectedItemConsigneePhone = data;
   CustomProcessController.setConsigneePhone(data || "");
  }

  get isMultipleConsigneePhone() {
    return Array.isArray(this.form.consigneePhone);
  }
  
  closeModal() {
    this.$emit("close", false);
  }

  estimationKey = 0;

  error = {
    consigneePhone: false,
  };

  formatNumber(value: string) {
    const newValue = value.replace(/^62|^0|\D+/g, "");
    return newValue.startsWith("0")
      ? newValue.slice(1, newValue.length)
      : newValue;
  }

  validateConsigneePhone(value: string) {
    this.error.consigneePhone = !/^\d+$/.test(value) || value.length < 8;
  }

  formatPiecePerPack(value: string) {
    return value.replace(/\D+/g, "").replace(/\D+/g, "");
  }

  // destination
  onSelectDistrict(data: DistrictData) {
    this.form.postalCode = data.destinationZipCode;
  }
  get isErrorCod() {
    return (
      this.form.statusStt === "REROUTE" &&
      !!this.form.sttIsCod?.match(/yes/gi) &&
      !!(this.form.destinationCity as DistrictData)?.isCod?.match(/no/gi)
    );
  }

  // product type
  filterProductsDelivery = debounce((search: string) => {
    BookingController.getProductsDelivery({
      search: search,
      page: 1,
      limit: 99,
      status: "active",
    });
  }, 250);
  get productsDelivery(): ProductDeliveryData[] {
    let flagFiltered = FlagsPermissionBooking.config_filter_product_list
      .getValue()
      .toUpperCase()
      .split(",")
      .map((item) => item.trim().toUpperCase());
    if (flagFiltered.includes(this.defaultStt.product)) {
      flagFiltered = flagFiltered.filter(
        (item) => item !== this.defaultStt.product
      );
    }
    const list = BookingController.productsDelivery.data.filter((product) => {
      return !flagFiltered.find((flag) => flag.toUpperCase() === product.name);
    });
    const productNames = list.map(p => p.name);
    const defaultProductName =
      this.defaultStt.product instanceof ProductDeliveryData
        ? this.defaultStt.product.name
        : this.defaultStt.product;
    if (!productNames.includes(defaultProductName)) {
      list.push(
        new ProductDeliveryData({
          name: defaultProductName,
        })
      );
    }

    return list;
  }
  get isLoadingProduct() {
    return BookingController.loadingProductsDelivery;
  }
  onSelectProduct(data: ProductDeliveryData) {
    this.form.product = data;
    this.form.sttIsInterpack = !!data.name?.match(/^INTERPACK$/);
  }

  dataCommodityList: Commodity[] = [];

  // comodities
  async getCommodityList() {
    const response = await CommodityController.getCommodityList(
      new RequestListCommodity()
    );

    this.dataCommodityList = response.data || [];
  }
  get commodities() {
    return this.dataCommodityList;
  }
  fetchCommodityList = debounce(async (search: string) => {
    const response = await CommodityController.getCommodityList(
      new RequestListCommodity({
        search: search,
      })
    );
    this.dataCommodityList = response.data;
  }, 250);

  async fetchCommodityListInfiniteScroll(search = "") {
    const newSearch =
      search === this.form.commodity.commodity_name ? "" : search;
    CommodityController.commodities.pagination.page++;
    const response = await CommodityController.getCommodityList(
      new RequestListCommodity({
        search: newSearch,
        page: CommodityController.commodities.pagination.page,
        commodityStatus: "active",
        limit: 20
      })
    );

    this.dataCommodityList.push(...response.data);
  }

  onSelectCommodity(data: Commodity) {
    if (!data) {
      this.form.commodity = this.defaultFormData.commodity;
      return;
    }
    this.form.commodity = data;
  }

  // status good
  isOpenSelectStatus = false;
  listGoodsStatus = [
    new OptionsClass({ name: "Ecommerce", value: "ecommerce" }),
    new OptionsClass({ name: "Produk lokal / Batam", value: "batam" }),
    new OptionsClass({ name: "Eks luar Batam / transit", value: "transit" }),
    new OptionsClass({ name: "Salah kirim / return", value: "return" }),
    new OptionsClass({ name: "Personal effect", value: "personal-effect" }),
  ];
  onSelectStatus(data: OptionsClass) {
    this.form.goodsStatus = data;
  }

  // tax number
  formattedNPWP(value: string) {
    return formattedNPWP(value.replace(/\D+/g, ""));
  }

  get paramsExcludeCountry(): string {
    return this.form.sttIsInterpack ? "ID" : "";
  }
  get isForwardArea(): boolean {
    return (
      this.defaultStt.sttIsDo &&
      !!(
        (this.form.destinationCity as DistrictData).type ||
        String(this.form.destinationCity)
      ).match(/^forward-area$/)
    );
  }
  get errorDistrictDestination(): string {
    if (this.isErrorCod) {
      return "Kecamatan & Kota Tujuan yang Anda masukkan belum menyediakan layanan COD, silakan ubah data";
    } else if (this.isForwardArea) {
      return "Kecamatan & Kota Tujuan yang Anda masukkan belum menyediakan layanan DO, silakan ubah data";
    }
    return "";
  }
  get isVisiblePostalCode(): boolean {
    return (
      this.form.sttIsInterpack &&
      !!(
        (this.form.product as ProductDeliveryData)?.name ||
        String(this.form.product)
      ).match(/^INTERPACK$/)
    );
  }

  get isLoadingShipmentDetail() {
    return ShipmentBookingController.isLoading;
  }

  get disabledSubmit() {
    return (
      this.error.consigneePhone ||
      !this.form.senderName ||
      !this.form.consigneeName ||
      !this.form.senderAddress ||
      !this.form.consigneeAddress ||
      !this.form.senderPhone ||
      !this.form.consigneePhone ||
      !this.form.originCity ||
      !this.form.destinationCity ||
      (this.form.sttIsInterpack &&
        (!this.form.postalCode || this.form.postalCode.length > 6)) ||
      !this.form.addressType ||
      this.isErrorCod ||
      this.isForwardArea ||
      (!this.posField && (!this.form.product || !this.form.commodity)) ||
      (this.form.taxNumber && this.form.taxNumber.length < 20) ||
      (this.form.isFtz &&
        (!String(this.form.sttPiecePerPack).match(/^\d+$/) ||
          !String(this.form.sttNextCommodity).length)) ||
      (this.posField && !this.selectedPartnerPos?.id) || 
      (this.multipleConsigneePhone.length && !this.selectedItemConsigneePhone?.value)
    );
  }

  form: CustomProcessEditAddressForm = new CustomProcessEditAddressForm();

  get dataSender() {
    const isReroute =
      this.form.statusStt === "REROUTE" ||
      (this.form.statusStt === "MISBOOKING" &&
        CustomProcessController.isInternal);
    return {
      name: isReroute
        ? this.form.senderName
        : this.accountData.account_type_detail.company_name,
      address: isReroute
        ? this.form.senderAddress
        : this.accountData.account_type_detail.address,
      phoneNumber: convertPhoneNumberV2(
        isReroute
          ? this.form.senderPhone
          : this.accountData.account_type_detail.partnerLocation.partner
              .partner_phone_number
      ),
      district: this.isInternal ? this.posNameForInternal : this.accountData.account_location.district_name,
    };
  }

  get defaultFormData() {
    return this.defaultStt;
  }

  onSubmitEditAddress() {
    this.closeModal();
    this.$emit("onSubmit", this.form);
    CustomProcessController.setIsEditAddress(true);
    this.onSubmitPatchReverseDestination();
  }

  async onSubmitPatchReverseDestination() {
    if (this.form.statusStt === "MISBOOKING") {
      CustomProcessController.setUnableProccessMisbooking(false);
      const payloadReverse = new RequestPatchReverseDestination({
        checkLastBalance: this.remarksMisbooking.includes("POS") ? true : false,
        totalTariff: this.dataDetail.totalTariff,
        bookedBy: this.remarksMisbooking.includes("POS")
          ? this.shipmentDetail.sttBookedById
          : 0,
        remarks: this.remarksMisbooking || "",
        sttProductType: typeof this.form.product === "object" ? this.form.product?.name : this.form.product ,
        returnCityCode: this.form.destinationCity?.cityCode || "",
        returnDistrictCode: this.form.destinationCity?.code || "",
        returnDistrictName: this.form.destinationCity?.name || "",
        returnReceiptAddress: this.form.consigneeAddress,
        returnReceiptAddressType: this.form.addressType,
        returnReceiptName: this.form.consigneeName,
        returnReceiptPhone: this.form.consigneePhone,
        sttDestinationZipCode:
          this.form.destinationCity?.destinationZipCode || "",
        sttCommodityCode: this.form.commodity?.commodity_code || "",
        sttGoodsStatus: this.form.goodsStatus,
        sttTaxNumber: this.form.taxNumber,
      });
      const resp = await CustomProcessController.onPatchReverseDestination({
        id: this.shipmentDetail.sttId,
        payload: new PatchReverseDestinationApiRequest({
          payload: payloadReverse,
        }),
      });
      CustomProcessController.setReverseDestination(payloadReverse);
      if (!resp.success && resp.response) {
        const isPosMinus = resp.response.response.data?.message?.id.toLowerCase().includes("pos untuk top up saldo") ? true : false
        CustomProcessController.setUnableProccessMisbooking(true);
        MainAppController.showMessageModal(
          new ModalMessageEntities({
            image: "image-modal-failed",
            title: isPosMinus ? "Saldo POS tidak mencukupi" : "Gagal Update!",
            message: resp.response.response.data?.message?.id,
            textSuccess: "Oke, Saya Mengerti",
            onSubmit: () => MainAppController.closeMessageModal(),
          })
        );
      }
    }
  }

  get remarksMisbooking() {
    return CustomProcessController.remarksMisbooking;
  }

  get shipmentDetail() {
    return CustomProcessController.shipmentDetail;
  }

  get dataDetail() {
    return BookingController.estimationPrice;
  }

  get paramsType() {
    return this.form.sttIsDo ? "within-city,forward-area" : "";
  }

  get parentId() {
    return AccountController.accountData.account_type_detail.id;
  }

  isLoadingPartners = true;
  selectedPartnerPos: any = "";
  partnersData: ClientPartnerOptions[] = [];
  filterPartners = debounce(async (search: string) => {
    this.isLoadingPartners = true;
    const resp = await PartnerController.fetchPartnerApi({
      search: search,
      page: 1,
      limit: 10,
      type: "pos",
      parentId: this.parentId,
      status: "not-banned",
    });
    this.partnersData = resp.filter((key: ClientPartnerOptions) =>
      key.contractStatus.match(/^active|^nearly-expired/gi)
    );
    this.isLoadingPartners = false;
  }, 250);
  onChangePartner = debounce((value: ClientPartnerOptions) => {
    this.selectedPartnerPos = value;
    this.form.sttBookedBy = value.id;
  });

  // check is user has pos reverse journey
  get isUserHasPartnerPos() {
    return !!this.accountData.account_type_detail.partnerIdSttReturn;
  }

  async fetchDetailPartner() {
    if (this.isUserHasPartnerPos) {
      const partnerDetail = await PartnerController.fetchPartnerDetail({
        id: this.parentId,
        tieringLevel: false,
      });
      this.selectedPartnerPos = {
        id: partnerDetail.partnerIdSttReturn,
        name: partnerDetail.partnerNameSttReturn,
      };
      this.form.sttBookedBy = partnerDetail.partnerIdSttReturn;
    }
  }

  get isCodRetail() {
    return (
      this.form.sttIsCod.toLowerCase() === "yes" &&
      this.form.statusStt === "RTS" &&
      (this.sttCodRetail || this.sttCodCaRetail)
    );
  }

  get sttCodRetail() {
    return (
      this.form.sttNumber.toLocaleLowerCase().match(/^11lp/gi) ||
      this.form.sttNumber.toLowerCase().match(/^10lp/gi)
    );
  }
  get sttCodCaRetail() {
    return this.form.shipmentId.match(/^ARA|^ARB/gi);
  }

  get productsDeliveryWithoutOnePack() {
    return this.productsDelivery.filter(
      (e: ProductDeliveryData) => e.name !== "ONEPACK"
    );
  }

  get isHiddenOnepack() {
    return this.sttCodRetail;
  }

  get shipmentC1SpecialCod() {
    return (
      this.form.shipmentId.startsWith(
        FlagsFeatureShipmentC1.feature_shipment_c1.getValue()
      ) &&
      this.form.sttIsCod.toLowerCase() === "yes" &&
      this.form.codHandling.toLowerCase() === "specialcod"
    );
  }

  get shipmentFavoritCodDfod() {
    return (
      this.form.shipmentId.match(/^AP|^AS/gi) && this.CodDfodValue !== "non-cod"
    );
  }

  get CodDfodValue() {
    return this.form.sttIsCod.toLowerCase() === "yes" && !this.form.sttIsDfod
      ? "cod"
      : this.form.sttIsCod.toLowerCase() === "yes" && this.form.sttIsDfod
      ? "dfod"
      : "non-cod";
  }

  get isInternal() {
    return AccountController.accountData.isInternalAccount;
  }
}
</script>
