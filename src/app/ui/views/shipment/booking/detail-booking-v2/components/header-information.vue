<template>
  <div class="header-information">
    <div class="information-wrapper flex gap-7 items-center">
      <div v-if="shipmentBookingDetailDataProps.sttAmount !== 0" class="header-information__info">
        <p class="header-information__info-name">
          <img
            class="mr-1"
            src="@/app/ui/assets/svg/ics_o_payment.svg"
            alt="cod-amount-icon"
          />
          {{ $t('revamp.booking.shippingRate') }}
        </p>
        <p class="header-information__info-content">
          {{ currency }}{{ shipmentBookingDetailDataProps.sttAmount }}
        </p>
      </div>
      <div v-if="shipmentBookingDetailDataProps.sttIsCod" class="header-information__info">
        <p class="header-information__info-name">
          <img
            class="mr-1"
            src="@/app/ui/assets/svg/ics_o_price_check.svg"
            alt="cod-amount-icon"
          />
          {{ $t('revamp.booking.codAmount') }}
        </p>
        <p class="header-information__info-content">
          {{ currency }}{{ shipmentBookingDetailDataProps.sttCodFee }}
        </p>
      </div>
      <div class="header-information__info">
        <p class="header-information__info-name">
          <img
            class="mr-1"
            src="@/app/ui/assets/svg/ics_o_weight.svg"
            alt="cod-amount-icon"
          />
          {{ $t('revamp.booking.heavyWeightSurcharge') }}
        </p>
        <p class="header-information__info-content">
          {{ shipmentBookingDetailDataProps.sttTotalChargeAbleWeight }} kg
        </p>
      </div>
      <div class="header-information__info">
        <p class="header-information__info-name">
          <img
            class="mr-1"
            src="@/app/ui/assets/svg/ics_o_koli.svg"
            alt="cod-amount-icon"
          />
          {{ $t('revamp.booking.totalPieces') }}
        </p>
        <p class="header-information__info-content">
          {{ shipmentBookingDetailDataProps.sttTotalPiece }}
        </p>
      </div>
    </div>
    <div class="pills-wrapper flex gap-3 items-center">
      <div class="header-information__pill --green">
        {{ shipmentBookingDetailDataProps.sttInsuranceName }}
      </div>

      <!-- TBD : status_payment, new colors?, and wording -->
      <div class="header-information__pill --orange">
        {{ `${shipmentBookingDetailDataProps.sttIsCod ? 'COD' : 'Non COD'}` }}
      </div>
      <div 
        v-if="shipmentBookingDetailDataProps.isDangerousGoods"
        class="header-information__pill --red"
      >
        DG
      </div>
      <div 
        v-if="shipmentBookingDetailDataProps.sttCommodityIsQuarantine"
        class="header-information__pill --yellow"
      >
        {{ shipmentBookingDetailDataProps.sttCommodityIsQuarantine }}
      </div>
      <!-- TBD vendor code? -->
      <div 
        v-if="shipmentBookingDetailDataProps.sttVendorCode"
        class="header-information__pill"
      >
        {{ shipmentBookingDetailDataProps.sttVendorCode }}
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { prop, Vue } from 'vue-class-component';
import { ShipmentBookingDetail } from '@/domain/entities/ShipmentBooking';

class Props {
  shipmentBookingDetailDataProps = prop<ShipmentBookingDetail>({
    type: ShipmentBookingDetail,
    required: true,
  });
}

export default class HeaderInformation extends Vue.with(Props) {
  get currency(): string {
    return this.shipmentBookingDetailDataProps.sttBookedByCountry === "ID" ? "Rp" : "MYT"
  }

}
</script>

<style scoped>
.header-information {
  display: flex;
  justify-content: space-between;
  border: 1px solid #EAECF0;
  border-radius: 12px;
  padding: 16px 20px;
  margin-top: 10px;
  line-height: 1;

  &__info {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__info-name {
    font-weight: 400;
    color: #4D4D4D;
    font-size: 14px;
    display: flex;
    align-items: center;
  }

  &__info-content {
    font-weight: 700;
    color: #4D4D4D;
    font-size: 20px;
  }


  &__pill {
    font-weight: 700;
    border-radius: 100px;
    padding: 10px 12px;
    background-color: #ebecf0;
    color: #4d4d4d;

    &.--blue {
      background-color: #9bc4fa;
      color: #1c54c5;
    }

    &.--red {
      background-color: #f2b1af;
      color: #d04c4f;
    }

    &.--orange {
      background-color: #FCECE7;
      color: #CD4425;
    }

    &.--green {
      background-color: #C0EBCF;
      color: #00875A;
    }

    &.--yellow {
      background-color: #FFEB9F;
      color: #F09035;
    }
  }
}
</style>