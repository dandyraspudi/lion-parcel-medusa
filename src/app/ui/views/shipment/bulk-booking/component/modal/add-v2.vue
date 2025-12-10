<template>
  <div class="font-montserrat">
    <div
      class="justify-end items-center flex fixed inset-0 z-40 outline-none focus:outline-none"
    >
      <div
        class="relative w-5/12 h-screen flex flex-col justify-between bg-white"
      >
        <div>
          <div class="border-b border-gray-lp-400 py-4">
            <div class="px-8 inline-flex justify-between w-full">
              <div class="font-semibold text-20px mr-4">Upload bulk booking</div>
              <img
                src="@/app/ui/assets/svg/x.svg"
                class="w-4 cursor-pointer"
                @click="onClose"
                alt="x"
              />
            </div>
          </div>
          <div class="px-8 py-4 overflow-auto h-screen pb-32">
            <DataWrapper label="Nama aktivitas" class="mt-5">
              <lp-input
                v-model="form.activityName"
                placeholder="Masukan nama aktivitas"
                maxLength="56"
                show-max-length
              />
            </DataWrapper>
            <DataWrapper v-show="this.handleAccountTypePartner && clientDataNamePosLength" class="mt-4" label="Tipe booking">
              <div class="flex flex-row text-12px xxl:text-14px relative">
                <div
                  v-for="option in partnerTypeOptions"
                  :key="option.value"
                  class="flex flex-col gap-y-4 mx-2 my-4 city-exclude-radio w-1/2"
                >
                  <div class="p-field-radiobutton gap-x-3 flex flex-row">
                    <RadioButton
                      :id="`radio-${option.value}`"
                      name="partner-type"
                      :value="option.value"
                      v-model="partnerType"
                      @change="onChangePartnerTypeValue(option.value)"
                    />
                    <label :for="`radio-${option.value}`" class="cursor-pointer">{{
                      option.name
                    }}</label>
                  </div>
                </div>
              </div>
            </DataWrapper>
            <SectionFilterClient
              v-show="(handleAccountTypePartner && clientDataNamePosLength && partnerType === 'client')|| handleAccountTypeInternal || handleAccountTypeClient"
              v-model="form"
              :isDaftarClient="false"
              :isBorder="false"
              isTitleUnormal
              :isDisabled="handleAccountTypeClient"
              @filter="setClientIsFiltered"
              :isFirstLanding="!isClientFiltered"
            />
            <div class="border border-gray-1400 rounded-md">
              <div class="bg-gray-lp-1000 p-4">
                <h2 class="text-black-lp-300 text-16px font-semibold">
                  Antisipasi data template yang kosong dengan fitur ini!
                </h2>
                <p class="text-14px text-gray-lp-600">
                  Anda dapat mengisi jenis pengiriman, layanan, komoditas, dan
                  asuransi untuk melengkapi kolom yang kosong pada template
                  booking!
                </p>
              </div>
              <div class="p-4">
                <h2 v-show="!this.handleAccountTypeClient" class="text-black-lp-300 text-14px font-semibold">
                  Data Pengirim
                </h2>

                <div v-show="!this.handleAccountTypeClient" class="border border-gray-lp-1400 rounded-md mt-2">
                  <div class="p-6">

                    <div class="flex w-full">
                      <div v-show="handleAccountTypePartner && partnerType !== 'client'" class="w-6/12 mt-2 pr-2">
                        <DataWrapper label="Nama pengirim"> 
                          <LpInput
                            placeholder="Masukkan nama pengirim"
                            v-model="senderName"
                            @change="setSenderName"
                          />
                        </DataWrapper>
                      </div>

                      <div :class="`${handleAccountTypePartner && partnerType !== 'client' ? 'w-6/12' : 'w-full'} mt-2 mr-2`">
                        <DataWrapper label="Nomor handphone" class="w-full">
                          <SelectPhoneCountry
                            column="PhoneNumber"
                            :error="errorPhoneSender"
                            :phone="form.phoneNumber"
                            :code="phoneNumberCode"
                            @setPhone="setPhoneNumber"
                            @setPhoneCode="setPhoneCodeNumber"
                            @setErrorPhoneCode="setErrorPhoneNumberCode"
                          />
                        </DataWrapper>
                        <div
                          v-show="
                            errorPhoneSender.success && errorPhoneSender.message
                          "
                          class="flex gap-x-2 pl-1 py-2 text-14px text-green-lp-400"
                        >
                          <img
                            src="@/app/ui/assets/svg/check-circle.svg"
                            class="w-4.5 max-w-none"
                            alt="exclamation-triangle-red"
                          />
                          {{ errorPhoneSender.message }}
                        </div>
                      </div>
                    </div>

                    <DataWrapper :label="'Alamat'" class="w-full mr-4 mt-2">
                      <lp-input
                        type="textarea"
                        v-model="form.address"
                        :preventEnterTextArea="true"
                        :maxLength="255"
                        :minLength="3"
                        showMaxLength
                        :format="replaceNewLine"
                        placeholder="Masukkan alamat"
                        textAreaRows="1"
                      />
                    </DataWrapper>
                  </div>
                </div>

                <h2 class="text-black-lp-300 text-14px font-semibold mt-2">
                  Jenis pengiriman
                </h2>

                <SelectSearch
                  @focus="fetchProduct"
                  class="mt-1.5"
                  @filter="filterProduct"
                  :isLoading="isLoadingProduct"
                  :options="productOptions"
                  keyName="name"
                  keyValue="name"
                  placeholder="Pilih jenis pengiriman"
                  v-model="form.product"
                />

                <div class="grid grid-cols-3 gap-x-4 mt-2">
                  <div
                    v-for="option in deliveryFeeTypes"
                    :key="option.value"
                    :class="`
                            h-full
                            rounded-xl
                            py-1
                            px-1
                            font-montserrat
                            cursor-pointer
                            ${
                              isTabActive(option.value)
                                ? 'border border-red-lp-300 bg-red-lp-50'
                                : option.disabled
                                ? 'bg-gray-lp-200 border border-gray-lp-1400 cursor-not-allowed'
                                : 'bg-white border border-gray-lp-1400'
                            }
                            flex
                            justify-center
                            `"
                    @click="
                      option.disabled
                        ? null
                        : onChangeDeliveryFeeType(option.value)
                    "
                  >
                    <div
                      class="flex flex-row items-center text-center justify-center gap-x-2"
                    >
                      <img
                        v-if="option.logo"
                        :src="
                          require(`@/app/ui/assets/svg/${option.logo}${
                            option.disabled ? '-inactive' : ''
                          }.svg`)
                        "
                        class="max-w-none w-12 mr-2"
                        alt="delivery-types"
                      />
                      <p
                        :class="`
                            text-10px
                            text-center
                        ${option.disabled ? 'text-gray-lp-600' : 'text-black'}
                            xxl:text-12px font-medium`"
                      >
                        {{ option.name }}
                      </p>
                    </div>
                  </div>
                </div>

                <div class="flex w-full">
                  <div class="w-6/12 mt-2">
                    <DataWrapper label="Komoditas">
                      <SelectSearch
                        @focus="fetchCommodity"
                        class="mt-1.5"
                        @filter="filterCommodity"
                        :isLoading="isLoadingCommodity"
                        :options="commodityOptions"
                        keyName="name"
                        keyValue="code"
                        placeholder="Pilih komoditas"
                        v-model="form.commodity"
                        useInfiniteScroll
                        @scrolled="fetchCommodityInfiniteScroll"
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

                  <div class="w-6/12 mt-2 pl-2">
                    <DataWrapper :fontSize="12" label="Asuransi">
                      <div :class="`mt-4 text-left`">
                        <Checkbox
                          id="insurance"
                          v-model="form.insurance"
                          :binary="true"
                        />
                        <label
                          :class="`ml-2 text-px xxl:text-14px text-black-lp-100 font-normal`"
                        >
                          Asuransi Pengiriman
                        </label>
                      </div>
                    </DataWrapper>
                  </div>
                </div>
              </div>
            </div>
            <DataWrapper label="" class="my-5">
              <UploadFile
                v-model:modelValue="form.archiveFile"
                v-model:isClear="isClearFile"
                type="xlsx"
                :maxRows="maxRow"
                :isDraggable="false"
                :headerTemplate="headerTemplate"
              >
              </UploadFile>
            </DataWrapper>
          </div>
        </div>
        <div
          class="w-full z-20 absolute bottom-0 items-center flex flex-row rounded-b-md text-xs bg-gray-lp-700 px-8 py-4"
        >
          <button-outline
            custom="bg-white px-12 border border-red-lp-100 text-red-lp-200 mr-4 w-full"
            title="Batal"
            @click="onClose"
          />
          <button-fill
            custom="px-12 bg-red-lp-200 w-full"
            title="Upload"
            :isDisabled="isDisabled"
            :onClick="_onAdd"
          />
        </div>
      </div>
    </div>
    <div class="opacity-50 fixed inset-0 z-30 bg-black"></div>
  </div>

  <!-- Modal Success -->
  <Modal
    v-show="resultUpload === 'success' || resultUpload === 'uploading'"
    title="Upload bulk booking berhasil!"
    :onSubmit="onCloseUploadBulkBooking"
    :message="`“Bulk Upload booking” berhasil terupload.`"
    image="image-modal-success"
    textSuccess="OK"
    class="px-8"
  />

  <!-- Modal Error Partial -->
  <Modal
    v-show="resultUpload === 'partially'"
    title="Upload bulk booking berhasil!"
    :onSubmit="onCloseUploadBulkBooking"
    :message="`Beberapa data pengiriman berhasil terbooking menjadi STT, namun terdapat kegagalan pada beberapa data. Silahkan download untuk mengatahui kesalahan.`"
    image="image-modal-warning"
    textSuccess="OK"
    class="px-8"
  />

  <!-- Modal Error Failed -->
  <Modal
    v-show="resultUpload === 'failed'"
    title="Upload bulk booking gagal !"
    :onSubmit="onCloseUploadBulkBooking"
    :message="`Data pada berkas pengiriman gagal terbooking.`"
    image="image-modal-failed"
    textSuccess="OK"
    class="px-8"
  />

  <ErrorMessage
    :onTryAgain="_onAdd"
    :onCancel="onCloseErrorUpload"
    v-if="isUploadFailed"
    modal
    :errorType="resultUpload"
  />
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { PropType } from "vue";
import { Vue, Options } from "vue-class-component";
import debounce from "lodash/debounce";
import UploadFile from "@/app/ui/components/upload-file-v2/index.vue";
import { PosClientController } from "@/app/ui/controllers/PosClientController";
import { BulkBookingController } from "@/app/ui/controllers/BulkBookingController";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";
import SectionFilterClient from "@/app/ui/views/shipment/booking/create-booking-v2/components/section-filter-client.vue";
import SelectPhoneCountry from "@/app/ui/views/shipment/booking/component/select-phone-country.vue";
import removeNewLineWhitespace from "@/app/infrastructures/misc/common-library/RemoveNewLineWhitespace";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { CommodityController } from "@/app/ui/controllers/CommodityController";
import { RequestListCommodity } from "@/data/payload/api/CommodityApiRequest";
import Checkbox from "primevue/checkbox";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { PartnerController } from "@/app/ui/controllers/PartnerController";
import DataWrapper from "@/app/ui/components/data-wrapper/index.vue";
import RadioButton from "primevue/radiobutton";
import convertPhoneNumberV2 from "@/app/infrastructures/misc/common-library/ConvertPhoneNumberV2";
import { Commodity } from '@/domain/entities/Commodity';

@Options({
  components: {
    UploadFile,
    SectionFilterClient,
    SelectPhoneCountry,
    Checkbox,
    RadioButton
  },
  emits: ["request"],
  props: {
    onClose: {
      default: Function as PropType<() => void>,
      type: Function,
    },
    pagination: {
      type: Object,
      default: () => {
        return {
          page: 1,
          limit: 5,
        };
      },
    },
  },
})
export default class ModalBulkBooking extends Vue {
  props: any = this.$props;
  get form(): any {
    return BulkBookingController.form;
  }
  maxRow = 100;
  isClientFiltered = false
  clientPosLength = 0
  senderName = ""

  mounted() {
    BulkBookingController.setStatusClearFile(false);
    this.fetchdDataClients("", undefined, true);
    this.setClientName();
  }

  setSenderName(value: string) {
    this.form.clientName = { name: value }
  }

  get clientDataNamePosLength() {
    if (this.clientPosLength === 0) {
      this.clientPosLength = PartnerController.clientDataNamePOS.data.length
    }
    return !this.isClientFiltered ? PartnerController.clientDataNamePOS.data : this.clientPosLength;
  }

  get handleAccountTypePartner() {
    return this.getAccount.accountType === "partner"
  }

  get handleAccountTypeInternal() {
    return this.getAccount.accountType === "internal"
  }

  get handleAccountTypeClient() {
    return this.getAccount.accountType === "client"
  }

  get isClearFile() {
    return BulkBookingController.isClearFile;
  }

  //  Is disabled
  get isDisabled() {
    return (
      !this.form.activityName ||
      typeof this.form.archiveFile !== "object" ||
      !this.form.clientName?.name ||
      !this.form.phoneNumber ||
      !this.form.address ||
      !this.form.product ||
      !this.deliveryFeeType ||
      !this.form.commodity
    );
  }

  get accountType() {
    return AccountController.accountData.account_type.toLowerCase();
  }

  get headerTemplate() {
    if (AccountController.accountData.isPosAccount && this.partnerType === 'pos') {
      return [
        "No Manual STT",
        "Kecamatan Tujuan",
        "Kode Pos Tujuan",
        "Nama Pengirim",
        "Alamat Pengirim",
        "No Telp Pengirim",
        "Nama Penerima",
        "Alamat Penerima",
        "Tipe Alamat",
        "No Telp Penerima",
        "Total Koli",
        "Total Berat",
        "Komoditas",
        "Jenis Pengiriman",
        "Harga Barang"
      ];
    } else {
      return [
        "Shipment ID",
        "External Number",
        "No Manual STT",
        "Kecamatan Tujuan",
        "Kode Pos Tujuan",
        "Nama Pengirim",
        "Alamat Pengirim",
        "No Telp Pengirim",
        "Nama Penerima",
        "Alamat Penerima",
        "Tipe Alamat",
        "No Telp Penerima",
        "Total Koli",
        "Total Berat",
        "Komoditas",
        "Jenis Pengiriman",
        "Harga Barang",
        "COD Amount"
      ];
    }
  }

  resultUpload = "";
  async _onAdd() {
    if (this.handleAccountTypeClient || this.handleAccountTypeInternal) {
      this.partnerType = "client"
    }
    const resp = await BulkBookingController.uploadBulkBooking({
        activityName: this.form.activityName,
        archiveFile: this.form.archiveFile,
        archiveType: "stt",
        bulkBookingTemplateType: "genesis_template",
        bulkBookingToPartnerId: this.form.clientName?.id || 0,
        bulkBookingSenderName: this.form.clientName?.name,
        bulkBookingTypePartner: this.partnerType,
        bulkBookingSenderPhone: `${this.phoneNumberCode}${this.form.phoneNumber}`,
        bulkBookingSenderAddress: this.form.address,
        bulkBookingProductType: this.form.product?.name,
        bulkBookingDeliveryType: this.deliveryFeeType,
        bulkBookingCommodityCode: this.form.commodity?.code,
        bulkBookingIsUseInsurance: this.form.insurance || false
    });
    this.resultUpload = resp?.message;
    this.resetForm();
    GTMCommonEvent("upload_bulk_booking_upload_clicked");
  }

  resetForm() {
    const reset = {
      type: "Bulk Booking",
      activityName: "",
      archiveFile: "",
      clientName: "",
      formatTemplate: "",
      address: "",
      phoneNumber: "",
      product: "",
      insurance: false,
      commodity: ""
    };
    this.deliveryFeeType = "non-cod";
    this.phoneNumberCode = "+62";
    this.senderName = "";
    BulkBookingController.setFormAddBulkBooking(reset);
    BulkBookingController.setStatusClearFile(false);
    if (this.handleAccountTypeClient) {
      this.setClientName();
    }
  }
  get isUploadFailed() {
    return this.resultUpload === "internet" || this.resultUpload === "server";
  }
  onCloseErrorUpload() {
    this.resultUpload = "";
  }

  get isOpenBulkBooking() {
    return BulkBookingController.IsOpenUploadBulkBooking;
  }

  goToBulkDownload() {
    this.$router.push("/bulk-action/bulk-download");
  }

  onCloseUploadBulkBooking() {
    this.props.pagination.page = 1;
    this.$emit("request");
    BulkBookingController.setIsOpenUploadBulkBooking(false);
  }

  created() {
    BulkBookingController.setClientName("");
  }

  isOpenSelect = false;
  onOpenSelect() {
    this.isOpenSelect = true;
  }

  onCloseSelect() {
    this.isOpenSelect = false;
  }

  get posClientList() {
    const list = [
      {
        id: 0,
        name: "Pilih client / partner",
        status: "",
        isBanned: false,
        type: "",
      },
    ];
    PosClientController.posList.list.forEach((item: any) => {
      if (item.type !== "pos")
        list.push({
          id: item.id,
          name: item.name,
          status: item.status,
          isBanned: item.isBanned,
          type: item.type,
        });
    });
    return list;
  }

  fetchPosClient = debounce((search: string) => {
    if (search.length > 2 || !search) {
      PosClientController.getPosClientList(search);
    }
  });

  get isLoadingPosClient() {
    return PosClientController.isLoading;
  }

  get listTemplate() {
    return [
      {
        name: "Pilih Template Format",
        value: "",
      },
      {
        name: "Genesis Template",
        value: "genesis_template",
      },
      {
        name: "Client Template",
        value: "client_template",
      },
    ];
  }
  isOpenSelectTemplate = false;
  get filterTemplate() {
    return this.form.formatTemplate;
  }

  onOpenSelectTemplate() {
    this.isOpenSelectTemplate = true;
  }
  onCloseSelectTemplate() {
    this.isOpenSelectTemplate = false;
  }
  onSelectTemplate(name: string, value: string) {
    BulkBookingController.setFormatTemplate(value);
    this.onCloseSelectTemplate();
  }

  error = {
    phoneNumber: false,
    phoneNumberCode: false,
    successPhoneNumber: false,
    errorMessagePhoneNumber: false,
    email: false,
  };

  get errorPhoneSender() {
    return {
      success: this.error.successPhoneNumber,
      errorPhone: this.error.phoneNumber,
      errorPhoneCode: this.error.phoneNumberCode,
      message: this.error.errorMessagePhoneNumber,
    };
  }

  phoneNumber = "";
  phoneNumberCode = "+62";
  validPhoneNumber = true;

  setPhoneNumber(val: string) {
    this.form.phoneNumber = val;
  }

  setPhoneCodeNumber(val: string) {
    this.phoneNumberCode = val;
  }

  setErrorPhoneNumberCode(status: boolean) {
    this.error.phoneNumberCode = status;
  }

  replaceNewLine(value: string) {
    return removeNewLineWhitespace(value, " ");
  }

  fetchProduct(search: string) {
    BookingController.getProductsDelivery({
      search: search,
      page: 1,
      limit: 99,
      status: "active",
    });
  }
  filterProduct = debounce((search: string) => {
    this.fetchProduct(search);
  }, 250);
  get productOptions() {
    return [
      ...BookingController.productsDelivery.data.map((e: any) => ({
        id: e.id,
        name: e.name,
      })),
    ];
  }

  get isLoadingProduct() {
    return BookingController.loadingProductsDelivery;
  }

  get deliveryFeeTypes() {
    return [
      { name: "Non COD", value: "non-cod", disabled: false, logo: "" },
      {
        name: "Cash On Delivery",
        value: "cod",
        disabled: false,
        logo: "cod-badge",
      },
      {
        name: "Delivery Fee on Delivery",
        value: "dfod",
        disabled: false,
        logo: "dfod-badge",
      },
    ];
  }

  deliveryFeeType = "non-cod";
  isTabActive(value: string) {
    return value === this.deliveryFeeType;
  }

  async onChangeDeliveryFeeType(value: string) {
    this.deliveryFeeType = value;
  }

  dataCommodityList: Commodity[] = [];

  async fetchCommodity(search: string) {
    const response = await CommodityController.getCommodityList(
      new RequestListCommodity({
        search: search,
        commodityStatus: "active",
      })
    );

    this.dataCommodityList = response.data;
  }

  filterCommodity = debounce((search: string) => {
    this.fetchCommodity(search);
  }, 250);

  async fetchCommodityInfiniteScroll(search = "") {
    const newSearch = search === this.form.commodity.name ? "" : search;
    CommodityController.commodities.pagination.page++;
    const response = await CommodityController.getCommodityList(
      new RequestListCommodity({
        search: newSearch,
        commodityStatus: "active",
        page: CommodityController.commodities.pagination.page
      })
    );

    this.dataCommodityList.push(...response.data);
  }

  get commodityOptions() {
    return [
      ...this.dataCommodityList.map((item) => {
        return {
          id: item.commodity_id,
          name: item.commodity_name,
          code: item.commodity_code,
          isQuarantine: item.isQuarantine,
          isDangerousGoods: item.isDangerousGoods
        };
      }),
    ];
  }
  get isLoadingCommodity() {
    return CommodityController.isLoading;
    }

  get getAccount(): any {
    return {
      accountType: AccountController.accountData.account_type,
      cityCode: AccountController.accountData.account_type_detail
        .partnerLocation
        ? AccountController.accountData.account_type_detail.partnerLocation
            .city_code
        : "",
      accountClientId: AccountController.accountData.account_type_detail.id
        ? AccountController.accountData.account_type_detail.id
        : "",
      isCodBooking:
        AccountController.accountData.account_type_detail.partnerIsCodBooking,
      accountTypeDetail: AccountController.accountData.account_type_detail,
    };
  }

  async fetchdDataClients(search: string, isDirectory = false, isApiCbp = false) {
    if (
      this.getAccount.accountType === "partner"
    ) {
      await PartnerController.getClientNamePOS({
        search,
        page: 1,
        limit: 10,
        isBranch: true,
        isApiCbp: isApiCbp,
        packageType: "",
        cityCode: "",
        isDirectory,
      });
    }
  }

  //partner type

  partnerType = "pos";
  partnerTypeOptions = [
    {
      name: "Retail",
      value: "pos"
    },
    {
      name: "Klien/Partner",
      value: "client"
    }
  ];

  onChangePartnerTypeValue(value: string) {
    this.partnerType = value;
  }

  setClientName() {
    if (this.handleAccountTypeClient) {
      this.form.clientName = { name: this.getAccount.accountTypeDetail.company_name, id: this.getAccount.accountTypeDetail.id }
      this.form.address = this.getAccount.accountTypeDetail.address
      this.form.phoneNumber = convertPhoneNumberV2(this.getAccount.accountTypeDetail.phone)
    }
  }
  setClientIsFiltered() {
    this.isClientFiltered = true
  }
}
</script>
