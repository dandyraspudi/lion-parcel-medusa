<template>
  <div
    class="border rounded-md p-4 text-white space-y-3"
    style="width: 30rem"
    :class="styleCard"
  >
    <div :class="`flex gap-x-6 ${isCenterVertical ? 'items-center' : ''}`">
      <div class="w-1/12">
        <div
          :class="styleTextNumber"
          class="numberWithCircle text-14px font-medium"
        >
          {{ index + 1 }}
        </div>
      </div>
      <div class="w-10/12 text-16px font-semibold">
        <div class="flex items-center relative gap-1">
          <span>Jadwal Pesawat {{ index + 1 }}</span>
          <span v-if="data.FlightNo">({{ data.FlightNo }})</span>
          <OverlayPanel ref="opTooltip" appendTo="body">
            <div
              class="text-12px w-56 flex flex-col text-black-lp-300 space-y-2"
            >
              <span class="text-gray-lp-800">{{
                moment(tooltipFLightData.DepartureDateTime).format(
                  "DD MMMM YYYY"
                )
              }}</span>
              <div class="grid grid-cols-5 gap-y-2">
                <div class="col-span-2">
                  <p class="text-14px font-semibold">
                    {{
                      moment(tooltipFLightData.DepartureDateTime).format(
                        "HH:mm"
                      )
                    }}
                  </p>
                  <p class="text-gray-lp-800 ellipsis-2">{{ data.origin }}</p>
                </div>
                <div class="flex justify-center">
                  <img
                    :src="require(`@/app/ui/assets/svg/arrow-right-gray.svg`)"
                    class="w-5"
                    alt="right"
                  />
                </div>
                <div class="col-span-2">
                  <p class="text-14px font-semibold">
                    {{
                      moment(tooltipFLightData.ArrivalDateTime).format("HH:mm")
                    }}
                  </p>
                  <p class="text-gray-lp-800 ellipsis-2">
                    {{ data.destination }}
                  </p>
                </div>
                <div class="col-span-4">
                  <p class="text-14px font-semibold">
                    <span v-if="differenceDate.hours">
                      {{ differenceDate.hours }} Jam
                    </span>
                    {{ differenceDate.minutes }} Menit
                  </p>
                  <p class="text-gray-lp-800">Durasi Penerbangan</p>
                </div>
                <div class="col-span-4">
                  <p class="text-14px font-semibold">
                    {{ tooltipFLightData.FlightNo }}
                  </p>
                  <p class="text-gray-lp-800">No. Penerbangan</p>
                </div>
              </div>
            </div>
          </OverlayPanel>
          <img
            v-if="progressData === 'done'"
            :src="
              require(`@/app/ui/assets/svg/${
                isTooltip ? 'info-red' : 'info-white'
              }.svg`)
            "
            class="ml-2 w-5 cursor-pointer"
            @mouseenter="toggleTooltipHeader($event)"
            @mouseleave="toggleTooltipHeader($event)"
            alt="info"
          />
          <lp-button
            v-if="progressData === 'done'"
            class="absolute top-0 right-0"
            compact
            rounded
            custom-class="px-2"
            title="Ubah"
            color="white"
            text-color="green-lp-100"
            @click="changeFlightSchedule"
            :disabled="isLoading"
          />
        </div>
        <div
          v-if="data.origin && data.destination"
          class="text-14px font-normal justify-between w-full flex items-center pt-4 gap-x-6"
        >
          <div class="w-5/12 ellipsis-2">
            {{ data.origin }}
          </div>
          <img
            class="w-1/12"
            src="@/app/ui/assets/svg/arrow-right-white.svg"
            alt="right"
          />
          <div class="w-5/12 ellipsis-2">
            {{ data.destination }}
          </div>
        </div>
        <div
          v-if="data.DepartureDateTime && data.ArrivalDateTime"
          class="text-14px w-full flex items-center pt-4 gap-x-3"
        >
          <div class="ellipsis-2">
            {{ moment(data.DepartureDateTime).format("HH:mm") }}
          </div>
          <img
            class="w-5"
            src="@/app/ui/assets/svg/arrow-right-white.svg"
            alt="right"
          />
          <div class="ellipsis-2">
            {{ moment(data.ArrivalDateTime).format("HH:mm") }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import OverlayPanel from "primevue/overlaypanel";
import { CargoController } from "@/app/ui/controllers/CargoController";
import { getDifferenceDate } from "@/app/infrastructures/misc/Utils";
import { NGenController } from "@/app/ui/controllers/NGenController";

class Props {
  index = prop<any>({
    type: Number,
    default: 1
  });
  data = prop<any>({
    default: {}
  });
  isWatchProgress = prop<boolean>({
    default: false
  });
}
@Options({
  emits: ["request"],
  components: {
    OverlayPanel
  }
})
export default class HeaderScheduleCard extends Vue.with(Props) {
  get styleCard() {
    switch (this.progressData) {
      case "done":
        return "bg-green-lp-100";
      case "opacity":
        return "bg-red-lp-300 opacity-50";
      default:
        return "bg-red-lp-300";
    }
  }
  get styleTextNumber() {
    if (this.progressData === "done") return "text-green-lp-100";
    else return "text-red-lp-300";
  }
  get progressData() {
    if (!this.isWatchProgress) {
      if (this.index === this.form.flightsData.length) return "active";
      else if (this.index < this.form.flightsData.length) return "done";
      return "opacity";
    } else {
      if (this.index === 0) return "active";
      return "opacity";
    }
  }
  get form() {
    return CargoController.form;
  }
  isTooltip = false;
  toggleTooltipHeader(event: any) {
    this.isTooltip = !this.isTooltip;
    const refs: any = this.$refs;
    refs["opTooltip"].toggle(event);
  }

  changeFlightSchedule() {
    this.form.flightsData.splice(
      this.index,
      this.form.flightsData.length - this.index
    );
    const newFlightDataToLocalStorage = this.form.flightsData;
    CargoController.setEditFlightData(newFlightDataToLocalStorage); // this code is for update localstorage rtc-flight-data when user change plane schedule
    this.$emit("request");
  }

  get tooltipFLightData() {
    return this.form.flightsData[this.index];
  }
  get differenceDate() {
    return getDifferenceDate(
      this.tooltipFLightData.DepartureDateTime,
      this.tooltipFLightData.ArrivalDateTime
    );
  }

  moment(val: any) {
    return this.$moment(val);
  }

  get isCenterVertical(): boolean {
    return (
      !this.data?.origin &&
      !this.data?.destination &&
      !this.data?.DepartureDateTime &&
      !this.data?.ArrivalDateTime
    );
  }

  get isLoading() {
    return NGenController.isLoading;
  }
}
</script>
<style scoped>
.numberWithCircle {
  width: 2rem;
  height: 2rem;
  background: #fff;
  text-align: center;
  border-radius: 50%;
  line-height: 2rem;
  box-sizing: content-box;
}
</style>
