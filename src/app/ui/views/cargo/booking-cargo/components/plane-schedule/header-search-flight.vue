<template>
  <div class="flex flex-row rounded-xl border p-4 shadow-sm justify-between">
    <div class="flex gap-x-4">
      <img src="@/app/ui/assets/svg/plane-booking.svg" class="w-10" alt="" />
      <div class="flex">
        <div class="flex flex-row space-x-2 items-center">
          <div
            class="
                text-16px
                xxl:text-16px
                font-semibold
                text-red-lp-100
                whitespace-no-wrap
              "
          >
            {{ form.airports[0].airportCode }}
            - {{ firstCapitalize(form.airports[0].cityName) }}
          </div>
          <img
            src="@/app/ui/assets/svg/arrow-right-gray.svg"
            class="w-6"
            alt=""
          />
          <div
            class="
                text-16px
                xxl:text-16px
                font-semibold
                text-red-lp-100
                pr-2
                whitespace-no-wrap
              "
          >
            {{ form.airports[form.airports.length - 1].airportCode }}
            -
            {{
              firstCapitalize(form.airports[form.airports.length - 1].cityName)
            }}
          </div>
          <div class="flex flex-row px-3 border-l">
            <div
              class="text-14px xxl:text-14px font-semibold text-gray-lp-600 pr-1"
            >
              Total berat
            </div>
            <div
              class="text-14px xxl:text-14px font-semibold text-black-lp-100"
            >
              {{ actualGrossWeight }} Kg
            </div>
          </div>
          <div class="flex flex-row px-3 border-l">
            <div
              class="text-14px xxl:text-14px font-semibold text-gray-lp-600 pr-1"
            >
              Total berat volume
            </div>
            <div
              class="text-14px xxl:text-14px font-semibold text-black-lp-100"
            >
              {{ actualVolumeWeight }} Kg
            </div>
          </div>
        </div>
      </div>
    </div>
    <lp-button
      @click="$emit('change-airport')"
      text-color="red-lp-100"
      outline
      title="Ubah Pencarian"
      :disabled="isLoadingSearchFlight"
    />
  </div>
</template>

<script lang="ts">
import {
  firstCapitalize,
  formatDateWithoutTime,
  formatValueNumber
} from "@/app/infrastructures/misc/Utils";
import { CargoController } from "@/app/ui/controllers/CargoController";
import { FlightSchedule } from "@/domain/entities/NGen";
import { Options, Vue, prop } from "vue-class-component";
import { flags } from "@/feature-flags";

class Props {
  isShowDate = prop<boolean>({
    type: Boolean,
    default: false
  });
}

@Options({
  emits: ["change-airport"]
})
export default class HeaderSearchFlight extends Vue.with(Props) {
  scheduleController = new AbortController();
  flightSchedules: FlightSchedule = new FlightSchedule();

  get form() {
    return CargoController.form;
  }
  firstCapitalize(str: string) {
    if (str) {
      return firstCapitalize(str.toLowerCase());
    }
    return "";
  }

  get estDepartureDate() {
    return formatDateWithoutTime(this.form.estDepartureDate);
  }

  get isLoadingSearchFlight() {
    return CargoController.isLoadingSearchFlight;
  }

  get isRtc() {
    return this.form.isRtc;
  }

  get isPlaneAuto() {
    return (
      this.form.cargoType === "plane" && this.form.cargoTypeStatus === "auto"
    );
  }
  get isValidDimension(): boolean {
    return CargoController.dimensionPerKoliData.dimensionPieces.every(
      (e) => e.sttOrBag
    );
  }

  get isDimensionPlaneAutoV2(): boolean {
    const isRtcOrRebooking = this.isRtc && this.form.cargoType === "plane";
    return Boolean(
      !flags.feature_hide_dimension_koli.isEnabled() &&
        this.isValidDimension &&
        (this.isPlaneAuto || isRtcOrRebooking)
    );
  }

  get actualGrossWeight(): string {
    return this.isDimensionPlaneAutoV2
      ? formatValueNumber(
          CargoController.dimensionPerKoliData.actualGrossWeight
        )
      : this.form.actualTotalCargoGrossWeight;
  }
  get actualVolumeWeight(): string {
    return this.isDimensionPlaneAutoV2
      ? formatValueNumber(
          CargoController.dimensionPerKoliData.actualVolumeWeight
        )
      : this.form.actualTotalCargoVolumeWeight;
  }
}
</script>
