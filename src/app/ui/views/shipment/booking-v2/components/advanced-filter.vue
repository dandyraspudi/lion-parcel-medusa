<template>
  <div class="advanced-filter inline-block relative text-sm" 
      @click="onOpenFilter"
  >
    <div
      class="border rounded-md leading-tight px-3 font-normal w-max relative cursor-pointer py-2.5"
      :class="
        `${
          totalFilter
            ? 'bg-red-lp-1100 border-pink-lp-300 text-red-lp-100'
            : 'bg-white border-gray-lp-400 text-gray-lp-300'
        }`
      "
    >
      <div class="flex flex-row gap-x-1 pr-16">
        Filter

        {{ totalFilter ? `(${totalFilter})` : "" }}
      </div>
      <div class="absolute inset-y-0 right-3 flex items-center">
        <Icons
          :name="openFilter ? 'chevron-up' : 'chevron-down'"
          class="w-4"
          :class="{
            'text-red-lp-100': totalFilter
          }"
        />
      </div>
    </div>

    <OverlayPanel ref="opAdvancedFilterBooking" id="advanced-filter-booking">
      <div
        class="w-400px select bg-white rounded-md overflow-x-show overflow-y-auto font-montserrat flex flex-col gap-y-4 pt-3"
        :style="{ maxHeight: '70vh' }"
      >
        <div class="border-b border-gray-lp-400 px-4 pb-4">
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Periode booking
          </div>

          <TimeRangePickerV3
            isCloseDateAfterSelect
            :default="$t('30 hari terakhir')"
            placeholder="Dari tanggal - sampai tanggal"
            highlightOnSelected
            customCalendar
            :advanceStyle="{
              width: '550px',
              fontSize: 'text-sm',
              fontWeight: 'font-medium'
            }"
            :customTotalMaxDate="30"
            resetLimitOnSetOption
            isDateAlignCenter
            :maxDate="new Date()"
            isSetMaxDate
            :startDate="filterData.periodeStart"
            :endDate="filterData.periodeEnd"
            customDefaultValue
            labelCustom="Rentang tanggal"
            :showOptions="
              `${$t('custom')}, ${$t('hari ini')}, ${$t(
                '7 hari terakhir'
              )}, ${$t('30 hari terakhir')}`
            "
            isConvertName
            :isMounted="false"
            @select="setPeriode"
          />
        </div>

        <div class="border-b border-gray-lp-400 px-4 pb-4">
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Kecamatan, kota asal
          </div>

          <SelectSearchV2
            @chevron="(e) => (isChevron = e)"
            @filter="(e) => fetchOriginDestination(e, 'origin')"
            @focus="
              () => {
                fetchOriginDestination(formOrigin, 'origin');
              }
            "
            :isLoading="loadingOriginDestination"
            :options="originList"
            keyName="name"
            keyValue="code"
            :placeholder="
              $t('bookingShipment.placeholderSelect.selectDistrictOriginCity')
            "
            v-model="form.origin"
            @update:modelValue="onChangeOrigin"
            class="mb-2"
            :key="resetSelectSearch"
          />
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px my-2"
          >
            Kecamatan, kota tujuan
          </div>

          <SelectSearchV2
            @chevron="(e) => (isChevron = e)"
            @filter="(e) => fetchOriginDestination(e, 'destination')"
            @focus="
              () => {
                fetchOriginDestination(formDestination, 'destination');
              }
            "
            :isLoading="loadingOriginDestination"
            :options="destinationList"
            keyName="name"
            keyValue="code"
            :placeholder="
              $t(
                'bookingShipment.placeholderSelect.SelectDistrictDestinationCity'
              )
            "
            v-model="form.destination"
            @update:modelValue="onChangeDestination"
            :key="resetSelectSearch"
          />
        </div>

        <div class="border-b border-gray-lp-400 px-4 pb-4">
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Dibooking untuk
          </div>
          <SelectSearchV2
            @chevron="(e) => (isChevron = e)"
            @filter="fetchClientPartner"
            @focus="
              () => {
                fetchClientPartner(formClient);
              }
            "
            :isLoading="loadingClientPartner"
            :options="clientPartnerData"
            keyName="name"
            keyValue="code"
            placeholder="Pilih client/partner"
            v-model="form.client"
            @update:modelValue="onChangeClient"
            :key="resetSelectSearch"
          />
        </div>

        <div
          class="border-b border-gray-lp-400 px-4 pb-4 flex flex-col gap-y-3"
        >
          <div class="font-semibold flex gap-2 items-end">
            <DataWrapper label="No. telepon pengirim" class="w-full">
              <div class="flex gap-2 items-end">
                <SelectPhoneCountry
                  column="Penerima"
                  prefixWidth="w-2/5"
                  :phone="phoneSender"
                  :code="phoneCodeSender"
                  :flag="phoneFlagSender"
                  @setPhone="setPhoneSender"
                  @setPhoneCode="setPhoneCodeSender"
                  @setPhoneFlag="setPhoneFlagSender"
                />
                <lp-button
                  :disabled="!phoneSender"
                  :title="$t('Cari')"
                  textColor="white"
                  @click="onSearchPhoneSender"
                />
              </div>
            </DataWrapper>
          </div>
          <div class="font-semibold flex gap-2 items-end">
            <DataWrapper label="No. telepon penerima" class="w-full">
              <div class="flex gap-2 items-end">
                <SelectPhoneCountry
                  column="Penerima"
                  prefixWidth="w-2/5"
                  :phone="phoneReceiver"
                  :code="phoneCodeReceiver"
                  :flag="phoneFlagReceiver"
                  @setPhone="setPhoneReceiver"
                  @setPhoneCode="setPhoneCodeReceiver"
                  @setPhoneFlag="setPhoneFlagReceiver"
                />
                <lp-button
                  :disabled="!phoneReceiver"
                  :title="$t('Cari')"
                  textColor="white"
                  @click="onSearchPhoneReceiver"
                />
              </div>
            </DataWrapper>
          </div>
        </div>

        <div
          class="border-b border-gray-lp-400 px-4 pb-4"
        >
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Jenis pengiriman
          </div>
          <CustomDropdown
            placeholder="Pilih jenis pengiriman"
            :value="
              filterData.product.length
                ? `${filterData.product.length} ${$t(
                    'bookingShipment.list.filter.serviceType'
                  )}`
                : ''
            "
          >
            <div class="w-1/2 pl-2.5 py-2 border-r border-gray-lp-400">
              <div
                v-for="(product, index) in productOptions"
                :key="index"
                class="p-field-checkbox mt-1"
              >
                <Checkbox
                  v-if="index < 5"
                  name="product"
                  :id="String(index)"
                  :value="product.code"
                  v-model="filterData.product"
                  @click="onChange"
                />
                <label v-if="index < 5" :for="String(index)" class="ml-2.5">
                  {{
                    product.name === "INTERPACKMAXI"
                      ? "INTERPACK MAXI"
                      : product.name
                  }}
                </label>
              </div>
            </div>
            <div class="w-1/2 pl-2.5 py-2">
              <div
                v-for="(product, index) in productOptions"
                :key="index"
                class="p-field-checkbox mt-1.5"
              >
                <Checkbox
                  v-if="index > 4"
                  name="product"
                  :id="String(index)"
                  :value="product.code"
                  v-model="filterData.product"
                  @click="onChange"
                />
                <label v-if="index > 4" :for="String(index)" class="ml-2.5">
                  {{ product.name }}
                </label>
              </div>
            </div>
          </CustomDropdown>
        </div>

        <div class="relative border-b border-gray-lp-400 px-4 pb-4">
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Status
          </div>
          <CustomDropdown
            placeholder="Pilih status"
            :value="
              `${
                filterData.nestedStatus.length
                  ? `${filterData.nestedStatus.length} Status`
                  : ''
              }`
            "
            v-model:isExpand="statusOpened"
            customClassExpand="relative block"
            customClassHeight=""
          >
            <div class="w-full py-4 px-3">
              <div
                v-for="(status, index) in nestedStatusOptions"
                :key="index.toString()"
              >
                <div class="flex flex-row mb-3">
                  <Checkbox
                    binary
                    :modelValue="isParentSelected(index)"
                    @click="() => selectParentStatus(index)"
                  />
                  <button
                    class="w-full flex flex-row justify-between items-center"
                    @click="
                      () => {
                        status.isExpand = !status.isExpand;
                      }
                    "
                  >
                    <div class="ml-3">
                      {{ status.name }}
                    </div>
                    <img
                      :src="
                        require(`@/app/ui/assets/svg/chevron-${
                          status.isExpand ? 'up' : 'down'
                        }.svg`)
                      "
                      alt="chevron-up"
                      class="w-4"
                    />
                  </button>
                </div>
                <div v-if="status.isExpand" class="pl-8 overflow-y-scroll">
                  <button
                    v-for="child in status.children"
                    :key="child.name"
                    class="flex flex-row items-center mb-3"
                    @click="() => selectChildNestedStatus(child.value)"
                  >
                    <Checkbox
                      binary
                      :modelValue="
                        filterData.nestedStatus.includes(child.value)
                      "
                    />
                    <div class="ml-3">{{ child.name }}</div>
                  </button>
                </div>
              </div>
            </div>
          </CustomDropdown>
        </div>

        <div
          v-if="!accountIsForeign"
          class="relative border-b border-gray-lp-400 px-4 pb-4"
        >
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Tipe layanan pengiriman
          </div>
          <div class="p-field-checkbox">
            <Checkbox
              id="binary-cod"
              v-model="filterData.COD"
              binary
              @click="onChange"
            />
            <label class="ml-2.5 text-sm" for="binary-cod">
              Cash On Delivery (COD)
            </label>
          </div>
          <div v-if="isEnableCodBooking" class="p-field-checkbox mt-1.5">
            <Checkbox
              id="binary-pad"
              v-model="filterData.PAD"
              binary
              @click="onChange"
            />
            <label class="ml-2.5 text-sm" for="binary-pad">
              Payment At Delivery
            </label>
          </div>
          <div class="p-field-checkbox mt-1.5">
            <Checkbox
              id="binary-dfod"
              v-model="filterData.DFOD"
              binary
              @click="onChange"
            />
            <label class="ml-2.5 text-sm" for="binary-dfod">
              Delivery Fee On Delivery (DFOD)
            </label>
          </div>
        </div>

        <div class="relative px-4">
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Proteksi pengiriman
          </div>
          <div
            v-for="(item, index) in asuransiOptions"
            :key="index"
            class="p-field-checkbox mt-1.5"
          >
            <Checkbox
              :id="`asuransi${index}`"
              name="asuransi"
              :value="item.code"
              v-model="filterData.asuransi"
              @click="onChange"
            />
            <label :for="`asuransi${index}`" class="ml-2.5 text-sm">
              {{ item.name }}
            </label>
          </div>
        </div>

        <div
          class="z-50 sticky bottom-0 border-t border-gray-lp-400 bg-white flex gap-x-2 items-center py-2 px-4"
        >
          <div class="w-full">
            <LpButton
              color="white"
              textColor="red-lp-100"
              title="Reset"
              flat
              @click="resetToDefaultFilter"
              isWidthFull
            />
          </div>
          <div class="w-full">
            <LpButton
              color="red-lp-100"
              textColor="white"
              title="Terapkan"
              @click="applyFilter"
              isWidthFull
            />
          </div>
        </div>
      </div>
    </OverlayPanel>
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import SelectSearchV2 from "@/app/ui/components/select-search/index.vue";
import Checkbox from "primevue/checkbox";
import CustomDropdown from "@/app/ui/components/custom-dropdown/index.vue";
import debounce from "lodash/debounce";
import { BookingController } from "@/app/ui/controllers/BookingController";
import RadioButton from "primevue/radiobutton";
import SelectPhoneCountry from "@/app/ui/views/shipment/booking/component/select-phone-country.vue";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { ClientController } from "@/app/ui/controllers/ClientController";
import { RouteController } from "@/app/ui/controllers/RouteController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import OverlayPanel from "primevue/overlaypanel";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import {
  AdvancedFilterData,
  AdvancedFilterFormData
} from "@/domain/entities/CreateBookingV3";
import TimeRangePickerV3 from "@/app/ui/components/time-range-picker-v3/index.vue";
import mapProductTypeName from "@/app/infrastructures/misc/common-library/ProductTypeNameMapper";

class Props {
  modelValue = prop<any>({
    required: true
  });
  customSenderPhone = prop<string>({
    default: "",
    type: String
  });
}
@Options({
  emits: [
    "change",
    "reset",
    "update:modelValue",
    "changeFilter",
    "resetFilter"
  ],
  components: {
    SelectSearchV2,
    Checkbox,
    CustomDropdown,
    RadioButton,
    SelectPhoneCountry,
    OverlayPanel,
    TimeRangePickerV3
  },
  watch: {
    openFilter() {
      if (!this.openFilter) {
        this.phoneSender = this.filterData.phoneSender;
        this.phoneReceiver = this.filterData.phoneReceiver;
      }
    }
  }
})
export default class Filter extends Vue.with(Props) {
  mounted() {
    this.filterProductsDelivery("");
    this.getInsurancesTypeDelivery();

    this.filterData.phoneSender =
      this.customSenderPhone ||
      ShipmentBookingController.advanceFilterData.phoneSender;
    this.setPhoneSender(this.filterData.phoneSender);
  }
  isChevron = false;
  resetSelectSearch = 0;

  resetfilter(value = true) {
    // reset date range jika ada refs
    const refs: any = this.$refs.dateRangeFilter;
    if (refs) {
      refs.dates = { start: null, end: null };
      refs.onDateSelected();
    }

    this.filterData = new AdvancedFilterData();
    this.form = new AdvancedFilterFormData();

    this.phoneReceiver = "";
    this.phoneCodeReceiver = "+62";
    this.phoneFlagReceiver = "indonesia";
    this.phoneSender = "";
    this.phoneCodeSender = !this.accountIsForeign ? "+62" : "+60";
    this.phoneFlagSender = !this.accountIsForeign ? "indonesia" : "malaysia";

    this.resetSelectSearch++;
    this.$emit("reset", value);
  }

  // filter data to be sent
  filterData = new AdvancedFilterData();
  form = new AdvancedFilterFormData();

  get openFilter() {
    return (this.$refs as any)?.opAdvancedFilterBooking?.visible;
  }
  onOpenFilter(event: any) {
    const ref: any = this.$refs?.opAdvancedFilterBooking;
    ref?.toggle(event);
  }

  get accountIsForeign(): boolean {
    return AccountController.accountData.accountIsForeign;
  }

  // nested status filted options
  nestedStatusOptions = [
    {
      name: "Status ongoing",
      isExpand: false,
      children: [
        {
          name: "BKD",
          value: "BKD"
        },
        {
          name: "PUP",
          value: "PUP"
        },
        {
          name: "STI-SC",
          value: "STI-SC"
        },
        {
          name: "STI",
          value: "STI"
        },
        {
          name: "BAGGING",
          value: "BAGGING"
        },
        {
          name: "CARGO PLANE",
          value: "CARGO PLANE"
        },
        {
          name: "CARGO TRUCK",
          value: "CARGO TRUCK"
        },
        {
          name: "CARGO TRAIN",
          value: "CARGO TRAIN"
        },
        {
          name: "CARGO SHIP",
          value: "CARGO SHIP"
        },
        {
          name: "PICKUP TRUCK",
          value: "PICKUP TRUCK"
        },
        {
          name: "DROPOFF TRUCK",
          value: "DROPOFF TRUCK"
        },
        {
          name: "TRANSIT",
          value: "TRANSIT"
        },
        {
          name: "STI-DEST",
          value: "STI-DEST"
        },
        {
          name: "HND",
          value: "HND"
        },
        {
          name: "DEL",
          value: "DEL"
        },
        {
          name: "STT REMOVE",
          value: "STT REMOVE"
        },
        {
          name: "STT ADJUSTED",
          value: "STT ADJUSTED"
        },
        {
          name: "HAL",
          value: "HAL"
        },
        {
          name: "ODA",
          value: "ODA"
        },
        {
          name: "OCC",
          value: "OCC"
        },
        {
          name: "STO-SC",
          value: "STO-SC"
        },
        {
          name: "OCC-HAL",
          value: "OCC-HAL"
        },
        {
          name: "OCC-EXP",
          value: "OCC-EXP"
        },
        {
          name: "OCC-IMP",
          value: "OCC-IMP"
        },
        {
          name: "INTHND",
          value: "INTHND"
        },
        {
          name: "INT-STI",
          value: "INT-STI"
        },
        {
          name: "IN-HUB",
          value: "IN-HUB"
        },
        {
          name: "OUT-HUB",
          value: "OUT-HUB"
        },
        {
          name: "KONDISPATCH",
          value: "KONDISPATCH"
        },
        {
          name: "STLDISPATCH",
          value: "STLDISPATCH"
        },
        ...(this.isAccountCountryMY || this.isInternalAccount
          ? [
              {
                name: "RCC-IMP",
                value: "RCC-IMP"
              }
            ]
          : [])
      ]
    },
    {
      name: "Status bermasalah",
      isExpand: false,
      children: [
        {
          name: "DEX",
          value: "DEX"
        },
        {
          name: "SCRAP",
          value: "SCRAP"
        },
        {
          name: "SHORTLAND",
          value: "SHORTLAND"
        },
        {
          name: "MIS-ROUTE",
          value: "MIS-ROUTE"
        },
        {
          name: "CODREJ",
          value: "CODREJ"
        },
        {
          name: "MISSING",
          value: "MISSING"
        },
        {
          name: "DAMAGE",
          value: "DAMAGE"
        },
        {
          name: "NOT RECEIVED",
          value: "NOT RECEIVED"
        },
        {
          name: "MISBOOKING",
          value: "MISBOOKING"
        },
        {
          name: "REJECTED",
          value: "REJECTED"
        }
      ]
    },
    {
      name: "Status final",
      isExpand: false,
      children: [
        {
          name: "POD",
          value: "POD"
        },
        {
          name: "CNX",
          value: "CNX"
        },
        {
          name: "RTS",
          value: "RTS"
        },
        {
          name: "CLAIM",
          value: "CLAIM"
        },
        {
          name: "CI",
          value: "CI"
        },
        {
          name: "RTSHQ",
          value: "RTSHQ"
        },
        {
          name: "STT ADJUSTED POD",
          value: "STT ADJUSTED POD"
        },
        {
          name: "REROUTE",
          value: "REROUTE"
        },
        {
          name: "CNXCD",
          value: "CNXCD"
        },
        {
          name: "HALCD",
          value: "HALCD"
        },
        {
          name: "SCRAPCD",
          value: "SCRAPCD"
        }
      ]
    }
  ];

  // Origin destination
  fetchOriginDestination = (search: string, type: string) => {
    search = search.split("-")[0];
    if (search.length === 0) {
      if (type === "origin") {
        this.filterData.originCode = "";
        this.form.origin = "";
      } else if (type === "destination") {
        this.filterData.destinationCode = "";
        this.form.destination = "";
      }
      RouteController.getLocationSearchList({
        type: type,
        page: 1,
        limit: 10,
        search: "jaka"
      });
    } else if (search.length > 2) {
      RouteController.getLocationSearchList({
        type: type,
        page: 1,
        limit: 10,
        search: search
      });
    }
  };
  get loadingOriginDestination() {
    return RouteController.isLoadingLocation;
  }

  get originList() {
    return RouteController.locationSearchOriginList.locationSearchData;
  }

  get destinationList() {
    return RouteController.locationSearchDestinationList.locationSearchData;
  }

  onChangeOrigin() {
    this.filterData.originCode = this.form.origin.code || "";
    this.filterData.districtId = this.form.origin.id || "";
    this.$emit("change", this.filterData);
    this.$emit("update:modelValue", this.filterData);
  }

  applyFilter() {
    this.$emit("changeFilter", this.filterData);
  }

  resetToDefaultFilter() {
    this.resetfilter();
    ShipmentBookingController.setAdvanceFilterData({
      periodeStart: "",
      periodeEnd: "",
      originCode: "",
      destinationCode: "",
      clientPartnerId: "",
      status: "",
      product: [],
      COD: false,
      PAD: false,
      DFOD: false,
      asuransi: [],
      nestedStatus: []
    });
    this.$emit("resetFilter");
  }

  //date range picker
  setPeriode(value: Array<any>) {
    this.filterData.periodeStart = value[0];
    this.filterData.periodeEnd = value[1];
    this.onChange();
  }

  // client
  fetchClientPartner(search: string) {
    if (search.length === 0) {
      this.filterData.clientPartner = "";
      this.form.client = "";
      ClientController._onGetListPartner({
        page: 1,
        limit: 50,
        search: search,
        partnerType: ""
      });
    } else if (search.length > 2) {
      ClientController._onGetListPartner({
        page: 1,
        limit: 50,
        search: search,
        partnerType: ""
      });
    }
  }

  get loadingClientPartner() {
    return ClientController.isLoading;
  }

  get clientPartnerData() {
    return ClientController.clientPartnerData;
  }

  onChangeClient() {
    this.filterData.clientPartner = this.form.client.code;
    this.filterData.clientPartnerId = this.form.client.id;
    this.filterData.clientPartnerName = this.form.client.name;
    this.$emit("change", this.filterData);
    this.$emit("update:modelValue", this.filterData);
  }

  //status
  statusOpened = false;
  selectedStatus = "";
  get statusOptions() {
    const statusFilter = [
      { name: "BKD", value: "bkd" },
      { name: "PUP", value: "pup" },
      { name: "STI-SC", value: "sti-sc" },
      { name: "STO-SC", value: "sto-sc" },
      { name: "STI", value: "sti" },
      { name: "BAGGING", value: "bagging" },
      { name: "ECARGO", value: "ecargo" },
      { name: "TRUCK", value: "truck" },
      { name: "TRANSIT", value: "transit" },
      { name: "STI-DEST", value: "sti-dest" },
      { name: "STO-DEST", value: "sto-dest" },
      { name: "STI DEST-SC", value: "sti dest-sc" },
      { name: "STO DEST-SC", value: "sto dest-sc" },
      { name: "DEL", value: "del" },
      { name: "POD", value: "pod" },
      { name: "STT ADJUSTED POD", value: "STT ADJUSTED POD" },
      { name: "DEX", value: "dex" },
      { name: "CNX", value: "cnx" },
      { name: "STT REMOVE", value: "stt remove" },
      { name: "SCRAP", value: "scrap" },
      { name: "SHORTLAND", value: "shortland" },
      { name: "MIS-ROUTE", value: "mis-route" },
      { name: "STT ADJUSTED", value: "stt adjusted" },
      { name: "HAL", value: "hal" },
      { name: "ODA", value: "oda" },
      { name: "CODREJ", value: "codrej" },
      { name: "SDEX", value: "sdex" },
      { name: "SPOD", value: "spod" },
      { name: "REJECTED", value: "rejected" },
      { name: "REROUTE", value: "reroute" },
      { name: "MISBOOKING", value: "misbooking" },
      { name: "RTS", value: "rts" },
      { name: "RTSHQ", value: "rtshq" },
      { name: "TFDREQ", value: "tfdreq" },
      { name: "DELTRF", value: "deltrf" },
      { name: "TFDCNC", value: "tfdcnc" },
      { name: "CNXCD", value: "cnxcd" },
      { name: "OCC-HAL", value: "occ-hal" },
      { name: "OCC-EXP", value: "occ-exp" },
      { name: "OCC-IMP", value: "occ-imp" },
      { name: "INTHND", value: "inthnd" },
      { name: "INT-STI", value: "int-sti" }
    ];

    if (this.isAddedStatus) {
      statusFilter.splice(1, 0, { name: "PUP-C", value: "pup-c" });
    }
    return statusFilter;
  }
  get isAddedStatus() {
    return (
      AccountController.accountData.isPosChildAccount ||
      AccountController.accountData.isInternalAccount
    );
  }
  onSelectStatus(status: any) {
    if (this.filterData.status === status.value) {
      this.filterData.status = "";
    } else {
      this.filterData.status = status.value;
    }
    this.selectedStatus = status.name;
    this.statusOpened = false;
    this.onChange();
  }
  //product
  filterProductsDelivery = debounce((search: string) => {
    BookingController.getProductsDelivery({
      search: search,
      page: 1,
      limit: 99,
      status: "active"
    });
  }, 250);

  get productOptions() {
    const listData = BookingController.productsDelivery.data.map((e: any) => ({
      id: e.id,
      name: mapProductTypeName(e.name),
      code: e.name,
      status: e.status
    }));

    const filteredData = this.accountIsForeign ? listData.filter(item => item.code === "INTERPACKMAXI" || item.code === "INTERPACK") : listData;

    return filteredData;
  }

  //cod
  COD = false;

  //asuransi
  getInsurancesTypeDelivery = debounce(() => {
    BookingController.getInsuranceTypesDelivery({
      insuranceConfig: 2
    });
  }, 250);
  get asuransiOptions() {
    const insurance: { [x: string]: string } = {
      basic: "Ya",
      free: "Tidak"
    };
    return BookingController.allInsuranceTypeDelivery.data
      .filter((e) => e.value !== "premium")
      .map((e: any) => ({
        name: insurance[e.value?.toLowerCase()],
        code: e.name.replace("Asuransi", "Insurance")
      }))
      .reverse();
  }

  get sumFilterCity() {
    return (
      (this.filterData.originCode ? 1 : 0) +
      (this.filterData.destinationCode ? 1 : 0)
    );
  }
  get sumFilterDateAndCreatedBy() {
    return this.filterData.periodeStart && this.filterData.periodeEnd ? 1 : 0; // periode seharusnya dihitung satu filter
    // return (
    //   (this.filterData.periodeStart ? 1 : 0) +
    //   (this.filterData.periodeEnd ? 1 : 0)
    // );
  }
  get sumFilterBookingRelated() {
    return (
      this.filterData.nestedStatus.length +
      this.filterData.product.length +
      (this.filterData.COD.toString() == "true" ? 1 : 0) +
      (this.filterData.PAD ? 1 : 0) +
      (this.filterData.DFOD ? 1 : 0) +
      this.filterData.asuransi.length +
      (this.filterData.status ? 1 : 0)
    );
  }
  get totalFilter() {
    return (
      this.sumFilterCity +
      this.sumFilterBookingRelated +
      this.sumFilterDateAndCreatedBy +
      (this.filterData.clientPartner ? 1 : 0) +
      (this.filterData.phoneReceiver ? 1 : 0) +
      (this.filterData.phoneSender ? 1 : 0)
    );
  }

  onChange() {
    this.$emit("change", this.filterData);
    this.$emit("update:modelValue", this.filterData);
  }

  get formOrigin() {
    let origin = "";
    if (this.form.origin?.name) {
      origin = this.form.origin?.name;
    } else {
      origin = this.form.origin;
    }
    return origin;
  }

  get formDestination() {
    let destination = "";
    if (this.form.destination?.name) {
      destination = this.form.destination?.name;
    } else {
      destination = this.form.destination;
    }
    return destination;
  }

  get formClient() {
    let client = "";
    if (this.form.client?.name) {
      client = this.form.client?.name;
    } else {
      client = this.form.client;
    }
    return client;
  }

  onChangeDestination() {
    this.filterData.destinationCode = this.form.destination.code || "";
    this.$emit("change", this.filterData);
    this.$emit("update:modelValue", this.filterData);
  }

  // partner name
  partnerNameOpened = false;
  selectedPartnerName = "";
  get partnerNameOptions() {
    return ClientController.clientPartnerData.map((e) => ({
      name: e.name,
      value: e.code
    }));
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

  get shipmentProductOptions() {
    return [
      {
        id: 0,
        name: "All",
        value: ""
      },
      ...BookingController.productsDelivery.data.map((e: any) => ({
        id: e.id,
        name: e.name,
        value: e.name
      }))
    ];
  }
  get isLoadingProduct() {
    return BookingController.loadingProductsDelivery;
  }

  // phone receiver
  phoneReceiver = "";
  phoneCodeReceiver = "+62";
  phoneFlagReceiver = "indonesia";
  setPhoneReceiver(val: string) {
    this.phoneReceiver = val;
    if (!val && this.filterData.phoneReceiver) {
      this.filterData.phoneReceiver = val;
      this.$emit("change", this.filterData);
    }
  }

  setPhoneCodeReceiver(val: string) {
    this.phoneCodeReceiver = val;
  }

  setPhoneFlagReceiver(val: string) {
    this.phoneFlagReceiver = val;
  }

  onSearchPhoneReceiver() {
    this.filterData.phoneReceiver = `${this.phoneCodeReceiver.substring(1)}${
      this.phoneReceiver
    }`;
    this.$emit("change", this.filterData);
  }

  // phone sender
  phoneSender = "";
  phoneCodeSender = !this.accountIsForeign ? "+62" : "+60";
  phoneFlagSender = !this.accountIsForeign ? "indonesia" : "malaysia";
  setPhoneSender(val: string) {
    this.phoneSender = val;
    if (!val && this.filterData.phoneSender) {
      this.filterData.phoneSender = val;
      this.$emit("change", this.filterData);
    }
  }

  setPhoneCodeSender(val: string) {
    this.phoneCodeSender = val;
  }

  setPhoneFlagSender(val: string) {
    this.phoneFlagSender = val;
  }

  onSearchPhoneSender() {
    this.filterData.phoneSender = `${this.phoneCodeSender.substring(1)}${
      this.phoneSender
    }`;
    this.$emit("change", this.filterData);
  }

  isParentSelected(index: number) {
    const statuses = this.nestedStatusOptions[index].children.map((status) =>
      status.value.toUpperCase()
    );

    return !statuses
      .map((status) => this.filterData.nestedStatus.includes(status))
      .includes(false);
  }

  selectParentStatus(index: number) {
    const statuses = this.nestedStatusOptions[index].children.map((status) =>
      status.value.toUpperCase()
    );

    if (this.isParentSelected(index)) {
      statuses.forEach((status) => {
        this.filterData.nestedStatus = this.filterData.nestedStatus.filter(
          (stat: string) => stat.toUpperCase() !== status
        );
      });
    } else {
      this.filterData.nestedStatus = [
        ...this.filterData.nestedStatus,
        ...statuses
      ];
    }

    this.$emit("change", this.filterData);
  }

  selectChildNestedStatus(status: string): void {
    if (this.filterData.nestedStatus.includes(status)) {
      this.filterData.nestedStatus = this.filterData.nestedStatus.filter(
        (stat: string) => stat.toUpperCase() !== status.toUpperCase()
      );
    } else {
      this.filterData.nestedStatus = [...this.filterData.nestedStatus, status];
    }

    this.$emit("change", this.filterData);
  }

  get isAccountCountryMY() {
    return (
      AccountController.accountData.account_type_detail.countryCode?.toLowerCase() ===
      "my"
    );
  }

  get isInternalAccount() {
    return AccountController.accountData.isInternalAccount;
  }

  get isEnableCodBooking() {
    return FlagsMedusa.config_new_cod_booking_enable.isEnabled();
  }
}
</script>
<style>
.advanced-filter ::v-deep(.select) {
  padding: 0 5px;
}
.advanced-filter ::v-deep(.custom-select .select) {
  padding: 8px 12px;
}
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
.city-exclude-radio ::v-deep(.p-radiobutton .p-radiobutton-box.p-highlight) {
  border-color: #b82025;
  background: #fff;
}
.city-exclude-radio
  ::v-deep(.p-radiobutton
    .p-radiobutton-box:not(.p-disabled):not(.p-highlight):hover) {
  border-color: #b82025;
}
.city-exclude-radio
  ::v-deep(.p-radiobutton-box.p-highlight .p-radiobutton-icon) {
  background: #b82025;
}
.city-exclude-radio
  ::v-deep(.p-radiobutton .p-radiobutton-box:not(.p-disabled).p-focus) {
  box-shadow: 0 0 0 0.2rem rgba(0, 0, 0, 0);
}

@media (max-width: 1280px) {
  #advanced-filter-booking.p-overlaypanel-flipped {
    transform: scale(var(--viewport-scale))
      translateX(calc((var(--viewport-scale) - 1) * 240px))
      translateY(22vh);
  }
}

#advanced-filter-booking.p-overlaypanel-flipped {
  transform: scale(var(--viewport-scale))
    translateX(calc((var(--viewport-scale) - 1) * 240px))
    translateY(25vh);
}
#advanced-filter-booking.p-overlaypanel .p-overlaypanel-content {
  padding: 0px !important;
}
#advanced-filter-booking.p-overlaypanel-content {
  padding: 0px !important;
}
#advanced-filter-booking.p-overlaypanel:before,
#advanced-filter-booking.p-overlaypanel:after {
  border-width: 0px !important;
  transform: translateX(5px);
}

.advanced-filter .p-checkbox .p-checkbox-box.p-highlight {
  background-color: #b82025 !important;
  border-color: #b82025 !important;
}
.advanced-filter .p-focus {
  border-color: #b82025 !important;
  box-shadow: 0 0 0 0.2rem #f9bdc8 !important;
}
.advanced-filter .p-checkbox:hover {
  border-color: #f9bdc8 !important;
}
</style>
