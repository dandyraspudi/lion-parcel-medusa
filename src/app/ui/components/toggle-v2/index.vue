<template>
  <div class="flex flex-row items-center">
    <button
      tabindex="0"
      @click="onChange"
      :class="
        `toggle-switch flex ${
          disabled ? 'cursor-not-allowed' : 'cursor-pointer'
        } ${
          modelValue
            ? `toggle-active ${styleActive || 'bg-red-lp-100'}`
            : `${styleInactive || 'bg-gray-lp-200'}`
        }`
      "
    >
      <div class="toggle-knob bg-white inline-block"></div>
    </button>
    <template v-if="customLabel">
      <slot name="custom-label" />
    </template>
    <div v-else class="ml-2">
      {{ modelValue ? textActive : textInactive }}
    </div>
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";

class Props {
  modelValue = prop<boolean>({
    default: false
  });
  isConfirm = prop<boolean>({
    type: Boolean,
    default: false
  });
  disabled = prop<boolean>({
    default: false
  });
  title = prop<string>({
    default: ""
  });
  textActive = prop<string>({
    default: ""
  });
  textInactive = prop<string>({
    default: ""
  });
  styleActive = prop<string>({
    default: ""
  });
  styleInactive = prop<string>({
    default: ""
  });
  customLabel = prop<boolean>({
    default: false
  });
}

@Options({
  name: "Toggle"
})
export default class extends Vue.with(Props) {
  onChange() {
    if (!this.disabled) {
      console.log(this.isConfirm ? this.modelValue : !this.modelValue)
      this.$emit(
        "update:modelValue",
        this.isConfirm ? this.modelValue : !this.modelValue
      );
    }
  }

  onKeydown(event: KeyboardEvent) {
    console.log("event: ", event)
    if (event.code == "Space") {
      console.log("?")
      this.onChange()
    };
  }
}
</script>

<style>
/* Toggle */
.toggle-switch,
.toggle-switch .toggle-knob {
  -moz-transition: all 0.2s ease-in;
  -webkit-transition: all 0.2s ease-in;
  -o-transition: all 0.2s ease-in;
  transition: all 0.2s ease-in;
}

.toggle-switch {
  height: 30px;
  width: 55px;
  margin: 2px;
  margin-bottom: 5px;
  border-radius: 30px;
  border: solid 1px #d2d6de;
  box-shadow: inset 1px 1px 9px -3px rgba(4, 4, 4, 0.08),
    1px 2px 6px -2px rgba(0, 0, 0, 0.01);
}

.toggle-switch .toggle-knob {
  width: 28px;
  height: 26px;
  border: solid 1px rgba(126, 126, 126, 0.07);
  box-shadow: 0 1px 3px rgba(107, 106, 106, 0.26),
    0 5px 1px rgba(107, 106, 106, 0.13);
  border-radius: 26px;
  margin: 1px 1px;
}

.toggle-switch.toggle-active {
  border: solid 1px transparent;
}

.toggle-switch.toggle-active .toggle-knob {
  margin-left: 24px;
}
</style>
