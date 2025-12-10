<template>
  <section class="flex flex-col px-3 pb-3">
    <div class="flex mb-1.5 font-semibold text-black-lp-300 text-12px" v-sanitize-html="$t('bookingV3.shipment.weightPieces.title')"  />
    <div class="flex flex-row w-full py-1.5 px-3 gap-x-6 rounded-t-md border border-gray-lp-2100 text-gray-lp-300">
      <div class="w-7 font-semibold text-12px">
        No
      </div>
      <div class="w-28 font-semibold text-12px">
        {{ $t('bookingV3.shipment.weightPieces.grossWeight') }}
      </div>
      <div class="w-4/12 font-semibold text-12px">
        {{ $t("bookingV3.shipment.weightPieces.dimension") }}
      </div>
      <div class="w-36 font-semibold text-12px text-center flex flex-row">
        {{ $t("bookingV3.shipment.weightPieces.dimensionWeight") }}
        <div class="relative">
          <img 
            @mouseenter="toggleTooltip($event)"
            @mouseleave="toggleTooltip($event)"
            :src="require('@/app/ui/assets/svg/info.svg')" 
            alt="" 
            class="ml-2 w-4" 
          />
          <OverlayPanel
            ref="opTooltip"
            appendTo="body"
            class="w-1/4"
            :style="{
              backgroundColor: '#4D4D4D',
              color: '#ffffff'
            }"
          >
            <div class="w-full flex flex-col text-12px">
              <div>
                {{ $t("bookingV3.shipment.weightPieces.tooltip.title") }}
              </div>
              <div class="py-2 font-normal">
                <ul
                  class="custom-list"
                  v-sanitize-html="$t('bookingV3.shipment.weightPieces.tooltip.message')"
                />
              </div>
            </div>
          </OverlayPanel>
        </div>
      </div>
    </div>
    <div class="w-full border-r border-l border-gray-lp-2100">
      <div v-for="(key, index) in totalPieces" :key="index" class="flex flex-col border-gray-lp-2100" :class="{'border-b': !showWarningHws}">
        <div class="flex flex-row items-center gap-x-6 px-3">
          <div class="w-7 text-14px font-montserrat">
            {{ index + 1 }}
          </div>
          <div class="w-28">
            <lp-input 
              :ref="`inputGrossWeight${index}`"
              v-model="key.grossWeight" 
              :format="formatFloat" 
              @change="onChangeGrossWeight(index)"
              placeholder="0" 
              :maxLength="isMaxLengthGrossWeight" 
              :error="
                key.errorHws ||
                  !!key.errorGrossWeight ||
                  validateTotalGrossWeight
              "
              suffix="kg" 
              @update:modelValue="setOnValidationHws(key.grossWeight, index)"
              @focus="errorIndex = pieceIndex"
              :disabled="getRuleGrossWeightDisabled"
              :disabledBackground="getRuleGrossWeightDisabled"
              :isErrorIconCaption="false"
              :isErrorIconInput="false"
              sizeProportional="py-2"
            />
          </div>
          <div class="w-4/12">
            <InputDimension 
              v-model:length="key.dimension.length" 
              v-model:width="key.dimension.width"
              v-model:height="key.dimension.height" 
              @input="calculationVolumeWeight(index)"
              @change="onChangeVolumeWeight"
              :error="key.errorHws || !!key.errorVolumeWeight || validateTotalVolumeWeight" 
              customStyle="text-14px"
              :maxLength="isMaxLengthGrossWeight" 
              :disabled="getRuleDimensionDisabled || !enableEditSizeBasedOnWeight(key.grossWeight)"
              :withIcon="false"
              sizeProportional="py-2"
              :format="formatDimension"
              @focus="setDirty"
            />
          </div>
          <div class="w-36 text-14px font-montserrat">
            {{ key.convertVolumeWeight }}
            kg
          </div>
          <div class="w-20" v-if="isShipment ? dataRuleShipmentBooking.config.adjustPieceRemove.rule === 'EDITABLE' : configAdjustPieceRemove.rule === 'EDITABLE'">
            <button @click="removeKGs(index)"  v-show="isShowButtonDelete && !disabledWeight"
              class="self-center cursor-pointer ml-3 relative gap-1.5 flex flex-row items-center font-semibold text-red-lp-100 text-14px">
              <img class="cursor-pointer w-5" src="@/app/ui/assets/svg/trash-red.svg" alt="trash-red" />
              {{ $t("bookingV3.shipment.weightPieces.remove") }}
            </button>
          </div>
          <div class="w-20" v-else>
            <button @click="removeKGs(index)" v-show="isShowButtonDelete && !getRuleAdjustPiece && !disabledWeight"
              class="self-center cursor-pointer ml-3 relative gap-1.5 flex flex-row items-center font-semibold text-red-lp-100 text-14px">
              <img class="cursor-pointer w-5" src="@/app/ui/assets/svg/trash-red.svg" alt="trash-red" />
              {{ $t("bookingV3.shipment.weightPieces.remove") }}
            </button>
          </div>
        </div>
        <div v-if="key.errorGrossWeight" class="flex flex-row py-1 px-3">
          <div class="w-7 mr-6" />
          <img
            src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
            class="w-4.5 max-w-none"
            alt="exclamation tiangle red"
          />
          <p
            class="text-red-lp-100 text-14px xxl:text-14px flex pl-1 gap-x-2"
          >
            {{ key.errorGrossWeight }}
          </p>
        </div>
        <div v-if="key.errorVolumeWeight && isAlreadyErrorMaxWeight(key)" class="flex flex-row py-1 px-3">
          <div class="w-7 mr-6" />
          <img
            src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
            class="w-4.5 max-w-none"
            alt="exclamation tiangle red"
          />
          <p
            class="text-red-lp-100 text-14px xxl:text-14px flex pl-1 gap-x-2"
          >
            {{ key.errorVolumeWeight }}
          </p>
        </div>
        <div v-if="key.errorHws" class="flex flex-row py-1 px-3">
          <div class="w-7 mr-6" />
          <div v-if="totalPieces.length > 1" class="flex flex-row">
            <img
              src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
              class="w-4.5 max-w-none"
              alt="exclamation tiangle red"
            />
            <p
              class="text-red-lp-100 text-14px flex pl-1 gap-x-2"
            >
              {{ `${$t("bookingV3.shipment.weightPieces.error.weightAbove")} ${configHeavyWeightMinimum.heavyWeightMinimum} kg ${$t("bookingV3.shipment.weightPieces.error.prohibitedOnePiece")}` }}
            </p>
          </div>
          <div v-else class="flex flex-row px-4 py-2 rounded-lg bg-yellow-lp-400 items-center">
            <img
              src="@/app/ui/assets/svg/ics_f_announce_yellow.svg"
              class="w-4.5 max-w-none"
              alt="announce yellow"
            />
            <p
              class="text-yellow-lp-500 text-14px flex pl-1 gap-x-2"
            >
              {{ `${$t("bookingV3.shipment.weightPieces.weightAbove")} ${configHeavyWeightMinimum.heavyWeightMinimum} kg${$t("bookingV3.shipment.weightPieces.charged")}` }}
            </p>
          </div>
        </div>
        <div
          v-if="
            (validateTotalGrossWeight || 
            validateTotalVolumeWeight) &&
              !(key.errorGrossWeight.includes('400 kg/STT') || key.errorVolumeWeight.includes('400 kg/STT'))
          "
          class="flex flex-row py-1 px-3"
        >
          <div class="w-7 mr-6" />
          <img
            src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
            class="w-4.5 max-w-none"
            alt="exclamation tiangle red"
          />
          <p
            class="text-red-lp-100 text-14px xxl:text-14px flex pl-1 gap-x-2"
          >
            {{ $t("bookingV3.shipment.weightPieces.error.maximumWeight") }}
          </p>
        </div>
      </div>
      <!-- section warning -->
      <div v-if="showWarningHws" class="flex flex-row justify-start px-3 border-b border-gray-lp-2100 pb-1">
        <div class="w-7 mr-6" />
        <div class="px-2 py-1 rounded-lg bg-yellow-lp-400 items-center flex flex-row">
          <img
            src="@/app/ui/assets/svg/ics_f_announce_yellow.svg"
            class="w-4.5 max-w-none"
            alt="announce yellow"
          />
          <p
            class="text-yellow-lp-500 text-14px flex pl-1 gap-x-2"
          >
            {{ `${$t("bookingV3.shipment.weightPieces.weightAbove")} ${configHeavyWeightMinimum.heavyWeightMinimum} kg${$t("bookingV3.shipment.weightPieces.charged")}` }}
          </p>
        </div>
      </div>
      <div v-if="totalPieces.length > maxPieces" class="flex flex-row justify-start px-3">
        <div class="w-7 mr-6" />
        <div class="flex flex-row px-4 py-2 rounded-lg mt-4 w-max bg-blue-lp-600 items-center">
          <img src="@/app/ui/assets/svg/ics_f_announce.svg" class="mr-2" alt="announce" style="height: 24px; width: 24px;"/>
          <p class="text-blue-lp-700 text-14px">
            {{ $t("bookingV3.shipment.weightPieces.districtOnePiece") }}
          </p>
        </div>
      </div>
      <!-- end section warning -->
    </div>
    <div v-if="isShipment ? dataRuleShipmentBooking.config.adjustPieceAdd.rule === 'EDITABLE' : configAdjustPieceAdd.rule === 'EDITABLE' && totalPieces.length < 15">
      <div
        v-if="isMaxAddKgs && accountIsNonForeign"
        class="flex flex-row justify-between text-12px py-1.5 px-3 font-semibold rounded-b-md border-b border-l border-r border-gray-lp-2100">
        <button 
          @click="
            showWarningHws ||
            isErrorHws ||
            validateTotalGrossWeight ||
            validateTotalVolumeWeight ||
            disabledWeight
              ? null
              : addKGs()
          "
          :class="
            `flex gap-3 ${
              showWarningHws ||
              isErrorHws ||
              validateTotalGrossWeight ||
              validateTotalVolumeWeight ||
              disabledWeight
                ? 'text-gray-lp-600 cursor-not-allowed'
                : 'text-red-lp-300 cursor-pointer'
            }`
          "
        >
          <Icons
            name="plus-circle"
            :class="
              `${
                showWarningHws ||
                isErrorHws ||
                validateTotalGrossWeight ||
                validateTotalVolumeWeight ||
                disabledWeight
                  ? 'text-gray-lp-600'
                  : 'text-red-lp-100'
              }`
            "
          />
          {{ $t("bookingV3.shipment.weightPieces.addItems") }}
        </button>
      </div>
    </div>
    <div v-else>
      <div v-if="isMaxAddKgs && accountIsNonForeign && !getRuleAdjustPiece"
        class="flex flex-row justify-between text-12px py-1.5 px-3 font-semibold rounded-b-md border-b border-l border-r border-gray-lp-2100">
        <div 
          @click="
            form.productName === 'INTERPACK' ||
            tempProductName === 'INTERPACK' ||
            showWarningHws ||
            isErrorHws ||
            validateTotalGrossWeight ||
            validateTotalVolumeWeight ||
            disabledWeight
              ? null
              : addKGs()
            " 
          :class="
            `flex gap-3 ${
              form.productName === 'INTERPACK' ||
              tempProductName === 'INTERPACK' ||
              showWarningHws ||
              isErrorHws ||
              validateTotalGrossWeight ||
              validateTotalVolumeWeight || 
              disabledWeight
                ? 'text-gray-lp-600 cursor-not-allowed'
                : 'text-red-lp-300 cursor-pointer'
            }`
          "
        >
          <Icons name="plus-circle" 
            :class="
              `${
                form.productName === 'INTERPACK' ||
                tempProductName === 'INTERPACK' ||
                showWarningHws ||
                isErrorHws ||
                validateTotalGrossWeight ||
                validateTotalVolumeWeight ||
                disabledWeight
                  ? 'text-gray-lp-600'
                  : 'text-red-lp-100'
              }`
            " />
          {{ $t("bookingV3.shipment.weightPieces.addItems") }}
        </div>
      </div>
    </div>

    <div
      v-if="errorChWeightMaxGapShipmentMp"
      class="text-red-lp-100 text-12px flex pl-1 gap-x-2 pt-2"
    >
      <img
        src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
        class="w-4.5 max-w-none"
        alt="exclamation tiangle red"
      />
      <span >
        Total berat melebihi batas maksimum. Cek & atur ulang berat.
      </span>
    </div>
  </section>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import { maxLengthWeight } from "../../../../create-booking-v2/components/modules";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { HeavyWeightSurchargeController } from "@/app/ui/controllers/HeavyWeightSurchargeController";
import { maxKg, volumeWeightForProduct, totalGrossWeightSikat, totalGrossWeightNonSikat, gapValidationCHWeightTokped } from "../../../../booking-utils";
import { parseZodError, validationCurrentIndex } from "../../../utils";
import { perItemSchema, totalGrossWeightSchema, totalVolumeWeightSchema } from "./validation";
import { SttAdjustmentRule } from "@/domain/entities/ShipmentBooking";
import { ConfigValidationForm } from "@/domain/entities/CreateBookingV3";
import { commaDecimalToDecimal } from "@/app/infrastructures/misc/Utils";
import { HeavyWeightSurchargeDetailMinimum } from '@/domain/entities/HeavyWeightSurcharge';
import { formatInputNoDecimal } from "@/app/infrastructures/misc/common-library/FormatInputNoDecimal";
import { CreateBookingV3Controller } from "@/app/ui/controllers/CreateBookingV3Controller";

class Props {
  tempPieces = prop<any>({
    default: []
  });
  pieces = prop<any>({
    required: true
  });
  form = prop<any>({
    required: true
  });
  showWarningHwsProp = prop<boolean>({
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
  hwsMinimumData = prop<HeavyWeightSurchargeDetailMinimum>({
    default: new HeavyWeightSurchargeDetailMinimum(),
    required: true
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
};

@Options({
  emits: ["update:pieces", "update,currentIndex"],
  watch: {
    currentIndex: {
      handler: function() {
        if (!this.totalPieces.length) {
          this.addKGs();
        }
      }
    },
    "form.productName"(productNameValue: string) {
      this.totalPieces.forEach((el: any, i: number) => {
        this.calculationVolumeWeight(i)
        this.setOnValidationHws(el.grossWeight, i);
      });
      if (productNameValue) {
        this.tempProductName = productNameValue;
      }
    },
    "form.commodity"() {
      this.totalPieces.forEach((el: any, i: number) => {
        this.calculationVolumeWeight(i)
        this.setOnValidationHws(el.grossWeight, i);
      });
    },
    totalPieces(val) {
      val.forEach((el: any, i: number) => {
        this.setCalculateVolumeWeight(i)
        this.setOnValidationHws(el.grossWeight, i);
      });
    }
  }
})

export default class WeightKoli extends Vue.with(Props) {
  isHoverDelete = false;
  tempIndexToRemove = -1;
  indexVolume = 0;
  isMaxLengthGrossWeight: any = null;
  get division() {
    return volumeWeightForProduct(this.form.productName);
  }
  error = {
    totalGrossWeight: "",
    totalVolumeWeight: ""
  }
  tempProductName = "";

  async mounted() {
    if (!this.totalPieces.length) {
      this.addKGs(true);
    }
    if (this.isEditForm) {
      this.totalPieces.forEach((el: any, i: number) => {
        this.setCalculateVolumeWeight(i)
        this.setOnValidationHws(el.grossWeight, i);
      });
    }

    this.totalChargeableWeightKeeped = this.totalChargeableWeight;
  }
  get getRuleGrossWeightDisabled() {
    return this.configGrossWeight.rule.includes(ConfigValidationForm.NON_EDITABLE) || this.disabledWeight;
  }
  
  get getRuleDimensionDisabled() {
    return this.configDimension.rule.includes(ConfigValidationForm.NON_EDITABLE) || this.disabledDimension
  }
  
  get getRuleAdjustPiece() {
    const isNoShow = this.configAdjustPiece.rule.includes(ConfigValidationForm.NON_SHOW)
    const isNonEditable = this.configAdjustPiece.rule.includes(ConfigValidationForm.NON_EDITABLE)
    return isNoShow || isNonEditable;
  }

  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
  }

  get totalPieces() {
    return this.pieces;
  }

  set totalPieces(value) {
    this.$emit("update:pieces", value);
  }

  formatFloat(value: string) {
    const regex = value
      .replace(/[^0-9.,]/, "")
      .replace(/\./g, ",")
      .replace(/,,/g, ",")
      .replace(/,\./g, ",")
      .replace(/,(\d+),/g, ",$1");

    this.isMaxLengthGrossWeight = maxLengthWeight(regex);
    return regex;
  }

  calculationVolumeWeight(index: number) {
    this.indexVolume = index;
    if (!this.totalPieces[index]) return
    const length = this.totalPieces[index].dimension?.length ?? 30;
    const width = this.totalPieces[index].dimension?.width ?? 20;
    const height = this.totalPieces[index].dimension?.height ?? 10;
    const dimension = length * width * height;

    const volume = volumeWeightForProduct(this.form.productName);
    this.totalPieces[index].volumeWeight = dimension / volume;

    const split = this.totalPieces[index].volumeWeight
      .toString()
      .replace(".", ",")
      .split(",");
    const front = split[0];
    const behind = split[1] ? "," + split[1].slice(0, 2) : "";
    this.totalPieces[index].convertVolumeWeight = front + behind;
    this.onValidateVolumeWeight(index);
  }

  setCalculateVolumeWeight(index: number) {
    const split = this.totalPieces[index].volumeWeight
      .toString()
      .replace(".", ",")
      .split(",");
    const front = split[0];
    const behind = split[1] ? "," + split[1].slice(0, 2) : "";
    this.totalPieces[index].convertVolumeWeight = front + behind;
  }

  get isMaxAddKgs() {
    return this.totalPieces.length < this.maxPieces;
  }

  removeKGs(index: number) {
    this.isHoverDelete = false;
    this.tempIndexToRemove = index;
    if (this.tempIndexToRemove > -1) {
      this.totalPieces.splice(this.tempIndexToRemove, 1);
      this.tempIndexToRemove = -1;
    }

    this.$emit('onSetErrorHws');
  }

  get defaultLength() {
    return this.isBookingShipment ? 10 : 30
  }

  get defaultWidth() {
    return this.isBookingShipment ? 10 : 20
  }

  get defaultHeight() {
    return this.isBookingShipment ? 10 : 10
  }

  async addKGs(firstLanding = false) {
    const weight = (this.defaultLength * this.defaultWidth * this.defaultHeight) / this.division;
    const splitVolumeWeight = weight
      .toString()
      .replace(".", ",")
      .split(",");
    const front = splitVolumeWeight[0];
    const behind = splitVolumeWeight[1]
      ? "," + splitVolumeWeight[1].slice(0, 2)
      : "";
    this.totalPieces.push({
      grossWeight: '0',
      dimension: {
        length: this.defaultLength,
        width: this.defaultWidth,
        height: this.defaultHeight
      },
      volumeWeight: weight,
      convertVolumeWeight: front + behind,
      errorHws: false,
      errorGrossWeight: "",
      errorVolumeWeight: ""
    });

    if (firstLanding) return;
    await this.$nextTick();
    (this.$refs[
      `inputGrossWeight${this.totalPieces.length - 1}`
    ] as any).$refs.inputForm.focus();
  }

  get showWarningHws() {
    return this.showWarningHwsProp;
  }

  set showWarningHws(value) {
    this.$emit("update:showWarningHwsProp", value);
  }

  get configHeavyWeightMinimum() {
    return this.hwsMinimumData;
  }

  async setOnValidationHws(value = "", index = 0) {
    await this.$nextTick();
    this.showWarningHws =
      this.configHeavyWeightMinimum?.minimumExist &&
      this.totalPieces.length < 2 &&
      Number(value?.replace(",", ".")) >=
        this.configHeavyWeightMinimum?.heavyWeightMinimum;
    this.totalPieces[index].errorHws =
      this.configHeavyWeightMinimum?.minimumExist &&
      this.totalPieces.length > 1 &&
      Number(value?.replace(",", ".")) >=
        this.configHeavyWeightMinimum?.heavyWeightMinimum;
  }

  get arrGrossWeight() {
    return this.totalPieces.map((key: any) => {
      return Number(key.grossWeight.toString().replace(/,/g, "."));
    });
  }

  get arrVolumeWeight() {
    return this.totalPieces.map((key: any) => {
      key.volumeWeight = Number(key.volumeWeight.toString().replace(/,/g, "."));
      return key.volumeWeight;
    });
  }

  get totalGrossWeight() {
    let indicator = 0;
    this.arrGrossWeight.map((key: any) => {
      indicator += key;
      return indicator;
    });
    const split = indicator
      .toString()
      .replace(".", ",")
      .split(",");
    const front = split[0];
    const behind = split[1] ? "," + split[1].slice(0, 2) : "";
    return front + behind;
  }

  get totalVolumeWeight() {
    let indicator = 0;
    this.arrVolumeWeight.map((key: any) => {
      indicator += key;
      return indicator;
    });
    const split = indicator
      .toString()
      .replace(".", ",")
      .split(",");
    const front = split[0];
    const behind = split[1] ? "," + split[1].slice(0, 2) : "";
    return front + behind;
  }

  get validateTotalGrossWeight(): boolean {
    const total = Number(this.totalGrossWeight.replace(",", "."));
    return total > maxKg;
  }

  get validateTotalVolumeWeight(): boolean {
    const total = Number(this.totalVolumeWeight.replace(",", "."));
    return total > maxKg;
  }

  get isGrossWeight() {
    const x = Number(this.totalGrossWeight.replace(",", "."));
    const y = Number(this.totalVolumeWeight.replace(",", "."));
    return x > y;
  }

  async onChangeGrossWeight(index: number) {
    await this.$nextTick();
    this.onValidateGrossWeight(index);
    this.onValidateGrossWeightEdit(index);
    this.$emit('onUpdateEmbargoStatusFail');
    this.$emit('updateGrossWeight', index);
  }

  onChangeVolumeWeight() {
    this.$emit('onUpdateEmbargoStatusFail')
  }

  get isPosAccount() {
    return AccountController.accountData.isPosAccount;
  }

  validationErrorAdjustWeight(index: number) {
    return (Number(this.totalPieces[index].grossWeight.replace(",", ".")) < this.tempPieces[index]?.grossWeight) && !this.disabledWeight && this.isPosAccount
  }

  onValidateGrossWeightEdit(index: number) {
    if (!this.tempPieces.length) return
    if (!this.totalPieces[index].errorGrossWeight && this.validationErrorAdjustWeight(index)) {
      this.totalPieces[index].errorGrossWeight = this.$t("bookingV3.shipment.weightPieces.error.prohibitedChangeWeight");
    }
  }

  onValidateGrossWeight(index: number) {
    const result = perItemSchema.safeParse({
      grossWeight: this.totalPieces[index].grossWeight,
      volumeWeight: this.totalPieces[index].volumeWeight,
    });

    this.totalPieces[index].errorGrossWeight = result.success
      ? ""
      : this.$t(result.error.format().grossWeight?._errors?.[0] || "");
  }

  onValidateVolumeWeight(index: number) {
    const result = perItemSchema.safeParse({
      grossWeight: this.totalPieces[index].grossWeight,
      volumeWeight: this.totalPieces[index].volumeWeight,
    });

    this.totalPieces[index].errorVolumeWeight = result.success
      ? ""
      : this.$t(result.error.format().volumeWeight?._errors?.[0] || "");
  }

  get errorIndex() {
    return this.currentIndex;
  }

  set errorIndex(value) {
    this.$emit("update:currentIndex", value);
  }

  get errorGrossWeight() {
    if (validationCurrentIndex(this.pieceIndex, this.errorIndex)) {
      return this.onValidateGrossWeight(this.pieceIndex);
    }
    return this.error.totalGrossWeight;
  }

  toggleTooltip(event: any) {
    const refs: any = this.$refs;
    refs["opTooltip"].toggle(event);
  }

  get isErrorHws() {
    return this.totalPieces.map((key: any) => key.errorHws).includes(true);
  }

  isAlreadyErrorMaxWeight(key: any){
    return ((key.errorVolumeWeight.includes('400 kg/STT') && !key.errorGrossWeight.includes('400 kg/STT')) || (!key.errorVolumeWeight.includes('400 kg/STT') && !key.errorGrossWeight.includes('400 kg/STT')));
  }

  formatDimension(value: string) {
    return formatInputNoDecimal(value);
  }

  get isShowButtonDelete() {
    if (!this.isEditForm) return this.totalPieces.length > 1;
    return this.listKgDefault.length < this.pieces.length;
  }

  enableEditSizeBasedOnWeight(grossWeight: string) {
    const weight = Number(grossWeight.replace(",", "."));
    const eligibleWeight = 10; // kgs
    return !this.eligibleEditSize || weight >= eligibleWeight;
  }

  // error ch weight max gap shipment MP (tokopedia)
  totalChargeableWeightKeeped = 0;
  get errorChWeightMaxGapShipmentMp(): boolean {
    const isError =
      this.validationPrefix(["T1", "TKLP", "TKP", "TSLP"]) &&
      gapValidationCHWeightTokped(
        this.totalChargeableWeightKeeped,
        this.totalChargeableWeight
      );
    CreateBookingV3Controller.setErrorChWeightMaxGapShipmentMp(isError);
    return isError;
  }
  validationPrefix(prefix: string[]): boolean {
    return prefix.some((e) => this.form.shipmentId.startsWith(e));
  }
}
</script>

<style scoped>
::v-deep(.custom-list) {
  list-style: disc;
  padding-left: 20px;
}
</style>
