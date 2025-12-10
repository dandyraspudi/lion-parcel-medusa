<template>
  <div v-show="isAllowWoodPacking && permissionSchedule">
    <div
      v-if="version === 'v1'"
      class="flex flex-row text-12px mt-4 xxl:text-14px space-x-4 items-center"
    >
      <DataWrapper label="Woodpacking" class="w-1/2" optional>
        <div class="p-field-checkbox mt-3 relative">
          <Checkbox
            id="woodpacking"
            :binary="true"
            v-model="value"
            :disabled="isDisabled"
            @change="setValue"
          />
          <label
            class="ml-2 text-14px"
            for="woodpacking"
            :style="`${isDisabled ? `color:#9e9e9e` : ''}`"
          >
            {{ $t("bookingShipment.column.woodPacking") }}
          </label>
        </div>
      </DataWrapper>
    </div>
    <div v-else>
      <div
        :class="`${isDisabled ? 'p-field-checkbox-grey' : 'p-field-checkbox'} mt-5 relative flex flex-row gap-x-2 items-center`"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="49"
          height="46"
          viewBox="0 0 49 46"
          fill="none"
        >
          <rect
            x="1"
            y="9.78418"
            width="35.3711"
            height="35.3711"
            fill="white"
            stroke="black"
          />
          <rect
            x="15.0508"
            y="9.78418"
            width="7.26804"
            height="35.3711"
            fill="white"
            stroke="black"
          />
          <rect
            width="14.5749"
            height="35.3711"
            transform="matrix(0.797867 -0.602833 0 1 36.3711 9.78662)"
            fill="white"
            stroke="black"
          />
          <rect
            width="4.85831"
            height="35.3711"
            transform="matrix(0.797867 -0.602833 0 1 40.7305 6.4917)"
            fill="#B82025"
            stroke="black"
          />
          <rect
            width="14.5749"
            height="7.23218"
            transform="matrix(0.797867 -0.602833 0 1 36.3711 9.78662)"
            fill="white"
            stroke="black"
          />
          <rect
            width="14.5749"
            height="7.23218"
            transform="matrix(0.797867 -0.602833 0 1 36.3711 37.9521)"
            fill="white"
            stroke="black"
          />
          <rect
            x="27.9766"
            y="13.3125"
            width="4.84777"
            height="32.3707"
            transform="rotate(43.1142 27.9766 13.3125)"
            fill="#B82025"
            stroke="black"
          />
          <rect
            x="32.0078"
            y="36.2861"
            width="4.84777"
            height="32.3707"
            transform="rotate(134.011 32.0078 36.2861)"
            fill="#B82025"
            stroke="black"
          />
          <rect
            x="29.1016"
            y="9.78418"
            width="7.26804"
            height="35.3711"
            fill="white"
            stroke="black"
          />
          <rect
            x="1"
            y="9.78418"
            width="7.26804"
            height="35.3711"
            fill="white"
            stroke="black"
          />
          <rect
            x="1"
            y="9.78418"
            width="35.3711"
            height="7.26804"
            fill="white"
            stroke="black"
          />
          <rect
            x="1"
            y="37.8872"
            width="35.3711"
            height="7.26804"
            fill="white"
            stroke="black"
          />
          <circle
            cx="33.4653"
            cy="12.6914"
            r="1.10361"
            fill="#B82025"
            stroke="black"
            stroke-width="0.7"
          />
          <circle
            cx="3.90673"
            cy="12.6914"
            r="1.10361"
            fill="#B82025"
            stroke="black"
            stroke-width="0.7"
          />
          <circle
            cx="3.90673"
            cy="42.248"
            r="1.10361"
            fill="#B82025"
            stroke="black"
            stroke-width="0.7"
          />
          <circle
            cx="33.4653"
            cy="42.248"
            r="1.10361"
            fill="#B82025"
            stroke="black"
            stroke-width="0.7"
          />
          <path
            d="M12.7578 1.0625H47.8514L36.0933 9.88106H0.999735L12.7578 1.0625Z"
            fill="white"
            stroke="black"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <path
            d="M8.88281 3.96973H43.9764L39.9709 6.97385H4.87731L8.88281 3.96973Z"
            fill="#B82025"
            stroke="black"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
        </svg>
        <Checkbox
          id="woodpacking"
          :binary="true"
          v-model="value"
          :disabled="isDisabled"
          @change="setValue"
        />
        <label
          class="ml-2 text-14px"
          for="woodpacking"
          :style="`${isDisabled ? `color:#9e9e9e` : ''}`"
        >
          {{ $t("bookingShipment.column.woodPacking") }}
        </label>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, prop, Options } from "vue-class-component";
import Checkbox from "primevue/checkbox";
import { ConfigPriceWoodpackingController } from "@/app/ui/controllers/ConfigPriceWoodpackingController";
import {
  WoodpackingAvailableCities,
  WoodpackingData,
} from "@/domain/entities/ConfigWoodpacking";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";

class Props {
  modelValue = prop<boolean>({
    default: false,
    type: Boolean,
  });
  city = prop<string>({
    default: "",
    type: String,
  });
  isDisabled = prop<boolean>({
    default: false,
    type: Boolean,
  });
  eligibleAccess = prop<boolean>({
    default: false,
    type: Boolean,
  });
  eligibleAccessForShipment = prop<boolean>({
    default: false,
    type: Boolean,
  });
  version = prop<string>({
    default: "v1",
    type: String,
  });
}

@Options({
  emits: ["setFocus"],
  components: {
    Checkbox,
  },
})
export default class Woodpacking extends Vue.with(Props) {
  value = this.modelValue;
  setValue() {
    this.$emit("update:modelValue", this.value);
    this.$emit("setFocus", true);
  }

  mounted() {
    this.getConfig();
  }

  isAllowWoodPacking = false;
  async getConfig() {
    const res: WoodpackingData = await ConfigPriceWoodpackingController.getDetailWoopacking(
      {
        id: 3,
      }
    );

    this.isAllowWoodPacking = this.allowWodpacking(
      res.woodpackingAvailableCities
    );
  }

  allowWodpacking(data: any) {
    return !!data.find(
      (item: WoodpackingAvailableCities) =>
        item.cityCode === this.city || item.cityCode === "ALL"
    );
  }

  resetData() {
    this.value = false;
  }

  get permissionSchedule() {
    return FlagsMedusa.flag_booking_woodpacking_enable.isEnabled() && (this.eligibleAccess  || this.eligibleAccessForShipment);
  }
}
</script>
