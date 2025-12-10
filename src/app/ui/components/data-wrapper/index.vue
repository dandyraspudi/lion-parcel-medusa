<template>
  <div :class="`${customClass} text-${fontSize}px xxl:text-${fontSize + 2}px`">
    <div
      :class="
        `${borderFailed &&
          'border border-red-lp-100 border-dashed rounded'} ${padded &&
          'pt-2 px-3'}`
      "
    >
      <slot name="label">
        <div class="font-semibold flex flex-row items-center">
          {{ label }}
          <div
            v-if="chip !== ''"
            class="rounded font-normal text-xs px-1 text-12px bg-green-lp-100 text-white ml-3"
          >
            {{ chip }}
          </div>
          <span
            v-show="!!suffix || optional"
            class="text-gray-lp-500 font-normal"
            >&nbsp;({{ suffix || (optional && $t('optional')) }})</span
          >
          <span v-show="asterisk" class="text-red-lp-300 font-normal pl-1"
            >*</span
          >
          <div v-if="!!tooltipDescription" class="relative">
            <img
              :src="
                require(`@/app/ui/assets/svg/${
                  isActiveTooltip ? 'info-red' : 'info'
                }.svg`)
              "
              class="ml-1 h-4 xxl:h-5 cursor-pointer"
              alt="info"
              @mouseenter="toggleTooltip($event)"
              @mouseleave="toggleTooltip($event)"
            />
            <OverlayPanel
              ref="opTooltip"
              appendTo="body"
              class="w-1/4"
              :style="{
                backgroundColor: isDarkMode ? '#4D4D4D' : '#ffffff',
                color: isDarkMode ? '#ffffff' : '#4D4D4D'
              }"
            >
              <div class="w-full flex flex-col text-12px">
                <div class="font-bold">
                  {{ tooltipTitle }}
                </div>
                <div
                  class="py-2 font-normal"
                  v-sanitize-html="tooltipDescription"
                />
              </div>
            </OverlayPanel>
          </div>
        </div>
      </slot>
      <slot>
        <p
          :class="
            customStyleValue ? customStyleValue : 'my-1 font-normal break-words'
          "
        >
          {{ !isDefault ? "" : value || "-" }}
        </p>
        <div class="text-gray-lp-500">
          {{ caption }}
        </div>
      </slot>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import OverlayPanel from "primevue/overlaypanel";

class Props {
  value = prop<string>({
    default: ""
  });
  customClass = prop<string>({
    default: "text-gray-lp-300",
    type: String
  });
  customStyleValue = prop<string>({
    default: ""
  });
  caption = prop<string>({
    default: "",
    type: String
  });
  label = prop<string>({
    default: "",
    type: String
  });
  fontSize = prop<number>({
    default: 12,
    type: Number
  });
  optional = prop<boolean>({
    default: false,
    type: Boolean
  });
  suffix = prop<string>({
    default: "",
    type: String
  });
  tooltipDescription = prop<string>({
    default: "",
    type: String
  });
  tooltipTitle = prop<string>({
    default: "",
    type: String
  });
  asterisk = prop<boolean>({
    default: false,
    type: Boolean
  });
  borderFailed = prop<boolean>({
    default: false,
    type: Boolean
  });
  padded = prop<boolean>({
    default: false,
    type: Boolean
  });
  isDefault = prop<boolean>({
    default: true,
    type: Boolean
  });
  chip = prop<string>({
    default: "",
    type: String
  });
  isDarkMode = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  components: {
    OverlayPanel
  }
})
export default class DataWrapper extends Vue.with(Props) {
  isActiveTooltip = false;
  toggleTooltip(event: any) {
    this.isActiveTooltip = !this.isActiveTooltip;
    const refs: any = this.$refs;
    refs["opTooltip"].toggle(event);
  }
}
</script>

<style scoped>
::v-deep(.custom-list) {
  list-style: disc;
  padding-left: 20px;
}
</style>
