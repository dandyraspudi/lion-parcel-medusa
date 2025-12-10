<template>
  <div class="border border-gray-lp-1400 w-full" style="border-radius: 20px;">
    <div>
      <div
        class="flex items-center w-full ml-auto justify-between gap-x-6 pr-4 font-montserrat px-5 py-2.5 bg-white"
        style="border-top-left-radius: 20px;border-top-right-radius: 20px;"
      >
        <h2 class="text-gray-lp-300 font-semibold text-base">
          Ringkasan berat (Timbang ulang)
        </h2>
        <div class="text-gray-lp-300 text-xl font-semibold">
          <span class="font-bold">{{ totalStt }}</span> STT ({{ totalPieces }} koli)
        </div>
      </div>
      <!--  -->
      <div
        class="w-full flex items-stretch text-gray-lp-300 metric-container bg-gray-lp-1000 px-5 py-2.5"
      >
        <div class="flex flex-row w-1/3">
          <div class="flex flex-col gap-1 pr-8 flex-1">
            <span class="text-sm tracking-wide"
              >Berat kotor (Timbang ulang)</span
            >
            <span class="text-xl font-semibold text-black-lp-100">
              {{ `${convertDecimal(totalGrossWeights)} kg` }}
            </span>
          </div>
        </div>
        <div class="flex flex-row w-1/3">
          <div
            class="flex flex-col gap-1 px-8 flex-1 border-l border-gray-lp-1400"
          >
            <span class="text-sm tracking-wide"
              >Berat volume (Timbang ulang)</span
            >
            <span class="text-xl font-semibold text-black-lp-100">
              {{ `${convertDecimal(totalVolumeWeights)} kg` }}
            </span>
          </div>
        </div>
        <div
          class="flex flex-col gap-1 px-8 flex-1 border-l border-gray-lp-1400"
        >
          <span class="text-sm tracking-wide"
            >Chargeable weight (Timbang ulang)</span
          >
          <span
            class="text-xl font-semibold "
            :class="[
              { 'text-black-lp-100': isSummaryOnly },
              { 'text-blue-lp-700': !isSummaryOnly }
            ]"
          >
            {{ `${convertDecimal(chargeableWeight)} kg` }}
          </span>
        </div>
      </div>
      <div
        class="w-full flex items-stretch text-gray-lp-300 metric-container  px-5 py-2.5 bg-white"
        style="border-bottom-left-radius: 1.25rem; border-bottom-right-radius: 1.25rem;"
      >
        <div class="flex flex-row w-2/3 gap-6">
          <div class="w-1/5">
            <DataWrapper v-if="!isSummaryOnly" :label="$t('Total berat kargo')">
              <lp-input
                v-model="form.actualTotalCargoGrossWeight"
                suffix="Kg"
                @change="onChangeTotalCargoGrossWeight"
                :format="formatFloat"
                @blur="(e) => formatValue(e, 'grossWeight')"
              />
            </DataWrapper>
            <div v-else class="flex flex-col gap-1">
              <span class="text-sm tracking-wide">Berat kotor kargo</span>
              <span class="text-xl font-semibold text-black-lp-100">
                {{ `${convertDecimal(form.actualTotalCargoGrossWeight)} kg` }}
              </span>
            </div>
          </div>
          <div class="w-1/6">
            <DataWrapper v-if="!isSummaryOnly" :label="$t('Koli kargo')">
              <lp-input
                @change="onChangeTotalPieces"
                :isErrorIconInput="false"
                v-model="form.actualTotalSTTPieces"
                :format="formatNoDecimal"
              />
            </DataWrapper>
            <div v-else class="flex flex-col gap-1">
              <span class="text-sm tracking-wide">Koli kargo</span>
              <span class="text-xl font-semibold text-black-lp-100">
                {{ form.actualTotalSTTPieces }}
              </span>
            </div>
          </div>
          <div class="w-1/4">
            <DataWrapper
              v-if="!isSummaryOnly"
              :label="$t('Dimensi kargo')"
              suffix="P x L x T"
            >
              <div class="flex flex-col gap-2">
                <InputDimension
                  class="my-1.5"
                  @change="onChangeDimension"
                  v-model:length="form.actualDimension.length"
                  v-model:width="form.actualDimension.width"
                  v-model:height="form.actualDimension.height"
                  @input="calculationVolumeWeight"
                  :withIcon="false"
                  :format="formatDimension"
                />
                <div
                  v-if="!isDimensionChanged"
                  class="flex flex-row items-center text-blue-lp-700 text-xs gap-1"
                >
                  <img src="@/app/ui/assets/svg/ics_f_warning_triangles.svg" />
                  <div>Edit jika dimensi berubah</div>
                </div>
              </div>
            </DataWrapper>
            <div v-else class="flex flex-col gap-1">
              <span class="text-sm tracking-wide">Dimensi kargo</span>
              <span class="text-xl font-semibold text-black-lp-100">
                {{
                  `${convertDecimal(
                    form.actualDimension.length
                  )} x ${convertDecimal(
                    form.actualDimension.width
                  )} x ${convertDecimal(form.actualDimension.height)} cm`
                }}
              </span>
            </div>
          </div>
          <div class="flex flex-col gap-1 px-8 flex-1 ">
            <span class="text-sm tracking-wide">Berat volume kargo</span>
            <span class="text-xl font-semibold text-black-lp-100">
              {{ `${Math.round(form.actualTotalCargoVolumeWeight)} kg` }}
            </span>
          </div>
        </div>
        <div
          class="flex flex-col gap-1 px-8 flex-1 border-l border-gray-lp-1400"
        >
          <span class="text-sm tracking-wide">Chargeable weight kargo</span>
          <span
            class="text-xl font-semibold"
            :class="[
              { 'text-red-lp-2000': isWeightDiscrepancy && !isSummaryOnly },
              { 'text-blue-lp-700': !isWeightDiscrepancy && !isSummaryOnly },
              { 'text-black-lp-100': isSummaryOnly }
            ]"
          >
            {{ `${convertDecimal(actualChargeableWeight)} kg` }}
          </span>
          <div
            v-if="isWeightDiscrepancy"
            class="text-red-lp-2000 text-12px flex items-center gap-x-1 mt-1"
          >
            <img
              src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
              class="w-3.5 max-w-none"
              alt="exclamation triangle red"
            />
            Berat kargo melebihi berat timbang ulang
          </div>
        </div>
      </div>

    </div>
  </div>
</template>
<script lang="ts">
import { formatInputNoDecimal } from "@/app/infrastructures/misc/common-library/FormatInputNoDecimal";
import {
  checkValueOnBlurInput,
  convertDecimalWithComma,
  formatInputDecimalOnly2Digits,
  storeDatatoSessionStorage
} from "@/app/infrastructures/misc/Utils";
import { CargoController } from "@/app/ui/controllers/CargoController";
import { CargoDetailStt, DimensionData } from "@/domain/entities/Cargo";
import Accordion from "primevue/accordion";
import AccordionTab from "primevue/accordiontab";
import { Options, prop, Vue } from "vue-class-component";
import { getConfigDimensionDivider } from "../../modules/cargo-module";

class Props {
  actualChargeableWeight = prop<number>({
    type: Number,
    default: 0,
    required: true
  });
  isDimensionChanged = prop<boolean>({
    type: Boolean,
    default: false,
    required: true
  });
  isValidationAdjustWeightProofPhotoEnable = prop<boolean>({
    type: Boolean,
    default: false,
    required: true
  });
  isSummaryOnly = prop<boolean>({
    type: Boolean,
    default: false,
    required: false
  });
  isEdit = prop<boolean>({
    type: Boolean,
    default: false
  });
  isErrorEditWeight = prop<boolean>({
    type: Boolean,
    default: false,
    required: false
  });
}

@Options({
  components: {
    Accordion,
    AccordionTab
  }
})
export default class WeightSummaryTimbangUlang extends Vue.with(Props) {
  buttonText = "Tutup";

  get form() {
    return CargoController.form;
  }

  get detailData() {
    return CargoController.cargoDetailData;
  }

  get sttResult(): CargoDetailStt[] {
    return CargoController.sttResultFinal;
  }

  get totalStt() {
    return this.sttResult.reduce((prev, curr: any) => {
      if (curr?.sttDetails) return prev + curr.sttDetails.length
      return prev + 1
    }, 0)
  }

  get totalSttPieces() {
    return CargoController.totalSttPieces;
  }

  get cargoInputForm() {
    return CargoController.cargoInputForm;
  }

  set actualTotalSTTPieces(value: number) {
    this.form.actualTotalSTTPieces = value;
  }

  get totalNewCalculationGrossWeights() {
    return CargoController.totalNewCalculationGrossWeights;
  }

  get totalNewCalculationVolumeWeights() {
    return CargoController.totalNewCalculationVolumeWeights;
  }

  get chargeableWeight() {
    return Math.max(
      1,
      this.parseNumber(String(this.totalNewCalculationGrossWeights)),
      this.parseNumber(String(this.totalNewCalculationVolumeWeights))
    );
  }

  get totalPieces() {
    return CargoController.totalSttPieces;
  }

  get totalGrossWeights() {
    return CargoController.totalNewCalculationGrossWeights.toString() || "";
  }

  get totalVolumeWeights() {
    return CargoController.totalNewCalculationVolumeWeights.toString() || "";
  }

  get isWeightDiscrepancy() {
    if (this.isEdit) return this.isErrorEditWeight;
    return !!(
      this.isValidationAdjustWeightProofPhotoEnable &&
      this.actualChargeableWeight >= this.chargeableWeight + 1
    );
  }

  parseNumber(value: string) {
    if (typeof value === "number") return value;
    return Number(value.replace(",", "."));
  }

  convertDecimal(value: string | number) {
    if (typeof value === "string")
      return convertDecimalWithComma(Number(value.replace(",", ".")), 2);
    return convertDecimalWithComma(Number(value), 2);
  }

  numberOnly(value: string) {
    return value
      .replace(/[^0-9,.]+/, "")
      .replace(/\.+/g, ",")
      .replace(/,(.+),/g, ",$1");
  }

  formatNoDecimal(value: string) {
    const valueNumberOnly = this.numberOnly(value);
    return formatInputNoDecimal(valueNumberOnly);
  }

  formatFloat(value: string) {
    return formatInputDecimalOnly2Digits(value);
  }

  formatDimension(value: string) {
    return formatInputNoDecimal(value);
  }

  async onChangeTotalCargoGrossWeight(value: any) {
    CargoController.setOnChangeTotalActualGrossWeight(value);
    CargoController.setOnChangeTotalCargoVolumeWeight(
      Math.max(1, Math.round(this.parseNumber(value)))
    );
    await this.$nextTick();
    CargoController.setDimension({
      totalVolumeWeights: this.parseNumber(value),
      totalSttPieces: CargoController.form.actualTotalSTTPieces
    });
    this.$emit("update:isEditFirstLanding", false);
  }

  formatValue(value: string, type: string) {
    if (checkValueOnBlurInput(value) === "withoutComma") {
      const newValue = Number(value)
        .toFixed(2)
        .replace(".", ",");
      if (type === "grossWeight") {
        CargoController.CargoInputData.totalActualCargoGrossWeight = newValue;
        this.form.actualTotalCargoGrossWeight = newValue;
        this.cargoInputForm.totalActualCargoGrossWeight = newValue;
      } else {
        this.form.actualTotalCargoVolumeWeight = newValue;
        this.cargoInputForm.totalActualCargoVolumeWeight = newValue;
      }
      storeDatatoSessionStorage("cargo-input-data", this.cargoInputForm);
    } else if (checkValueOnBlurInput(value) === "oneValueAfterComma") {
      if (type === "grossWeight") {
        CargoController.CargoInputData.totalActualCargoGrossWeight =
          value + "0";
        this.form.actualTotalCargoGrossWeight = value + "0";
        this.cargoInputForm.totalActualCargoGrossWeight = value + "0";
      } else {
        this.form.actualTotalCargoVolumeWeight = value + "0";
        this.cargoInputForm.totalActualCargoVolumeWeight = value + "0";
      }
      storeDatatoSessionStorage("cargo-input-data", this.cargoInputForm);
    } else if (checkValueOnBlurInput(value) === "minimumValue") {
      const newValue = Math.max(0.10, this.parseNumber(value)).toFixed(2).replace(".", ",");
      const newValueMinimum = newValue.split(",")[0];
      if (type === "grossWeight") {
        CargoController.CargoInputData.totalActualCargoGrossWeight = newValue
        this.form.actualTotalCargoGrossWeight = newValue;
        this.cargoInputForm.totalActualCargoGrossWeight = newValue
      } else {
        this.form.actualTotalCargoVolumeWeight = newValueMinimum + ",10";
        this.cargoInputForm.totalActualCargoVolumeWeight =
          newValueMinimum + ",10";
      }
      storeDatatoSessionStorage("cargo-input-data", this.cargoInputForm);
    }
  }

  async onChangeTotalPieces(value: number) {
    CargoController.setOnChangeTotalColi(value);
    this.actualTotalSTTPieces = value;
    this.form.actualTotalSTTPieces = value;
    if (!value) return;
    await this.$nextTick();
    const divider = getConfigDimensionDivider(this.form.cargoType);
    const { length, width } = this.form.actualDimension;
    this.form.actualDimension.height = Math.max(
      1,
      Number(
        Math.floor(
          (this.parseNumber(this.form.actualTotalCargoVolumeWeight as string) *
            divider) /
            (length * width * Math.max(value, 1))
        )
      )
    );
  }

  async onChangeDimension(value: DimensionData) {
    CargoController.setIsChangeVolumeActual(false);
    CargoController.setOnChangeDimension(value);
    await this.$nextTick();
    this.$emit("update:isDimensionChanged", true);
    this.$emit("update:isEditFirstLanding", false);
    CargoController.setIsDimensionChanged(true);
    const divider = getConfigDimensionDivider(this.form.cargoType);
    CargoController.setOnChangeTotalCargoVolumeWeight(
      Math.round(
        (value.length *
          value.width *
          value.height *
          this.form.actualTotalSTTPieces) /
          divider
      )
    );
  }

  calculationVolumeWeight() {
    CargoController.calculationVolumeWeight(this.form.actualTotalSTTPieces);
  }
}
</script>
<style>
#accordion-weight-summary-timbang-ulang .p-accordion-content {
  padding: 0;
}
#accordion-weight-summary-timbang-ulang .p-accordion-header-link {
  padding: 10px;
  display: flex;
  flex-direction: row-reverse;
  border-top-left-radius: 1.25rem; /* rounded-t-xl */
  border-top-right-radius: 1.25rem; /* rounded-t-xl */
  background: #ffffff;
  outline: none;
}

/* When expanded */
#accordion-weight-summary-timbang-ulang
  .p-accordion-header-link[aria-expanded="true"] {
  border-bottom-left-radius: 0; /* rounded-b-none */
  border-bottom-right-radius: 0;
  transition: all 0.3s ease-in-out;
}

/* When collapsed */
#accordion-weight-summary-timbang-ulang
  .p-accordion-header-link[aria-expanded="false"] {
  border-bottom-left-radius: 1.25rem; /* rounded-b-xl */
  border-bottom-right-radius: 1.25rem;
  transition: all 0.3s ease-in-out;
}

/* Remove outline on focus/active */
#accordion-weight-summary-timbang-ulang .p-accordion-header-link:focus,
#accordion-weight-summary-timbang-ulang .p-accordion-header-link:active {
  outline: none;
  box-shadow: none; /* PrimeVue adds box-shadow for focus */
}

#accordion-weight-summary-timbang-ulang .p-accordion-content {
  border-bottom-left-radius: 1.25rem; /* rounded-b-xl */
  border-bottom-right-radius: 1.25rem;
}

#accordion-weight-summary-timbang-ulang .pi-chevron-down:before,
#accordion-weight-summary-timbang-ulang .pi-chevron-right:before {
  color: var(--red-lp-100, #ed1c24);
}

#accordion-weight-summary-timbang-ulang .pi-chevron-right {
  transition: transform 0.2s ease-in-out;
  transform: rotate(90deg);
}

#accordion-weight-summary-timbang-ulang .pi-chevron-down {
  transition: transform 0.2s ease-in-out;
  transform: rotate(-180deg);
}

@media (max-width: 640px) {
  #accordion-weight-summary-timbang-ulang .metric-container {
    flex-direction: column;
    gap: 12px;
  }
  #accordion-weight-summary-timbang-ulang .metric-container > div {
    border-left: 0 !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
  }
  #accordion-weight-summary-timbang-ulang .metric-container > div + div {
    padding-top: 12px;
    border-top: 1px solid var(--gray-lp-1400, #e5e7eb);
  }
}
</style>
