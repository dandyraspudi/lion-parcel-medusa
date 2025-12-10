<template>
  <div
    :class="
      `${width} px-6 py-5 gap-6 items-center justify-between flex flex-row cursor-pointer border border-gray-lp-400 shadow rounded-lg`
    "
    @click="onChoosePlane"
  >
    <template v-if="isLoading">
      <div class="w-1/2 flex flex-row justify-start items-center gap-6">
        <div class="flex flex-col space-y-1">
          <Skeleton width="7rem" height="2.4rem" />
          <Skeleton width="12rem" height="1.5rem" />
        </div>
        <div class="flex flex-col text-center">
          <Skeleton width="10rem" height="1.2rem" />
          <img
            src="@/app/ui/assets/svg/arrow-right-line.svg"
            class="w-full max-w-none"
            alt=""
          />
        </div>
        <div class="flex flex-col space-y-1">
          <Skeleton width="7rem" height="2.4rem" />
          <Skeleton width="12rem" height="1.5rem" />
        </div>
      </div>
      <div class="w-1/4 flex justify-center items-center">
        <div class="flex flex-col space-y-1">
          <Skeleton width="7rem" height="2.4rem" />
          <Skeleton width="12rem" height="1.5rem" />
        </div>
      </div>
    </template>

    <template v-if="data && !isLoading">
      <div v-if="formatCalculateDiffTime" class="w-1/6">
          <p class="text-14px font-semibold font-montserrat text-gray-lp-300">
            Terbang Dalam
          </p>
          <div class="bg-yellow-lp-200 px-2 rounded-xl text-14px text-yellow-lp-100 mt-2 inline-flex">
              <div class="pr-1">
                <Icons name="clock-cargo" class="w-4"/>
              </div>
              <div>
                {{ formatCalculateDiffTime }}
              </div>
          </div>
        </div>
      <!-- Schedule Time -->
      <div class="w-1/2 flex flex-row justify-start items-center gap-6">
        <!-- Origin Time -->
        <div class="flex flex-col space-y-1">
          <div class="font-semibold text-20px text-black-lp-300">
            {{ departureDateTime }}
          </div>
          <div class="text-12px xxl:text-14px ellipsis-2 text-gray-lp-600">
            {{ departureAirport.airportCode }} -
            {{ firstCapitalize(departureAirport.cityName) }}
          </div>
        </div>

        <!-- Duration Flight -->
        <div class="flex flex-col text-center">
          <div class="text-12px text-gray-lp-600">
            <span v-if="differenceDate.hours">
              {{ differenceDate.hours }} Jam
            </span>
            {{ differenceDate.minutes }} Menit
          </div>
          <img
            src="@/app/ui/assets/svg/arrow-right-line.svg"
            class="w-full max-w-none"
            alt=""
          />
        </div>

        <!-- Destination Time -->
        <div class="flex flex-col space-y-1">
          <div class="flex flex-row items-center">
            <div class="font-semibold text-20px text-black-lp-300">
              {{ arrivalDateTime }}
            </div>
            <div
              v-if="differenceDate.date"
              class="flex justify-center items-center ml-2"
            >
              <div
                class="text-center text-10px text-white py-1 px-2 bg-red-lp-100 rounded-md"
              >
                +{{ differenceDate.date }} Hari
              </div>
            </div>
          </div>
          <div class="text-12px xxl:text-14px ellipsis-2 text-gray-lp-600">
            {{ arrivalAirport.airportCode }} -
            {{ firstCapitalize(arrivalAirport.cityName) }}
          </div>
        </div>
      </div>
      <!-- End Schedule Time -->

      <!-- Flight Number -->
      <div class="w-1/4 flex justify-center items-center">
        <div class="flex flex-col space-y-1">
          <div class="font-semibold text-20px text-black-lp-300">
            {{ detailData.FlightNo }}
          </div>
          <div class="text-12px xxl:text-14px text-gray-lp-600">
            No. Penerbangan
          </div>
        </div>
      </div>
    </template>

    <img
      src="@/app/ui/assets/svg/chevron-right.svg"
      class="w-6 max-w-none"
      alt=""
    />
  </div>

</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Options, Vue } from "vue-class-component";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import { CargoController } from "@/app/ui/controllers/CargoController";
import OverlayPanel from "primevue/overlaypanel";
import {
  ellipsisString,
  firstCapitalize,
  formatDate,
  formatTimeCustom,
  getDifferenceDate,
  storeDatatoLocalStorage
} from "@/app/infrastructures/misc/Utils";
import { FlightDetail } from "@/domain/entities/NGen";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";
import { gtmCargoData } from "@/app/ui/views/cargo/modules/gtm";
import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";
import { defineAsyncComponent } from "vue";
import { NGenController } from "@/app/ui/controllers/NGenController";
import { ReadyToCargo } from "@/domain/entities/ReadyToCargo";
import { CargoInputData } from "@/domain/entities/Cargo";
import CalculateTimeDifference from "@/app/infrastructures/misc/common-library/CalculateTimeDifference";


@Options({
  emits: ["select-transit"],
  components: {
    Tooltip,
    OverlayPanel,
    Skeleton
  },
  props: {
    width: {
      default: "w-full",
      type: String
    },
    isResponsiveTooltip: {
      default: false,
      type: Boolean
    },
    isLoading: {
      default: false,
      type: Boolean
    },
    data: {
      default: null,
      type: Object
    }
  }
})
export default class ScheduleCard extends Vue {
  firstCapitalize(str: string) {
    if (str) {
      return firstCapitalize(str.toLowerCase());
    }
    return "";
  }

  refs: any = "";

  mounted() {
    this.refs = this.$refs;
  }

  get isEditCutOff() {
    return this.isAllowEditCutoff;
  }

  get isPlaneAuto() {
    return (
      this.form.cargoType === "plane" && this.form.cargoTypeStatus === "auto"
    );
  }

  get isAllowEditCutoff(){
    const isEditRtcCutoff = ReadyToCargoController.flowBooking === 'rtc-edit' && this.isPlaneAuto && this.cutOffTime.hours !== undefined && this.cutOffTime.minutes !== undefined
    return isEditRtcCutoff;
  } 

  get cutOffTime() {
    return {hours: ReadyToCargoController.readyToCargoDetail.cutOffTime?.split(":")[0], minutes: ReadyToCargoController.readyToCargoDetail.cutOffTime?.split(":")[1] };
  }

  async onChoosePlane() {
    if (this.props.isLoading) {
      return;
    }

    CargoController.setFlightData(this.detailData);

    if (Number(this.form.transit)) {
      const gtmChooseFlight = gtmCargoData({
        type: this.form.cargoType,
        isAuto: true,
        gtmData: {
          flightNumber: this.detailData.FlightNo,
          departureDateTime: this.detailData.DepartureDateTime,
          arrivalDateTime: this.detailData.ArrivalDateTime
        }
      }).chooseFlight;

      dataLayer(gtmChooseFlight.eventName, gtmChooseFlight.property, []);
    } else {
      const gtmClickFlightList = gtmCargoData({
        type: this.form.cargoType,
        isAuto: true,
        gtmData: {
          flightNumber: this.detailData.FlightNo,
          departureDateTime: this.form.estDepartureDate
        }
      }).clickFlightList;

      dataLayer(gtmClickFlightList.eventName, gtmClickFlightList.property, []);
    }

    if (!Number(this.form.transit)) {
      this.$emit("booking-cargo");
      return;
    }

    if (this.form.flightsData.length === this.form.airports.length - 1) {

      if(this.flowBooking.includes("rtc") || (this.flowBooking === "rebooking" && this.$route.query.rcId)) {
        const today = { hours: formatDate(new Date())?.split(",")[1]?.split(":")[0]?.trim(), minutes: formatDate(new Date())?.split(",")[1]?.split(":")[1]?.replace(/\bwib\b|\bwita\b|\bwit\b|\bgmt\b/gi, '')?.trim()}
        const isAllowed = ((+this.cutOffTime.hours < +today.hours) || (+this.cutOffTime.hours === +today.hours && +this.cutOffTime.minutes < +today.minutes)) && CargoController.progressValue !== - 1;
        this.$emit("bookingCargo");
      } else {
        CargoController.setOnChangeVehicleNumber(this.detailData.FlightNo);
        this.$emit("booking-cargo");
      }
    } else {
      this.$emit("select-transit");
    }
  }

  get cargoInputForm() {
    return CargoController.cargoInputForm;
  }

  get isFromRebookingRTC() {
    return CargoController.isRebookingFromRTC;
  }

  isTooltip = false;
  props: any = this.$props;
  toggleTooltipHeader(event: any) {
    if (this.isTooltip) this.isTooltip = false;
    else this.isTooltip = true;

    if (this.props.isResponsiveTooltip) {
      const refs: any = this.$refs;
      refs["opTooltip"]?.toggle(event);
    }
  }

  get detailData(): FlightDetail {
    return this.props.data;
  }

  get form() {
    return CargoController.form;
  }

  // date time
  get departureDateTime() {
    return formatTimeCustom({
      date: this.detailData.DepartureDateTime,
      isSecond: false
    });
  }
  get arrivalDateTime() {
    return formatTimeCustom({
      date: this.detailData.ArrivalDateTime,
      isSecond: false
    });
  }
  get differenceDate() {
    return getDifferenceDate(
      this.detailData.DepartureDateTime,
      this.detailData.ArrivalDateTime
    );
  }

  get flowBooking() {
    return ReadyToCargoController.flowBooking;
  }

  //airport
  get departureAirport() {
    return (
      this.form.airports.find(
        (item) => item.airportCode === this.detailData.Route.split("-")[0]
      ) || {
        airportCode: "",
        airportName: ""
      }
    );
  }
  get arrivalAirport() {
    return (
      this.form.airports.find(
        (item) => item.airportCode === this.detailData.Route.split("-")[1]
      ) || {
        airportCode: "",
        airportName: ""
      }
    );
  }

  ellipsisString(value: string) {
    return ellipsisString(value, 40);
  }

  get dateNow() {
    return this.$moment().format("YYYY-MM-DDTHH:mm:ss");
  }

  get formatCalculateDiffTime() {
    return CalculateTimeDifference(this.dateNow, this.detailData.DepartureDateTime)
  }

  onLeavePage() {
    ReadyToCargoController.setFlowBooking("");
    CargoController.resetCargoData();
  }
}
</script>
