<template>
  <button
    :id="id"
    type="button"
    :class="
      `text-white flex flex-row items-center gap-x-2 justify-center ${
        isDisabled
          ? 'bg-gray-lp-600 border-gray-lp-600 cursor-not-allowed'
          : 'bg-red-lp-100 border-red-lp-100'
      } border text-12px xxl:text-14px py-1.5 xxl:py-3 font-medium rounded-md focus:outline-none ${custom}`
    "
    @click="!isDisabled && onClick()"
    :disabled="isDisabled || isLoading"
  >
    <img
      v-if="iconLeft && !isLoading"
      :src="require(`@/app/ui/assets/svg/${iconLeft}.svg`)"
      class="w-5"
      :alt="iconLeft"
    />
    <div
      v-if="isLoading"
      class="loader rounded-full border-2 border-t-2 h-4 w-4 mx-auto"
    />
    <span
      v-if="!isLoading"
      :class="`${fontBold ? 'font-bold' : 'font-medium'}`"
      >{{ title }}</span
    >
    <img
      v-if="icon && !isLoading"
      :src="require(`@/app/ui/assets/svg/${icon}.svg`)"
      class="w-5"
      :alt="icon"
    />
  </button>
</template>

<script lang="ts">
import { prop, Vue } from "vue-class-component";
class Props {
  id = prop<string>({
    default: "",
    type: String
  });
  title = prop<string>({
    default: "",
    type: String
  });
  custom = prop<string>({
    default: "w-full bg-red-lp-200",
    type: String
  });
  icon = prop<string>({
    default: "",
    type: String
  });
  iconLeft = prop<string>({
    default: "",
    type: String
  });
  onClick = prop<Function>({
    default: null,
    type: Function
  });
  isLoading = prop<boolean>({
    default: false,
    type: Boolean
  });
  isDisabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  fontBold = prop<boolean>({
    default: false,
    type: Boolean
  });
}

export default class ButtonFill extends Vue.with(Props) {}
</script>
