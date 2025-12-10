<template>
  <div class="flex flex-row justify-between items-start">
    <div class="flex flex-row items-center">
      <Icons :name="cargoType.icon" class="w-8 mr-4 text-gray-lp-600" />
      <div class="grid grid-cols-2">
        <div class="flex gap-4 items-end">
          <span
            class="text-20px text-black-lp-300 col-span-2 capitalize font-semibold"
          >
            {{ `${$t("Kargo")} ${$t(cargoType.label)}` }}
          </span>
          <span
            class="text-base font-semibold text-red-lp-100 cursor-pointer"
            v-if="showChangeCargo"
            @click="changeCargo"
          >
            Ubah Kargo
          </span>
        </div>
        <div
          class="flex flex-row col-span-2 text-gray-lp-600 items-center mt-2 font-medium"
        >
          <span class="pr-2">
            {{ originCity }}
          </span>
          <img
            src="@/app/ui/assets/svg/arrow-right-gray.svg"
            class="w-5"
            alt="arrow-right"
          />
          <span class="px-2">
            {{ destinationCity }}
          </span>
          <template
            v-if="isPlaneAuto && formBooking.flightsData.length && !isRTC"
          >
            <div
              class="text-12px xxl:text-14px text-gray-lp-600 border-l border-gray-lp-400 px-2"
            >
              {{ formatDate(formBooking.estDepartureDate) }}
            </div>
            <template v-if="formBooking.flightsData.length">
              <div
                v-if="formBooking.flightsData[0]?.DepartureDateTime"
                class="text-12px xxl:text-14px text-gray-lp-600 border-l border-gray-lp-400 px-2"
              >
                <span class="mr-1" v-if="formBooking.flightsData.length === 1"
                  >Langsung</span
                >
                {{
                  formatTimeNumber(formBooking.flightsData[0].DepartureDateTime)
                }}
              </div>
              <img
                v-if="
                  formBooking.flightsData[formBooking.flightsData.length - 1]
                    ?.ArrivalDateTime && isChangeCargoType
                "
                src="@/app/ui/assets/svg/arrow-right-gray.svg"
                class="w-6"
                alt=""
              />
              <div
                v-if="
                  formBooking.flightsData[formBooking.flightsData.length - 1]
                    ?.ArrivalDateTime && isChangeCargoType
                "
                class="text-12px xxl:text-14px text-gray-lp-600 px-2"
              >
                {{
                  formatTimeNumber(
                    formBooking.flightsData[formBooking.flightsData.length - 1]
                      .ArrivalDateTime
                  )
                }}
              </div>
              <div
                class="flex items-center px-2 border-l border-gray-lp-400 text-gray-lp-600"
              >
                <span v-if="formBooking.flightsData.length > 1"
                  >{{ formBooking.flightsData.length - 1 }} Transit</span
                >
                <div
                  v-if="
                    flowBooking === 'manual' ||
                      (flowBooking === 'rebooking' &&
                        $route.query.rcId &&
                        !isFromRebookingRTC)
                  "
                  class="flex items-center ml-2 cursor-pointer text-red-lp-300 font-medium"
                  @click="onToggleFlightsDetail"
                >
                  Lihat Detail
                  <img
                    :src="
                      require(`@/app/ui/assets/svg/chevron-down-bold-red.svg`)
                    "
                    class="w-5 rotate-180"
                    :style="
                      toggleFlightsDetail ? 'transform: rotateX(180deg);' : ''
                    "
                    alt="chevron-down"
                  />
                </div>
              </div>
            </template>
          </template>
        </div>
      </div>
    </div>
    <div
      v-show="
        hasCotOrNextSchedule && isPlaneAuto && flowBooking !== 'rebooking'
      "
      class="h-11 px-4 py-3 rounded-lg bg-blue-lp-600 text-blue-lp-500 text-xs mt-2 inline-flex"
    >
      <Icons name="info" class="w-4 mr-2" />
      <div v-if="nextCotHour">
        Estimasi keberangkatan : <b>{{ displayNextCotHour }}</b>
      </div>
      <div v-else-if="cotHour">
        Estimasi keberangkatan : <b>{{ displayCotHour }}</b>
      </div>
    </div>
  </div>

  <div
    v-if="formBooking.flightsData.length"
    v-show="toggleFlightsDetail"
    class="pl-12"
  >
    <div class="pb-2 gap-4 flex w-full overflow-x-auto">
      <CardDetailFlight
        v-for="(item, index) of formBooking.flightsData"
        :key="`${index}`"
        :flightDetail="item"
        :flightIndex="index"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { CargoController } from "@/app/ui/controllers/CargoController";
import { cargoTypeData } from "@/app/ui/views/cargo/modules/cargo-module";
import formatDateWithoutTime from "@/app/infrastructures/misc/common-library/FormatDateWithoutTime";
import formatTimeNumber from "@/app/infrastructures/misc/common-library/FormatTimeNumber";
import dateDiffHoursMinute from "@/app/infrastructures/misc/common-library/DateDiffHoursMinute";
import CardDetailFlight from "@/app/ui/views/cargo/booking-cargo/components/card-detail-flight.vue";
import { firstCapitalize, formatDate } from "@/app/infrastructures/misc/Utils";
import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";
import { locale } from "moment";
locale("id");

class Props {
  showChangeCargo = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  emits: ["changeCargo"],
  components: { CardDetailFlight }
})
export default class CargoTypeSection extends Vue.with(Props) {
  changeCargo() {
    this.$emit("changeCargo");
    this.toggleFlightsDetail = false;
  }
  formatDate(date: any) {
    date = new Date(date);
    return formatDateWithoutTime(date);
  }

  formatTimeNumber(date: any) {
    date = new Date(date);
    return formatTimeNumber(date).substring(0, 5);
  }

  dateDiffHoursMinute(startDate: any, endDate: any) {
    return dateDiffHoursMinute(startDate, endDate);
  }

  get originCity() {
    return `${LocationController.districtDetail.cityCode} - ${firstCapitalize(
      LocationController.districtDetail.cityName?.toLowerCase()
    )}`;
  }

  get destinationCity() {
    return `${this.formBooking.destinationCityCode} - ${firstCapitalize(
      this.formBooking.destinationCityName?.toLowerCase()
    )}`;
  }

  get formBooking() {
    return CargoController.form;
  }

  get cargoType() {
    return cargoTypeData(this.formBooking.cargoType);
  }

  get isPlaneAuto() {
    return (
      this.formBooking.cargoType === "plane" &&
      this.formBooking.cargoTypeStatus === "auto"
    );
  }

  toggleFlightsDetail = false;

  onToggleFlightsDetail() {
    this.toggleFlightsDetail = !this.toggleFlightsDetail;
  }

  get isChangeCargoType() {
    return CargoController.isChangeCargoType;
  }

  get flowBooking() {
    return ReadyToCargoController.flowBooking;
  }

  get cargoInputForm() {
    return CargoController.cargoInputForm;
  }

  get isFromRebookingRTC() {
    return CargoController.isRebookingFromRTC;
  }

  get cotHour() {
    return this.formBooking.flightsData[0]?.departureHour;
  }

  get nextCotHour() {
    return this.formBooking.nextFlightsData[0]?.departureHour;
  }

  get hasCotOrNextSchedule() {
    return this.cotHour || this.nextCotHour;
  }

  get isRTC() {
    return ReadyToCargoController.flowBooking.includes("rtc");
  }

  get displayCotHour() {
    if (this.formBooking.cargoType !== "plane") return "";
    return this.formatCotHour(
      this.formBooking.flightsData[0]?.DepartureDateTime
    );
  }

  get displayNextCotHour() {
    if (this.formBooking.cargoType !== "plane") return "";
    return this.formatCotHour(
      this.formBooking.nextFlightsData[0]?.DepartureDateTime
    );
  }

  formatCotHour(dateTime: any, dayOffset = 0) {
    return formatDate(
      this.$moment(dateTime).add(dayOffset, "days"),
      "DD MMMM YYYY, HH:mm",
      false
    );
  }
}
</script>
