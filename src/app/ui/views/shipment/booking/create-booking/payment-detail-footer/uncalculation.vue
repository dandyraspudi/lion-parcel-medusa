<template>
  <div
    :class="
      `flex flex-row items-center ${
        isShowArrow || isShowWeightCost ? 'justify-between' : 'justify-end'
      } w-full`
    "
  >
    <div
      v-if="isShowArrow"
      class="flex flex-row items-center space-x-4 left-0 ml-8"
    >
      <img
        src="@/app/ui/assets/svg/arrow-circle-left-red.svg"
        @click="previous()"
        alt=""
      />
      <div class="text-12px xxl:text-14px">
        {{ indexElement + 1 }}/{{ shipmentList.length }}
      </div>
      <img
        src="@/app/ui/assets/svg/arrow-circle-right-red.svg"
        @click="next()"
        alt=""
      />
    </div>
    <div v-if="isShowWeightCost" class="flex flex-row space-x-4 left-0 ml-8" v-click-outside="() => onCloseAnywhere(false)">
      <div class="flex flex-col">
        <div class="text-12px xxl:text-14px text-gray-lp-300 font-semibold">{{ $t('bookingShipment.column.chargeableWeight') }}</div>
        <div class="flex">
          <div class="text-20px flex items-center cursor-pointer ml-2 text-red-lp-100 font-semibold">
              {{ chargeableWeight }} Kg
          </div>
    
          <div 
            class="flex items-center ml-2"
            @click="toggleTooltip($event)"
            v-click-outside="() => onCloseAnywhere(false)"
          >
            <img
              alt="up"
              :class="`cursor-pointer ${isShow ? '' : 'hidden'}`"
              src="@/app/ui/assets/svg/chevron-up-light.svg"
            />
            <img
              alt="down"
              :class="`cursor-pointer ${isShow ? 'hidden' : ''}`"
              src="@/app/ui/assets/svg/chevron-down-light.svg"
            />
          </div>
        </div>

        <!-- POPUP -->
        <OverlayPanel ref="opTooltip" appendTo="body" class="w-auto" :unstyled="true">
          <div style="margin-left: -14px; margin-right: -14px; width: 300px;">
              <div class="border-b border-gray-lp-400 px-4 py-2">
                  <div class="inline-flex justify-between">
                      <div class="font-semibold text-16px">Detail berat barang</div>
                  </div>
              </div>
              <div class="flex flex-col pb-2 gap-1 p-4 text-14px xxl:text-14px text-black-lp-100">
                  <div class="flex flex-row gap-1">
                      <div class="flex flex-grow">
                          Total barang
                      </div>
                      <div class="text-1px text-right">
                          {{ totalItem }}
                      </div>
                  </div>
                  <div :class="`flex flex-row gap-1 ${isGrossWeight && !isCampaign ? 'text-black-lp-100' : 'text-gray-lp-600'}`">
                      <div class="flex flex-grow">
                          Total berat kotor
                      </div>
                      <div class="text-1px text-right">
                          {{ totalGrossWeight }} kg
                      </div>
                  </div>
                  <div :class="`flex flex-row gap-1 text-gray-lp-600 ${
                    isVolumeWeight && !isCampaign
                          ? 'text-black-lp-100'
                          : 'text-gray-lp-600'
                      }`">
                      <div class="flex flex-grow">
                          Total berat dimensi
                      </div>
                      <div class="text-1px text-right">
                          {{ totalDimensionWeight }} kg
                      </div>
                  </div>
              </div>
              <div class="px-4"><hr></div>
              <div class="flex flex-row pb-2">
                  <div class="flex flex-grow text-black-lp-100 text-14px xxl:text-14px float-left pl-4 pt-2">
                      Berat dikenakan biaya
                  </div>
                  <div class="text-black-lp-100 text-1px xxl:text-14px pr-4 float-right text-right pt-2">
                      {{ chargeableWeight }} kg
                  </div>
              </div>
          </div>
        </OverlayPanel>
      </div>


      <div v-if="isShowWeightCost" class="items-center ml-4 w-36">
        <div class="text-12px xxl:text-14px text-gray-lp-300">Total Tarif</div>
        <div class="text-20px text-red-lp-100 font-bold">
          IDR -
        </div>
      </div>
    </div>
    <div class="flex flex-row z-20">
      <div class="float-left pl-18 pt-6 pr-4 w-32"></div>
      <div v-if="!isShowWeightCost"  class="items-center w-36">
        <div class="text-12px xxl:text-14px text-gray-lp-300">Total Tarif</div>
        <div class="text-20px text-red-lp-100 font-bold">
          IDR -
        </div>
      </div>
      <div class="float-right pt-6 pl-4"></div>
      <select-receipt-language
        v-if="isInterpack"
        customStyleList="bottom: 4.5rem"
        class="pr-4"
      />
      <Book
        v-if="isBooking"
        :bookingType="bookingType"
        :payload="payload"
        :isPrintAble="isPrintAble"
        :isDisabled="isDisabled"
        :algoId="algoId"
        :onBooking="updateEstimationPrice"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import Book from "./book.vue";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";
import SelectReceiptLanguage from "@/app/ui/views/shipment/booking/create-booking/payment-detail/select-receipt-language.vue";
import { GetEstimationPrice } from "@/data/payload/api/BookingRequest";

class Props {
  isBooking = prop<boolean>({
    default: false
  });
  isDisabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  bookingType = prop<string>({
    default: "",
    type: String
  });
  payload = prop<any>({
    default: {},
    type: Object
  });
  isShowArrow = prop<boolean>({
    default: true,
    type: Boolean
  });
  isPrintAble = prop<boolean>({
    default: false,
    type: Boolean
  });
  algoId = prop<string>({
    default: "",
    type: String
  });
  isShowWeightCost = prop<boolean>({
    default: false,
    type: Boolean
  });
  totalItem = prop<any>({
    default: "0",
  });
  totalGrossWeight = prop<any>({
    default: "0",
  });
  totalDimensionWeight = prop<any>({
    default: "0",
  });
  chargeableWeight = prop<any>({
    default: "0",
  });
  isVolumeWeight = prop<boolean>({
    default: false,
    type: Boolean
  });
  isCampaign = prop<boolean>({
    default: false,
    type: Boolean
  });
  isGrossWeight = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  emits:["onSelectProduct"],
  components: {
    SelectReceiptLanguage,
    Book
  }
})
export default class Uncalculation extends Vue.with(Props) {
  isShow = false;
  next() {
    if (this.indexElement === this.shipmentList.length - 1) {
      return false;
    }
    ShipmentBookingController.setIndexElement(this.indexElement + 1);
    this.$emit("onSelectProduct");
    dataLayer("shipment_next_detail_button_clicked", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
  }

  previous() {
    if (this.indexElement === 0) {
      return false;
    }
    ShipmentBookingController.setIndexElement(this.indexElement - 1);
    this.$emit("onSelectProduct");
    dataLayer("shipment_prev_detail_button_clicked", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
  }

  get shipmentList() {
    return BookingController.shipmentIdList.data;
  }

  get indexElement() {
    return ShipmentBookingController.indexElement;
  }

  updateEstimationPrice() {
    return this.getEstimationPrice();
  }

  async getEstimationPrice() {
    if (!this.isDisabled) {
      const piecesDelivery: any = [];
      this.payload.sttPieces.map((item: any) => {
        piecesDelivery.push({
          // eslint-disable-next-line @typescript-eslint/camelcase
          piece_length: item.stt_piece_length,
          // eslint-disable-next-line @typescript-eslint/camelcase
          piece_width: item.stt_piece_width,
          // eslint-disable-next-line @typescript-eslint/camelcase
          piece_height: item.stt_piece_height,
          // eslint-disable-next-line @typescript-eslint/camelcase
          piece_gross_weight: item.stt_piece_gross_weight
        });
      });

      return BookingController.getEstimationPrice(new GetEstimationPrice({
        originId: this.payload.originDistrict,
        destinationId: this.payload.destinationDistrict,
        commodityId:
          typeof this.payload.commodityCode === "object"
            ? this.payload.commodityCode.id
            : this.payload.commodityId,
        productType: this.payload.productName,
        accountType:
          AccountController.accountData.account_type === "partner"
            ? "pos"
            : AccountController.accountData.account_type,
        accountRefId: AccountController.accountData.account_type_detail.id,
        goodsPrice: this.payload.estimationPrice,
        insuranceType: this.payload.insurance,
        isWoodpacking: this.payload.isWoodpack,
        isHaveTaxId: !!this.payload.taxNumber,
        pieces: piecesDelivery,
        isCod: false,
        isDfod: false,
        codHandling: this.payload.codHandling,
        codAmount: 0,
        isDisablePromo: false,
        promoAppliedTo: "shipment"
      }));
    }
  }

  get isInterpack() {
    return this.payload.productName === "INTERPACK";
  }
    
  get dataProfile() {
      return AccountController.accountData;
  }

  showDownloadChoice() {
      this.isShow = !this.isShow;
  }

  onCloseAnywhere(value: boolean) {
      this.isShow = value;
  }

  toggleTooltip(event: any) {
      this.showDownloadChoice();
      const refs: any = this.$refs;
      refs["opTooltip"].toggle(event);
  }

  hideToggle(event: any) {
      const refs: any = this.$refs;
      refs["opTooltip"].hide(event);
  }
}
</script>
