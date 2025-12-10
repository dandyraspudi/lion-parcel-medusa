<template>
  <div class="flex flex-row gap-x-3 items-center">
    <div
      :class="
        `${
          initialName(name).color
        } w-8 h-8 font-medium text-12px xxl:text-14px tracking-wider flex flex-col justify-center items-center text-white rounded-full`
      "
    >
      {{ initialName(name).initial }}
    </div>
    <div class="flex flex-col text-left">
      <div class="text-12px xxl:text-14px text-black-lp-200">
        {{ name }}
      </div>
      <div class="text-11px text-gray-lp-1000">
        {{ email }}
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { initialName } from "@/app/infrastructures/misc/Utils";
import { Options, Vue } from "vue-class-component";

@Options({
  name: "InitialName",
  props: {
    name: {
      default: "",
      type: String
    },
    email: {
      default: "",
      type: String
    }
  }
})
export default class extends Vue {
  initialName(name: string): any {
    return initialName(name);
  }
}
</script>
