<template>
  <div class="space-y-6">
    <Title :label="$t('bookingShipment.column.detailShipment')" />
    <DataWrapper
      v-if="isSttRetail"
      class="w-12/12 sm:w-6/12"
      :label="$t('bookingShipment.payment.title')"
      :value="checkoutPaymentMethod"
    />
    <div class="flex gap-y-6 flex-row flex-wrap">
      <DataWrapper label="No. STT" :value="detailData.sttNo" class="w-12/12 sm:w-4/12" />
    </div>
    <DataWrapper
      v-if="detailData.sttShipmentId"
      label="Shipment ID"
      :value="detailData.sttShipmentId"
      class="w-12/12 sm:w-6/12"
    />
    <DataWrapper
      v-if="detailData.sttClient?.clientName"
      :label="$t('bookingShipment.detail.createdFor')"
      :value="detailData.sttClient?.clientName"
      class="w-12/12 sm:w-6/12"
    />
    <DataWrapper
      class="w-12/12 sm:w-6/12"
      :label="$t('bookingShipment.column.districtOriginCity')"
      :value="detailData.sttOriginAddress"
    />
    <DataWrapper
      class="w-12/12 sm:w-6/12"
      :label="$t('bookingShipment.column.districtDestinationCity')"
      :value="detailData.sttDestinationAddress"
    />
    <DataWrapper
      :label="$t('bookingShipment.column.externalRefNumber')"
      :value="detailData.sttNoRefExternal"
      class="w-12/12 sm:w-6/12"
    />
    <div class="py-3">
      <hr />
    </div>
    <DataWrapper
      v-if="isShowInfoDetail"
      :label="$t('bookingShipment.column.shipperName')"
      :value="detailData.sttSenderName"
    />
    <DataWrapper v-else :label="$t('bookingShipment.column.shipperName')">
      <div class="bg-gray-lp-200 rounded h-4 w-18"></div>
    </DataWrapper>

    <DataWrapper
      v-if="isShowInfoDetail"
      class="w-12/12 sm:w-6/12"
      :label="$t('bookingShipment.detail.shipperAddress')"
      :value="detailData.sttSenderAddress"
    />
    <DataWrapper v-else :label="$t('bookingShipment.detail.shipperAddress')">
      <div class="bg-gray-lp-200 rounded h-4 w-88 mb-1"></div>
      <div class="bg-gray-lp-200 rounded h-4 w-96"></div>
      <div class="bg-gray-lp-200 rounded h-4 w-40 mt-1"></div>
    </DataWrapper>
    <DataWrapper
      v-if="isShowInfoDetail"
      class="w-12/12 sm:w-6/12"
      :label="$t('bookingShipment.detail.shipperPhoneNumber')"
      :value="`${detailData.sttSenderPhoneCode}${detailData.sttSenderPhone}`"
    />
    <DataWrapper v-else :label="$t('bookingShipment.detail.shipperPhoneNumber')">
      <div class="bg-gray-lp-200 rounded h-4 w-28"></div>
    </DataWrapper>
    <div class="py-3">
      <hr />
    </div>
    <DataWrapper
      v-if="isShowInfoDetail"
      :label="$t('bookingShipment.column.recipientName')"
      :value="detailData.sttRecipientName"
    />
    <DataWrapper v-else :label="$t('bookingShipment.column.recipientName')">
      <div class="bg-gray-lp-200 rounded h-4 w-28"></div>
    </DataWrapper>
    <div class="flex w-full">
      <DataWrapper
        v-if="isShowInfoDetail"
        class="w-12/12 sm:w-6/12"
        :label="$t('bookingShipment.detail.recipientAddress')"
        :value="detailData.sttRecipientAddress"
      />
      <DataWrapper
        v-else
        class="w-12/12 sm:w-6/12"
        :label="$t('bookingShipment.detail.recipientAddress')"
      >
        <div class="bg-gray-lp-200 rounded h-4 w-88 mb-1"></div>
        <div class="bg-gray-lp-200 rounded h-4 w-40"></div>
      </DataWrapper>
      <DataWrapper
        v-if="isShowInfoDetail"
        class="w-6/12 sm:w-6/12"
        :label="$t('bookingShipment.column.postalCode')"
        :value="detailData.postalCodeDestination"
      />
      <DataWrapper v-else :label="$t('bookingShipment.column.postalCode')">
        <div class="bg-gray-lp-200 rounded h-4 w-28"></div>
      </DataWrapper>
    </div>
    <DataWrapper
      v-if="isShowInfoDetail"
      :label="$t('bookingShipment.detail.recipientPhoneNumber')"
      :value="
        `${detailData.sttRecipientPhoneCode}${detailData.sttRecipientPhone}`
      "
      class="w-12/12 sm:w-6/12"
    />
    <DataWrapper
      v-else
      :label="$t('bookingShipment.detail.recipientPhoneNumber')"
    >
      <div class="bg-gray-lp-200 rounded h-4 w-28"></div>
    </DataWrapper>
    <DataWrapper
      v-if="isShowInfoDetail"
      :label="$t('bookingShipment.detail.addressType')"
      :value="addressType"
    />
    <DataWrapper v-else :label="$t('bookingShipment.detail.addressType')">
      <div class="bg-gray-lp-200 rounded h-4 w-28"></div>
    </DataWrapper>
  </div>
</template>

<script lang="ts">
import { Vue, prop } from "vue-class-component";
import { ShipmentBookingDetail } from "@/domain/entities/ShipmentBooking";
import { AccountController } from "@/app/ui/controllers/AccountController";

class Props {
  detailData = prop<ShipmentBookingDetail>({
    type: ShipmentBookingDetail,
    required: true
  });
  isShowInfoDetail = prop<boolean>({
    type: Boolean,
    default: false
  });
}
export default class DetailDeliverySection extends Vue.with(Props) {
  props: any = this.$props;
  get addressType() {
    if (this.props.detailData.sttRecipientAddressType === "home") {
      return this.$t('bookingShipment.column.home');
    } else if (this.props.detailData.sttRecipientAddressType === "office") {
      return this.$t('bookingShipment.column.office');
    }
    return "-";
  }
  get isSttRetail() {
    return !!(
      this.props.detailData.sttNo.startsWith("11LP") ||
      this.props.detailData.sttNo.startsWith("10LP")
    );
  }
  get isProductInterpack() {
    return ["INTERPACK", "INTERPACKMAXI"].includes(
      this.props.detailData.sttProductTypeName
    );
  }

  get checkoutPaymentMethod() {
    return this.detailData.checkoutPaymentMethod.toLowerCase() === "tunai" && this.accountIForeign
    ? "Cash"
      : this.detailData.checkoutPaymentMethod;
  }

  get accountIForeign() {
    return AccountController.accountData.accountIsForeign;
  }
}
</script>
