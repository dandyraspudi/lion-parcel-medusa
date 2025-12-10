<template>
  <div class="relative flex flex-col" style="height: 100%">
    <div
      class="flex flex-row justify-between items-center border-b border-gray-lp-400 z-20 relative"
    >
      <div class="flex flex-row my-4">
        <img
          src="@/app/ui/assets/svg/arrow-left.svg"
          @click="goBack"
          class="w-5 mr-3 cursor-pointer"
          alt="arrow-left"
        />
        <div
          class="font-semibold text-20px mr-4 text-black-lp-200 title-layout"
        >
          {{ getTitle }}
        </div>
      </div>
    </div>
    <div
      v-click-outside="() => (chevronUp = chevronUp.map(() => false))"
      class="hidden"
    ></div>
    <div class="w-full pt-6 overflow-y-auto" style="height: 100%">
      <data-wrapper label="Shipment ID / Booking ID" class="mb-8">
        <div class="w-1/2 flex flex-row mt-2">
          <input
            v-model="shipmentId"
            @update:model-value="parseInputShipmentId"
            type="text"
            @keyup.enter="fetchShipmentId('inputShipmentId')"
            placeholder="Masukan shipment id atau scan barcode/qrcode"
            class="flex-grow mr-4 py-2.5 xxl:py-3 px-3 rounded-r-md border-r rounded-l-md border-l border-t border-b false focus:outline-none focus:shadow text-black-lp-300"
          />
          <lp-button
            :class="
              `px-5 rounded-md icon-white button-style flex flex-row justify-center align-middle ${
                !shipmentId ? `color-disabeled` : `bg-red-lp-100`
              }`
            "
            text-color="white"
            title="Booking Pengiriman"
            flat
            iconLeft="pencil-alt"
            @click="
              () => (shipmentId ? fetchShipmentId('inputShipmentId') : null)
            "
          />
        </div>
      </data-wrapper>
      <div
        class="w-full flex flex-col border-t border-gray-lp-400 pt-8"
        v-if="isLoading"
      >
        <skeleton width="600px" height="40px" />
        <skeleton class="mt-10" width="800px" height="40px" />
        <skeleton class="mt-3" width="700px" height="20px" />
        <skeleton class="mt-3" width="500px" height="20px" />
        <skeleton class="mt-3" width="800px" height="20px" />
      </div>
      <div class="w-full" v-if="shipmentIdList.length > 0 && !isLoading">
        <div class="border-t border-gray-lp-400 pt-8" style="height: 80px">
          <div class="flex flex-row w-2/5 float-left relative align-middle">
            <custom-dropdown
              placeholder="Sort By"
              value="Sort By"
              class="dropdown mr-4 mb-1 md:mb-0"
              v-model:isExpand="isExpand"
            >
              <div class="flex flex-col">
                <label
                  v-for="(item, index) in sortOptions"
                  class="py-1 hover:text-red-lp-100 cursor-pointer"
                  :class="item === sortBy && `text-red-lp-100`"
                  :key="index.toString()"
                  @click="() => setSortBy(item)"
                  >{{ item }}</label
                >
              </div>
            </custom-dropdown>
            <lp-button
              v-if="showAddDestination || hideAddDestinationWhenIsCod()"
              class="mr-2 add-destination"
              title="Tambah Alamat Tujuan"
              :text-color="enableAddDestination ? `red-lp-100` : `gray-500`"
              :color="enableAddDestination ? `red-lp-100` : `gray-500`"
              outline
              :disabled="!enableAddDestination"
              @click="() => (enableAddDestination ? onAddDestination() : null)"
            />
            <div
              v-if="showAddDestination"
              class="relative flex flex-col justify-center align-middle"
            >
              <div class="ml-1 relative">
                <img
                  @mouseenter="() => (isOpenTooltip = true)"
                  @mouseleave="() => (isOpenTooltip = false)"
                  :src="
                    isOpenTooltip
                      ? require('@/app/ui/assets/svg/info-red.svg')
                      : require('@/app/ui/assets/svg/info.svg')
                  "
                  alt=""
                />
                <Tooltip
                  v-show="isOpenTooltip"
                  title="Tambah Alamat Tujuan"
                  message="Tambahkan alamat tujuan yang baru untuk kelengkapan data dengan mengisi kecamatan kota tujuan pengiriman."
                  footer=""
                  :isArrowBottom="false"
                  style="width: 300px; margin-left: 2.6em; margin-top: -2.6em"
                />
              </div>
            </div>
          </div>
          <div
            class="md:float-right w-full sm:w-300px my-2 sm:my-0 font-medium text-12px xxl:text-14px px-4 py-3 bg-gray-300 info relative overflow-hidden"
          >
            <img
              class="absolute w-16 opacity-25"
              style="left: -23px; top: -10px"
              :src="require('@/app/ui/assets/svg/info.svg')"
              alt="info"
            />
            <span class="z-10 relative cursor-default"
              >{{ bookedCount }} dari {{ shipmentIdList.length }} Shipment ID
              sudah terbooking</span
            >
          </div>
        </div>
        <div class="mt-12 md:mt-8 table-shipment-id">
          <TableV2
            :columns="columns"
            :data="shipmentIdList"
            :loading="isLoading"
            v-model:pagination="pagination"
            :isHardPagination="true"
            :border-bottom="false"
            :totalColumnFreeze="1"
          />
        </div>
      </div>
    </div>
  </div>

  <!-- Error Message Edit -->
  <ErrorMessage
    v-if="isError"
    :errorType="errorCause"
    :onCancel="handleError"
    :onTryAgain="fetchShipmentId('inputShipmentId')"
    modal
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
  <ModalDetailShipment v-if="showModalShipment" @updateStatus="initPage" />

  <!-- New Form Destination -->
  <ModalAddShipmentDestination
    v-if="bookingAddShipmentDestination"
    :shipmentId="shipmentId"
    :source="shipmentIdList[0]?.customerName"
    @successBooking="fetchShipmentId"
  />

  <!-- empty state -->
  <ErrorMessage
    v-if="shipmentIdList.length === 0 && !isLoading && isGenerate"
    errorType="notfound"
  />
</template>
<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { BookingController } from "@/app/ui/controllers/BookingController";
import CustomDropdown from "@/app/ui/components/custom-dropdown/index.vue";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import ModalDetailShipment from "@/app/ui/views/shipment/booking/create-booking/modal-detail-shipment.vue";
import ModalAddShipmentDestination from "./modal-add-shipment-destination.vue";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import formatPrice from "@/app/infrastructures/misc/common-library/FormatPrice";
import prefixAlgoEstimationShow from "@/app/infrastructures/misc/common-library/PrefixAlgoEstimationShow";
import custNameAlgoEstimationShow from "@/app/infrastructures/misc/common-library/CustNameAlgoEstimationShow";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";
import { DistrictClientRequest } from "@/data/payload/api/LocationRequest";
import { DistrictClient } from "@/domain/entities/Location";
import { ShipmentId, ShipmentIdList } from "@/domain/entities/Booking";
import { Pagination } from "@/domain/entities/Pagination";
import { playNotification } from "@/app/infrastructures/misc/UtilsAudio";
import parseQRCode from "@/app/infrastructures/misc/common-library/ParseQRcode";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";

@Options({
  components: {
    CustomDropdown,
    Tooltip,
    ModalDetailShipment,
    ModalAddShipmentDestination,
    Skeleton
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.isBookingSuccess) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      next();
    }
  },
  computed: {
    getTitle() {
      return this.$route.meta.name;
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
export default class AddShipmentId extends Vue {
  isBookingSuccess = false;

  // shipment id
  shipmentId = "";

  async fetchShipmentId(status: string) {
    this.handleError();
    const shipmentId = this.shipmentId;
    if (shipmentId.startsWith("TKP")) {
      const shipment: any = await BookingController.getShipmentDetailFromMiddleware(
        {
          ticketCode: shipmentId
        }
      );
      if (shipment) {
        playNotification("success");
        const origin = LocationController.districtDetail;
        const shipmentData = BookingController.shipmentIdList.data;
        const newShipmentData = []
        let i = 0;
        for (const el of shipmentData) {
          try {
            const district = await LocationController.getDistrictClient({
              id: el.shipmentDestinationCityKR,
              args: new DistrictClientRequest({
                clientId: this.clientIdForCourierRecommendation
              })
            });
            this.setDistrict(district, i);
          } catch (error) {
            return;
          }

          i++;

          newShipmentData.push(
            new ShipmentId({
              ...el,
              shipmentSttClientId: this.clientIdForCourierRecommendation
            })
          );
        }

        BookingController.setShipmentIdList(
          new ShipmentIdList({
            pagination: new Pagination(1, 99),
            data: newShipmentData
          })
        );
      }
    } else {
      BookingController.getShipmentIdList({
        id: shipmentId,
        limit: 100,
        page: 1
      });
    }

    if (status === "inputShipmentId") {
      dataLayer("shipment_booking_pengiriman_button_clicked", {}, [
        "timestamp",
        "userType",
        "userId"
      ]);
    }
  }

  setDistrict(district: any, index: number) {
    const shipmentData = BookingController.shipmentIdList.data;
    if(district) {
      shipmentData[index].shipmentDestinationDistrict = new DistrictClient({
        id: district.id,
        name: `${district.name}, ${district.cityName}`,
        code: district.code,
        cityCode: district.cityCode, 
        type: district.type,
        vendorCode: district.vendorCode
      })
    }
  }

  get clientIdForCourierRecommendation() {
    return FlagsMedusa.client_id_courrier_recommendation_config.getValue();
  }

  get isGenerate() {
    return BookingController.isGenerate;
  }

  get isLoading() {
    return BookingController.isLoading;
  }

  // Error
  get isError() {
    return BookingController.isError;
  }

  get errorCause() {
    return BookingController.isErrorCause;
  }

  handleError() {
    BookingController.setError(false);
  }

  // sort
  sortBy = "";
  isExpand = false;
  get sortOptions() {
    return ["Tanggal STT", "No. STT"];
  }
  setSortBy(item: string) {
    if (this.sortBy === item) this.sortBy = "";
    else this.sortBy = item;
    this.isExpand = false;
  }

  // Add destination
  get showAddDestination() {
    return this.shipmentIdList[0]?.isAdjustable;
  }

  hideAddDestinationWhenIsCod() {
    const shipmentId = this.shipmentId;
    if (shipmentId.slice(0, 2) === "AC") {
      return false;
    }
  }

  get enableAddDestination() {
    return this.shipmentIdList.length < 100;
  }
  onAddDestination() {
    ShipmentBookingController.setBookingAddShipmentDestination(true);
    dataLayer("shipment_tambah_alamat_button_clicked", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
  }
  get bookingAddShipmentDestination() {
    return ShipmentBookingController.bookingAddShipmentDestination;
  }

  // tooltip
  isOpenTooltip = false;

  // booked count
  get bookedCount() {
    return this.shipmentIdList.filter(item => !!item.STT).length;
  }

  // Table
  pagination = {
    page: 1,
    limit: 20
  };

  get shipmentIdList() {
    const data = BookingController.shipmentIdList.data;
    const collator = new Intl.Collator("en", {
      numeric: true,
      sensitivity: "base"
    });
    this.chevronUp = data.map(() => false);
    return this.sortBy === this.sortOptions[0]
      ? [
          ...this.sortShipment(data, collator),
          ...data.filter(item => !item.STT)
        ]
      : [
          ...data.filter(item => !item.STT),
          ...this.sortShipment(data, collator),
        ];
  }

  sortShipment(data: any, collator: any) {
    let dataFiltered = [];
    if(data) {
      dataFiltered = data
        .filter((item: ShipmentId) => !!item.STT)
        .sort((a: any, b: any) =>
          collator.compare(
            a.STT ? a.STT.sttNo : "",
            b.STT ? b.STT.sttNo : ""
          )
        )
        .reverse();
    }
    
    return dataFiltered;
  }

  get columns() {
    const columns = [
      {
        name: "No.",
        styleHead: "w-20 text-left whitespace-no-wrap text-12px md:text-16px",
        styleBody: "text-red-lp-200 text-center",
        render: (item: any, index: any) => {
          return `<div class='text-left'>${index +
            1 +
            this.pagination.limit * (this.pagination.page - 1)}</div>`;
        }
      },
      {
        name: this.isHideBookingIDColumn
          ? "Shipment ID / Booking ID"
          : "Shipment ID",
        styleHead: "w-40 text-left whitespace-no-wrap text-12px md:text-16px",
        styleBody: "text-red-lp-200 text-center",
        render: (item: any) => {
          return `<div class='text-left'>
          ${item.shipmentId ? item.shipmentId : item.shipmentAlgoId}
        </div>`;
        }
      },
      {
        name: "Booking ID",
        styleHead: "w-40 text-left whitespace-no-wrap text-12px md:text-16px",
        styleBody: "text-red-lp-200 text-center",
        render: (item: any) => {
          return `<div class='text-left'>
          ${item.shipmentBookingId}
        </div>`;
        }
      },
      {
        name: "No. STT",
        styleHead: "w-50 text-left whitespace-no-wrap text-12px md:text-16px",
        styleBody: "text-red-lp-200 text-center",
        render: (item: any) => {
          return `<div class='text-left'>
          ${(item.STT && item.STT.sttNo) || "-"}
        </div>`;
        }
      },
      {
        name: "Produk",
        styleHead: "w-40 text-left whitespace-no-wrap text-12px md:text-16px",
        styleBody: "text-red-lp-200 text-center",
        render: (item: any) => {
          return `<div class='flex'><div class='rounded px-2 py-0 bg-gray-lp-400 text-black-lp-300'>
          ${(item.STT && item.STT.sttProductType) || item.shipmentProduct}
        </div></div>`;
        }
      },
      {
        name: "Koli",
        styleHead: "w-32 text-left whitespace-no-wrap text-12px md:text-16px",
        styleBody: "text-red-lp-200 text-center",
        render: (item: any) => {
          return `<div class='text-left'>
          ${(item.STT && item.STT.sttPieces.length) ||
            item.shipmentGoodDetail.length}
        </div>`;
        }
      },
      {
        name: "Berat",
        styleHead: "w-32 text-left whitespace-no-wrap text-12px md:text-16px",
        styleBody: "text-red-lp-200 text-center",
        render: (item: any) => {
          return `<div class='text-left'>
          ${(item.STT && item.STT.sttChargeableWeight) ||
            item.shipmentChargeableWeight} Kg
        </div>`;
        }
      },
      {
        name: "Total Tarif",
        styleHead: "w-40 text-left whitespace-no-wrap text-12px md:text-16px",
        styleBody: "text-red-lp-200 text-center",
        render: (item: any) => {
          return prefixAlgoEstimationShow(item.shipmentAlgoId) ||
            custNameAlgoEstimationShow(item?.customerName)
            ? `<div class='text-left text-red-lp-100 font-bold'>${this.totalTariff(item)}</div>`
            : "<div class='text-left'>-</div>";
        }
      },
    ];
    if (this.isHideBookingIDColumn) {
      columns.splice(2, 1);
    }
    return [...columns, ...this.columnsAction];
  }

  get columnsAction() {
    return [
      {
        name: "Action",
        key: "button_column",
        styleHead: "w-40 text-left text-12px md:text-16xpx",
        styleButton: (item: any, index: any) => {
          return item.STT?.sttId !== 0
            ? {
                outline: true,
                icon: "chevron-up",
                title: "Print",
                textColor: "black",
                color: "gray-lp-400",
                small: false,
                class: `icon-chevron-up ${
                  this.chevronUp[index] ? "" : "icon-chevron-down"
                }`,
                clickFunction: () => {
                  this.chevronUp[index] = !this.chevronUp[index];
                },
                groupOptions: [
                  {
                    icon: "printer",
                    label: "Print Thermal Resi",
                    clickFunction: () =>
                      this.print(
                        item.STT.sttId,
                        "thermal",
                        item.STT.sttProductType === "INTERPACK" ? "en" : "id",
                        item.STT.sttNo
                      )
                  },
                  {
                    icon: "document-download-outline-grey",
                    label: "Print Thermal Resi PDF",
                    clickFunction: () =>
                      this.print(
                        item.STT.sttId,
                        "thermal-pdf",
                        item.STT.sttProductType === "INTERPACK" ? "en" : "id",
                        item.STT.sttNo
                      )
                  },
                  {
                    icon: "document-download-outline-grey",
                    label: "Print Basic/Save to PDF",
                    clickFunction: () =>
                      this.print(
                        item.STT.sttId,
                        "basic",
                        item.STT.sttProductType === "INTERPACK" ? "en" : "id",
                        item.STT.sttNo
                      )
                  }
                ]
              }
            : {
                outline: false,
                icon: "chevron-next",
                title: "Booking",
                textColor: "white",
                color: "red-lp-100",
                small: false,
                class: "icon-white-next",
                clickFunction: this.onBooking
              };
        }
      }
    ]
  }

  totalTariff(item: any) {
    return item.STT && item.STT.sttTotalAmount 
      ? formatPrice(item.STT.sttTotalAmount) 
      : "-";
  }

  chevronUp: boolean[] = [];

  refs: any = "";

  get isHideBookingIDColumn() {
    return !this.shipmentIdList.find((key: any) => !!key.shipmentBookingId);
  }

  mounted() {
    this.refs = this.$refs;
    this.initPage();
  }
  initPage() {
    this.shipmentId = "";
    BookingController.resetShipmentIdList();
    ShipmentBookingController.setShowModalDetailBookingShipment(false);
    this.setGenerate(false);
  }

  async onBooking(item: any) {
    dataLayer("shipment_booking_button_clicked", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
    ShipmentBookingController.setShowModalDetailBookingShipment(true);
    ShipmentBookingController.setDetailBookingShipment(item);
  }

  get showModalShipment() {
    return ShipmentBookingController.showModalDetailBookingShipment;
  }

  setGenerate(boolean: boolean) {
    BookingController.setGenerate(boolean);
  }

  // route navigation
  goBack() {
    this.$router.push("/booking");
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

  parseInputShipmentId(value: string | number | null) {
    if (String(value).includes("#")) {
      const val = String(value).split("#")[0]
      this.shipmentId = val
      return val
    }
    this.shipmentId = parseQRCode(value);
    return value
  }

  async print(sttId: number, type: string, language = "id", sttNo?: string) {
    const book: any = await import(
      "@/app/ui/views/shipment/booking/create-booking/payment-detail/book.vue"
    );
    const printType: any = {
      thermal: () => book.default.methods.printThermal(sttId, language, sttNo),
      "thermal-pdf": () => book.default.methods.printBasic(sttId, 0, language, false, true, sttNo),
      basic: () => book.default.methods.printBasic(sttId, 1, language, false, false, sttNo)
    };

    printType[type]();
  }
}
</script>
<style>
.dropdown {
  width: 150px;
}
.dropdown > div:first-child {
  @apply py-2.5 text-black;
}
.color-disabeled {
  background-color: #a7a8aa;
  cursor: not-allowed;
}
.color-disabeled button {
  cursor: not-allowed;
}
.button-style button {
  padding: 0;
}
.icon-white img {
  filter: brightness(0) invert(1);
}
.icon-chevron-up img {
  filter: brightness(0);
  width: 18px;
}
.icon-chevron-down img {
  transform: rotate(180deg);
}
.icon-white-next img {
  filter: brightness(0) invert(1);
  width: 18px;
}
.add-destination span {
  font-weight: bold;
}
.table-shipment-id table {
  margin-top: 0;
}
.table-shipment-id > div:first-child {
  border-top: 0;
  height: auto !important;
  padding-bottom: 0;
}
.table-shipment-id > div:nth-child(2) {
  position: relative;
  padding-bottom: 20px;
}
.table-shipment-id > div:nth-child(3) {
  display: none;
}
.table-shipment-id > div:nth-child(2) > div {
  justify-content: flex-end;
}
.table-shipment-id > div:nth-child(2) > div > div:first-child {
  display: none;
}
</style>
