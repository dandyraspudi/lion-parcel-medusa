<template>
  <button
    :id="id"
    type="submit"
    :class="`flex flex-row items-center gap-x-2 justify-center text-12px xxl:text-14px border ${custom} ${colorTextButton} py-1.5 xxl:py-3 font-semibold rounded-md focus:outline-none`"
    @click="onClick()"
    :disabled="isDisabled"
  >
    <img
      v-if="iconLeft"
      :src="require(`@/app/ui/assets/svg/${iconLeft}.svg`)"
      class="w-5"
      :alt="iconLeft"
    />
    <div
      v-if="isLoading"
      class="loader rounded-full border-2 border-t-2 h-4 w-4 mx-auto"
    />
    <span v-if="!isLoading">{{ title }}</span>
    <DownloadDocument v-if="icon === 'document-download'" class="w-3 ml-2" />
    <img
      v-else-if="icon"
      :src="require(`@/app/ui/assets/svg/${icon}.svg`)"
      class="w-5"
      :alt="icon"
    />
  </button>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import DownloadDocument from "@/app/ui/components/icons/modules/download-document.vue";

class Props {
  id = prop<string>({
    default: "",
    type: String
  });
  title = prop<string>({
    default: "",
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
  custom = prop<string>({
    default: "w-full bg-white",
    type: String
  });
  colorTextButton = prop<string>({
    default: "border-red-lp-100 text-red-lp-100",
    type: String
  })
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
}
@Options({
  components: {
    DownloadDocument
  }
})
export default class ButtonOutline extends Vue.with(Props) {}
</script>
