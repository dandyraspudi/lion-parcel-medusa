<template>
  <div class="font-montserrat">
    <div
      class="justify-end items-center flex overflow-hidden fixed inset-0 z-40 outline-none focus:outline-none"
      :class="{'pb-4': isShowRunningText}"
    >
      <div class="relative md:w-8/12 lg:w-5/12 flex flex-col h-screen bg-white">
        <div class="border-b py-4 border-gray-lp-400">
          <div class="px-8 inline-flex justify-between w-full">
            <div class="font-semibold text-20px mr-4">
              Upload Berkas
            </div>
            <img
              src="@/app/ui/assets/svg/x.svg"
              class="w-4 cursor-pointer"
              @click="onCloseWithReset"
              alt="x"
            />
          </div>
        </div>
        <div class="px-8 pt-4 overflow-auto pb-20">
          <div class="text-12px xxl:text-14px text-gray-lp-500">
            Pastikan selalu data yang Anda masukkan benar dan sesuai dengan
            filenya. Ikuti langsung cara mengisi template bulk upload
            <span class="text-red-lp-200 cursor-pointer" @click="directTemplate"
              >disini</span
            >
          </div>
          <div class="flex flex-col my-4">
            <div class="font-semibold text-12px xxl:text-14px text-gray-lp-300">
              Tipe Berkas
            </div>
            <Select
              :dataSelect="typeData"
              :onOpenSelect="onOpenTypeSelect"
              :onCloseSelect="onCloseTypeSelect"
              :onChooseSelect="onSelectType"
              :value="typeName"
              :isOpenMenu="typeSelect"
              class="text-12px xxl:text-14px my-2 z-20"
              style="width: 18rem"
              :longTrim="30"
            />
          </div>
          <DataWrapper
            v-if="archiveType === 'update-retail-rate'"
            label="Status Versi"
          >
            <CustomDropdown
              v-model:isExpand="statusVersionSelect"
              :options="statusVersionData"
              @select="onSelectStatusVersion"
              :selectedItem="statusVersion"
              style="width: 18rem; margin-top: 8px;"
            />
          </DataWrapper>
          <div class="flex flex-col my-4">
            <div class="font-semibold text-12px xxl:text-14px text-gray-lp-300">
              Nama Aktivitas
            </div>
            <div class="inline-block relative z-10 w-full my-2 mr-4">
              <input
                v-model="activityName"
                class="block appearance-none text-12px xxl:text-14px w-full bg-white border border-gray-lp-400 px-4 py-2 xxl:py-2.5 pr-16 rounded shadow leading-tight focus:outline-none"
                :maxlength="56"
                placeholder="Masukkan nama aktivitas upload"
              />
              <div
                class="cursor-pointer absolute inset-y-0 right-0 flex items-center px-2 text-gray-lp-500 mr-2 text-12px"
                @click="onClear"
              >
                {{ activityName.length }}/56
              </div>
            </div>
          </div>
          <DataWrapper label="Status Commodity Surcharge" v-if="archiveType === 'update-commodity-surcharge'">
            <div class="z-10 w-full my-2 mr-4">
              <div class="text-12px xxl:text-14px text-gray-lp-500 w-full pr-16 leading-tight">
                Pilih salah satu status commodity Surcharge yang ingin Anda Update
              </div>
              <div class="flex flex-row gap-x-16 mt-1">
                <div
                  v-for="option in statusSurcharges"
                  :key="option.value"
                  class="flex flex-col gap-y-4 mx-2 my-4 city-exclude-radio"
                >
                  <div class="p-field-radiobutton gap-x-3 flex flex-row">
                    <RadioButton
                      :id="`radio-${option.value}`"
                      name="surcharge-status"
                      :value="option.value"
                      v-model="statusSurcharge"
                      @change="onChangeStatusSurcharge(option.value)"
                    />
                    <label :for="`radio-${option.value}`" class="cursor-pointer">{{
                      option.name
                    }}</label>
                  </div>
                </div>
              </div>
            </div>
          </DataWrapper>
          <DataWrapper
            v-if="archiveType.match(/^update-custom-status$/gi)"
            label="Status Terbaru"
            asterisk
          >
            <CustomDropdown
              v-model:isExpand="isExpandCustomStatus"
              :selectedItem="customStatusOption"
              :options="customStatusOptionData"
              @select="onSelectCustomStatusOption"
              placeholder="Pilih Status"
              class="w-full my-2"
            />
          </DataWrapper>
          <DataWrapper
            v-if="archiveType.match(/^update-promo-discount$/gi)"
            label="Status Promo"
            caption="Pilih salah satu status promo yang ingin Anda Update"
            class="my-6"
          >
            <div class="blok text-14px space-y-2 mt-2">
              <p class="text-gray-lp-500">
                Pilih salah satu status promo yang ingin Anda Update
              </p>
              <div class="flex flex-row gap-x-16 mt-3">
                <template v-for="item in promoStatusData" :key="item.value">
                  <LpRadioButton
                    v-model="archivePromoStatus"
                    :value="item.value"
                    :label="item.name"
                  />
                </template>
              </div>
            </div>
          </DataWrapper>
          <div v-if="archiveType.includes('retail-rate')">
            <div class="flex flex-col my-4">
              <div
                class="font-semibold text-12px xxl:text-14px text-gray-lp-300"
              >
                Nama Versi Retail Base Rate
              </div>
              <div
                v-if="archiveType === 'retail-rate'"
                class="inline-block relative z-10 w-full my-2 mr-4"
              >
                <div class="inline-block relative w-full">
                  <input
                    v-model="versionName"
                    @input="getVersionName"
                    placeholder="Masukkan nama versi"
                    :class="
                      `block appearance-none text-12px xxl:text-14px w-full bg-white border px-4 py-2 xxl:py-2.5 pr-12 rounded leading-tight focus:outline-none border-gray-lp-400 ${
                        !isVersionNameAvailable && versionName.length >= 3
                          ? 'shadow-input-error'
                          : 'shadow'
                      }`
                    "
                  />
                  <div
                    v-if="!isVersionNameAvailable && versionName.length >= 3"
                    class="absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 mr-2"
                  >
                    <img
                      src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
                      class="w-5"
                      alt="warning"
                    />
                  </div>
                </div>
              </div>
              <SelectSearchOriginDestination
                v-else
                placeholder="Ketik atau pilih nama versi"
                :value="versionNameValue"
                :dataSearch="versionNameList"
                :onSearch="onSearchVersionName"
                :onOpenSearch="onOpenVersionName"
                :onCloseSearch="onCloseVersionName"
                :onChooseSearch="onChooseSelectVersionName"
                :isOpenSearch="isVersionName"
                :notFound="versionNameList.length === 0"
                :noSpaceLeft="false"
                :noSpaceRight="true"
                :isError="
                  versionNameList.length === 0 && versionName.length >= 3
                "
                class="my-2"
              />
              <span
                class="text-red-lp-700 text-12px xxl:text-14px"
                v-show="!isVersionNameAvailable && versionName.length >= 3"
                >Nama versi harga sudah digunakan</span
              >
            </div>
          </div>
          <div v-if="archiveType.includes('client-location')">
            <div class="flex flex-col my-4">
              <div
                class="font-semibold text-12px xxl:text-14px text-gray-lp-300"
              >
                Nama Client
              </div>
              <SelectSearchOriginDestination
                placeholder="Ketik atau pilih nama client"
                :value="clientNameDisplay"
                :dataSearch="clientNameList"
                :onSearch="onSearchClientName"
                :onOpenSearch="onOpenClientName"
                :onCloseSearch="onCloseClientName"
                :onChooseSearch="onChooseSelectSearchClientName"
                :isOpenSearch="isClientName"
                :notFound="clientNameList.length === 0"
                :noSpaceLeft="false"
                :noSpaceRight="true"
                class="my-2"
              />
            </div>
          </div>
          <div class="flex flex-col my-4">
            <div class="font-semibold text-12px xxl:text-14px text-gray-lp-300">
              Berkas Lampiran
            </div>
            <UploadFile
              v-model:modelValue="archiveFile"
              v-model:isClear="isClearFile"
              :statusReset="statusReset"
              :checkColumn="checkColumn"
              v-bind="configUploadFile"
              :archiveType="archiveType"
            />
          </div>
          <div v-if="ableToViewPeriode">
            <div class="flex flex-col">
              <div
                class="font-semibold text-12px xxl:text-14px text-gray-lp-300"
              >
                Periode
                {{ periodTitle }}
              </div>
              <div class="z-10 w-full my-2 mr-4">
                <div
                  class="text-12px xxl:text-14px text-gray-lp-500 w-full pr-16 leading-tight"
                >
                  Periode {{ periodTitle }}
                  akan berlaku sesuai dengan tanggal periode yang dipilih.
                </div>
              </div>
              <div class="flex flex-col my-4">
                <div class="flex flex-row">
                  <div class="flex flex-col mr-2">
                    <div
                      class="font-semibold text-12px xxl:text-14px text-gray-lp-300"
                    >
                      Dimulai Dari
                    </div>
                    <div class="z-10 w-full my-2">
                      <Pickers
                        v-model="retailStart"
                        @selected="retailStart => inputDateStart(retailStart)"
                        :disabled="
                          invalidEndDate ||
                            archiveType === 'update-retail-rate' ||
                            archiveType === 'update-embargo' ||
                            archiveType === 'client-location-update' ||
                            (archiveType === 'update-commodity-surcharge' && statusSurcharge === 'active')
                        "
                        :minDate="
                          archiveType.includes('retail-rate')
                            ? null
                            : new Date(
                                new Date().setDate(new Date().getDate() + 1)
                              )
                        "
                      />
                    </div>
                  </div>
                  <div class="flex flex-col ml-2">
                    <div
                      class="font-semibold text-12px xxl:text-14px text-gray-lp-300"
                    >
                      Sampai
                    </div>
                    <div class="z-10 w-full my-2 mr-4">
                      <Pickers
                        v-model="retailEnd"
                        @selected="retailEnd => inputDateEnd(retailEnd)"
                        :disabled="
                          invalidStartDate ||
                            archiveType === 'update-retail-rate'
                        "
                        :minDate="minEndDate"
                      />
                    </div>
                  </div>
                </div>
                <span
                  class="text-red-lp-700 text-12px xxl:text-14px"
                  v-show="invalidStartDate"
                >
                  Tanggal mulai tidak boleh lebih atau sama dengan tanggal akhir
                </span>
                <span
                  class="text-red-lp-700 text-12px xxl:text-14px"
                  v-show="invalidEndDate"
                >
                  Tanggal akhir tidak boleh kurang atau sama dengan tanggal
                  mulai
                </span>
              </div>
              <div
                class="flex flex-col gap-y-3"
                v-if="
                  archiveType.includes('retail-rate') ||
                    archiveType.includes('create-commodity-surcharge') ||
                    archiveType.includes('update-commodity-surcharge')
                "
              >
                <div class="lp-checkbox p-field-checkbox flex items-center">
                  <Checkbox
                    id="agreement-city-rate"
                    v-model="agreementCityRate"
                    :binary="true"
                  />
                  <label
                    class="ml-2.5 text-12px text-gray-lp-300"
                    for="agreement-city-rate"
                  >
                    Saya telah mengunggah city rate
                  </label>
                </div>
                <div class="lp-checkbox p-field-checkbox flex items-center">
                  <Checkbox
                    id="agreement-district-rate"
                    v-model="agreementDistrictRate"
                    :binary="true"
                  />
                  <label
                    class="ml-2.5 text-12px text-gray-lp-300"
                    for="agreement-district-rate"
                  >
                    Saya telah mengunggah district rate
                  </label>
                </div>
              </div>
            </div>
          </div>
          <div v-if="archiveType.includes('update-retail-rate')">
            <div class="flex flex-col my-4">
              <div
                class="font-semibold text-12px xxl:text-14px text-gray-lp-300"
              >
                Tanggal Aktif Harga
              </div>
              <Pickers
                class="mt-3 w-6/12"
                v-model="rateActiveDate"
                :minDate="
                  new Date(new Date().setDate(new Date().getDate() + 1))
                "
              />
              <div
                class="text-12px xxl:text-14px text-gray-lp-500 w-full pr-16 leading-tight"
              >
                Tanggal mulainya harga terbaru
              </div>
            </div>
          </div>
        </div>
        <div
          class="w-full z-20 absolute bottom-0 items-center flex flex-row rounded-b-md text-xs bg-gray-lp-700 justify-center md:justify-end px-8 py-4"
        >
          <button-outline
            custom="bg-white px-12 border border-red-lp-100 text-red-lp-200 mr-4"
            title="Cancel"
            @click="onCloseWithReset"
          />
          <button-fill
            custom="px-12 bg-red-lp-200"
            title="Upload"
            @click="onSubmit"
            :isLoading="isLoading"
            :isDisabled="isDisabled"
          />
        </div>
      </div>
    </div>
    <div class="opacity-50 fixed inset-0 z-30 bg-black"></div>
    <div v-if="openNotification && !!allNotifications.length">
      <div
        v-for="(item, index) in allNotifications"
        :key="item"
        class="absolute z-50 flex flex-row max-w-sm text-12px xxl:text-14px top-0 right-0 mr-4 items-start py-4 px-4 shadow-lg border border-gray-lp-400 rounded-lg bg-white"
        :style="`margin-top: ${index * 100 + 20}px`"
      >
        <img
          :src="
            require(`@/app/ui/assets/svg/${
              type.toLowerCase().includes('sukses') ? 'success' : 'x-circle'
            }.svg`)
          "
          class="w-6 mr-2"
          alt=""
        />
        <div class="flex flex-col">
          <div class="font-semibold">{{ type }}</div>
          <div class="">
            {{ message }}
          </div>
        </div>
        <img
          src="@/app/ui/assets/svg/x.svg"
          class="w-4 ml-2 cursor-pointer"
          @click="onCloseNotification(index)"
          alt="x"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { BulkController } from "@/app/ui/controllers/BulkController";
import { BulkUploadType } from "@/app/infrastructures/misc/Utils";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import dateToDateString from "@/app/infrastructures/misc/common-library/DateToDateString";
import SelectSearchOriginDestination from "@/app/ui/components/select-search-origin-destination/index.vue";
import { BaseRateController } from "@/app/ui/controllers/BaseRateController";
import UploadFile from "@/app/ui/components/upload-file/index.vue";
import { ClientController } from "@/app/ui/controllers/ClientController";
import { RequestApiClientMappingList } from "@/domain/entities/Client";
import debounce from "lodash/debounce";
import Checkbox from "primevue/checkbox";
import { BulkUploadXlsxApiRequest } from "@/data/payload/api/BulkApiRequest";
import RadioButton from "primevue/radiobutton";
import { FlagsPermissionBulkUpload } from "@/feature-flags/bulk-upload";
import { FlagsMedusa } from '@/feature-flags/flags-misc-medusa';

@Options({
  name: "UploadForm",
  components: {
    SelectSearchOriginDestination,
    UploadFile,
    Checkbox,
    RadioButton
  }
})
export default class extends Vue {
  props: any = this.$props;
  // State Value
  archiveType = "";
  activityName = "";
  versionName = "";

  // Handle File
  archiveFile = "";
  isClearFile = false;

  typeName = "";
  get typeData() {
    return BulkUploadType.filter(item => {
      if (!item.permission) return true;
      else if (typeof item.permission === "string") {
        return checkRolePermission(item.permission);
      }
      return item.permission.isEnabled();
    });
  }

  get isShowRunningText() {
    return !!FlagsMedusa.information_running_text.getValue().replace(" | ", "");
  }
  typeSelect = false;
  onOpenTypeSelect() {
    this.typeSelect = true;
  }
  onCloseTypeSelect() {
    this.typeSelect = false;
  }
  statusReset = false;
  onSelectType(name: string, value: string) {
    this.typeName = name;
    this.archiveType = value;
    this.onCloseTypeSelect();
    this.statusReset = true;
    this.resetForm();
    if (this.archiveType.includes("client-location"))
      this.onChooseSelectSearchClientName("BOOKING API TEST CORPORATE", 2407);
  }
  get checkColumn(): { column: string; type: string }[] {
    if (this.archiveType.match(/retail-rate/gi)) {
      return [
        {
          column: "start_weight",
          type: "number"
        },
        {
          column: "end_weight",
          type: "number"
        },
        {
          column: "publish_rate",
          type: "number"
        },
        {
          column: "shipping_surcharge",
          type: "number"
        },
        {
          column: "document_surcharge",
          type: "number"
        },
        {
          column: "origin_forward_rate",
          type: "number"
        },
        {
          column: "destination_forward_rate",
          type: "number"
        }
      ];
    }
    return [];
  }

  // status version
  statusVersion = { name: "Aktif", value: "active" };
  get statusVersionData() {
    return [
      { name: "Aktif", value: "active" },
      { name: "Draft", value: "draft" },
      { name: "For Sales", value: "for-sales" }
    ];
  }
  statusVersionSelect = false;
  onOpenstatusVersionSelect() {
    this.statusVersionSelect = true;
  }
  onClosestatusVersionSelect() {
    this.statusVersionSelect = false;
  }
  onSelectStatusVersion(item: any) {
    this.statusVersion = item;
    this.onSearchVersionName("");
  }

  // Noification
  allNotifications: Array<any> = [];
  onOpenNotification() {
    this.allNotifications.unshift(this.allNotifications.length + 1);
    setTimeout(() => {
      this.allNotifications.pop();
      BulkController.setOpenNotification(false);
    }, 5000);
  }
  get openNotification() {
    return BulkController.openNotification;
  }

  onCloseNotification(i: number) {
    this.allNotifications.splice(i, 1);
  }

  get isLoading() {
    return BulkController.isLoading;
  }

  get message() {
    return BulkController.message;
  }

  get type() {
    return BulkController.type;
  }

  // Date
  invalidStartDate = false;
  invalidEndDate = false;

  get retailStart(): any {
    return BulkController.convertRetailStart;
  }
  get retailEnd(): any {
    return BulkController.convertRetailEnd;
  }
  inputDateStart(param: Date) {
    BulkController.setRetailStart(param);

    // retail rate can back date
    if (!this.archiveType.includes("retail-rate")) {
      const secondDate = new Date(this.retailEnd);
      this.invalidStartDate =
        param.getTime() > secondDate.getTime() ||
        param.getTime() === secondDate.getTime();
    }
  }

  inputDateEnd(param: Date) {
    BulkController.setRetailEnd(param);
    const secondDate = new Date(this.retailStart);
    if (this.archiveType !== 'update-commodity-surcharge') {
      this.invalidEndDate =
        param.getTime() < secondDate.getTime() ||
        param.getTime() === secondDate.getTime();
    }
  }

  // Version Name
  get isVersionNameAvailable(): boolean {
    return !BaseRateController.baseRatesData.data.find(
      item => item.rateVersionName === this.versionName
    );
  }
  getVersionName(e: any) {
    const value = e.target.value;
    this.versionName = value;
    if (value.length >= 3) {
      this.onSearchVersionName(value);
    }
  }

  // promo status
  archivePromoStatus = "";
  get promoStatusData() {
    return [
      { name: "Aktif", value: "active" },
      { name: "Menunggu", value: "waiting" }
    ];
  }

  // List Version Name
  created() {
    this.onSearchVersionName("");
    this.getListClientName();
  }
  versionNameValue = "";
  isVersionName = false;
  get versionNameList() {
    return BaseRateController.baseRatesData.data.map(e => ({
      name: e.rateVersionName,
      code: e.id,
      ...e
    }));
  }
  onOpenVersionName() {
    this.isVersionName = true;
  }
  onCloseVersionName() {
    this.isVersionName = false;
  }

  // update-retail-rate date
  updateRetail = {
    startDate: "",
    endDate: ""
  };
  onChooseSelectVersionName(_: string, __: string, data: any) {
    this.versionNameValue = data.name;
    this.updateRetail.startDate = data.rateVersionStartDate;
    this.updateRetail.endDate = data.rateVersionEndDate;

    // set fill auto date
    BulkController.setRetailStart(
      new Date(new Date(data.rateVersionStartDate).toLocaleDateString("fr-CA"))
    );
    BulkController.setRetailEnd(
      new Date(new Date(data.rateVersionEndDate).toLocaleDateString("fr-CA"))
    );
    this.isVersionName = false;
  }
  onSearchVersionName(value: string) {
    this.versionNameValue = value;
    BaseRateController.getBaseRatesList({
      search: value,
      status: this.statusVersion.value,
      page: 1,
      limit: 10
    });
  }

  // Client Name
  clientNameDisplay = "";
  clientNameValue = 0;
  isClientName = false;
  onOpenClientName() {
    this.isClientName = true;
  }
  onCloseClientName() {
    this.isClientName = false;
  }
  onChooseSelectSearchClientName(name: string, code: number) {
    this.clientNameDisplay = name;
    this.clientNameValue = code;
    this.isClientName = false;
  }
  onSearchClientName(value: string) {
    this.clientNameDisplay = value;
    if (value.length === 0 || value.length >= 3) {
      this.fetchClientName(value);
    }
  }
  fetchClientName = debounce((value: string) => {
    ClientController._onGetCLientMappingList(
      new RequestApiClientMappingList({
        page: 1,
        limit: 10,
        search: value,
        isBranch: false,
        isParent: true
      })
    );
  }, 500);
  getListClientName() {
    ClientController._onGetCLientMappingList(
      new RequestApiClientMappingList({
        page: 1,
        limit: 10,
        search: "",
        isBranch: false,
        isParent: true
      })
    );
  }
  get clientNameList() {
    return ClientController.clientMappingData.map(e => ({
      name: e.clientName,
      code: e.clientId
    }));
  }

  get isValidate() {
    return (
      this.archiveType &&
      this.activityName.length <= 56 &&
      !!this.activityName &&
      !!this.archiveFile
    );
  }

  get isRetail() {
    return this.versionName && this.isVersionNameAvailable;
  }

  get isUpdateRetail() {
    return this.versionNameValue && this.isVersionNameAvailable;
  }

  get isAddClientName() {
    return !!this.clientNameDisplay;
  }

  get withDate() {
    return (
      this.retailStart &&
      this.retailEnd &&
      !this.invalidStartDate &&
      !this.invalidEndDate &&
      (dateToDateString(this.retailStart) !== dateToDateString(this.retailEnd) || this.archiveType === 'update-commodity-surcharge')
    );
  }

  get retailRate() {
    return (
      this.isRetail && this.isValidate && this.withDate && this.checkAgreement
    );
  }

  get updateRetailRate() {
    return (
      this.isUpdateRetail &&
      this.isValidate &&
      this.withDate &&
      this.checkAgreement &&
      this.rateActiveDate
    );
  }

  get createCommoditySurcharge() {
    return this.isValidate && this.withDate;
  }

  get updateCommoditySurcharge() {
    return this.isValidate && this.withDate && this.statusSurcharge;
  }

  get clientLocation() {
    return this.isValidate && this.withDate && this.isAddClientName;
  }
  get isValidPromoDiscount(): boolean {
    return !!this.isValidate && !!this.archivePromoStatus;
  }

  get isValidCustomStatus(): boolean {
    return !!this.isValidate && !!this.customStatusOption;
  }

  //  Is disabled
  get isDisabled() {
    switch (this.archiveType) {
      case "retail-rate":
        return !this.retailRate;
      case "update-retail-rate":
        return !this.updateRetailRate;
      case "create-commodity-surcharge":
        return !this.createCommoditySurcharge;
      case "update-commodity-surcharge":
        return !this.updateCommoditySurcharge;
      case "client-location":
      case "client-location-update":
        return !this.clientLocation;
      case "update-promo-discount":
        return !this.isValidPromoDiscount;
      case "update-custom-status":
        return !this.isValidCustomStatus;
      default:
        return !this.isValidate;
    }
  }

  async onSubmit() {
    const startDate = this.formatDateBulkUpload().start;
    const endDate = this.formatDateBulkUpload().end;
    if (!this.isDisabled) {
      if (
        this.archiveType.match(/retail-rate|client-location|promo-discount/gi)
      ) {
        await BulkController._onBulkUploadXlsx(
          new BulkUploadXlsxApiRequest({
            archiveType: this.archiveType,
            activityName: this.activityName,
            archiveFile: this.archiveFile,
            versionName:
              this.archiveType === "retail-rate"
                ? this.versionName
                : this.versionNameValue,
            startDate: startDate,
            endDate: endDate,
            clientId: this.clientNameValue,
            isScheduler: this.isScheduler,
            rateActiveDate: this.archiveType.includes("update-retail-rate")
              ? this.$moment(this.rateActiveDate).format("YYYY-MM-DD HH:mm:ss")
              : "",
            archivePromoStatus: this.archivePromoStatus
          })
        );
      } else {
        await BulkController._onBulkUploadCsv({
          archiveType: this.archiveType,
          activityName: this.activityName,
          archiveFile: this.archiveFile,
          startDate: startDate,
          endDate: endDate,
          isScheduler: this.isScheduler,
          customStatus: this.customStatusOption,
          commoditySurchargeStatus: this.statusSurcharge,
          isBulkUploadForm: true
        });
      }
      this.onOpenNotification();
      this.typeName = "";
      this.archiveType = "";
      this.statusReset = false;
      this.resetForm();
      // refresh list
      BulkController.searchActivity("");
      BulkController.selectStatus("");
      BulkController.selectType("");
      BulkController.setFirstPage();
      BulkController.getBulkList({
        activityName: "",
        archiveType: "",
        status: "",
        page: 1,
        limit: 10
      });
    }
  }

  get isScheduler() {
    return (
      this.archiveType === "update-retail-rate" ||
      this.archiveType === "add-city" ||
      this.archiveType === "update-city" ||
      this.archiveType === "add-district" ||
      this.archiveType === "update-district" ||
      this.archiveType === "add-country" ||
      this.archiveType === "update-country"
    );
  }

  resetForm() {
    this.activityName = "";
    this.archiveFile = "";
    this.isClearFile = true;
    this.versionNameValue = "";
    this.versionName = "";
    this.customStatusOption = "";
    this.statusVersion = { name: "Aktif", value: "active" };
    this.clientNameDisplay = "";
    this.archivePromoStatus = "";
    BulkController.setRetailStart(
      new Date(new Date().setDate(new Date().getDate() + 1))
    );
    BulkController.setRetailEnd(
      new Date(
        new Date().getFullYear(),
        new Date().getMonth(),
        new Date().getDate() + 3
      )
    );
    this.invalidStartDate = false;
    this.invalidEndDate = false;
    this.agreementCityRate = false;
    this.agreementDistrictRate = false;
  }

  directTemplate() {
    this.$router.push("/bulk-action/bulk-download");
  }

  onCloseWithReset() {
    BulkController.setIsOpenUpload(false);
    this.resetForm();
  }

  get configUploadFile() {
    const csvDefaults = {
      type: "csv",
      maxRows: 25000
    };

    const configMap: { [key: string]: { type: string; maxRows: number } } = {
      "retail-rate": { type: "xlsx", maxRows: FlagsPermissionBulkUpload.config_max_file_base_rate.getValue() },
      "update-retail-rate": { type: "xlsx", maxRows: FlagsPermissionBulkUpload.config_max_file_base_rate.getValue() },
      "client-location-update": { type: "xlsx", maxRows: 100000 },
      "client-location": { type: "xlsx", maxRows: 100000 },
      "add-promo-discount": { type: "xlsx", maxRows: 100000 },
      "update-promo-discount": { type: "xlsx", maxRows: 100000 },
      "estimate-sla": { type: "csv", maxRows: 100000 },
      "sla-district": { type: "csv", maxRows: 100000 },
      "update-custom-status": { type: "csv", maxRows: 200 },
      "cargo-config": { type: "csv", maxRows: FlagsPermissionBulkUpload.config_max_row_file_config_cargo.getValue() },
      "add-district": { type: "csv", maxRows: FlagsPermissionBulkUpload.config_max_file_district.getValue() },
      "update-district": { type: "csv", maxRows: FlagsPermissionBulkUpload.config_max_file_district.getValue() },
      "service-delay": { type: "csv", maxRows: 100000 }
    };

    return configMap[this.archiveType] || csvDefaults;
  }

  get periodTitle() {
    switch (this.archiveType) {
      case "retail-rate":
        return "Harga Retail";
      case "create-commodity-surcharge":
        return "Create Commodity Surcharge";
      case "update-commodity-surcharge":
        return "Update Commodity Surcharge";
      case "client-location":
      case "client-location-update":
        return "Mapping Location";
      case "add-embargo":
      case "update-embargo":
        return "Embargo";
      default:
        return "Harga Retail";
    }
  }

  get ableToViewPeriode() {
    return (
      this.archiveType.includes("retail-rate") ||
      this.archiveType.includes("create-commodity-surcharge") ||
      this.archiveType.includes("update-commodity-surcharge") ||
      this.archiveType.includes("client-location") ||
      this.archiveType.includes("add-embargo") ||
      this.archiveType.includes("update-embargo")
    );
  }

  formatDateBulkUpload() {
    switch (this.archiveType) {
      case "update-retail-rate":
        return {
          start: this.updateRetail.startDate,
          end: this.updateRetail.endDate
        };
      case "client-location":
      case "client-location-update":
      case "add-embargo":
      case "update-embargo":
        return {
          start: new Date(this.retailStart).toLocaleDateString("fr-CA"),
          end: new Date(this.retailEnd).toLocaleDateString("fr-CA")
        };
      case "retail-rate":
      case "create-commodity-surcharge":
        return {
          start: this.$moment(this.retailStart).toISOString(true),
          end: this.$moment(this.retailEnd).toISOString(true)
        };
      case "update-commodity-surcharge":
        return {
          start: this.$moment(this.retailStart).toISOString(true),
          end: this.$moment(this.retailEnd).toISOString(true)
        };
      default:
        return {
          start: "",
          end: ""
        };
    }
  }

  // check agreement
  agreementCityRate = false;
  agreementDistrictRate = false;
  get checkAgreement() {
    return this.agreementDistrictRate && this.agreementCityRate;
  }

  rateActiveDate = "";

  isExpandCustomStatus = false;
  customStatusOption = "";
  get customStatusOptionData() {
    return [
      { name: "HALCD", value: "HALCD" },
      { name: "CNXCD", value: "CNXCD" },
    ];
  }
  onSelectCustomStatusOption(item: any) {
    this.customStatusOption = item.value;
  }

  statusSurcharge = "";
  get statusSurcharges() {
    return [
      { name: "Aktif", value: "active" },
      { name: "Menunggu", value: "pending" }
    ];
  }

  onChangeStatusSurcharge(value: string) {
    if (value === 'active') {
      this.inputDateStart(new Date(new Date().setDate(new Date().getDate() + 1)));
    }
    if (value === 'pending' && new Date(this.retailStart).getTime() === new Date(this.retailEnd).getTime()) {
      this.inputDateEnd(new Date(new Date(this.retailStart).setDate(new Date(this.retailStart).getDate() + 1)));
    }
    this.statusSurcharge = value;
  }

  get minEndDate() {
    if (this.archiveType === 'update-commodity-surcharge' && this.statusSurcharge === 'active') {
      return new Date(new Date().setDate(new Date().getDate() + 1))
    }
    return new Date(new Date(this.retailStart).setDate(new Date(this.retailStart).getDate() + 1))
  }
}
</script>

<style scoped>
.lp-checkbox ::v-deep(.p-checkbox .p-checkbox-box.p-highlight) {
  background-color: #b82025 !important;
  border-color: #b82025 !important;
}
.lp-checkbox ::v-deep(.p-checkbox .p-checkbox-box:not(.p-disabled).p-focus) {
  box-shadow: 0 0 0 0.2rem rgba(0, 0, 0, 0);
  border-color: #d4d5d8;
}
.lp-checkbox
  ::v-deep(.p-checkbox
    .p-checkbox-box:not(.p-disabled):not(.p-highlight):hover) {
  border-color: #b82025 !important;
}
</style>
