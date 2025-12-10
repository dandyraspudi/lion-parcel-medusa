<template>
  <section class="bg-white flex flex-col flex-grow gap-2 rounded-xl">
    <div class="flex flex-col rounded-xl p-3 gap-3 pb-0">
      <div class="flex gap-2 font-semibold text-14px text-gray-lp-300 items-center">
        <img
          src="@/app/ui/assets/svg/ics_o_box_alt.svg"
          class="w-6 max-w-none"
          alt="box"
        />
        {{ $t("bookingV3.shipment.detailItems.label") }}
      </div>
    </div>
    <ProductPriceInsurance 
      v-model:form="formData"
      v-model:currentIndex="errorIndex"
      :formType="formType"
      :errorEstimationPrice="errorEstimationPrice"
      :listCodActive="listCodActive"
      :listDfodActive="listDfodActive"
      :goodsPriceIndex="goodsPriceIndex"
      :configGoodsPrice="configGoodsPrice"
      :configInsurance="configInsurance"
      :configCodAmount="configCodAmount"
      :insuranceData="insuranceData"
      :isRebookingFlow="isRebookingFlow"
      @updateEstimationPrice="$emit('updateEstimationPrice')"
      :isEditSttMY="isEditSttMY"
      :isBookingShipment="isBookingShipment"
      :bookingType="bookingType"
    />
    <WeightKoli
      v-model:pieces="totalPieces"
      v-model:currentIndex="errorIndex"
      v-model:showWarningHwsProp="showWarningHwsPropModel"
      @updateGrossWeight="$emit('updateGrossWeight')"
      :form="formData"
      :isErrorHws="isErrorHws"
      :isCampaign="isCampaign"
      :errorEmbargo="errorEmbargo"
      :maxPieces="maxPieces"
      :pieceIndex="pieceIndex"
      :configGrossWeight="configGrossWeight"
      :configDimension="configDimension"
      :configAdjustPiece="configAdjustPiece"
      :hwsMinimumData="hwsMinimumData"
      :tempPieces="tempPieces"
      :disabledWeight="disabledWeight"
      :disabledDimension="disabledDimension"
      :configAdjustPieceAdd="configAdjustPieceAdd"
      :configAdjustPieceRemove="configAdjustPieceRemove"
      :listKgDefault="listKgDefault"
      :isEditForm="isEditForm"
      :isShipment="isShipment"
      :dataRuleShipmentBooking="dataRuleShipmentBooking"
      :eligibleEditSize="eligibleEditSize"
      :isBookingShipment="isBookingShipment"
      :totalChargeableWeight="totalChargeableWeight"
    />
  </section>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import ProductPriceInsurance from "./product-price-insurance/index.vue";
import WeightKoli from "./weight-koli/index.vue";
import { SttAdjustmentRule } from "@/domain/entities/ShipmentBooking";
import { Insurance } from '@/domain/entities/Insurance';
import { HeavyWeightSurchargeDetailMinimum } from '@/domain/entities/HeavyWeightSurcharge';

class Props {
  pieces = prop<any>({
    required: true
  });
  form = prop<any>({
    required: true
  });
  formType = prop<string>({
    default: "",
    type: String
  });
  errorEstimationPrice = prop<any>({
    required: true
  });
  listCodActive = prop<any>({
    required: true
  });
  listDfodActive  = prop<any>({
    required: true
  });
  showWarningHwsProp = prop<boolean>({
    required: true
  });
  isErrorHws = prop<boolean>({
    required: true
  });
  isCampaign = prop<boolean>({
    required: true
  });
  errorEmbargo = prop<any>({
    required: true
  });
  maxPieces = prop<number>({
    required: true
  });
  currentIndex = prop<number>({
    required: true
  });
  pieceIndex = prop<number>({
    required: true
  });
  goodsPriceIndex = prop<number>({
    required: true
  });
  configGoodsPrice = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configInsurance = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configCodAmount = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configGrossWeight = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configDimension = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configAdjustPiece = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  insuranceData = prop<Insurance>({
    required: true
  });
  hwsMinimumData = prop<HeavyWeightSurchargeDetailMinimum>({
    required: true
  });
  isRebookingFlow = prop<boolean>({
    default: false
  });
  tempPieces = prop<any>({
    default: []
  });
  disabledWeight = prop<boolean>({
    default: false
  });
  disabledDimension = prop<boolean>({
    default: false
  });
  configAdjustPieceAdd = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configAdjustPieceRemove = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  listKgDefault = prop<any>({
    default: []
  });
  isEditForm = prop<boolean>({
    default: false
  });
  isEditSttMY = prop<boolean>({
    default: false
  });
  isShipment = prop<boolean>({
    default: false
  });
  dataRuleShipmentBooking = prop<any>({
    required: true
  });
  eligibleEditSize = prop<boolean>({
    default: false
  });
  isBookingShipment = prop<boolean>({
    default: false
  });
  totalChargeableWeight = prop<number>({
    default: 0,
    type: Number
  });
  bookingType = prop<string>({
    default: "",
    type: String
  });
};

@Options({
  emits: [
    "update:form",
    "update:pieces",
    "update:currentIndex",
    "updateGrossWeight"
  ],
  components: {
    ProductPriceInsurance,
    WeightKoli
  },
})

export default class Banner extends Vue.with(Props) {

  get totalPieces() {
    return this.pieces;
  }

  set totalPieces(value) {
    this.$emit("update:pieces", value);
  }

  get formData() {
    return this.form;
  }

  set formData(value: any) {
    this.$emit("update:form", value);
  }

  get errorIndex() {
    return this.currentIndex;
  }

  set errorIndex(value) {
    this.$emit("update:currentIndex", value);
  }

  get showWarningHwsPropModel() {
    return this.showWarningHwsProp;
  }

  set showWarningHwsPropModel(val: boolean) {
    this.$emit("update:showWarningHwsProp", val);
  }

}
</script>

<style scoped></style>
