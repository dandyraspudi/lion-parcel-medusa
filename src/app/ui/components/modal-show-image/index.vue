<template>
  <div class="font-montserrat">
    <div
      class="justify-center items-center flex overflow-hidden fixed inset-0 z-50 outline-none focus:outline-none"
    >
      <div
        @click="onClose"
        class="rounded p-2 bg-black-lp-200 opacity-50 hover:opacity-100 cursor-pointer absolute z-50 top-0 right-0 mt-8 mr-8"
      >
        <Close class="w-6 text-white" />
      </div>
      <div
        class="relative w-screen justify-center items-center inline-flex p-200px"
      >
        <img :src="image" alt="" />
      </div>
    </div>
    <div class="opacity-75 fixed inset-0 z-40 bg-black"></div>
  </div>
</template>

<script lang="ts">
import { PropType } from "vue";
import { Vue, Options, prop } from "vue-class-component";
import Close from "@/app/ui/components/icons/modules/close.vue";

class Props {
  image = prop<string>({
    default: "",
    type: String
  });
  onClose = prop<any>({
    default: Function as PropType<() => void>,
    type: Function
  });
}

@Options({
  name: "ImagePreview",
  components: {
    Close
  }
})
export default class extends Vue.with(Props) {}
</script>
