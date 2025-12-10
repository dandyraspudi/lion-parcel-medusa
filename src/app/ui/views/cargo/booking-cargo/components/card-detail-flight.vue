<template>
  <div class="rounded overflow-hidden flex flex-col" style="flex-shrink: 0;">
    <div
      class="px-4 py-2.5 text-14px font-semibold bg-gray-lp-1600 text-gray-lp-300"
    >
      Jadwal Pesawat {{ flightIndex + 1 }}
      <span v-if="flightDetail.flightDate || flightDetail.DepartureDateTime" class="font-normal ml-6">{{
        formatDateWithoutTime(
          new Date(flightDetail.flightDate || flightDetail.DepartureDateTime).toISOString()
        )
      }}</span>
    </div>
    <div
      class="flex items-center gap-8 px-8 py-6 text-black-lp-300 rounded-b-md border-l border-r border-b border-gray-lp-1600"
    >
      <div style="max-width: 132px">
        <p v-if="flightDetail.departureHour || flightDetail.DepartureDateTime" class="text-xl font-semibold">
          {{ formatTimeNumber(flightDetail.departureHour || flightDetail.DepartureDateTime?.split(" ")[1]) }}
        </p>
        <p class="text-sm text-gray-lp-800 h-4 xl:h-5 truncate" v-if="flightDetail.airportCodeOrigin || flightDetail.Route.length">
          {{ flightDetail.airportCodeOrigin || flightDetail.Route?.split("-")[0] || "" }}
        </p>
      </div>
      <div
        v-if="
          (flightDetail.DepartureDateTime || flightDetail.origin) &&
            (flightDetail.ArrivalDateTime || flightDetail.destination)
        "
        class="flex gap-2.5 flex-col justify-center items-center"
      >
        <p class="text-xs text-gray-lp-600">
          {{
            dateDiffHoursMinute(
              flightDetail.DepartureDateTime,
              flightDetail.ArrivalDateTime
            )
          }}
        </p>
        <LongArrow />
        <div class="py-2 px-6 rounded bg-gray-lp-1500">
          <p class="text-14px font-medium text-black-lp-300">
            {{ flightDetail.FlightNo }}
          </p>
        </div>
      </div>
      <div class="col-span-2" style="max-width: 132px">
        <p v-if="flightDetail.arrivalHour || flightDetail.ArrivalDateTime" class="text-xl font-semibold">
          {{ formatTimeNumber(flightDetail.arrivalHour || flightDetail.ArrivalDateTime?.split(" ")[1]) }}
        </p>
        <p class="text-gray-lp-800 text-sm h-4 xl:h-5 truncate" v-if="flightDetail.airportCodeDestination || flightDetail.Route.length">
          {{ flightDetail.airportCodeDestination ||  flightDetail.Route?.split("-")[1] || "" }}
        </p>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { FlightDetail } from "@/domain/entities/NGen";
import { Options, prop, Vue } from "vue-class-component";
import {
  dateDiffHoursMinute,
  formatDateWithoutTime
} from "@/app/infrastructures/misc/Utils";
import LongArrow from "@/app/ui/components/icons/modules/long-arrow.vue";
class Props {
  flightDetail = prop<FlightDetail>({
    default: new FlightDetail(),
    type: FlightDetail
  });
  flightIndex = prop<number>({
    default: 0,
    type: Number
  });
}
@Options({
  components: { LongArrow },
})
export default class CardDetailFlight extends Vue.with(Props) {
  dateDiffHoursMinute(startDate: any, endDate: any) {
    return dateDiffHoursMinute(startDate, endDate);
  }
  formatDateWithoutTime(value: string): string {
    return formatDateWithoutTime(value);
  }
  formatTimeNumber(time: string) {
    return time?.slice(0, time.length - 3)
  }
}
</script>
