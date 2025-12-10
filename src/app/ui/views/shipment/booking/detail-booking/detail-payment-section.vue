<template>
  <div class="space-y-6">
    <Title :label="$t('bookingShipment.estimation.title')" />
    <div class="flex flex-col sm:flex-row flex-wrap gap-y-6">
      <DataWrapper
        :label="$t('bookingShipment.estimation.cityRate')"
        class="w-4/12"
        customClass="text-gray-lp-600"
      >
        <div class="my-2">
          {{
            estimationBound(
              shipmentId,
              detailData.sttClient?.clientId,
              isPriceOfCOD
            )
              ? "-"
              : formatCurrency(detailData.sttCityRate)
          }}
        </div>
      </DataWrapper>
      <DataWrapper
        :label="$t('bookingShipment.estimation.forwardRate')"
        class="w-4/12"
        customClass="text-gray-lp-600"
      >
        <div class="my-2">
          {{
            estimationBound(
              shipmentId,
              detailData.sttClient?.clientId,
              isPriceOfCOD
            )
              ? "-"
              : formatCurrency(detailData.sttForwardRate)
          }}
        </div>
      </DataWrapper>
      <DataWrapper
        :label="$t('bookingShipment.estimation.shipmentRates')"
        class="w-4/12"
        customClass="text-gray-lp-600"
      >
        <div class="my-2">
          {{
            estimationBound(
              shipmentId,
              detailData.sttClient?.clientId,
              isPriceOfCOD
            )
              ? "-"
              : formatCurrency(detailData.sttShipmentPrice)
          }}
        </div>
      </DataWrapper>
      <DataWrapper
        :label="$t('bookingShipment.estimation.commoditySurcharge')"
        class="w-4/12"
        customClass="text-gray-lp-600"
      >
        <div class="my-2">
          {{
            estimationBound(
              shipmentId,
              detailData.sttClient?.clientId,
              isPriceOfCOD
            )
              ? "-"
              : formatCurrency(detailData.sttCommoditySurchargeRate)
          }}
        </div>
      </DataWrapper>
      <DataWrapper
        :label="$t('bookingShipment.estimation.weightAdditionalCharge')"
        class="w-4/12"
        customClass="text-gray-lp-600"
      >
        <div class="my-2">
          {{
            estimationBound(
              shipmentId,
              detailData.sttClient?.clientId,
              isPriceOfCOD
            )
              ? "-"
              : formatCurrency(detailData.sttHeavyWeightSurchargeRate)
          }}
        </div>
      </DataWrapper>
      <DataWrapper
        :label="$t('bookingShipment.estimation.additionalDocumentCost')"
        class="w-4/12"
        customClass="text-gray-lp-600"
      >
        <div class="my-2">
          {{
            estimationBound(
              shipmentId,
              detailData.sttClient?.clientId,
              isPriceOfCOD
            )
              ? "-"
              : formatCurrency(detailData.sttDocumentSurchargeRate)
          }}
        </div>
      </DataWrapper>
      <DataWrapper
        :label="$t('Biaya Packing Kayu')"
        class="w-4/12"
        customClass="text-gray-lp-600"
        :value="formatCurrency(detailData.sttWoodpackingRate)"
      />
      <DataWrapper
        :label="$t('Biaya Tambahan')"
        class="w-4/12"
        :value="additionalRate"
      />
      <DataWrapper :label="insuranceLabel"  class="w-4/12">
        <div class="my-2">
          {{
            estimationBound(
              shipmentId,
              detailData.sttClient?.clientId,
              isPriceOfCOD
            )
              ? "-"
              : formatCurrency(detailData.sttInsuranceRate)
          }}
        </div>
      </DataWrapper>
      <DataWrapper
        :label="$t('bookingShipment.estimation.taxEstimate')"
        class="w-4/12"
        customClass="text-gray-lp-600"
      >
        <div class="my-2">
          {{ formatCurrency(detailData.sttTaxRate) }}
        </div>
      </DataWrapper>
      <DataWrapper
        v-if="!accountIsNonForeign"
        :label="$t('bookingShipment.estimation.returnCost')"
        :value="formatCurrency(detailData.sttReturnFee)"
        class="w-4/12"
      />
      <DataWrapper
        v-if="accountIsNonForeign"
        label="COD Fee"
        :value="formatCurrency(detailData.sttCodFee)"
        class="w-4/12"
      />
      <DataWrapper
        v-if="isEnableCodBooking"
        label="PAD Fee"
        :value="formatCurrency(detailData.sttPadFee)"
        class="w-4/12"
      />
      <DataWrapper
        v-if="accountIsNonForeign"
        :label="$t('bookingShipment.estimation.returnCost')"
        :value="formatCurrency(detailData.sttReturnFee)"
        class="w-4/12"
      />
    </div>
    <div class="bg-gray-lp-700 py-3">
      <div class="flex justify-end">
        <div class="w-4/12">
          <div class="flex flex-row">
            <div class="text-14px text-gray-lp-300 font-semibold">
              {{ $t('bookingShipment.estimation.totalCost') }}
            </div>
            <div class="flex" v-if="!estimationBound(
              shipmentId,
              detailData.sttClient?.clientId,
              isPriceOfCOD
            )">
              <div v-for="(promo, index) in detailData.listDiscount" :key="index" class="flex items-center ml-1">
                <div
                  class="
                    flex flex-row
                    bg-green-lp-700
                    text-white text-10px
                    px-1
                    rounded-md
                    mb-1 cursor-pointer
                  "
                  @mouseenter="onOpenTooltipPromo($event, index)"
                  @mouseleave="onOpenTooltipPromo($event, index)"
                >
                  Diskon {{ formatCurrency(promo.pdcDiscountAmount) }}
                </div>
                <OverlayPanel
                  :ref="`infoPromo${index}`"
                  appendTo="body"
                  class="text-center"
                  style="width: 200px"
                >
                  <p class="text-12px">{{ promo.pdcName }} sampai dengan {{ formatDateWithoutTime(promo.pdcEndDate) }}</p>
                </OverlayPanel>
              </div>
            </div>
          </div>
          <div class="flex flex-col items-start mt-1">
            <div
              v-if="detailData.sttIsPromo && !estimationBound(
                shipmentId,
                detailData.sttClient?.clientId,
                isPriceOfCOD
              )"
              class="text-24px line-through text-gray-lp-600"
            >
              {{ formatCurrency(detailData.sttTotalTariff) }}
            </div>
            <div class="text-14px sm:text-24px text-red-lp-100">
              {{
                estimationBound(
                  shipmentId,
                  detailData.sttClient?.clientId,
                  isPriceOfCOD
                )
                  ? "-"
                  : formatCurrency(
                      detailData.sttIsPromo
                        ? detailData.sttTotalTariffAfterDiscount
                        : detailData.sttTotalTariff
                    )
              }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import prefixAlgoEstimationShow from "@/app/infrastructures/misc/common-library/PrefixAlgoEstimationShow";
import formatPriceRP from "@/app/infrastructures/misc/common-library/FormatPriceRP";
import formatPriceRM from "@/app/infrastructures/misc/common-library/FormatPriceRM";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { isShipmentC1Cod } from "@/app/ui/modules/receipt-v2/module"
import formatPrice from "@/app/infrastructures/misc/common-library/FormatPrice";
import { ShipmentBookingDetail } from "@/domain/entities/ShipmentBooking";
import startCase from "lodash/startCase";
import formatDateWithoutTime from "@/app/infrastructures/misc/common-library/FormatDateWithoutTime";
import { IS_SENDER_ACCOUNT } from "@/app/infrastructures/misc/Constants";

class Props {
  detailData = prop<ShipmentBookingDetail>({
    default: new ShipmentBookingDetail(),
    type: ShipmentBookingDetail
  });
  isWoodpacking = prop<boolean>({
    default: false,
    type: Boolean
  });
  typeAccount = prop<string>({
    default: "",
    type: String
  });
}

export default class DetailPaymentSection extends Vue.with(Props) {
  get isEnableCodBooking() {
    return FlagsMedusa.config_new_cod_booking_enable.isEnabled();
  }

  formatCurrency(value: any) {
    if (IS_SENDER_ACCOUNT) return formatPriceRP(Number(value));
    return this.detailData.sttBookedByCountry.toUpperCase() === "MY" 
      ? formatPriceRM(Number(value))
      : formatPriceRP(Number(value));
  }

  get accountType() {
    return AccountController.accountData.account_type;
  }

  estimationBound(shipmentId: string, clientId: any, isCod: boolean) {
    // shipment AR
    if (this.detailData.sttReverseJourneyShipmentId.match(/^ARA|^ARB/)) {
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

  formatPrice(value: any) {
    return formatPrice(
      Number(
        value
          ?.toString()
          .split(".")
          .join("")
      )
    );
  }

  get shipmentId() {
    return this.detailData.isReverseJourney 
      ? this.detailData.sttReverseJourneyShipmentId 
      : this.detailData.sttShipmentId
  }

  get isPriceOfCOD() {
    return this.detailData.isReverseJourney 
      ? this.detailData.sttReverseJourneyCodHandling 
      : this.detailData.sttIsCod
  }

  startCase(value: string) {
    return startCase(value);
  }

  formatDateWithoutTime(value: string) {
    return formatDateWithoutTime(value);
  }

  refs: any = {};
  onOpenTooltipPromo(event: any, index: number) {
    const refs: any = this.$refs;
    refs[`infoPromo${index}`].toggle(event);
  }

  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
  }

  get additionalRate(): string {
    return this.formatCurrency(
      this.detailData.sttCommoditySurchargeRate +
        this.detailData.sttHeavyWeightSurchargeRate +
        this.detailData.sttDocumentSurchargeRate +
        this.detailData.sttWoodpackingRate
    );
  }

  get insuranceLabel() {
    return (this.detailData.sttBookedForType?.toLowerCase() === "pos" && this.accountIsNonForeign) || prefixAlgoEstimationShow(this.detailData.sttShipmentId)
      ? `${this.$t('bookingShipment.estimation.shippingProtectionFee')} + ${this.$t('bookingShipment.estimation.adminCost')}` 
      : this.$t('bookingShipment.estimation.shippingProtectionFee')
  }
}
</script>
