<template>
  <div
    class="border-gray-lp-1300 shadow-outer w-full rounded-xl border bg-white"
    style="margin-bottom: 10px;"
  >
    <div class="flex justify-between border-b p-4">
      <div class="flex gap-2">
        <div class="flex flex-col">
          <div class="flex flex-row items-center gap-3">
            <div v-if="isCheckable" class="p-field-checkbox relative -mt-1">
              <Checkbox
                id="checkbox-kulioner-card"
                :binary="true"
                :modelValue="isChecked"
                @change="setValueCheckbox"
              />
            </div>
            <div class="flex flex-row items-center gap-1">
              <p class="text-[14px] font-semibold text-gray-lp-300">
                {{ data.orderId }}
              </p>
              <span :class="`font-bold text-black mx-1 text-2xl`">
                &middot;
              </span>
              <p class="text-[16px] text-gray-lp-300">
                {{ data.recipientName }}
              </p>
              <span :class="`font-bold text-black mx-1 text-2xl`">
                &middot;
              </span>
              <p :class="`text-[16px] font-bold text-black-lp-300`">
                {{ data.totalMerchant }} Merchant
              </p>
              <img
                :src="mapProductLogo(data.productType)"
                class="w-20 max-w-none justify-self-end"
                alt="product"
              />
              <div 
                class="flex flex-row px-2 py-0.5 gap-1 rounded-2xl"
                :style="{ backgroundColor: mapCycleTime(data.cycleAt).background }"
              >
                <Icons
                v-if="data.cycleAt"
                  name="clock-v4"
                  style="width:18px;height:18px;"
                  :style="{ color: mapCycleTime(data.cycleAt).color }" 
                />
                <p 
                  class="font-medium text-sm"
                  :style="{ color: mapCycleTime(data.cycleAt).color }"
                >{{ mapCycleTime(data.cycleAt).label }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div @click="onClickDetail" class="flex gap-2 cursor-pointer">
        <div>
          <div class="flex gap-2">
            <div
              :class="
                `rounded-full px-2 py-0 ${statusInfo.color} text-[16px] font-medium ${statusInfo.textColor}`
              "
            >
              <span>
                {{ statusInfo.label }}
              </span>
            </div>
            <p class="text-[14px] font-semibold text-gray-lp-600">
              {{ formatDate }}
            </p>
          </div>
        </div>
        <img
          src="@/app/ui/assets/svg/chevron-next.svg"
          class="w-6 max-w-none"
          alt="chevron-right"
        />
      </div>
    </div>
    <div class="py-3 px-4">
      <div
        class="border border-gray-lp-200 rounded-lg overflow-y-auto popup-dimension flex-grow relative"
      >
        <table class="table-fixed w-full">
          <thead
            class="sticky top-0 z-10 bg-gray-lp-100 border-b border-gray-lp-200 shadow-sm"
          >
            <tr>
              <th
                class="w-6 text-left font-bold text-black-lp-300 p-3 whitespace-nowrap"
              >
                No
              </th>
              <th
                class="w-88 text-left font-bold text-black-lp-300 p-3 whitespace-nowrap"
              >
                Merchant
              </th>
              <th
                class="w-20 text-left font-bold text-black-lp-300 p-3 whitespace-nowrap"
              >
                Total produk
              </th>
              <th
                class="w-20 text-left font-bold text-black-lp-300 p-3 pr-12 whitespace-nowrap"
              >
                Total item
              </th>
              <th
                class="w-20 text-left font-bold text-black-lp-300 p-3 pr-12 whitespace-nowrap"
              >
                Status
              </th>
              <th
                class="w-20 text-right font-bold text-black-lp-300 p-3 whitespace-nowrap"
              >
                Subtotal
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(merchant, index) in slicedMerchant"
              :key="index"
              class="border-t border-gray-lp-200"
            >
              <td class="text-left px-3 py-3 text-16px whitespace-nowrap">
                {{ index + 1 }}
              </td>
              <td class="text-left px-3 py-3 text-16px">
                <div class="flex items-center gap-2">
                  <img
                    :src="`${merchant.thumbnail}`"
                    class="w-10 h-10 object-cover mr-1 rounded-md"
                    alt="product"
                  />
                  <p :class="`text-[16px]`">
                    {{ merchant.name }}
                  </p>
                </div>
              </td>
              <td class="text-left px-3 py-3 text-16px ">
                <div class="flex flex-row gap-1">
                  <div :class="showActualTotalProduct(merchant) ? 'strikethrough' : ''">{{ merchant.totalProduct }}</div>
                  <div v-if="showActualTotalProduct(merchant)">{{ merchant.actualProduct }}</div>
                </div>
              </td>
              <td class="text-left px-3 py-3 text-16px">
                <div class="flex flex-row gap-1">
                  <div :class="showActualTotalQuantity(merchant) ? 'strikethrough' : ''">{{ merchant.totalQuantity }}</div>
                  <div v-if="showActualTotalQuantity(merchant)">{{ merchant.actualQuantity }}</div>
                </div>
              </td>
              <td 
                class="text-left px-3 py-3 text-16px"
                :class="`${mapStatusProduct(merchant).textColor}`"
              >
                {{ mapStatusProduct(merchant).label }}
              </td>
              <td class="text-right px-3 py-3 text-16px">
                {{ formatPrice(merchant.totalPrice) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="flex flex-row justify-between items-center pt-3">
        <div>
          <LpButton
            v-if="showButtonShowMoreMerchant"
            :title="`Lihat ${data.totalMerchant - 3} merchant lainnya`"
            textAlign="text-left"
            color="white"
            textColor="red-lp-100"
            customClass="underline"
            iconGroupHoverColor="gray-lp-300"
            textSize="14"
            compact
            fontWeight="semibold"
            :disabled="isLoadingDownloadOrder"
            @click="onClickShowMoreMerchant"
          />
          <LpButton
            v-if="showButtonShowLessMerchant"
            :title="'Lihat lebih sedikit'"
            textAlign="text-left"
            color="white"
            textColor="red-lp-100"
            customClass="underline"
            iconGroupHoverColor="gray-lp-300"
            textSize="14"
            compact
            fontWeight="semibold"
            :disabled="isLoadingDownloadOrder"
            @click="onClickShowLessMerchant"
          />
        </div>
        <div class="flex gap-2 items-center">
          <LpButton
            v-if="showButtonPrintResi"
            title="Print resi"
            color="white"
            textColor="gray-lp-300"
            textSize="14"
            customClass="underline"
            iconLeft="printer-black"
            sizeIcon="24px"
            small
            fontWeight="semibold"
            @click="() => onPrintReceipt(data.orderSttNo)"
          />
          <LpButton
            id="download-order-kulioner-button"
            title="Download pesanan"
            color="white"
            textColor="gray-lp-300"
            customClass="underline"
            iconLeft="download-new"
            :iconColor="isLoadingDownloadOrder ? 'gray-lp-600' : 'gray-lp-300'"
            iconGroupHoverColor="gray-lp-300"
            sizeIcon="18px"
            iconV2
            textSize="14"
            small
            fontWeight="semibold"
            :disabled="isLoadingDownloadOrder"
            @click="onDownloadOrder"
          />
          <LpButton
            v-if="data.status === 'ORDWTC'"
            title="Terima pesanan"
            textColor="white"
            fontWeight="semibold"
            @click="onAcceptOrder"
          />
          <LpButton
            v-if="data.status === 'ORDPRC'"
            title="Proses pengiriman"
            textColor="white"
            fontWeight="semibold"
            :disabled="isLoadingProcessOrder || !isEligibleProcessOrderByCustomer"
            @click="onProcessOrder"
          />
          <LpButton
            v-if="showButtonTracking"
            outline
            color="red-lp-100"
            title="Lacak pengiriman"
            textColor="red-lp-100"
            fontWeight="semibold"
            @click="onTrackingOrder"
          />
          <div class="text-right pl-6">
            <p class="text-[14px] font-semibold">Total harga</p>
            <p class="text-[16px] font-bold text-red-600">
              {{ formatPrice(data.totalPrice) }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <ModalDetailProductKulioner
    :showPopupDetailProduct="isShowModalPopupDetail"
    :onClosePopup="onCloseModalPopupDetailProduct"
    :data="data.product"
  />

  <ModalSuccessProcessOrder
    :key="successProcessResponse.sttId"
    v-model="isShowSuccessProcessModal"
    :messageData="successProcessResponse"
    :productType="sttProductType"
    @close="closeModalSuccess"
    @onPrintThermalPdf="onPrintReceipt"
  />

  <!-- modal process kulioner -->
  <ModalProcessKulioner
    id="modal-confirm-accept-order"
    v-model:modelValue="isShowModalProcessKulioner"
    :data="dataKulioner"
    @success="onSuccess"
    @failed="onFailed"
    @refetch="closeModalSuccess"
  />
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import Checkbox from "primevue/checkbox";
import ModalDetailProductKulioner from "./modal-detail-product.vue";
import moment from "moment";
import {
  formatPriceRP,
  parsingErrorResponse,
  CLIENT_ERROR,
  formatTimeCustom
} from "@/app/infrastructures/misc/Utils";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { KulionerController } from "@/app/ui/controllers/KulionerController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { PrintDataEntitas, ShipmentId } from "@/domain/entities/Booking";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { ShipmentInstantBooking } from "@/data/payload/api/ShipmentBookingRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { KulionerMerchant, KulionerOrder } from "@/domain/entities/Kulioner";
import ModalSuccessProcessOrder from "../components/modal-success-process-order.vue";
import { ErrorMessageEntities } from "@/domain/entities/MainApp";
import generatePrintReceipt from "./receipt";
import ModalProcessKulioner from "./ModalProcessKulioner.vue";
import generateKulionerBulkLabelResiThermal from "../modules/kulioner-bulk-label-resi-thermal";
import JsBarcode from "jsbarcode";

class Props {
  isCheckable = prop<boolean>({
    default: false,
    type: Boolean
  });
  isChecked = prop<boolean>({
    default: false,
    type: Boolean
  });
  data = prop<KulionerOrder>({
    required: true
  });
}
@Options({
  components: {
    Checkbox,
    ModalDetailProductKulioner,
    ModalSuccessProcessOrder,
    ModalProcessKulioner
  },
  emits: ["check", "uncheck", "successProcessOrder"]
})
export default class CardListKulioner extends Vue.with(Props) {
  isMarkProcess = this.data.isMarkProcessed;
  isShowModalPopupDetail = false;
  isError = false;
  isErrorCause = "";
  sttId = 0;
  successProcessResponse = new ResponsePayload();
  isShowSuccessProcessModal = false;
  isLoadingBtn = false;
  sttProductType = "";
  isShowModalProcessKulioner = false;
  isShowModalAcceptOrder = false;
  isShowModalFailedOrder = false;
  dataKulioner = [this.data];
  isLoadingProcessOrder = false;
  isShowMoreMerchant = false;

  get slicedMerchant() {
    if (this.isShowMoreMerchant) {
      return this.data.merchants;
    }

    return this.data.merchants.slice(0, 3);
  }

  get showButtonShowMoreMerchant() {
    return this.showOtherMerchant && !this.isShowMoreMerchant;
  }

  get showButtonShowLessMerchant() {
    return this.showOtherMerchant && this.isShowMoreMerchant;
  }

  onClickShowMoreMerchant() {
    this.isShowMoreMerchant = true;
  }

  onClickShowLessMerchant() {
    this.isShowMoreMerchant = false;
  }

  onCloseModal(value: boolean) {
    this.$emit("update:modelValue", value);
  }

  closeModalSuccess() {
    this.$emit("successProcessOrder");
  }

  onSuccess() {
    this.closeModalOrderKulioner();
    this.isShowModalAcceptOrder = true;
  }

  onFailed() {
    this.closeModalOrderKulioner();
    this.isShowModalFailedOrder = true;
  }

  closeModalOrderKulioner() {
    this.isShowModalProcessKulioner = false;
  }

  async onChangeTogggleProcessed() {
    this.isMarkProcess = this.data.isMarkProcessed;
    try {
      MainAppController.showLoading();
      await KulionerController.updateToggle(this.data.id);
    } catch (error) {
      this.isError = true;
      this.isErrorCause = parsingErrorResponse(error).type;
    } finally {
      MainAppController.closeLoading();
    }
  }
  setValueCheckbox() {
    if (this.isChecked) {
      this.$emit("uncheck", this.data);
      return;
    }
    this.$emit("check", this.data);
  }

  listStt: PrintDataEntitas[] = [];
  
  async getDetailStt(sttNo: string) {
    try {
      const listStt = await KulionerController.getListStt({
        page: 1,
        limit: 50,
        destinationCityId: 0,
        userType: "",
        bookedBy: "",
        bookedType: "",
        fromDate: "",
        endDate: "",
        sttNumber: sttNo
      });

      const listOrder = await KulionerController.getKulionerDetail(
        this.data.id
      );

      this.listStt = [
        new PrintDataEntitas({
          ...listStt[0],
          orderDetail: listOrder
        })
      ]
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, "Gagal Print resi!")
      );
      throw err;
    }
  }

  async printBulkReceipt() {
    const listBulkStt: PrintDataEntitas[] = await this.generateDataResi();
    if (!listBulkStt.length) return;

    new Promise(function(resolve) {
      MainAppController.showLoading();
      setTimeout(resolve.bind(null, null), 1);
    }).then(() => {
      const accountType = AccountController.accountData.account_type;
      generateKulionerBulkLabelResiThermal({
        data: listBulkStt,
        accountType
      });

      MainAppController.closeLoading();
    });
  }

  async generateDataResi() {
    const list: PrintDataEntitas[] = [];

    await new Promise((resolve) => {
      this.listStt.forEach((item, index) => {
        if (item) {
          const barcode = document.createElement("img");
          const vendorBarcode = document.createElement("img");
          JsBarcode(barcode, item.sttNo, {
            textAlign: "left",
            displayValue: false,
            fontSize: 16
          });
          if (item.sttVendorRefferenceNo) {
            // vendor ref code
            JsBarcode(vendorBarcode, item.sttVendorRefferenceNo, {
              textAlign: "left",
              displayValue: false,
              fontSize: 16
            });
          }

          item.sttPieces.forEach((e) => {
            list.push(
              new PrintDataEntitas({
                ...e,
                ...item,
                barcode: barcode.src,
                vendorRefCode: vendorBarcode.src
              })
            );
          });

          barcode.remove();
          vendorBarcode.remove();
        }

        if (this.listStt.length - 1 === index) {
          resolve(true);
        }
      });
    });

    return list;
  }

  async onPrintReceipt(sttNo: string) {
    try {
      MainAppController.showLoading();
      await this.getDetailStt(sttNo);
      await this.printBulkReceipt();
    } finally {
      MainAppController.closeLoading();
    }
  }

  isLoadingDownloadOrder = false;

  async onDownloadOrder() {
    this.isLoadingDownloadOrder = true;
    try {
      const detailedOrder = await KulionerController.getKulionerDetail(
        this.data.id
      );
      console.log(
        "🚀 ~ CardListKulioner ~ onDownloadOrder ~ detailedOrder:",
        JSON.stringify(detailedOrder)
      );
      await generatePrintReceipt([detailedOrder]);
    } catch (error) {
      console.error("Error fetching detailed order for download:", error);
    } finally {
      this.isLoadingDownloadOrder = false;
    }
  }

  onAcceptOrder() {
    // action accept order
    this.isShowModalProcessKulioner = true;
  }

  onTrackingOrder() {
    window.open(`/shipment/tracking/stt?stt-no=${this.data.orderSttNo}`);
  }

  showModalPopupDetailProduct() {
    this.isShowModalPopupDetail = true;
  }

  onCloseModalPopupDetailProduct() {
    this.isShowModalPopupDetail = false;
  }

  mapOrderStatus(status: string) {
    const statusMap: any = {
      ORDWTC: {
        label: "Pesanan baru",
        color: "bg-yellow-lp-200",
        textColor: "text-yellow-lp-100"
      },
      ORDPRC: {
        label: "Pesanan diproses",
        color: "bg-blue-lp-200",
        textColor: "text-blue-lp-300"
      },
      ORDBKD: {
        label: "Pesanan perlu dikirim",
        color: "bg-aqua-lp-200",
        textColor: "text-aqua-lp-500"
      },
      ORDDLV: {
        label: "Pesanan dikirim",
        color: "bg-purple-lp-100",
        textColor: "text-purple-lp-800"
      },
      ORDRCV: {
        label: "Pesanan selesai",
        color: "bg-green-lp-300",
        textColor: "text-green-lp-400"
      },
      CNCWRF: {
        label: "Pesanan dibatalkan",
        color: "bg-red-lp-600",
        textColor: "text-red-lp-300"
      }
    };

    return (
      statusMap[status] || {
        label: "status tidak dikenal",
        color: "bg-gray-200",
        textColor: "text-gray-300"
      }
    );
  }
  statusInfo = this.mapOrderStatus(this.data.status);
  get formatDate() {
    return moment(this.data.createdAt).format("DD MMMM YYYY, HH:mm");
  }

  mapProductLogo(productCode: string) {
    const logoMap: any = {
      REGPACK: require("@/app/ui/assets/svg/product-logo/regpack-active.svg"),
      BOSSPACK: require("@/app/ui/assets/svg/product-logo/bosspack-active.svg"),
      INTERPACK: require("@/app/ui/assets/svg/product-logo/interpack-active.svg"),
      JAGOPACK: require("@/app/ui/assets/svg/product-logo/jagopack-active.svg"),
      JUMBOPACK: require("@/app/ui/assets/svg/product-logo/jumbopack-active.svg"),
      JUMBOPACKH2H: require("@/app/ui/assets/svg/product-logo/jumbopackh2h-active.svg"),
      ONEPACK: require("@/app/ui/assets/svg/product-logo/onepack-active.svg"),
      OTOPACK150: require("@/app/ui/assets/svg/product-logo/otopack-150-active.svg"),
      OTOPACK250: require("@/app/ui/assets/svg/product-logo/otopack-250-active.svg"),
      SAMEDAY: require("@/app/ui/assets/svg/product-logo/sameday-active.svg"),
      BIGPACK: require("@/app/ui/assets/svg/product-logo/bigpack-active.svg")
    };

    return logoMap[productCode] || null;
  }

  formatPrice(val: any) {
    return formatPriceRP(val);
  }

  get showOtherMerchant() {
    return this.data.totalMerchant - 3 > 0;
  }

  get showButtonPrintResi() {
    return ["ORDBKD", "ORDDLV", "ORDRCV"].includes(this.data.status);
  }

  get showButtonTracking() {
    return ["ORDBKD", "ORDDLV"].includes(this.data.status);
  }

  onClickDetail() {
    this.$router.push(`/kulioner/detail/${this.data.id}`);
  }

  async onProcessOrder() {
    if (this.isLoadingProcessOrder) return;
    if (this.data.orderShipmentId.startsWith("AD")) {
      try {
        this.isLoadingProcessOrder = true;
        MainAppController.showLoading();
        const res = await KulionerController.getShipmentIdList(
          this.data.orderShipmentId
        );
        this.addShipmentToBook(res.data);
      } catch (err) {
        MainAppController.closeLoading();
        this.isLoadingProcessOrder = false;
        this._showErrorProcessOrder(err);
      }
    }
  }

  addShipmentToBook(data: any) {
    if (data.length > 0) {
      for (const row of data) {
        this.onProcessBook(row);
      }
      return;
    }
  }

  async onProcessBook(detail: ShipmentId) {
    this.addInstantBooking(detail);
  }

  get originDistrict() {
    const detail = LocationController.districtDetail;
    return {
      id: detail.id,
      name: `${detail.name}, ${detail.cityName}`,
      code: `${detail.code}`,
      cityCode: `${detail.cityCode}`,
      ursaCode: detail.ursaCode,
      cityId: detail.cityId,
      cityName: detail.cityName
    };
  }

  get dataProfile() {
    return AccountController.accountData;
  }

  mappingSttPieces(shipment: any) {
    return shipment.shipmentGoodDetail.length
      ? shipment.shipmentGoodDetail.map((pieces: any) => ({
          // eslint-disable-next-line @typescript-eslint/camelcase
          stt_piece_length: pieces.shipment_goods_length,
          // eslint-disable-next-line @typescript-eslint/camelcase
          stt_piece_width: pieces.shipment_goods_width,
          // eslint-disable-next-line @typescript-eslint/camelcase
          stt_piece_height: pieces.shipment_goods_height,
          // eslint-disable-next-line @typescript-eslint/camelcase
          stt_piece_gross_weight: pieces.shipment_goods_weight
        }))
      : [];
  }

  payloadSttOne(shipment: ShipmentId) {
    return {
      sttNo: "",
      sttShipmentId: shipment.shipmentAlgoId,
      sttTaxNumber: "",
      sttGoodsEstimatePrice: shipment.shipmentGoodsPriceEstimation,
      sttGoodsStatus: shipment.shipmentGoodsStatus,
      sttNoRefExternal: shipment.shipmentBookingId.startsWith("TSLP")
        ? shipment.shipmentBookingId
        : "",
      sttOriginCityId: this.originDistrict.cityCode,
      sttDestinationCityId: shipment.shipmentDestinationCity?.code,
      sttOriginDistrictId: this.originDistrict.code
    };
  }

  payloadSttTwo(shipment: ShipmentId) {
    this.sttProductType = shipment.shipmentProduct;
    return {
      sttDestinationDistrictId: shipment.shipmentDestinationDistrict?.code,
      sttSenderName: shipment.shipmentSenderName,
      sttSenderPhone: shipment.senderPhoneInstantBooking,
      sttSenderAddress: shipment.shipmentSenderAddress,
      sttRecipientName: shipment.shipmentRecipientName,
      sttRecipientPhone: shipment.recipientPhoneInstantBooking,
      sttRecipientAddress: shipment.shipmentRecipientAddress,
      sttProductType: shipment.shipmentProduct,
      sttCommodityCode: shipment.shipmentCommodityCode || "GEN",
      sttInsuranceType: shipment.shipmentInsurance
    };
  }

  payloadSttThree(shipment: ShipmentId) {
    return {
      sttIsDo: shipment.isDO,
      sttIsCod: shipment.shipmentIsCod,
      sttIsDfod: shipment.shipmentIsDfod,
      sttCodFee: shipment.codFee,
      sttCodAmount: shipment.codAmount,
      sttPieces: this.mappingSttPieces(shipment),
      postalCodeDestination: shipment.postalCodeDestination,
      addressReceiverType: "home",
      sttWoodpacking: shipment.shipmentIsWoodpacking
    };
  }

  mappingPayloadStt(shipment: any) {
    return {
      ...this.payloadSttOne(shipment),
      ...this.payloadSttTwo(shipment),
      ...this.payloadSttThree(shipment)
    };
  }

  async addInstantBooking(shipment: ShipmentId) {
    const accountTypeDetail = this.dataProfile.account_type_detail || {};
    await ShipmentBookingController.addInstantBooking(
      new ShipmentInstantBooking({
        shipmentPackageId: shipment.shipmentPacketId,
        stt: this.mappingPayloadStt(shipment),
        districtOrigin: {
          id: this.originDistrict.id,
          code: this.originDistrict.code,
          name: this.originDistrict.name,
          ursaCode: this.originDistrict.ursaCode,
          city: {
            id: this.originDistrict.cityId,
            code: this.originDistrict.cityCode,
            name: this.originDistrict.cityName
          }
        },
        districtDestination: {
          id: shipment.shipmentDestinationDistrict.id,
          code: shipment.shipmentDestinationDistrict.code,
          name: shipment.shipmentDestinationDistrict.name,
          ursaCode: shipment.shipmentDestinationDistrict.ursa_code,
          isCod: "",
          status: "",
          type: "",
          city: {
            id: shipment.shipmentDestinationCity.id,
            code: shipment.shipmentDestinationCity.code,
            name: shipment.shipmentDestinationCity.name
          }
        },
        commodity: {
          commodityId: shipment.shipmentCommodityId,
          commodityCode: shipment.shipmentCommodityCode,
          commodityName: shipment.shipmentCommodityName,
          commodityDocumentSurcharge:
            shipment.shipmentCommodityDocumentSurcharge,
          hsCode: shipment.shipmentCommodityHsCode
        },
        partner: {
          id: accountTypeDetail.id,
          name: accountTypeDetail.company_name,
          code: accountTypeDetail.code,
          partnerExternalCode: this.dataProfile.account_type_detail
            ?.partnerExternalCode,
          partnerLocation: {
            id: accountTypeDetail.partnerLocation?.id,
            districtCode: accountTypeDetail.partnerLocation?.district_code
          },
          partnerLocationList: []
        }
      })
    )
      .then((res: ResponsePayload) => {
        this.successProcessResponse = res;
        this.isShowSuccessProcessModal = true;
      })
      .catch((error: any) => {
        // open modal error
        this._showErrorProcessOrder(error);
      })
      .finally(() => {
        MainAppController.closeLoading();
        this.isLoadingProcessOrder = false;
      });
  }

  _showErrorProcessOrder(error: any) {
    MainAppController.showErrorMessage(
      new ErrorMessageEntities({
        title: "Booking gagal",
        message: error.response.data?.message?.id || "",
        type: CLIENT_ERROR,
        buttonSuccessText: "Oke, mengerti",
        onClose: () => {
          MainAppController.closeErrorMessage();
        }
      })
    );
  }

  mapCycleTime(time: string) {
    const [hour, minute] = time ? time.split(":") : "";
    const formattedTime = `Cycle ${hour}.${minute}`;
    const label = time ? formattedTime : "-";
    const textColor = [
      "#CD4425",
      "#4D4D4D",
      "#2468F6",
      "#FAB713",
      "#51B6D5",
      "#6257BA",
      "#36B37E",
      "#B53783"
    ]
    const backgroundColor = [
      "#FCECE7",
      "#EBECF0",
      "#D8EEFB",
      "#FEFAE8",
      "#EAFCFF",
      "#E9E7FD",
      "#E3FCEF",
      "#FFC8E9"
    ]
    const colorIndex = this.cycleList.findIndex((cycle) => cycle.cutOffTime === time);
    return {
      label: label,
      color: colorIndex >= textColor.length ? "#4D4D4D" : textColor[colorIndex],
      background: colorIndex >= backgroundColor.length ? "#EBECF0" : backgroundColor[colorIndex]
    }
  }

  showActualTotalQuantity(merchant: KulionerMerchant) {
    return merchant.totalQuantity !== merchant.actualQuantity && merchant.isPurchased;
  }

  showActualTotalProduct(merchant: KulionerMerchant) {
    return merchant.totalProduct !== merchant.actualProduct && merchant.isPurchased;
  }
  
  mapStatusProduct(merchant: KulionerMerchant) {
    if (!merchant.isPurchased) return {
      label: "Belum dibeli",
      textColor: "text-gray-lp-600"
    }

    const isSoldOut = merchant.actualQuantity === 0;
    const isAllSold = merchant.actualQuantity === merchant.totalQuantity;
    const label = isSoldOut ? "Stok habis" : `Sudah dibeli ${merchant.actualQuantity}/${merchant.totalQuantity}`;
    const textColor = isSoldOut ? "text-red-lp-510" : isAllSold ? "text-green-lp-100" : "text-yellow-lp-500";


    return {
      label: label,
      textColor: textColor
    }
  }

  get isEligibleProcessOrderByCustomer() {
    return this.slicedMerchant.every((merchant: KulionerMerchant) => merchant.isPurchased) && this.slicedMerchant.some((merchant: KulionerMerchant) => merchant.actualQuantity)
  }

  get cycleList() {
    return KulionerController.cycles;
  }
}
</script>
<style scoped>
::v-deep #download-order-kulioner-button:disabled {
  background: transparent !important;
  color: theme("colors.gray-lp.600");
  border: none;
  cursor: not-allowed;
}
.strikethrough {
  position: relative;
  padding: 0px 4px;
  color: #B82025;
  font-weight: 700;
}
.strikethrough:before {
  position: absolute;
  content: "";
  left: 0;
  top: 50%;
  right: 0;
  border-top: 2px solid;
  border-color: black;
  
  -webkit-transform:rotate(45deg);
  -moz-transform:rotate(45deg);
  -ms-transform:rotate(45deg);
  -o-transform:rotate(45deg);
  transform:rotate(45deg);
}
</style>
