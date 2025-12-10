<template>
  <Card>
    <div :class="`${customClass} px-4 py-2`">
      <div v-if="isLoading" class="space-y-2">
        <skeleton width="75%" height="1.3rem" />
        <div class="flex flex-row justify-between">
          <skeleton width="32%" height="1.8rem" />
          <skeleton width="15%" height="1.8rem" />
        </div>
        <skeleton width="60%" height="1rem" />
      </div>
      <div v-else class="flex flex-row justify-between">
        <!-- Left Side -->
        <img
          v-if="iconLeft"
          :src="require(`@/app/ui/assets/svg/${iconLeft}.svg`)"
          class="mr-6 w-8 xxl:w-10 py-2"
          alt="left"
        />

        <!-- Center Side -->
        <div class="flex flex-col space-y-1">
          <div
            class="text-black-lp-300 font-semibold flex flex-row items-center"
          >
            <span :style="`font-size: ${textSize}px`">{{ title }}</span>
            <div v-if="isTooltip" class="ml-1 relative">
              <OverlayPanel ref="opTooltip" appendTo="body">
                <div
                  v-if="isActiveTooltip && !isArrowRight"
                  class="font-normal text-12px text-gray-lp-600 font-montserrat"
                  style="width: 220px"
                >
                  {{ tooltipDescription }}
                </div>
              </OverlayPanel>
              <img
                :src="
                  require(`@/app/ui/assets/svg/${
                    isActiveTooltip ? 'info-red' : 'info'
                  }.svg`)
                "
                class="ml-2 w-5 cursor-pointer"
                @mouseenter="toggleTooltipHeader($event)"
                @mouseleave="toggleTooltipHeader($event)"
                alt="info"
              />
              <Tooltip
                v-if="isActiveTooltip && isArrowRight"
                :message="tooltipDescription"
                footer=""
                customClass="px-4 py-1"
                style="width: 220px; margin-left: 2.6em; margin-top: -2.4em"
              />
            </div>
          </div>
          <slot />
        </div>

        <!-- Right Side -->
        <img
          v-if="iconRight"
          :src="require(`@/app/ui/assets/svg/${iconRight}.svg`)"
          class="ml-6 w-8 xxl:w-10 py-2"
          alt="right"
        />
      </div>
    </div>
  </Card>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import OverlayPanel from "primevue/overlaypanel";
import Skeleton from "@/app/ui/components/skeleton/index.vue";

@Options({
  components: {
    Tooltip,
    Title,
    OverlayPanel,
    Skeleton
  },
  props: {
    title: {
      default: "",
      type: String
    },
    textSize: {
      default: "12",
      type: String
    },
    tooltipDescription: {
      default: "",
      type: String
    },
    customClass: {
      default: "",
      type: String
    },
    iconLeft: {
      default: "",
      type: String
    },
    iconRight: {
      default: "",
      type: String
    },
    isTooltip: {
      default: false,
      type: Boolean
    },
    isArrowRight: {
      default: false,
      type: Boolean
    },
    isLoading: {
      default: false,
      type: Boolean
    }
  }
})
export default class Card extends Vue {
  props: any = this.$props;
  isActiveTooltip = false;

  toggleTooltipHeader(event: any) {
    this.isActiveTooltip = !this.isActiveTooltip;

    if (!this.props.isArrowRight) {
      const refs: any = this.$refs;
      refs["opTooltip"].toggle(event);
    }
  }
}
</script>
