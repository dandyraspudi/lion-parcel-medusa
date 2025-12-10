<template>
  <Dialog
    :model-value="modelValue"
    @update:model-value="onClose"
    persistent
    title="Dimensi & berat"
    customBody="py-3"
    class="text-black-lp-300"
  >
    <div
      style="width: 55rem; max-width: 80vw; max-height: 80vh"
      class="flex flex-col gap-y-4"
    >
      <div class="w-full px-4 flex flex-col">
        <div
          class="grid grid-cols-3 gap-4 px-2 py-2 border border-gray-lp-1400 rounded-md"
        >
          <DataWrapper
            :fontSize="16"
            :label="$t('Total koli aktual')"
            class="min-w-1/6 font-semibold"
            :value="recalculateSummary.totalPieces"
          />
          <DataWrapper
            :fontSize="16"
            :label="$t('Total berat kotor aktual')"
            class="min-w-1/6 font-semibold"
            :value="`${formatFloat(recalculateSummary.actualGrossWeight)} kg`"
          />
          <DataWrapper
            :fontSize="16"
            :label="$t('Total berat volume aktual')"
            class="min-w-1/6 font-semibold"
            :value="`${formatFloat(recalculateSummary.actualVolumeWeight)} kg`"
          />
        </div>

        <template v-if="allErrorsSummary?.length">
          <div
            v-for="error in allErrorsSummary"
            :key="error"
            class="text-red-lp-100 text-12px xxl:text-14px flex items-center gap-x-2 mt-1.5"
          >
            <img
              src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
              class="w-4.5 max-w-none"
              alt="exclamation tiangle red"
            />
            {{ error }}
          </div>
        </template>
      </div>

      <div class="px-4">
        <div
          class="flex items-center py-2 px-4 rounded-lg gap-x-3 bg-blue-lp-100 w-max"
        >
          <img
            src="@/app/ui/assets/svg/info-square.svg"
            class="w-4"
            alt="info-square"
          />

          <p class="text-white whitespace-normal text-12px">
            Total berat volume
            <span class="font-semibold">
              kargo pesawat
            </span>
            akan dibagi {{ formatMoney(dimensionDivider) }} dari dimensi.
          </p>
        </div>
      </div>

      <div
        class="border border-gray-lp-200 rounded-lg overflow-y-auto popup-dimension flex-grow relative ml-4 mr-4"
      >
        <table class="w-full">
          <thead
            class="sticky top-0 z-10 bg-white border-b border-gray-lp-200 shadow-sm"
          >
            <tr>
              <th class="text-left font-semibold text-black-lp-300 p-3 whitespace-nowrap">
                No. STT/bag
              </th>
              <th class="text-left font-semibold text-black-lp-300 p-3 whitespace-nowrap">
                Berat kotor
              </th>
              <th class="text-left font-semibold text-black-lp-300 p-3 whitespace-nowrap">
                Dimensi/paket (P x L x T)
              </th>
              <th class="text-left font-semibold text-black-lp-300 p-3 pr-12 whitespace-nowrap">
                Berat volume
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(item, index) in dimensionPerKoliList"
              :key="index"
              class="border-t border-gray-lp-200"
            >
              <td class="text-left px-4 py-1 text-12px whitespace-nowrap">
                {{ item.sttOrBag }}
              </td>
              <td class="text-left px-4 py-1 text-12px">
                <lp-input
                  :id="`input_gross_weight_piece_${index}`"
                  :model-value="formatNumberToString(item.sttPieceGrossWeight)"
                  suffix="kg"
                  :format="formatNumberToString"
                  @change="onInputGrossWeight($event, index)"
                />
              </td>
              <td class="text-left px-4 py-1 text-12px">
                <InputDimension
                  :id="`input_dimension_piece_${index}`"
                  :is-number="false"
                  class="my-1.5"
                  :length="formatNumberNoDecimalToString(item.sttPieceLength)"
                  :width="formatNumberNoDecimalToString(item.sttPieceWidth)"
                  :height="formatNumberNoDecimalToString(item.sttPieceHeight)"
                  :format="formatNumberNoDecimalToString"
                  @change="onInputDimension($event, index)"
                />
              </td>
              <td class="text-left px-4 py-1 text-12px">
                {{ formatNumberToString(item.sttPieceVolumeWeight) }}
                kg
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div
        class="flex justify-end w-full sticky bottom-0 z-10 bg-white pt-4 px-4"
        style="box-shadow: 0px -1px 4px 0px #1A142126;"
      >
        <LpButton
          color="red-lp-100"
          textColor="white"
          title="Simpan"
          @click="onSave"
          :disabled="disabled"
        />
      </div>
    </div>
  </Dialog>
</template>

<script lang="ts">
import convertMinimumRounding from "@/app/infrastructures/misc/common-library/ConvertMinimumRounding";
import { formatInputNoDecimal } from "@/app/infrastructures/misc/common-library/FormatInputNoDecimal";
import {
  commaDecimalToDecimal,
  formatValueNumber,
  convertDecimalAfterComma,
  numberOnly
} from "@/app/infrastructures/misc/Utils";
import { CargoController } from "@/app/ui/controllers/CargoController";
import { DimensionPerKoliData } from "@/domain/entities/Cargo";
import { DimensionPerKoliDetail } from "@/domain/entities/Cargo";
import { FlagsPermissionCargo } from "@/feature-flags/flags-permission-cargo";
import { cloneDeep } from "lodash";
import { prop, Vue } from "vue-class-component";
import { getConfigDimensionDivider } from "../../modules/cargo-module";

class Props {
  modelValue = prop<boolean>({ default: false, type: Boolean });
  isEdit = prop<boolean>({ default: false, type: Boolean });
}

export default class PopupDimensionPerKoli extends Vue.with(Props) {
  updated() {
    if (this.modelValue) {
      if (this.isEdit) {
        this.dimensionPerKoliList = cloneDeep(
          CargoController.dimensionPerKoliDataEdit.dimensionPieces
        );
      } else {
        this.dimensionPerKoliList = cloneDeep(
          CargoController.dimensionPerKoliData.dimensionPieces
        );
      }
      this.calculateTotalPieces();
    }
  }

  // current summary
  totalPieces = 0;
  calculateTotalPieces() {
    this.totalPieces = this.dimensionPerKoliList.length;
  }
  get errorTotalPieces() {
    if (Number(this.totalPieces) > 15) {
      return "Total koli melebihi batas maksimum 15 koli.";
    }
    return "";
  }
  get errorGrossWeight() {
    if (this.recalculateSummary.actualGrossWeight > 400)
      return "Total berat melebihi batas maksimum 400 kg.";
    return "";
  }
  get errorVolumeWeight() {
    if (this.recalculateSummary.actualVolumeWeight > 400)
      return "Total berat volume melebihi batas maksimum 400 kg.";
    return "";
  }
  get allErrorsSummary(): string[] {
    return [
      this.errorTotalPieces,
      this.errorGrossWeight,
      this.errorVolumeWeight
    ].filter((e: string) => e);
  }

  // list koli
  currentDimensionPerKoliList = new DimensionPerKoliData();
  dimensionPerKoliList: DimensionPerKoliDetail[] = [];
  get recalculateSummary(): DimensionPerKoliData {
    return new DimensionPerKoliData({
      totalPieces: this.dimensionPerKoliList.length,
      actualGrossWeight: this.dimensionPerKoliList.reduce(
        (total, item) =>
          commaDecimalToDecimal(
            convertDecimalAfterComma(
              total +
                (item.sttPieceGrossWeight
                  ? commaDecimalToDecimal(item.sttPieceGrossWeight)
                  : 0),
              2
            )
          ),
        0
      ),
      actualVolumeWeight: this.dimensionPerKoliList.reduce(
        (total, item) =>
          commaDecimalToDecimal(
            convertDecimalAfterComma(
              total +
                (item.sttPieceVolumeWeight
                  ? commaDecimalToDecimal(item.sttPieceVolumeWeight)
                  : 0),
              2
            )
          ),
        0
      )
    });
  }
  onInputGrossWeight(value: any, index: number) {
    const newValue: any = this.formatNumberToString(value);
    this.dimensionPerKoliList[index].sttPieceGrossWeight = newValue;
  }
  onInputDimension({ length, width, height }: any, index: number) {
    const formatLength: any =
      length !== "" ? commaDecimalToDecimal(length) : "";
    const formatWidth: any = width !== "" ? commaDecimalToDecimal(width) : "";
    const formatHeight: any =
      height !== "" ? commaDecimalToDecimal(height) : "";

    this.dimensionPerKoliList[index].sttPieceLength = formatLength;
    this.dimensionPerKoliList[index].sttPieceWidth = formatWidth;
    this.dimensionPerKoliList[index].sttPieceHeight = formatHeight;

    const total = this.calculateVolumeWeight({
      length: formatLength,
      width: formatWidth,
      height: formatHeight
    });

    this.dimensionPerKoliList[index].sttPieceVolumeWeight = total;
  }
  calculateVolumeWeight({ length, width, height }: any) {
    return convertMinimumRounding(
      commaDecimalToDecimal(
          (length * width * height) / this.dimensionDivider
      ), 1
    );
  }
  get dimensionDivider(): number {
    return Number(getConfigDimensionDivider("plane"));
  }

  // validation
  get disabled(): boolean {
    const findEmpty: boolean = this.dimensionPerKoliList.some(
      (e: DimensionPerKoliDetail) =>
        !(commaDecimalToDecimal(e.sttPieceGrossWeight) >= 0.1) ||
        !e.sttPieceLength ||
        !e.sttPieceWidth ||
        !e.sttPieceHeight
    );

    const { totalPieces } = this.recalculateSummary;

    const errorWithoutPieces = !!this.allErrorsSummary.filter(
      (e: string) => !e.includes("koli")
    ).length;

    return !totalPieces || errorWithoutPieces || findEmpty;
  }

  // utils
  formatFloat(value: number) {
    return formatValueNumber(value);
  }
  formatNumberToString(value: string | number) {
    const strValue = String(value).trim();

    if (strValue === "") {
      return "";
    }

    const normalized = commaDecimalToDecimal(strValue)
    if (normalized < 0.1 && strValue.replace(".", ",").includes(",0")) {
      return "0,1";
    }

    const formatted = String(strValue)
      .replace(/[^0-9,.]+/g, "")
      .replace(/\.+/g, ",")
      .replace(/^([^,]*)(,?)([^,]*)?.*$/, (match: any, intPart: any, comma: any, decimalPart: any) => {
        let result = intPart;
        if (comma) {
          result += ",";
          if (decimalPart) {
            result += decimalPart.slice(0, 2);   // Keep only 2 digits after comma
          }
        }
        return result;
      });

    return formatted === "" ? "0.1" : formatted === "," ? "0" : formatted;
  }
  formatNumberNoDecimalToString(value: string | number) {
    const strValue = String(value).trim();
    const normalized = commaDecimalToDecimal(strValue)
    if (normalized < 1) {
      return "1";
    }

    if (strValue === "") {
      return "";
    }

    const _numberOnly = numberOnly(strValue)
    const noDecimal = formatInputNoDecimal(String(_numberOnly));

    return noDecimal === "" ? "1" : noDecimal;
  }

  formatValueToNumber(value: string): number {
    return value ? Number(commaDecimalToDecimal(value)) : 0;
  }
  formatMoney(value: number): string {
    return value.toLocaleString("id-ID");
  }

  onClose() {
    this.$emit("update:modelValue", false);
  }
  onSave() {
    CargoController.setIsDimensionSaved(true);
    CargoController.setIsSttUpdated(false);

    if (this.isEdit) {
      CargoController.setDimensionPerKoliDataEdit(
        new DimensionPerKoliData({
          totalPieces: this.totalPieces,
          dimensionPieces: this.dimensionPerKoliList.map(
            (item: DimensionPerKoliDetail) =>
              new DimensionPerKoliDetail({
                ...item,
                sttPieceGrossWeight: Number(
                  item.sttPieceGrossWeight
                    ? commaDecimalToDecimal(item.sttPieceGrossWeight)
                    : 0
                ),
                sttPieceVolumeWeight: Number(item.sttPieceVolumeWeight),
                sttPieceLength: Number(item.sttPieceLength),
                sttPieceWidth: Number(item.sttPieceWidth),
                sttPieceHeight: Number(item.sttPieceHeight)
              })
          )
        })
      );
    } else {
      CargoController.setDimensionPerKoliData(
        new DimensionPerKoliData({
          dimensionPieces: this.dimensionPerKoliList.map(
            (item: DimensionPerKoliDetail) =>
              new DimensionPerKoliDetail({
                ...item,
                sttPieceGrossWeight: Number(
                  item.sttPieceGrossWeight
                    ? commaDecimalToDecimal(item.sttPieceGrossWeight)
                    : 0
                ),
                sttPieceVolumeWeight: Number(item.sttPieceVolumeWeight),
                sttPieceLength: Number(item.sttPieceLength),
                sttPieceWidth: Number(item.sttPieceWidth),
                sttPieceHeight: Number(item.sttPieceHeight)
              })
          )
        })
      );
    }
    this.$emit("update:modelValue", false);
  }
}
</script>
