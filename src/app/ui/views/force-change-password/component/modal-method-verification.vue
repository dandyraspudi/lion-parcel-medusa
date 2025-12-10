<template>
  <div class="font-montserrat">
    <div
      class="
        justify-center
        items-center
        py-6
        flex
        overflow-hidden
        fixed
        inset-0
        z-40
        outline-none
        focus:outline-none
      "
    >
      <div
        style="width: 510px"
        :class="
          ` relative max-h-full flex flex-col justify-between bg-white rounded`
        "
      >
        <slot>
          <div class="p-4 pb-0 rounded-t">
            <div class="inline-flex w-full justify-end">
              <img
                src="@/app/ui/assets/svg/x-gray.svg"
                class="w-6 cursor-pointer"
                @click="onClose"
                alt="x"
              />
            </div>
            <div class="flex flex-col items-center mt-2">
              <img
                src="@/app/ui/assets/svg/logo-genesis-with-text.svg"
                class="w-32 xxl:w-36"
                alt="logo genesis"
              />
              <div class="font-semibold text-24px mt-4 text-black-lp-100">
                {{ title }}
              </div>
            </div>
          </div>
          <div
            class="overflow-auto px-10 py-4 content"
            style="max-height: 40rem"
          >
            <slot name="content" />
          </div>
        </slot>
      </div>
    </div>
    <div class="opacity-75 fixed inset-0 z-30 bg-black"></div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";

class Props {
  title = prop<string>({
    default: "",
    type: String
  });
  onClose = prop<Function>({
    default: null,
    type: Function
  });
}
@Options({
  name: "ModalOtherMethod"
})
export default class extends Vue.with(Props) {}
</script>

<style>
/* Scroll content */
.content::-webkit-scrollbar {
  background: transparent;
  width: 5px;
  left: -10px;
}
.content::-webkit-scrollbar-track {
  background: transparent;
}
.content::-webkit-scrollbar-thumb {
  width: 5px;
  background: #d4d5d8;
  @apply rounded-lg;
}
.content::-webkit-scrollbar-corner {
  background-color: transparent;
}
</style>
