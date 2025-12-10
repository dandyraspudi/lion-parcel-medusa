<template>
  <div
    class="flex flex-row justify-between items-centerborder-gray-lp-400 border-b"
  >
    <div class="flex flex-row my-5 w-3/5">
      <div class="font-semibold text-20px mr-4 text-red-lp-300 title-layout">
        STT : {{ detailData.sttNo }}
      </div>
    </div>
  </div>
  <div class="detail-parent flex flex-row h-full py-6 relative">
    <div
      id="detailLayoutData"
      class="text-12px xxl:text-14px overflow-y-auto pb-20 space-y-6 w-2/3"
      ref="detailLayoutData"
    >
      <DetailDeliverySection :detailData="detailData" />
      <div class="py-3">
        <hr />
      </div>
      <DetailItemSection :detailData="detailData" />
      <div class="py-3">
        <hr />
      </div>
      <DetailPaymentSection
        :detailData="detailData"
        :isWoodpacking="true"
        typeAccount="client"
      />
    </div>
    <div
      :class="
        `w-1/3 pl-8 text-12px xxl:text-14px border-l border-gray-lp-400 space-y-6`
      "
    >
      <DataWrapper label="Tanggal Dibuat">
        <p>{{ createdDate }}</p>
      </DataWrapper>
      <LpButton
        customClass="px-4 py-2.5 font-semibold"
        title="Cetak Resi"
        textColor="white"
        iconLeft="printer-white"
        @click="onPrint"
      />
      <div
        class="relative px-4 py-3 overflow-hidden text-12px xxl:text-14px text-black-lp-300 font-medium"
        style="background-color: #F0F0F0"
      >
        <img
          :src="
            require('@/app/ui/assets/svg/exclamation-circle-solid-gray.svg')
          "
          class="absolute"
          style="left: -5px; top: -5px; width: 50px; z-index: 1"
          alt="info"
        />
        <p class="relative" style="z-index: 2">
          STT/Resi ini sah dan diproses oleh komputer.
        </p>
        <p class="mt-3">
          Silahkan hubungi
          <span class="text-red-lp-300">customer.care@lionparcel.com</span>
          apabila Anda membutuhkan bantuan.
        </p>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailDeliverySection from "@/app/ui/views/shipment/booking/detail-booking/detail-delivery-section.vue";
import DetailItemSection from "@/app/ui/views/shipment/booking/detail-booking/detail-item-section.vue";
import DetailPaymentSection from "@/app/ui/views/shipment/booking/detail-booking/detail-payment-section.vue";
import { UniversalPrintController } from "@/app/ui/controllers/UniversalPrintController";
import { formatDate } from "@/app/infrastructures/misc/Utils";
import { PrintDataEntitas } from "@/domain/entities/Booking";
import JsBarcode from "jsbarcode";
import generatePDF from "@/app/ui/modules/receipt/document/index";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { logoBlack } from "@/app/ui/modules/receipt-v2/constants/images";

const extraReceipt = FlagsMedusa.config_extra_receipt.isEnabled();
@Options({
  components: {
    DetailDeliverySection,
    DetailItemSection,
    DetailPaymentSection
  }
})
export default class Detail extends Vue {
  get detailData() {
    return UniversalPrintController.sttDetail;
  }

  get createdDate() {
    return this.detailData.sttCreatedAt
      ? formatDate(this.detailData.sttCreatedAt)
      : "";
  }

  async onPrint() {
    const printData = new PrintDataEntitas({
      sttId: this.detailData.sttId,
      sttNo: this.detailData.sttNo,
      sttProductType: this.detailData.sttProductTypeName,
      sttCreatedAt: this.detailData.sttCreatedAt,
      sttOriginCityId: this.detailData.sttOriginCityId,
      sttOriginCityName: this.detailData.sttOriginCityName,
      sttOriginCityTransit: this.detailData.sttOriginCityTransit,
      sttDestinationCityId: this.detailData.sttDestinationCityId,
      sttDestinationCityTransit: this.detailData.sttDestinationCityTransit,
      sttOriginDistrictId: this.detailData.sttOriginDistrictId,
      sttDestinationDistrictId: this.detailData.sttDestinationDistrictId,
      sttDestinationDistrictName: this.detailData.sttDestinationDistrictName,
      sttDistrictUrsaCode: this.detailData.sttDistrictUrsaCode,
      sttDistrictType: this.detailData.sttDistrictType,
      sttDestinationDistrictType: this.detailData.sttDestinationDistrictType,
      sttInformationDistrictType: this.detailData.sttInformationDistrictType,
      sttShipmentSource: this.detailData.sttShipmentSource,
      sttSenderName: this.detailData.sttSenderName,
      sttSenderPhone: this.detailData.sttSenderPhone,
      sttSenderAddress: this.detailData.sttOriginAddress,
      sttRecipientName: this.detailData.sttRecipientName,
      sttRecipientAddress: this.detailData.sttRecipientAddress,
      sttRecipientPhone: this.detailData.sttRecipientPhone,
      sttBookedName: this.detailData.sttBookedBy,
      sttNoRefExternal: this.detailData.sttNoRefExternal,
      sttCommodityCode: this.detailData.sttCommodityCode,
      sttCommodityName: this.detailData.sttCommodityName,
      sttIsCod: this.detailData.sttIsCod,
      sttIsDo: this.detailData.sttIsDo,
      sttCodAmount: this.detailData.sttCodAmount,
      sttTotalAmount: this.detailData.sttTotalAmount,
      sttBmTaxRate: this.detailData.sttBmTaxRate,
      sttPpnTaxRate: this.detailData.sttPpnTaxRate,
      sttPphTaxRate: this.detailData.sttPphTaxRate,
      sttShippingSurchargeRate: Number(
        this.detailData.sttShippingSurchargeRate
      ),
      sttPublishRate: this.detailData.sttPublishRate,
      sttOriginDistrictRate: this.detailData.sttOriginDistrictRate,
      sttDestinationDistrictRate: this.detailData.sttDestinationDistrictRate,
      sttDocumentSurchargeRate: Number(
        this.detailData.sttDocumentSurchargeRate
      ),
      sttCommoditySurchargeRate: Number(
        this.detailData.sttCommoditySurchargeRate
      ),
      sttHeavyweightSurchargeRate: Number(
        this.detailData.sttHeavyWeightSurchargeRate
      ),
      sttInsuranceRate: Number(this.detailData.sttInsuranceRate),
      sttWoodpackingRate: this.detailData.sttWoodpackingRate,
      sttGrossWeight: this.detailData.sttGrossWeight,
      sttVolumeWeight: this.detailData.sttVolumeWeight,
      sttChargeableWeight: this.detailData.sttChargeableWeight,
      sttTotalPiece: this.detailData.sttTotalPiece,
      estimateSla: this.detailData.estimateSla,
      sttTotalSurcharge: this.detailData.sttTotalSurcharge,
      sttAmount: this.detailData.sttAmount,
      sttPieces: extraReceipt
        ? this.detailData.sttPieces.concat(
            this.detailData.sttPieces[this.detailData.sttPieces.length - 1]
          )
        : this.detailData.sttPieces,
      sttVendorCode: this.detailData.sttVendorCode,
      sttVendorName: this.detailData.sttVendorName,
      sttShipmentId: this.detailData.sttShipmentId,
      sttClientId: this.detailData.sttClient.clientId,
      sttVendorRefferenceNo: this.detailData.sttVendorRefferenceNo,
      sttCodFee: this.detailData.sttCodFee,
      otherShipperTicketCode: this.detailData.otherShipperTicketCode,
      sttBookedForName: this.detailData.sttBookedForName,
      sttForwardRate: Number(this.detailData.sttForwardRate),
      totalTariff: this.detailData.totalTariff,
      totalRate: this.detailData.totalRate,
      isDangerousGoods: this.detailData.isDangerousGoods
    });
    this.loadToPdf(printData);
  }

  async loadToPdf(printData: PrintDataEntitas) {
    /* barcode */
    const barcode = document.createElement("img");
    JsBarcode(barcode, printData.sttElexysNo || printData.sttNo, {
      textAlign: "left",
      displayValue: false,
      fontSize: 16
    });

    let vendorRefCode: any = "";
    if (printData.sttVendorRefferenceNo) {
      vendorRefCode = document.createElement("img");
      /* vendor ref code */
      JsBarcode(vendorRefCode, printData.sttVendorRefferenceNo, {
        textAlign: "left",
        displayValue: false,
        fontSize: 16
      });
    }

    generatePDF(
      "universal",
      "client",
      printData,
      barcode.src,
      vendorRefCode?.src,
      printData.sttNo,
      printData.sttVendorRefferenceNo,
      logoBlack,
      this.detailData.sttShipmentId
    );

    // remove element after generate
    barcode.remove();
    vendorRefCode?.remove();
  }
}
</script>
