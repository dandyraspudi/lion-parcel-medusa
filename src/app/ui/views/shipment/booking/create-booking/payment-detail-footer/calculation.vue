<template>
  <div :class="`flex flex-col md:flex-row items-center ${ isShowArrow || isShowWeightCost  ? 'justify-between' : 'justify-end' } w-full `">
    <div
      v-if="isShowArrow"
      class="flex fle x-row items-center space-x-4 left-0 ml-8"
    >
      <img
        alt=""
        src="@/app/ui/assets/svg/arrow-circle-left-red.svg"
        @click="previous()"
      />
      <div class="text-12px xxl:text-14px">
        {{ indexElement + 1 }}/{{ shipmentList.length }}
      </div>
      <img
        alt=""
        src="@/app/ui/assets/svg/arrow-circle-right-red.svg"
        @click="next()"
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


      <div v-if="isShowWeightCost" class="flex flex-col" v-click-outside="() => onCloseAnywhere(false)">
        <div class="text-12px xxl:text-14px text-gray-lp-300">Total Tarif</div>
        <div class="flex">
          <div class="flex items-center relative">
            <Tooltip
              v-show="isOpenTooltip"
              title=""
              message="Perbarui Harga"
              footer=""
              :isArrowBottom="false"
              isArrowRight
              style="width: 150px; margin-top: -1em; margin-left: -14em"
            />
            <img
              alt=""
              class="cursor-pointer"
              src="@/app/ui/assets/svg/refresh.svg"
              @mouseenter="onOpenTooltip(true)"
              @mouseleave="onOpenTooltip(false)"
              @click="updateEstimationPrice"
            />
          </div>
          <div :class="
              `text-20px ${
                ((discountData.status || dataDetail.isPromo) && !isCODOnly)
                  ? 'text-gray-lp-600 line-through'
                  : 'text-red-lp-100 font-bold'
              } flex flex-row items-center cursor-pointer ml-1`
            " 
            @click="showDetail"
          >
            {{ currency(getLabelTotalTarif) }}
          </div>

          <div class="flex items-center ml-3" @click="showDetail">
            <img
              alt=""
              :class="`cursor-pointer ${isShow ? '' : 'hidden'}`"
              src="@/app/ui/assets/svg/chevron-up-light.svg"
            />
            <img
              alt=""
              :class="`cursor-pointer ${isShow ? 'hidden' : ''}`"
              src="@/app/ui/assets/svg/chevron-down-light.svg"
            />
          </div>
        </div>
        <div class="flex cursor-pointer" @click="showDetail">
          <discount
            v-if="discountData.status || dataDetail.isPromo"
            :showDiscountNominal="isCODOnly ? false : showDiscountNominal"
            :discountData="discountData.data"
            :tariffAfterDiscount="this.payload.isCOD || this.payload.isDFOD ? dataDetail.codAmount : dataDetail.totalTariffAfterDiscount"
            :defaultDiscount="dataDetail.listDiscount"
          />
        </div>
      </div>
    </div>
    
    <div class="flex flex-col md:flex-row">
      <div v-if="!isShowWeightCost"  class="flex flex-col" v-click-outside="() => onCloseAnywhere(false)">
        <div class="text-12px xxl:text-14px text-gray-lp-300">Total Tarif</div>
        <div class="flex">
          <div class="flex items-center relative">
            <Tooltip
              v-show="isOpenTooltip"
              title=""
              message="Perbarui Harga"
              footer=""
              :isArrowBottom="false"
              isArrowRight
              style="width: 150px; margin-top: -1em; margin-left: -14em"
            />
            <img
              alt=""
              class="cursor-pointer"
              src="@/app/ui/assets/svg/refresh.svg"
              @mouseenter="onOpenTooltip(true)"
              @mouseleave="onOpenTooltip(false)"
              @click="updateEstimationPrice"
            />
          </div>

          <div :class="
              `text-20px ${
                ((discountData.status || dataDetail.isPromo) && !isCODOnly)
                  ? 'text-gray-lp-600 line-through'
                  : 'text-red-lp-100 font-bold'
              } flex flex-row items-center cursor-pointer ml-1`
            " 
            @click="showDetail"
          >
            {{ currency(getLabelTotalTarif) }}
          </div>

          <div class="flex items-center ml-3" @click="showDetail">
            <img
              alt=""
              :class="`cursor-pointer ${isShow ? '' : 'hidden'}`"
              src="@/app/ui/assets/svg/chevron-up-light.svg"
            />
            <img
              alt=""
              :class="`cursor-pointer ${isShow ? 'hidden' : ''}`"
              src="@/app/ui/assets/svg/chevron-down-light.svg"
            />
          </div>
        </div>
        <div class="flex cursor-pointer" @click="showDetail">
          <discount
            v-if="discountData.status || dataDetail.isPromo"
            :showDiscountNominal="isCODOnly ? false : showDiscountNominal"
            :discountData="discountData.data"
            :tariffAfterDiscount="this.payload.isCOD || this.payload.isDFOD ? dataDetail.codAmount : dataDetail.totalTariffAfterDiscount"
            :defaultDiscount="dataDetail.listDiscount"
          />
        </div>
      </div>

      <select-receipt-language
        v-if="isInterpack"
        customStyleList="bottom: 4.5rem"
        class="pl-6 pr-4"
      />

      <Book
        class="mt-2"
        v-if="isBooking"
        :bookingType="bookingType"
        :payload="payload"
        :isPrintAble="isPrintAble"
        :isDisabled="isDisabled"
        :algoId="algoId"
        :comodityCode="comodityCode"
        :onBooking="updateEstimationPrice"
        :isFromBooking="isFromBooking"
      />
    </div>
  </div>

  <div
    v-if="isShow"
    class="absolute border-l z-10 border-r flex flex-col bg-gray-lp-700 rounded-bl rounded-br shadow w-full -mr-8"
    style="margin-bottom: 450px; box-shadow: 0px -5px 5px -1px #e0e0e0"
  >
    <div class="border-b border-gray-lp-700 py-4">
      <div class="flex flex-row justify-between ml-4 mr-8">
        <div class="font-semibold text-20px pr-48 pl-4">Detail Pembayaran</div>
        <img src="@/app/ui/assets/svg/chevron-down-black.svg" alt="" />
      </div>
    </div>
    <div
      class="flex flex-row justify-between mx-8 border-t border-b border-black-lp-300"
    >
      <div class="border-b border-gray-lp-700 py-4">
        <div class="flex flex-col">
          <div
            class="text-gray-lp-600 text-12px xxl:text-14px float-left pl-4 flex-col flex"
          >
            <div class="pt-4 font-semibold">City Rate</div>
            <div class="pt-2">{{ currency(dataDetail.cityRates) }}</div>
          </div>
          <div
            class="text-gray-lp-600 text-12px xxl:text-14px float-left pl-4 flex-col flex"
          >
            <div class="pt-8 font-semibold">Forward Rate</div>
            <div class="pt-2">{{ currency(dataDetail.forwardRates) }}</div>
          </div>
          <div
            class="text-gray-lp-600 text-12px xxl:text-14px float-left pl-4 flex-col flex"
          >
            <div class="pt-8 font-semibold text-black-lp-300">
              Biaya Pengiriman
            </div>
            <div class="flex flex-row space-x-2">
              <div class="pt-2 text-black-lp-300">
                {{ currency(dataDetail.shippingCost) }}
              </div>
            </div>
          </div>
          <div
            class="text-gray-lp-600 text-12px xxl:text-14px float-left pl-4 flex flex-col"
          >
            <div class="pt-8 font-semibold">Biaya Tambahan Komoditas</div>
            <div class="pt-2">
              {{ currency(dataDetail.commoditySurcharge) }}
            </div>
          </div>
        </div>
      </div>

      <div class="border-b border-gray-lp-400 py-4">
        <div class="flex flex-col">
          <div
            class="text-gray-lp-600 text-12px xxl:text-14px float-left pl-4 flex flex-col"
          >
            <div class="pt-4 font-semibold">Biaya Tambahan Berat</div>
            <div class="pt-2">
              {{ currency(dataDetail.heavyWeightSurcharge) }}
            </div>
          </div>
          <div
            class="text-gray-lp-600 text-12px xxl:text-14px float-left pl-4 flex flex-col"
          >
            <div class="pt-8 font-semibold">Biaya Tambahan Dokumen</div>
            <div class="pt-2">
              {{ currency(dataDetail.documentSurcharge) }}
            </div>
          </div>
          <DataWrapper
            :label="$t('Biaya Packing Kayu')"
            class="pt-8 pl-4"
            customClass="text-gray-lp-600"
            :value="currency(dataDetail.woodpackingRates)"
          />
          <DataWrapper
            :label="$t('Biaya Tambahan')"
            class="pt-8 pl-4"
            :value="additionalRate"
          />
        </div>
      </div>

      <div class="border-b border-gray-lp-400 py-4">
        <div class="flex flex-col">
          <div
            class="text-black-lp-300 text-12px xxl:text-14px float-left pl-4 flex flex-col"
          >
            <div class="pt-4 font-semibold">
              Asuransi + Biaya Admin
              <span
                class="text-black-lp-200 ml-1"
                v-if="dataDetail.insuranceName"
              >
                <span
                  class="rounded px-2 py-0 bg-gray-lp-400 text-12px xxl:text-14px"
                >
                  <span class="capitalize">{{
                    dataDetail.insuranceName.replace("Insurance", "")
                  }}</span>
                </span>
              </span>
            </div>
            <div class="pt-2">{{ currency(dataDetail.insuranceRates) }}</div>
          </div>
          <div
            class="text-black-lp-300 text-12px xxl:text-14px float-left pl-4 flex flex-col"
          >
            <div class="pt-8 text-gray-lp-600">COD Amount</div>
            <div class="pt-2 text-gray-lp-600">
              {{ currency(dataDetail.codAmount) }}
            </div>
          </div>
          <div
            class="text-black-lp-300 text-12px xxl:text-14px float-left pl-4 flex flex-col"
          >
            <div class="pt-8 font-semibold">Biaya COD</div>
            <div class="pt-2">
              {{ currency(dataDetail.codFee) }}
            </div>
          </div>
          <div
            v-if="prefixShipmentCod || isShipmentFavoriteCOD"
            class="text-black-lp-300 text-12px xxl:text-14px float-left pl-4 flex flex-col"
          >
            <div class="pt-8 text-gray-lp-600">Biaya Retur</div>
            <div class="pt-2 text-gray-lp-600">
              {{ currency(codReturnValue) }}
            </div>
          </div>
        </div>
      </div>

      <div class="border-b border-gray-lp-400 py-4 pr-6">
        <div class="flex flex-col">
          <div
            v-if="discountData.status || dataDetail.isPromo"
            class="text-black-lp-300 text-12px xxl:text-14px float-left pl-4 flex flex-col"
          >
            <div
              v-for="(promo, index) in dataDetail.discountBoards"
              :key="index"
              class="flex flex-col"
            >
              <div
                :class="
                  `${index ? 'pt-8 mt-1' : 'pt-3'} flex flex-row items-center`
                "
              >
                <div>
                  {{ `${startCase(promo.pdcCategory)} Promo` }}
                </div>
                <div class="ml-2">
                  <div
                    class="flex flex-row bg-green-lp-700 text-white text-10px px-1 rounded-md cursor-pointer
                    "
                    @mouseenter="onOpenTooltipPromo($event, index)"
                    @mouseleave="onOpenTooltipPromo($event, index)"
                  >
                    <p>{{ promo.pdcPromoDiscount }}% Off</p>
                    <Icons name="info" class="w-3 ml-1" />
                  </div>
                  <OverlayPanel
                    :ref="`infoPromo${index}`"
                    appendTo="body"
                    class="text-center"
                    style="width: 200px"
                  >
                    <p class="text-12px">
                      {{ promo.pdcName }} sampai dengan
                      {{ formatDateWithoutTime(promo.pdcEndDate) }}
                    </p>
                  </OverlayPanel>
                </div>
              </div>
              <div class="pt-2">
                {{ currency(promo.pdcDiscountAmount) }}
              </div>
            </div>
          </div>
          <div
            class="text-gray-lp-600 text-12px xxl:text-14px float-left pl-4 flex flex-col"
          >
            <div
              :class="
                `${
                  discountData.status || dataDetail.isPromo ? 'pt-8' : 'pt-4'
                } font-semibold`
              "
            >
              Est. Pajak
            </div>
            <div class="pt-2">{{ currency(dataDetail.taxRates) }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <ModalErrorBalance v-model="balanceUnderLimit" />
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import Book from "./book.vue";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { prefixAlgoEstimationShow } from "@/app/infrastructures/misc/Utils";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import ModalErrorBalance from "@/app/ui/views/shipment/booking/component/modal-error-balance.vue";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";
import SelectReceiptLanguage from "@/app/ui/views/shipment/booking/create-booking/payment-detail/select-receipt-language.vue";
import Discount from "../payment-detail/components/discount.vue";
import {
  PromoConfigurationList,
  PromoConfigurationListData
} from "@/domain/entities/PromoConfiguration";
import { PromoConfigurationController } from "@/app/ui/controllers/PromoConfigurationController";
import { PromoConfigurationListRequest } from "@/data/payload/api/PromoConfigurationApiRequest";
import formatDateWithoutTime from "@/app/infrastructures/misc/common-library/FormatDateWithoutTime";
import { EstimationPrice } from "@/domain/entities/Booking";
import prefixAlgoCheck from "@/app/infrastructures/misc/common-library/PrefixAlgoCheck";
import { promoPrefix } from "@/app/ui/views/shipment/booking/booking-utils";
import startCase from "lodash/startCase";
import { GetEstimationPrice } from "@/data/payload/api/BookingRequest";
import { DetailDiscount } from "@/domain/entities/Tariff";
import formatPrice from "@/app/infrastructures/misc/common-library/FormatPrice";

interface DiscountInterface {
  status: boolean;
  data: PromoConfigurationListData[];
}

class Props {
  isBooking = prop<boolean>({
    default: false
  });
  onNextable = prop<boolean>({
    default: false,
    type: Boolean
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
  accountRefAndCommodity = prop<any>({
    default: {},
    type: Object
  });
  isShowArrow = prop<any>({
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
  comodityCode = prop<string>({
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
  isFromBooking = prop<boolean>({
    default: true,
    type: Boolean
  });
}

@Options({
  emits: ["updateStatusErrorEmbargo"],
  components: {
    SelectReceiptLanguage,
    Tooltip,
    Book,
    ModalErrorBalance,
    Discount
  },
  watch: {
    "payload.productName": function() {
      this.checkDiscountActive();
      this.resetEstimasiDiscount();
      this.resetDiscount();
    },
    "payload.destinationCity": function() {
      this.checkDiscountActive();
      this.resetEstimasiDiscount();
      this.resetDiscount();
    },
    "payload.sttGrossWeight": function() {
      this.checkDiscountActive();
      this.resetEstimasiDiscount();
      this.resetDiscount();
    },
    "payload.sttVolumeWeight": function() {
      this.checkDiscountActive();
      this.resetEstimasiDiscount();
      this.resetDiscount();
    }
  },
  directives: {
    "click-outside": {
      beforeMount: (el: any, binding: any) => {
        const ourClickEventHandler = (event: any) => {
          if (!el.contains(event.target) && el !== event.target) {
            binding.value(event);
          }
        };
        el.__vueClickEventHandler__ = ourClickEventHandler;
        document.addEventListener("click", ourClickEventHandler);
      },
      unmounted: (el: any) => {
        document.removeEventListener("click", el.__vueClickEventHandler__);
      }
    }
  }
})
export default class Calculation extends Vue.with(Props) {
  isShow = false;
  showDetailloading = false;

  unmounted() {
    BookingController.setDefaultEstimationPrice();
  }

  get isCODOnly() {
    return this.payload.isCOD === true && this.payload.isDFOD === false;
  }

  async showDetail() {
    this.isShow = !this.isShow;
    if (this.isShow) {
      this.showDetailloading = true;
      const resultData = await this.getEstimationPrice();
      if (resultData) {
        this.setLabelTotalTarif = this.isCODOnly || (this.payload.isDFOD && !(this.discountData.status || this.dataDetail.isPromo))
            ? this.dataDetail.codAmount
            : this.dataDetail.totalTariff;
      } else {
        this.setLabelTotalTarif = 0;
      }
    }
  }

  next() {
    if (this.indexElement === this.shipmentList.length - 1) {
      return false;
    }
    ShipmentBookingController.setIndexElement(this.indexElement + 1);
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

  async updateEstimationPrice() {
    if (
      this.isBalanceUnderLimitForPos &&
      prefixAlgoEstimationShow(
        this.shipmentList[this.indexElement].shipmentAlgoId
      )
    ) {
      this.balanceUnderLimit = true;
      return;
    }
    const resultData = await this.getEstimationPrice();
    if (resultData) {
      this.setLabelTotalTarif = this.isCODOnly || (this.payload.isDFOD && !(this.discountData.status || this.dataDetail.isPromo))
            ? this.dataDetail.codAmount
            : this.dataDetail.totalTariff;
    } else {
      this.setLabelTotalTarif = 0;
    }

    this.balanceUnderLimit = this.isBalanceLessThenEstimationForPos;
    return resultData;
  }

  async getEstimationPrice() {
    if (!this.isDisabled) {
      this.showDiscountNominal = true;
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

      const accountType =
        AccountController.accountData.account_type === "partner"
          ? "pos"
          : AccountController.accountData.account_type;

      const payload = new GetEstimationPrice({
        originId: this.payload.originDistrict,
        destinationId: this.payload.destinationDistrict,
        commodityId:
          typeof this.payload.commodityCode === "object"
            ? this.payload.commodityCode.id
            : this.payload.commodityId,
        productType: this.payload.productName,
        accountType: this.prefixShipmentCod || this.shipmentFavorite ? "client" : accountType,
        accountRefId: (this.prefixShipmentCod && this.payload.shipmentId.startsWith("AR")) || this.shipmentFavorite
          ? 2311
          : this.prefixC1Cod,
        goodsPrice: this.payload.estimationPrice,
        insuranceType: this.payload.insurance,
        isWoodpacking: this.payload.isWoodpack,
        isHaveTaxId: !!this.payload.taxNumber,
        pieces: piecesDelivery,
        isCod: this.prefixShipmentCod ? this.prefixShipmentCod  : this.payload.isCOD,
        isDfod: this.payload.isDFOD,
        codHandling: this.payload.codHandling,
        codAmount: this.prefixShipmentCod ? this.payload.codAmount : this.codAmountShipmentPrefixFavorite,
        isDisablePromo: false,
        promoAppliedTo: "shipment",
        shipmentPrefix: promoPrefix(this.payload.shipmentId),
        discountFavoritePercentage: this.payload.discountFavoritePercentage
      });

      return BookingController.getEstimationPrice(payload);
    }
  }

  get isShipmentFavoriteCOD() {
    return this.shipmentFavorite && (this.payload.isCOD || this.payload.isDFOD);
  }

  get codAmountShipmentPrefixFavorite() {
    return this.shipmentFavorite && this.payload.isCOD ? this.payload.codAmount : 0;
  }

  get codReturnValue(): number {
    return (this.dataDetail.totalTariff - this.dataDetail.codFee) * 0.5;
  }
  get prefixShipmentCod(): boolean {
    return !!(prefixAlgoCheck({
      prefix: "ARA,ARB",
      shipmentId: this.payload.shipmentId
    }) || this.payload.shipmentC1Cod)
  }

  get shipmentFavorite() {
    return this.payload.shipmentId.startsWith("AP") || this.payload.shipmentId.startsWith("AS");
  }
  
  get prefixC1Cod() {
    return this.payload.shipmentC1Cod 
      ? this.payload.sttClientIdBranch 
      : AccountController.accountData.account_type_detail.id;
  }

  get dataDetail() {
    if (!this.isDisabled) {
      return {
        ...BookingController.estimationPrice,
        discountBoards: BookingController.estimationPrice.listDiscount
          .filter((item: DetailDiscount) => item.pdcCategory === 'tactical' || item.pdcCategory === 'campaign')
      };
    }

    return {
      ...new EstimationPrice(),
      totalTariff: 0,
      discount: 0,
      isPromo: false
    };
  }

  bigLabelTotalTariff = 0;
  get getLabelTotalTarif() {
    return this.bigLabelTotalTariff;
  }

  set setLabelTotalTarif(value: number) {
    this.bigLabelTotalTariff = value;
  }

  get setLabelTotalTarif() {
    return this.bigLabelTotalTariff;
  }

  isOpenTooltip = false;
  onOpenTooltip(value: boolean) {
    this.isOpenTooltip = value;
  }

  onCloseAnywhere(value: boolean) {
    if (!this.showDetailloading) {
      this.isShow = value;
    } else {
      this.showDetailloading = false;
    }
  }

  currency(curr: number) {
    return formatPrice(curr);
  }

  get dataProfile() {
    return AccountController.accountData;
  }

  balanceUnderLimit = false;
  get isBalanceUnderLimitForPos() {
    return (
      BalanceController.balanceData.walletBalance <
      this.dataProfile.limit_rule_min_balance
    );
  }
  get isBalanceLessThenEstimationForPos() {
    return (
      BalanceController.balanceData.walletBalance < this.setLabelTotalTarif
    );
  }

  get isInterpack() {
    return this.payload.productName === "INTERPACK";
  }

  showDiscountNominal = true;
  discountData: DiscountInterface = {
    status: false,
    data: []
  };

  async checkDiscountActive() {
    if (
      this.payload.originCity &&
      this.payload.destinationCity &&
      this.payload.productName &&
      this.payload.sttGrossWeight > 0
    ) {
      try {
        const promotion: PromoConfigurationList = await PromoConfigurationController.getPromoActive(
          new PromoConfigurationListRequest({
            page: 1,
            limit: 2,
            status: "active,nearly-expired",
            origin: this.payload.originCity,
            destination: this.payload.destinationCity,
            productName: this.payload.productName,
            grossWeight: this.payload.sttGrossWeight,
            volumeWeight: this.payload.sttVolumeWeight,
            chargeableWeight: this.payload.sttChargeableWeight,
            shipmentPrefix: promoPrefix(this.payload.shipmentId),
            isTotalData: false,
            appliedTo: "shipment"
          })
        );

        const promotionList = promotion.data;
        const isShipment = promotion.data[0].promoConfigurationAppliedTo.includes(
          "shipment"
        );
        const prefixAllowed = promotion.data[0].promoConfigurationAppliedShipments.includes(
          promoPrefix(this.payload.shipmentId)
        );
        this.calculatePromo(promotionList, isShipment, prefixAllowed);
      } catch (err) {
        this.discountData.status = false;
      }
    }
  }

  calculatePromo(
    promotionList: Array<any>,
    isShipment: boolean,
    prefixAllowed: boolean
  ) {
    if (promotionList.length > 0 && isShipment && prefixAllowed) {
      this.discountData = {
        status: true,
        data: promotionList.map((item: PromoConfigurationListData) => {
          return new PromoConfigurationListData({
            promoConfigurationName: `${
              item.promoConfigurationName
            } sampai dengan ${formatDateWithoutTime(
              item.promoConfigurationEndDate
            )}`,
            promoConfigurationDiscountNominal:
              item.promoConfigurationDiscountNominal
          })
        }) 
      };
    } else {
      this.resetDiscountNominal();
    }
  }

  resetEstimasiDiscount() {
    this.setLabelTotalTarif = 0;
    BookingController.setEstimationPrice(
      new EstimationPrice({
        totalTariffAfterDiscount: 0,
        totalTariff: 0,
        isPromo: false
      })
    );
  }

  resetDiscount() {
    if (this.payload.sttGrossWeight <= 0 || this.payload.sttVolumeWeight <= 0) {
      this.resetDiscountNominal();
    }
  }

  resetDiscountNominal() {
    this.discountData = {
      status: false,
      data: []
    };
  }

  formatDateWithoutTime(value: string) {
    return formatDateWithoutTime(value);
  }

  refs: any = {};
  onOpenTooltipPromo(event: any, index: number) {
    const refs: any = this.$refs;
    refs[`infoPromo${index}`].toggle(event);
  }

  startCase(value: string) {
    return startCase(value);
  }

  get additionalRate(): string {
    return this.currency(
      this.dataDetail.commoditySurcharge +
        this.dataDetail.heavyWeightSurcharge +
        this.dataDetail.documentSurcharge +
        this.dataDetail.woodpackingRates
    );
  }
  
  showDownloadChoice() {
      this.isShow = !this.isShow;
  }

  onCloseAnywhereCost(value: boolean) {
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
