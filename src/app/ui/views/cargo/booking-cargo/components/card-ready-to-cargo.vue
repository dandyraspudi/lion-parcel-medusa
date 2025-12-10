<template>
  <div
    class="w-full flex-col justify-between rounded border border-gray-lp-1300 shadow-outer"
  >
    <div class="flex flex-row max-w-max whitespace-nowrap w-3/5 space-x-1">
      <div
        class="pl-5 pr-2 items-center bg-gray-lp-700 text-black-lp-300 text-12px font-semibold flex flex-row max-w-max whitespace-nowrap"
        style="border-top-left-radius: 0.25rem; padding-top:1.5px; padding-bottom:1.5px;"
      >
        Terakhir diperbarui :
        <span class="ml-2 font-normal"
          >{{ formatDate(data.updatedAt) }} <strong>|</strong>
          {{ onHandleName(data.updateName) }}</span
        >
      </div>
      <div
        v-if="data.clientParentName"
        class="px-2 py-0.5 bg-blue-lp-600 justify-center items-center gap-3 inline-flex truncate"
      >
        <div class="text-blue-lp-500 text-xs font-semibold truncate">
          Klien : {{ data.clientParentName }}
        </div>
      </div>
    </div>
    <div class="pt-4">
      <div class="flex justify-between px-6 pb-4">
        <!-- Section City -->
        <div class="w-full flex gap-8 items-center">
          <div>
            <Title :label="data.originCode" />
            <p class="capitalize text-sm text-gray-lp-600">
              {{ data.originName }}
            </p>
          </div>
          <div class="flex flex-col text-12px text-center">
            <template v-if="isCargoPlane">
              <div class="mx-8 text-12px font-normal font-montserrat">
                <span
                  v-if="data.flightsData.length > 1"
                  class="text-black-lp-300"
                >
                  {{ data.flightsData.length - 1 }}x Transit
                </span>
                <span v-if="data.flightsData.length === 1">Langsung</span>
              </div>
            </template>
            <template v-else>
              <LongArrow />
            </template>
          </div>
          <div class="w-1/6">
            <div class="flex flex-row items-center space-x-2">
              <Title :label="data.destinationCode" />
            </div>
            <p class="capitalize text-sm text-gray-lp-600">
              {{ data.destinationName }}
            </p>
          </div>
          <div class="flex items-center gap-2">
            <IconKoli />
            <div class="font-medium flex capitalize">
              {{ formatNumber(data.totalPieces) }} Koli
            </div>
          </div>
          <div class="flex flex-row items-center gap-2">
            <Icons name="weight-kg" class="h-6 text-gray-lp-600" />
            <div class="font-medium flex capitalize">
              Berat {{ formatNumber(data.totalWeight) }} Kg
            </div>
            <div
              v-if="data.status.toLowerCase().includes('belum')"
              class="relative"
            >
              <img
                @mouseenter="data.isOpenTooltip = true"
                @mouseleave="data.isOpenTooltip = false"
                :src="require('@/app/ui/assets/svg/warning-circle.svg')"
                alt="tooltip-rtc"
                class="ml-2 cursor-pointer"
              />
              <Tooltip
                v-show="data.isOpenTooltip"
                message="Tambah STT atau bag agar mencapai minimum berat kargo (10kg)"
                style="margin-top:-80px;"
                customClass="pl-2"
                :isArrowLeft="false"
              />
            </div>
          </div>
        </div>
        <!-- Section City -->
        <!-- Section Button -->
        <div class="flex justify-self-center gap-4">
          <LpButton
            outline
            fontWeight="semibold"
            icon="icon-edit-dash"
            iconColor="red-lp-100"
            color="red-lp-100"
            @click="onEdit"
          />
          <template v-if="isCargoPlane">
            <LpButton
              v-if="data.cutOffTimeExceededWithoutNextConfig"
              textColor="white"
              :title="$t('revamp.booking.selectSchedule')"
              fontWeight="semibold"
              customClass="w-48"
              color="red-lp-100"
              @click="onBookingGenesis"
            />
            <LpButton
              v-else
              textColor="white"
              :title="$t('revamp.booking.bookNow')"
              fontWeight="semibold"
              customClass="w-48"
              color="red-lp-100"
              @click="onProcess"
            />
          </template>
          <div v-else>
            <LpButton
              @click="togglePanel"
              :icon="iconTogglePanel"
              sizeIcon="16px"
              fontWeight="semibold"
              :title="$t('revamp.booking.bookNow')"
              customClass="w-52"
              textColor="white"
            />
            <OverlayPanel ref="op" appendTo="body" style="width: auto">
              <LpButton
                class="w-60"
                @click="createAndPrint(false)"
                flat
                dense
                iconLeft="cargo"
                title="Booking Kargo"
              />
              <hr />
              <LpButton
                class="w-full"
                @click="createAndPrint(true)"
                flat
                dense
                iconLeft="printer"
                title="Booking & Print PDF"
              />
              <hr />
              <LpButton
                class="w-full"
                @click="createAndPrint(false, true)"
                flat
                dense
                iconLeft="invoice-gray"
                title="Booking & Print Label"
              />
            </OverlayPanel>
          </div>
        </div>
        <!-- Section Button -->
      </div>

      <hr v-if="isCargoPlane || data.isMoreThanCutOffTime" />

      <!-- Section Cut Off Time -->
      <div
        class="flex flex-row items-center px-2 bg-red-lp-1300 gap-x-2 max-w-max rounded-br-lg"
        v-if="data.isMoreThanCutOffTime"
      >
        <img
          src="@/app/ui/assets/svg/ics_f_warning_circle_red.svg"
          alt="exclamation"
          class="h-4"
        />
        <p class="text-red-lp-100 font-normal text-14px">
          Cut off time cycle sudah lewat.
        </p>
      </div>

      <div
        class="flex flex-row items-center px-2 bg-yellow-lp-400 gap-x-2 max-w-max rounded-br-lg"
        v-if="data.isNearCutOffTime && isCargoPlane"
      >
        <img
          src="@/app/ui/assets/svg/warning-circle.svg"
          alt="exclamation"
          class="h-4"
        />
        <p class="text-orange-lp-300 font-normal text-14px">
          Cycle mendekati cut off time, segera booking sekarang!
        </p>
      </div>
      <!-- Section Cut Off Time -->

      <div
        v-if="isCargoPlane && data.cutOffTimeExceededWithNextConfig"
        class="w-full px-4 py-3"
      >
        <p class="text-14px font-semibold font-montserrat text-gray-lp-300">
          Estimasi keberangkatan
        </p>
        <p class="text-14px font-normal font-montserrat mt-2">
          {{ estimationNextDeparture }}
        </p>
      </div>

      <!-- Section Estimation & Client Name -->
      <div
        class="flex flex-row mt-3 px-6 pb-4"
        v-if="isCargoPlane && !data.isMoreThanCutOffTime"
      >
        <div v-if="formatCalculateDiffTime && isCargoPlane && !data.isNearCutOffTime" class="w-1/4">
          <p class="text-14px font-semibold font-montserrat text-gray-lp-300">
            Terbang Dalam
          </p>
          <div
            class="bg-yellow-lp-200 px-2 rounded-xl text-14px text-yellow-lp-100 mt-2 inline-flex"
            >
            <div class="pr-1">
              <Icons name="clock-cargo" class="w-4" />
            </div>
            <div>
              {{ formatCalculateDiffTime }}
            </div>
          </div>
        </div>
        <div class="w-1/4" v-if="isCargoPlane && !data.isMoreThanCutOffTime">
          <p class="text-14px font-semibold font-montserrat text-gray-lp-300">
            Estimasi Keberangkatan
          </p>
          <p class="text-14px font-normal font-montserrat mt-2">
            {{ onFormatDateEstimationDeparture }}
          </p>
        </div>
      </div>
      <!-- Section Estimation -->
    </div>
  </div>
</template>

<script lang="ts">
import { ReadyToCargo } from "@/domain/entities/ReadyToCargo";
import { Options, prop, Vue } from "vue-class-component";
import { cargoTypeData } from "@/app/ui/views/cargo/modules/cargo-module";
import CargoTypeCard from "@/app/ui/views/cargo/booking-cargo/components/cargo-type-card.vue";
import LongArrow from "@/app/ui/components/icons/modules/long-arrow.vue";
import IconKoli from "@/app/ui/components/icons/modules/icon-koli.vue";
import {
  dateDiffHoursMinute,
  formatDate,
  getDifferenceDate,
  formatDateNumber
} from "@/app/infrastructures/misc/Utils";
import CardDetailFlight from "@/app/ui/views/cargo/booking-cargo/components/card-detail-flight.vue";
import { FlightPlanForECargo } from "@/data/payload/api/CargoApiRequest";
import { FlightDetail } from "@/domain/entities/NGen";
import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import ellipsisString from "@/app/infrastructures/misc/common-library/EllipsisString";
import CalculateTimeDifference from "@/app/infrastructures/misc/common-library/CalculateTimeDifference";
import { CargoController } from '@/app/ui/controllers/CargoController';

class Props {
  data = prop<ReadyToCargo>({
    default: new ReadyToCargo(),
    type: ReadyToCargo
  });
}
@Options({
  emits: ["onProcess", "onEdit"],
  components: { CargoTypeCard, CardDetailFlight, LongArrow, IconKoli, Tooltip }
})
export default class CardReadyToCargo extends Vue.with(Props) {
  cargoType(type: string) {
    return cargoTypeData(type);
  }
  formatNumber(value: number): number | string {
    return value.toLocaleString("id");
  }
  dateDiffHoursMinute(startDate: any, endDate: any) {
    return dateDiffHoursMinute(startDate, endDate);
  }

  onProcess() {
    CargoController.setIsBookingAuto(false);

    if (this.isCargoPlane) {
      ReadyToCargoController.setDetailFlightData(this.data.flightsData);
      this.setCalculateFlightDate(this.result);
    } else {
      this.$emit("onProcess", this.data, this.withPrint, this.withPrintLabel);
      return;
    }
    this.$emit("onProcess", this.data);
  }
  onEdit() {
    if (this.isCargoPlane) {
      ReadyToCargoController.setDetailFlightData(this.data.flightsData);
      this.setCalculateFlightDate(this.result);
    }
    this.$emit("onEdit", this.data.id, this.data);
  }

  get isCargoPlane(): boolean {
    return this.data.cargoType === "plane";
  }
  toggleFlightsDetail = false;

  get differenceDate() {
    if (this.data.flightsData.length) {
      return getDifferenceDate(
        this.data.flightsData[0].DepartureDateTime,
        this.data.flightsData[this.data.flightsData.length - 1].ArrivalDateTime
      );
    }
    return "";
  }

  formatDate(value: string): string {
    return formatDate(value);
  }

  created() {
    if (this.isCargoPlane) {
      this.calculateFlightDate(this.data.flightsData);
    }
  }

  isOpenTooltip = false;

  openTooltip() {
    this.isOpenTooltip = true;
  }

  closeTooltip() {
    this.isOpenTooltip = false;
  }

  calculateFlightDate(flightsData: FlightDetail[]) {
    const data: FlightPlanForECargo[] = [];
    flightsData.forEach((key: FlightDetail, index: any) => {
      this.pushDataFlightPlan(key, index, data);
    });
    this.pushDataFlightDate(flightsData, data);
  }

  setCalculateFlightDate(data: FlightPlanForECargo[]) {
    ReadyToCargoController.setCalculateFlightDate(data);
  }

  isDiffDay(dep: any, arr: any): boolean {
    const depTime = +dep.split(":")[0];
    const arrTime = +arr.split(":")[0];
    return arrTime < depTime;
  }

  pushDataFlightPlan(
    key: FlightDetail,
    index: number,
    data: FlightPlanForECargo[]
  ) {
    if (index === 0) {
      data.push(
        new FlightPlanForECargo(
          "",
          true,
          key.FlightNo,
          this.calculateDayFirstFlight("", key.flightDayTransit),
          key.airportCodeOrigin,
          key.airportCodeDestination,
          this.calculateDayFirstFlight(
            // if isMoreThanCutOffTime, 00:00 only dummy data for time is not empty, in calculateDayFirstFlight time will get from nextCargoFlightTime
            this.data.isMoreThanCutOffTime ? "00:00" : key.departureHour,
            key.flightDayTransit
          ),
          this.isDiffDay(key.departureHour, key.arrivalHour)
            ? `${formatDateNumber(
                new Date(
                  this.calculateDayFirstFlight(
                    key.departureHour,
                    key.flightDayTransit
                  )
                ).setDate(
                  new Date(
                    this.calculateDayFirstFlight(
                      key.departureHour,
                      key.flightDayTransit
                    )
                  ).getDate() + 1
                )
              )} ${key.arrivalHour}`
            : this.calculateDayFirstFlight(
                this.data.isMoreThanCutOffTime ? "" : key.arrivalHour,
                key.flightDayTransit
              ),
          this.calculateDayFirstFlight(
            // if isMoreThanCutOffTime, 00:00 only dummy data for time is not empty, in calculateDayFirstFlight time will get from nextCargoFlightTime
            this.data.isMoreThanCutOffTime ? "00:00" : key.departureHour,
            key.flightDayTransit
          ),
          key.convertThresholdTime
        )
      );
    } else {
      data.push(
        new FlightPlanForECargo(
          "",
          true,
          key.FlightNo,
          this.calculateDayTransit("", data, index),
          key.airportCodeOrigin,
          key.airportCodeDestination,
          this.calculateDayTransit(key.departureHour, data, index),
          this.isDiffDay(key.departureHour, key.arrivalHour)
            ? `${formatDateNumber(
                new Date(
                  this.calculateDayTransit(key.departureHour, data, index)
                ).setDate(
                  new Date(
                    this.calculateDayTransit(key.departureHour, data, index)
                  ).getDate() + 1
                )
              )} ${key.arrivalHour}`
            : this.calculateDayTransit(key.arrivalHour, data, index),
          this.calculateDayTransit(key.departureHour, data, index),
          key.convertThresholdTime
        )
      );
    }
  }

  calculateDayTransit(
    time: string,
    data: FlightPlanForECargo[],
    index: number
  ): string {
    let result = "";
    result = `${formatDateNumber(
      new Date(data[index - 1].flight_dep_datetime).setDate(
        new Date(data[index - 1].flight_dep_datetime).getDate() +
          this.data.flightsData[index].flightDayTransit
      )
    )} ${time}`;
    result = !time.length ? result.slice(0, -1) : result;
    return result;
  }

  calculateDayFirstFlight(time: string, flightDayTransit: number): string {
    let result = "";

    const { isMoreThanCutOffTime, nextCargoFlightTime } = this.data;
    if (isMoreThanCutOffTime) {
      result = this.$moment(new Date(nextCargoFlightTime.replace("+07:00", ""))).format(
        time ? "YYYY-MM-DD HH:mm:ss" : "YYYY-MM-DD"
      );
    } else {
      result = `${formatDateNumber(
        new Date().setDate(new Date().getDate() + flightDayTransit)
      )} ${time}`;
      result = !time.length ? result.slice(0, -1) : result;
    }
    return result;
  }

  result: FlightPlanForECargo[] = [];

  pushDataFlightDate(flightsData: FlightDetail[], data: FlightPlanForECargo[]) {
    flightsData.forEach((key: FlightDetail, index: number) => {
      data.forEach((secondKey: FlightPlanForECargo, secondIndex: number) => {
        if (index === secondIndex) {
          key.flightDate = secondKey.flight_date;
          key.DepartureDateTime = secondKey.flight_dep_datetime;
          key.ArrivalDateTime = secondKey.flight_arr_datetime;
        }
      });
    });
    this.result = data;
  }

  onHandleName(value: string) {
    return ellipsisString(value, 15);
  }

  get onFormatDateEstimationDeparture() {
    return formatDate(
      this.data.flightsData[0]?.DepartureDateTime,
      "DD MMMM YYYY, HH:mm",
      false
    );
  }
  get estimationNextDeparture() {
    return formatDate(
      this.data.nextCargoFlightTime,
      "DD MMMM YYYY, HH:mm",
      false
    );
  }

  togglePanel(event: any) {
    const refs: any = this.$refs;
    refs?.op?.toggle(event);
  }
  openMenuNextConfig(event: any) {
    const refs: any = this.$refs;
    refs?.["op-rtc"]?.toggle(event);
  }

  get iconTogglePanel() {
    const refs: any = this.$refs;
    return refs?.op?.visible ? "chevron-up-white" : "chevron-down-white";
  }

  createAndPrint(withPrint: boolean, label = false) {
    const refs: any = this.$refs;
    refs.op.hide();
    this.withPrint = withPrint;
    this.withPrintLabel = label;
    this.onProcess();
  }

  withPrint = false;
  withPrintLabel = false;

  get dateNow() {
    return this.$moment().format("YYYY-MM-DDTHH:mm:ss");
  }

  get dateCutOff() {
    const date = this.$moment().format("YYYY-MM-DD");
    return date + "T" + this.data.cutOffTime;
  }

  get formatCalculateDiffTime() {
    return CalculateTimeDifference(
      this.dateNow,
      this.data.flightsData[0]?.DepartureDateTime
    );
  }

  processNextConfig() {
    const refs: any = this.$refs;
    refs?.["op-rtc"]?.hide();

    const {
      cutOffTimeExceededWithNextConfig,
      nextConfigCargoFlight,
      flightsData
    } = this.data;
    ReadyToCargoController.setDetailFlightData(
      cutOffTimeExceededWithNextConfig ? nextConfigCargoFlight : flightsData
    );
    this.setCalculateFlightDate(this.result);
  }
  onBookingRtc() {
    CargoController.setIsBookingAuto(false);
    this.processNextConfig();
    this.$emit("onProcess", this.data, false, false, "rtc");
  }
  onBookingGenesis() {
    CargoController.setIsBookingAuto(true);
    this.processNextConfig();
    this.$emit("onProcess", this.data, false, false, "genesis");
  }
}
</script>

<style scoped>
.rotate-90 {
  transform: rotate(90deg);
}
.-rotate-90 {
  transform: rotate(-90deg);
}
</style>
