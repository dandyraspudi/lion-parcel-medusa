<template>
  <div 
    class="inline-flex flex-col relative"
    v-click-outside="
      () => {
        if (openFilter) {
          openFilter = false;
        }
        if (airportFilter) {
          airportFilter = false
        }
      }
    "
  >
    <div class="flex flex-row pt-1 pb-3">
      <div v-if="error !== 'server' && error !== 'internet' && !isLoading" class="flex flex-row mt-3 gap-x-4">
        <div class="relative">
          <LpButton 
            :title="`Bandara ${listAirportFilterCounter}`"
            :icon="isListAirportFilterFilled ? 'chevron-down-red' : 'chevron-down-new'"
            fontWeight="semibold"
            sizeIcon="18px"
            :customClass="`border ${isListAirportFilterFilled ? 'border-pink-lp-300 bg-pink-lp-500 text-red-lp-1500' : 'border-gray-lp-200 bg-gray-lp-1000 text-gray-lp-300'}`"
            @click="
              () => {
                airportFilter = !airportFilter
                openFilter = false
                localListAirportOrigin = listAirportOrigin
                localListAirportDestination = listAirportDestination
              }
            "
          />
          <div
            class="w-300px absolute z-50 mt-2 left-0 top-full"
            v-if="airportFilter && !isLoading"
          >
            <div class="bg-white border border-gray-lp-400 rounded-md overflow-x-show" >
              <div class="my-3 ml-4 font-semibold text-base ">Bandara asal</div>
              <div class="border-t border-gray-lp-400"/>
              <div class="my-3 mx-4">
                <div>
                  <div
                    v-for="(item, index) in mapOriginAirport"
                    :key="index"
                    class="w-full flex p-field-checkbox mt-1.5 justify-between"
                  >
                    <label :for="`airportOrigin${index}`" class="ml-2.5 text-sm text-black-lp-300">{{
                      item
                    }}</label>
                    <Checkbox
                      :id="`airportOrigin${index}`"
                      name="airportOrigin"
                      :value="item"
                      v-model="localListAirportOrigin"
                    />
                  </div>
                </div>
              </div><div class="my-3 ml-4 font-semibold text-base ">Bandara tujuan</div>
              <div class="border-t border-gray-lp-400"/>
              <div class="my-3 mx-4">
                <div>
                  <div
                    v-for="(item, index) in mapDestinationAirport"
                    :key="index"
                    class="w-full flex p-field-checkbox mt-1.5 justify-between"
                  >
                    <label :for="`airportDestination${index}`" class="ml-2.5 text-sm text-black-lp-300">{{
                      item
                    }}</label>
                    <Checkbox
                      :id="`airportDestination${index}`"
                      name="airportDestination"
                      :value="item"
                      v-model="localListAirportDestination"
                    />
                  </div>
                </div>
              </div>
              <div>
                <div class="border-t border-gray-lp-400"/>
                <div class="flex z-50 sticky bottom-0 pb-2 mx-4 bg-white">
                  <div class="w-6/12 pl-2 pr-1 mt-2">
                    <LpButton
                      color="white"
                      textColor="red-lp-100"
                      title="Reset"
                      customClass="border border-white"
                      outline
                      isWidthFull
                      fontWeight="semibold"
                      textSize="14"
                      @click="
                        () => {
                          airportFilter = false;
                          localListAirportOrigin = []
                          localListAirportDestination = []
                          listAirportOrigin = []
                          listAirportDestination = []
                        }
                      "
                    />
                  </div>
                  <div class="w-6/12 pr-2 pl-1 mt-2">
                    <LpButton
                      color="red-lp-100"
                      textColor="white"
                      title="Terapkan"
                      isWidthFull
                      fontWeight="semibold"
                      textSize="14"
                      @click="
                        () => {
                          listAirportOrigin = localListAirportOrigin
                          listAirportDestination = localListAirportDestination
                          airportFilter = false
                        }
                      "
                    />
                  </div>
                </div>
              </div>
              <slot></slot>
            </div>
          </div>
        </div>
        <LpButton 
          id="filter_sort_arr_dep_flight_schedule"
          :title="`Transit ${transitFilterCounter}`"
          :iconLeft="isTransitFilterFilled ? '' : 'plane-booking-gray'"
          :icon="isTransitFilterFilled ? 'chevron-down-red' : 'chevron-down-new'"
          :customClass="`border ${isTransitFilterFilled ? 'border-pink-lp-300 bg-pink-lp-500 text-red-lp-1500' : 'border-gray-lp-200 bg-gray-lp-1000 text-gray-lp-300'}`"
          sizeIcon="18px"
          fontWeight="semibold"
          @click="
            () => {
              openFilter = !openFilter
              isSortFilter = false
              airportFilter = false
            }
          "
        />
        <LpButton 
          id="filter_sort_arr_dep_flight_schedule"
          :title="selectedFlightSortName"
          :iconLeft="flightTime ? 'sort-filter-red' : 'sort-filter-gray'"
          :customClass="`border border-gray-lp-200 ${flightTime ? 'bg-pink-lp-500 text-red-lp-1500' : 'bg-gray-lp-1000 text-gray-lp-300'}`"
          sizeIcon="18px"
          fontWeight="semibold"
          @click="
            () => {
              openFilter = !openFilter
              isSortFilter = true
              airportFilter = false
            }
          "
        />
      </div>
    </div>
    <div
      class="w-300px absolute z-50 mt-2 right-0 top-full"
      v-if="openFilter && !isLoading"
    >
      <div class="bg-white border border-gray-lp-400 rounded-md overflow-x-show" >
        <div class="my-3 ml-4 font-semibold text-base ">{{ isSortFilter ? "Urutkan" : "Transit" }}</div>
        <div class="border-t border-gray-lp-400"/>
        <div class="my-3 mx-4">

          <div v-if="isSortFilter">
            <div
              v-for="option in arrivalAndDepartureOptions"
              :key="option.value"
              class="flex flex-col gap-y-4 mx-2 my-4"
            >
              <div class="w-full flex flex-row justify-between">
                <label :for="`radio-${option.value}`" class="cursor-pointer">{{
                  option.name
                }}</label>
                <RadioButton
                  :id="`radio-${option.value}`"
                  name="flight-time"
                  :value="option.value"
                  v-model="flightTime"
                  @change="
                    () => {
                      openFilter = false
                    }
                  "
                />
              </div>
            </div>
          </div>
          <div v-else>
            <div
              v-for="(item, index) in transitOptions"
              :key="index"
              class="w-full flex p-field-checkbox mt-1.5 justify-between"
            >
              <label :for="`transit${index}`" class="ml-2.5 text-sm text-black-lp-300">{{
                item.name
              }}</label>
              <Checkbox
                :id="`transit${index}`"
                name="transit"
                :value="item.value"
                v-model="localTransitNumber"
              />
            </div>
          </div>
        </div>
        <div v-show="!isSortFilter">
          <div class="border-t border-gray-lp-400"/>
          <div class="flex z-50 sticky bottom-0 pb-2 mx-4 bg-white">
            <div class="w-6/12 pl-2 pr-1 mt-2">
              <LpButton
                color="white"
                textColor="red-lp-100"
                title="Reset"
                customClass="border border-white"
                outline
                isWidthFull
                fontWeight="semibold"
                textSize="14"
                @click="
                  () => {
                    openFilter = false;
                    localTransitNumber = []
                    transitNumber = []
                  }
                "
              />
            </div>
            <div class="w-6/12 pr-2 pl-1 mt-2">
              <LpButton
                color="red-lp-100"
                textColor="white"
                title="Terapkan"
                isWidthFull
                fontWeight="semibold"
                textSize="14"
                @click="
                  () => {
                    transitNumber = localTransitNumber
                    openFilter = false
                  }
                "
              />
            </div>
          </div>
        </div>
        <slot></slot>
      </div>
    </div>
  </div>

  <StatusHandler
    v-if="isLoading || error || isEmpty"
    :icon="iconStatus"
    :customHeaderMessage="headerMessage"
    :customMessage="bodyMessage"
    :buttonAction="!isLoading"
    :isLoading="isLoading"
    :buttonTitle="buttonTitle"
    :buttonIconLeft="buttonIconLeft"
    buttonTextColor="white"
    :customIconClass="`${isEmpty && 'h-36 w-36'} mt-6`"
    @action="onActionButtonClicked"
  />
  <div v-else class="grid w-full gap-3">
    <div class="overflow-x-auto space-y-3 pt-1 px-2 pb-4">
      <ScheduleCardV2
        v-if="flightsETA"
        :dataFlight="flightsETA"
        :totalFlight="data.length"
        isEta
      />
      <ScheduleCardV2
        v-if="flightsOnTime"
        :dataFlight="flightsOnTime"
        :totalFlight="data.length"
        isOnTime
      />
      <div v-if="filteredFlightSchedules" class="font-bold text-black text-base mt-3">Semua penerbangan</div>
      <ScheduleCardV2
        v-for="(flightData, index) of filteredFlightSchedules"
        v-show="isFilterFlight(flightData)"
        :key="flightData.orderId"
        :dataFlight="flightData"
        :index="index"
        :totalFlight="data.length"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from 'vue-class-component';
import StatusHandler from '@/app/ui/components/status-handler/index.vue';
import LpButton from '@/app/ui/components/lp-button/index.vue';
import Checkbox from 'primevue/checkbox';
import RadioButton from "primevue/radiobutton";
import { SearchFlight } from '@/domain/entities/Cargo';
import ScheduleCardV2 from './schedule-card-v2.vue';
import { CargoController } from '@/app/ui/controllers/CargoController';

class Props {
  isLoading = prop<boolean>({
    type: Boolean,
    default: false
  });
  error = prop<string>({
    type: String,
    default: ""
  });
  data = prop<SearchFlight[]>({
    default: () => [],
    type: Object
  });
  flightRecommendation = prop<SearchFlight[]>({
    default: () => [],
    type: Object
  });
}

@Options({
  emits: ["onChangeSearch", "onReload"],
  components: {
    StatusHandler,
    Checkbox,
    RadioButton,
    ScheduleCardV2
  }
})

export default class LayoutSchedule extends Vue.with(Props) {
  openFilter = false;
  isSortFilter = true;
  localTransitNumber: any[] = [];
  transitNumber: any[] = [];
  flightTime = "";
  airportFilter = false;
  localListAirportOrigin: any[] = [];
  localListAirportDestination: any[] = [];
  listAirportOrigin: any[] = [];
  listAirportDestination: any[] = [];

  transitOptions = [
    {
      name: "Langsung",
      value: 0
    },
    {
      name: "1 transit",
      value: 1
    },
    {
      name: "≥ 2 transit",
      value: 2
    }
  ];

  arrivalAndDepartureOptions = [
    {
      name: "Kedatangan tercepat",
      value: "arrival_time"
    },
    {
      name: "Keberangkatan tercepat",
      value: "departure_time"
    },
    {
      name: "Leg terpendek",
      value: "shortest_lag"
    }
  ]

  get selectedFlightSortName() {
    return this.arrivalAndDepartureOptions.find(item => item.value === this.flightTime)?.name || 'Urutkan'
  }

  get transitFilterCounter() {
    return this.transitNumber.length > 0 ? `(${this.transitNumber.length})` : ''
  }

  get isTransitFilterFilled() {
    return this.transitNumber.length > 0
  }
  
  get headerMessage() {
    const message = ({
      loading: "Daftar jadwal pesawat sedang dimuat",
      internet: "Jaringan internet terputus",
      server: "Terjadi gangguan sistem",
      empty: "Jadwal keberangkatan kargo pesawat tidak tersedia"
    }) as any
    return this.isLoading ? message['loading'] : this.isEmpty? message['empty'] : message[this.error];
  }

  get bodyMessage() {
    const message = ({
      loading: "Kami sedang mencari jadwal yang sesuai untuk Anda.",
      internet: 'Periksa jaringan internal Anda lalu klik "Muat ulang".',
      server: 'Klik "Muat ulang" atau coba beberapa saat lagi.',
      empty: "Ubah & cek kembali pencarian jadwal pesawat Anda."
    }) as any
    return this.isLoading ? message['loading'] : this.isEmpty? message['empty'] : message[this.error];
  }

  get iconStatus() {
    const icon = ({
      internet: "error-internet",
      server: "error-token-ngen",
      empty: "empty-flight-schedule"
    }) as any
    return this.isEmpty ? icon['empty'] : icon[this.error];
  }

  get buttonTitle() {
    const title = ({
      internet: "Muat ulang",
      server: "Muat ulang",
      empty: "Ubah pencarian"
    }) as any
    return this.isEmpty ? title['empty'] : title[this.error];
  }

  get buttonIconLeft() {
    return !this.isEmpty && "refresh-white";
  }

  private compareByTime(a: SearchFlight, b: SearchFlight): number {
    return this.flightTime === "shortest_lag" 
      ? this.compareByTransit(a, b) 
      : this.flightTime === "departure_time"
      ? a.departureTime - b.departureTime
      : a.arrivalTime - b.arrivalTime;
  }

  private compareByOriginMatch(a: SearchFlight, b: SearchFlight): number {
    const aMatches = a.originAirportCode === CargoController.form.airportOrigin.airportCode;
    const bMatches = b.originAirportCode === CargoController.form.airportOrigin.airportCode;

    if (aMatches && !bMatches) return -1;
    if (!aMatches && bMatches) return 1;
    return 0;
  }

  private compareByDestinationMatch(a: SearchFlight, b: SearchFlight): number {
    const selectedDestination = CargoController.form.airportDestination.airportCode;

    const aMatches = a.destinationAirportCode === selectedDestination;
    const bMatches = b.destinationAirportCode === selectedDestination;

    if (aMatches && !bMatches) return -1;
    if (!aMatches && bMatches) return 1;
    return 0;
  }

  private compareByTransit(a: SearchFlight, b: SearchFlight): number {
    const transitComparison = a.transitNumber - b.transitNumber;
  
    // If transit numbers are different, return the transit comparison
    if (transitComparison !== 0) {
      return transitComparison;
    }
    
    // If transit numbers are the same, then compare by arrival time (earliest arrival first)
    return a.arrivalTime - b.arrivalTime;
  }

  get filteredFlightSchedules() {
    if (!this.data.length) return [];
    const newData = this.data.sort((a: SearchFlight, b: SearchFlight) => {
      const originComparison = this.compareByOriginMatch(a, b);
      const destinationComparison = this.compareByDestinationMatch(a, b);
      return originComparison || destinationComparison || this.compareByTime(a, b);
    }).filter((item) => !this.flightRecommendation.flatMap((recomendation) => recomendation.uniqueId).includes(item.uniqueId));
    return newData;
  }

  isFilterFlight(item: SearchFlight) {
    const originPass = this.listAirportOrigin.length 
      ? this.listAirportOrigin.includes(item.originAirportCode) 
      : true;
    
    const destinationPass = this.listAirportDestination.length 
      ? this.listAirportDestination.includes(item.destinationAirportCode) 
      : true;

    const transitPass = this.transitNumber.length
      ? this.transitNumber.some((t: number) =>
          t === 2 ? item.transitNumber >= 2 : item.transitNumber === t
        )
      : true;

    return originPass && destinationPass && transitPass;
  }

  get isEmpty() {
    return this.filteredFlightSchedules.length === 0 && this.error === "";
  }

  onActionButtonClicked() {
    if (this.isEmpty) {
      this.$emit("onChangeSearch");
    } else {
      this.$emit("onReload");
    }
  }

  get mapOriginAirport() {
    return Array.from(new Set(this.data.map((item: SearchFlight) => item.originAirportCode)));
  }

  get mapDestinationAirport() {
    return Array.from(new Set(this.data.map((item: SearchFlight) => item.destinationAirportCode)));
  }

  get isListAirportFilterFilled() {
    return this.listAirportOrigin.length || this.listAirportDestination.length > 0
  }

  get listAirportFilterCounter() {
    return this.listAirportOrigin.length || this.listAirportDestination.length ? `(${this.listAirportOrigin.length + this.listAirportDestination.length})` : ''
  }

  get flightsETA() {
    return this.flightRecommendation?.[0] ?? null;
  }

  get flightsOnTime() {
    return this.flightRecommendation?.[1] ?? null;
  }
}
</script>
