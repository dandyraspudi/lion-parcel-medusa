<template>
  <div
    class="flex items-center justify-between gap-8 px-6 py-3 border border-gray-lp-1400 rounded-md"
  >
    <div class="flex items-center gap-x-4 w-3/4">
      <DataWrapper
        :fontSize="14"
        :label="$t('Total koli aktual')"
        class="w-1/3"
        :value="summary.totalPieces"
      />
      <DataWrapper
        :fontSize="14"
        :label="$t('Total berat kotor aktual')"
        class="w-1/3"
        :value="`${formatNumberToString(summary.actualGrossWeight)} kg`"
      />
      <DataWrapper
        :fontSize="14"
        :label="$t('Total berat volume aktual')"
        class="w-1/3"
        :value="`${formatNumberToString(summary.actualVolumeWeight)} kg`"
      />
    </div>

    <div
      v-if="errorSummary"
      class="text-red-lp-100 text-14px flex items-center gap-x-1.5 p-2.5 bg-red-lp-1300 whitespace-nowrap rounded-md"
    >
      <Icons name="warning-circle" class="w-6" />

      {{ errorSummary }}
    </div>
    <div
      v-else-if="isSttUpdated"
      class="text-yellow-lp-500 text-14px flex items-center gap-x-1.5 p-2.5 bg-yellow-lp-400 whitespace-nowrap rounded-md"
    >
      <Icons name="warning-circle" class="w-6" />

      Terjadi perubahan data
    </div>

    <lp-button
      id="button_change_dimension_create_booking_cargo"
      title="Ubah"
      outline
      textColor="red-lp-100"
      iconLeft="icon-edit-dash"
      @click="onEdit"
    />
  </div>

  <PopupDimensionPerKoli :isEdit="isEdit" v-model="editDimensionPerKoli" />
</template>

<script lang="ts">
import {
  commaDecimalToDecimal,
  formatValueNumber
} from "@/app/infrastructures/misc/Utils";
import { DimensionPerKoliData } from "@/domain/entities/Cargo";
import { Options, prop, Vue } from "vue-class-component";
import PopupDimensionPerKoli from "@/app/ui/views/cargo/booking-cargo/components/popup-dimension-per-koli.vue";
import { CargoController } from "@/app/ui/controllers/CargoController";

class Props {
  isEdit = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  components: {
    PopupDimensionPerKoli
  }
})
export default class DimensionPerKoliComponent extends Vue.with(Props) {
  formatNumberToString(value: number) {
    return formatValueNumber(value);
  }

  editDimensionPerKoli = false;

  get summary(): DimensionPerKoliData {
    if (this.isEdit) {
      return CargoController.dimensionPerKoliDataEdit;
    } else {
      return CargoController.dimensionPerKoliData;
    }
  }

  onEdit() {
    this.editDimensionPerKoli = true;
  }

  get isSttUpdated(): boolean {
    return CargoController.isSttUpdated;
  }

  get errorSummary(): string {
    if (this.summary.totalPieces > 15) {
      CargoController.setErrorMaxPieces(true);
      return "Total koli melebihi batas";
    }

    if (
      this.summary.actualGrossWeight > 400 ||
      this.summary.actualVolumeWeight > 400
    ) {
      CargoController.setErrorMaxGrossWeight(true);
      return "Total berat melebihi batas";
    }

    CargoController.setErrorMaxPieces(false);
    CargoController.setErrorMaxGrossWeight(false);
    return "";
  }
}
</script>
