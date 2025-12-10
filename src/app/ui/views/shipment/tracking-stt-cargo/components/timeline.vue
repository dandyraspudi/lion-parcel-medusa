<template>
  <div class="w-full flex flex-row mb-3 md:mb-0">
    <div
      :class="`w-20 pr-1 md:pr-0 md:w-1/12 text-12px ${
        active ? 'text-gray-lp-300' : 'text-gray-lp-800'
      }  text-right pr-3 mt-1`"
    >
      <div class="font-bold w-20 pr-1 md:pr-0 md:w-auto" v-sanitize-html="time" />
      <div v-if="!!internationalTime" class="text-10px text-gray-lp-600">Waktu <br> Internasional</div>
    </div>

    <div class="w-11/12 flex">
      <div class="flex flex-col px-1 mt-1">
        <div class="flex items-center justify-center">
          <div
            :class="`w-4 h-4 ${
              active ? 'bg-red-lp-300' : 'bg-gray-lp-1300'
            }  rounded-full`"
          ></div>
        </div>
        <div class="flex items-center justify-center timeline-mobile">
          <div
            v-if="isVerticalLine"
            :class="
              `w-0.5 h-12 border-2 border-gray-lp-1300 my-1 rounded-md vertical-line-mobile`
            "
          ></div>
          <div
            v-if="isHalfVerticalLine"
            :class="`w-0.5 h-full md:h-2 border-2 border-gray-lp-1300 my-1 rounded-md vertical-line-mobile`"
          ></div>
        </div>
      </div>

      <div class="pl-2">
        <div class="flex md:items-center items-baseline flex-col md:flex-row mt-1 md:mt-0">
          <div class="flex flex-row">
            <div
              :class="`text-12px font-bold ${
                active ? 'text-gray-lp-300' : 'text-gray-lp-800'
              }`"
            >
              {{ status }}
            </div>
            <TooltipV2
              :description="tooltip"
              widthIcon="w-4"
              adjustedPosition="flex items-center"
            />
          </div>
          <div
            :class="`hidden md:flex text-16px pl-1 font-bold ${
              active ? 'text-gray-lp-300' : 'text-gray-lp-800'
            }`"
          >
            I
          </div>
          <div class="flex flex-row mt-2 md:mt-0 items-center">
            <div class="w-5 flex">
              <Icons
                name="user"
                :class="`w-5 ${active ? 'text-gray-lp-300' : 'text-gray-lp-800'}`"
              />
            </div>
            <div
              :class="`ml-2 md:ml-0 text-12px font-medium ${
                active ? 'text-gray-lp-300' : 'text-gray-lp-800'
              }`"
              v-html="transitLocation"
            />
            <div
              v-if="districtCity"
              :class="`hidden md:flex text-16px pl-1 font-medium ${
                active ? 'text-gray-lp-300' : 'text-gray-lp-800'
              }`"
            >
              I
            </div>
          </div>
          <div class="flex flex-row my-1 md:my-0 items-center">
            <div class="w-5 flex">
              <Icons
                v-if="districtCity"
                name="maps"
                :class="`w-5 md:pl-1 ${
                  active ? 'text-gray-lp-300' : 'text-gray-lp-800'
                }`"
              />
            </div>
            <div
              v-if="districtCity"
              :class="`ml-2 md:ml-0 text-12px font-medium ${
                active ? 'text-gray-lp-300' : 'text-gray-lp-800'
              }`"
            >
              {{ districtCity }}
            </div>
          </div>
        </div>
        <div class="flex">
          <div
            :class="`text-12px font-normal ${
              active ? 'text-gray-lp-300' : 'text-gray-lp-800'
            }`"
            onClick
          >
            <div v-sanitize-html="description" @click="onClickValue" />
            <a
              v-if="proofPod"
              class="text-red-lp-300 font-normal cursor-pointer hover:underline"
              @click="onClickValue"
              >Lihat bukti pengiriman</a
            >
            <a
              v-if="proofAdjustBook"
              class="text-red-lp-300 font-normal cursor-pointer hover:underline"
              @click="onClickValue"
              >Lihat bukti foto perubahan berat</a
            >
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import { TrackingSttListHistory } from "@/domain/entities/TrackingStt";

class Props {
  item = prop<TrackingSttListHistory>({
    default: TrackingSttListHistory,
    type: TrackingSttListHistory,
  });
  time = prop<string>({
    default: "",
    type: String,
  });
  active = prop<boolean>({
    default: false,
    type: Boolean,
  });
  status = prop<string>({
    default: "",
    type: String,
  });
  transitLocation = prop<string>({
    default: "",
    type: String,
  });
  districtCity = prop<string>({
    default: "",
    type: String,
  });
  description = prop<string>({
    default: "",
    type: String,
  });
  tooltip = prop<string>({
    default: "",
    type: String,
  });
  proofPod = prop<boolean>({
    default: false,
    type: Boolean,
  });
  proofAdjustBook = prop<boolean>({
    default: false,
    type: Boolean,
  });
  internationalTime = prop<string>({
    default: "",
    type: String,
  });
  isVerticalLine = prop<boolean>({
    default: false,
    type: Boolean,
  });
  isHalfVerticalLine = prop<boolean>({
    default: false,
    type: Boolean,
  });
}

@Options({
  name: "Timeline",
  emits: ["onClickValue"],
})
export default class extends Vue.with(Props) {
  onClickValue() {
    this.$emit("onClickValue", this.item);
  }
}
</script>
<style scoped>
@media (max-width: 768px) {
  .timeline-mobile {
    @apply h-full;
  }
  
  .timeline-mobile .vertical-line-mobile {
    @apply h-full mt-3;
  }
}
</style>
