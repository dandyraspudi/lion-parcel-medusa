<template>
  <!-- remove max width and margin-top when ready-->
  <div class="max-w-2xl mt-5 text-gray-lp-300 flex flex-col gap-3">
    <div class="flex flex-row justify-between font-semibold">
      <p class="flex-1">{{ $t("revamp.booking.billedTo") }}</p>
      <p class="flex-none">{{ shipmentBookingDetailDataProps.sttBookedFor ?? '-' }}</p>
    </div>
    <div class="flex flex-row justify-between font-semibold">
      <p class="flex-1">{{ $t("revamp.booking.paymentMethod") }}</p>
      <p class="flex-none">
        <img v-if="shipmentBookingDetailDataProps.checkoutPaymentMethod === 'qris'"
          src="@/app/ui/assets/svg/payment/logo-qris.svg" alt="qris">
        <template v-else>
          {{ shipmentBookingDetailDataProps.checkoutPaymentMethod }}
        </template>
      </p>
    </div>

    <hr class="custom-dash">

    <div class="flex flex-row justify-between font-light text-gray-lp-600">
      <p class="flex-1">{{ $t("revamp.booking.publishRatesShippingSurcharge") }}</p>
      <p class="flex-none">
        {{
          estimationBound(
            shipmentId,
            shipmentBookingDetailDataProps.sttClient?.clientId,
            isPriceOfCOD
          )
            ? "-"
            : formatCurrency(shipmentBookingDetailDataProps.sttCityRate)
        }}
      </p>
    </div>

    <div class="flex flex-row justify-between font-light text-gray-lp-600">
      <p class="flex-1">{{ $t("revamp.booking.originForwardRates") }}</p>
      <p class="flex-none">{{ formatCurrency(shipmentBookingDetailDataProps.sttOriginDistrictRate) }}</p>
    </div>

    <div class="flex flex-row justify-between font-light text-gray-lp-600">
      <p class="flex-1">{{ $t("revamp.booking.destinationForwardRates") }}</p>
      <p class="flex-none">{{ formatCurrency(shipmentBookingDetailDataProps.sttDestinationDistrictRate) }}</p>
    </div>

    <div class="flex flex-row justify-between font-light text-gray-lp-300">
      <p class="flex-1">{{ $t("revamp.booking.totalShippingRates") }}</p>
      <p class="flex-none">
        {{
          estimationBound(
            shipmentId,
            shipmentBookingDetailDataProps.sttClient?.clientId,
            isPriceOfCOD
          )
            ? "-"
            : formatCurrency(shipmentBookingDetailDataProps.sttShipmentPrice)
        }}
      </p>
    </div>

    <hr class="custom-dash">

    <div class="flex flex-row justify-between font-light text-gray-lp-600">
      <p class="flex-1">{{ $t("revamp.booking.commoditySurcharge") }}</p>
      <p class="flex-none">
        {{
          estimationBound(
            shipmentId,
            shipmentBookingDetailDataProps.sttClient?.clientId,
            isPriceOfCOD
          )
            ? "-"
            : formatCurrency(shipmentBookingDetailDataProps.sttCommoditySurchargeRate)
        }}
      </p>
    </div>

    <div class="flex flex-row justify-between font-light text-gray-lp-600">
      <p class="flex-1">{{ $t("revamp.booking.heavyWeightSurcharge") }}</p>
      <p class="flex-none">
        {{
          estimationBound(
            shipmentId,
            shipmentBookingDetailDataProps.sttClient?.clientId,
            isPriceOfCOD
          )
            ? "-"
            : formatCurrency(shipmentBookingDetailDataProps.sttHeavyWeightSurchargeRate)
        }}
      </p>
    </div>

    <div class="flex flex-row justify-between font-light text-gray-lp-600">
      <p class="flex-1">{{ $t("revamp.booking.documentSurcharge") }}</p>
      <p class="flex-none">
        {{
          estimationBound(
            shipmentId,
            shipmentBookingDetailDataProps.sttClient?.clientId,
            isPriceOfCOD
          )
            ? "-"
            : formatCurrency(shipmentBookingDetailDataProps.sttDocumentSurchargeRate)
        }}
      </p>
    </div>

    <div class="flex flex-row justify-between font-light text-gray-lp-600">
      <p class="flex-1">{{ $t("revamp.booking.woodPackingSurcharge") }}</p>
      <p class="flex-none">{{ formatCurrency(shipmentBookingDetailDataProps.sttWoodpackingRate) }}</p>
    </div>

    <div class="flex flex-row justify-between font-light text-gray-lp-300">
      <p class="flex-1">{{ $t("revamp.booking.totalSurcharge") }}</p>
      <p class="flex-none">{{ formatCurrency(shipmentBookingDetailDataProps.sttShippingSurchargeRate) }}</p>
    </div>

    <hr class="custom-dash">

    <div class="flex flex-row justify-between font-light text-gray-lp-300">
      <p class="flex-1">
        {{ $t("revamp.booking.protectionFee") }}
        <span v-if="shipmentBookingDetailDataProps.sttIsCod"
          class="inline-flex gap-1 bg-gray-lp-1500 py-0.5 px-2 rounded-lg font-normal">
          Gratis
        </span>
      </p>
      <p class="flex-none">
        {{
          estimationBound(
            shipmentId,
            shipmentBookingDetailDataProps.sttClient?.clientId,
            isPriceOfCOD
          )
            ? "-"
            : formatCurrency(shipmentBookingDetailDataProps.sttInsuranceRate)
        }}
      </p>
    </div>

    <div class="flex flex-row justify-between font-light text-gray-lp-300">
      <p class="flex-1">{{ $t("revamp.booking.protectionAdminFee") }}</p>
      <p class="flex-none">{{ formatCurrency(shipmentBookingDetailDataProps.sttInsuranceAdminFee) }}</p>
    </div>

    <hr class="custom-dash">

    <div class="flex flex-row justify-between font-light text-gray-lp-300">
      <p class="flex-1 flex gap-2 items-center">
        {{ $t("revamp.booking.tacticalPromo") }}
        <span class="inline-flex gap-1 bg-green-lp-700 text-white py-0.5 px-2 rounded-lg text-12px">
          Diskon 10%
          <img src="@/app/ui/assets/svg/information-circle-green-1.svg" alt="info" class="w-4 h-4" />
        </span>
      </p>
      <p class="flex-none">{{ formatCurrency(3000) }}</p>
    </div>


    <template v-if="isCodOrDfod">
      <hr class="custom-dash">
      <div class="flex flex-row justify-between font-light text-gray-lp-300">
        <p class="flex-1">{{ $t("revamp.booking.codItemPrice") }}</p>
        <p class="flex-none">{{ formatCurrency(shipmentBookingDetailDataProps.sttGoodsEstimatePrice) }}</p>
      </div>
      <div class="flex flex-row justify-between font-light text-gray-lp-300">
        <p class="flex-1">{{ $t("revamp.booking.codCost") }}</p>
        <p class="flex-none">{{ formatCurrency(shipmentBookingDetailDataProps.sttCodFee) }}</p>
      </div>
    </template>

    <hr class="border border-gray-lp-1300">

    <div class="flex flex-row justify-between font-semibold text-gray-lp-300">
      <p v-if="shipmentBookingDetailDataProps.sttIsCod" class="flex-1">
        {{ $t("revamp.booking.chargesPayableByRecipient") }}
      </p>
      <p v-else class="flex-1">
        {{ $t("revamp.booking.totalRates") }}
      </p>
      <p v-if="shipmentBookingDetailDataProps.sttIsPromo" class="flex-none text-right">
        <template v-if="estimationBound(
          shipmentId,
          shipmentBookingDetailDataProps.sttClient?.clientId,
          isPriceOfCOD
        )">
          -
        </template>
        <template v-else>
          <p class="line-through text-gray-lp-600 font-light">
            {{ formatCurrency(shipmentBookingDetailDataProps.sttTotalTariffBeforeDiscount) }}
          </p>
          <p class="font-bold text-lg">
            {{ formatCurrency(shipmentBookingDetailDataProps.sttTotalTariffAfterDiscount) }}
          </p>
        </template>
      </p>
      <p v-else class="flex-none">
        {{
          estimationBound(
            shipmentId,
            shipmentBookingDetailDataProps.sttClient?.clientId,
            isPriceOfCOD
          )
            ? "-"
            : formatCurrency(
              shipmentBookingDetailDataProps.sttTotalTariffAfterDiscount
            )
        }}
      </p>
    </div>

    <hr class="border border-gray-lp-1300">

    <div class="flex flex-row justify-between font-light text-yellow-lp-100">
      <p class="flex-1">{{ $t("revamp.booking.taxEstimate") }}</p>
      <p class="flex-none">{{ formatCurrency(shipmentBookingDetailDataProps.sttTaxRate) }}</p>
    </div>

    <div v-if="isCodOrDfod" class="flex flex-row justify-between font-light text-blue-lp-500">
      <p class="flex-1">{{ $t("revamp.booking.returnCost") }}</p>
      <p class="flex-none">{{ formatCurrency(shipmentBookingDetailDataProps.sttReturnFee) }}</p>
    </div>

  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import { ShipmentBookingDetail } from "@/domain/entities/ShipmentBooking";
import { prefixAlgoEstimationShow } from "@/app/infrastructures/misc/Utils";
import { isShipmentC1Cod } from "@/app/ui/modules/receipt-v2/module";
import { AccountController } from "@/app/ui/controllers/AccountController";

class Props {
  shipmentBookingDetailDataProps = prop<ShipmentBookingDetail>({
    type: ShipmentBookingDetail,
    required: true,
  });
}
@Options({
  components: {

  }
})

export default class DetailPayment extends Vue.with(Props) {
  get currency(): string {
    return this.shipmentBookingDetailDataProps.sttBookedByCountry === "ID" ? "Rp" : "RM"
  }

  get isCodOrDfod(): boolean {
    return this.shipmentBookingDetailDataProps.sttIsCod || this.shipmentBookingDetailDataProps.sttIsDfod
  }

  get accountType() {
    return AccountController.accountData.account_type;
  }

  get shipmentId() {
    return this.shipmentBookingDetailDataProps.isReverseJourney
      ? this.shipmentBookingDetailDataProps.sttReverseJourneyShipmentId
      : this.shipmentBookingDetailDataProps.sttShipmentId
  }

  get isPriceOfCOD() {
    return this.shipmentBookingDetailDataProps.isReverseJourney
      ? this.shipmentBookingDetailDataProps.sttReverseJourneyCodHandling
      : this.shipmentBookingDetailDataProps.sttIsCod
  }

  formatCurrency(value: string | number): string {
    return this.currency + Number(value).toLocaleString("id-ID");
  }


  estimationBound(shipmentId: string, clientId: any, isCod: boolean) {
    // shipment AR
    if (this.shipmentBookingDetailDataProps.sttReverseJourneyShipmentId.match(/^ARA|^ARB/)) {
      return false;
    }

    // shipment type by pos/internal
    if (
      shipmentId &&
      !prefixAlgoEstimationShow(shipmentId) &&
      !isShipmentC1Cod(shipmentId, isCod) &&
      (this.accountType === "partner" || this.accountType === "internal")
    ) {
      return true;
    }

    // manual type by pos
    if (
      !shipmentId &&
      clientId === 0 &&
      this.accountType === "partner"
    ) {
      return false;
    }

    // manual type by client
    if (!shipmentId && clientId === 0 && this.accountType === "client") {
      return true;
    }

    // client type by pos
    if (
      !shipmentId &&
      clientId !== 0 &&
      this.accountType === "partner" &&
      !isShipmentC1Cod(shipmentId, isCod)
    ) {
      return true;
    }

    // client type by internal
    if (
      !shipmentId &&
      clientId !== 0 &&
      this.accountType === "internal" &&
      !isShipmentC1Cod(shipmentId, isCod)
    ) {
      return true;
    }

    return !shipmentId && clientId !== 0 && this.accountType === "client" && !isShipmentC1Cod(shipmentId, isCod);
  }
}
</script>

<style scoped>
.custom-dash {
  border: none;
  border-top: 2px dashed transparent;
  background-image: linear-gradient(to right, #D4D5D8 0 10px, transparent 10px 20px);
  background-repeat: repeat;
  background-size: 20px 2px;
}
</style>