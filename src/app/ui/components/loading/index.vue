<template>
  <div
    ref="modal"
    tabindex="0"
    v-if="modelValue"
    class="justify-center items-center flex"
    :class="isModal ? 'bg-overlay fixed inset-0 z-70' : ''"
  >
    <div class="relative bg-white text-center flex-col py-6 px-12 flex rounded-lg">
      <div class="pt-10 pb-3 px-12">
        <img
          class="h-36 w-36"
          alt="loading"
          src="@/app/ui/assets/gif/genesis-loading.gif"
        />
      </div>
      <div class="text-12px xxl:text-14px pb-10 text-center font-semibold">
        {{ isAuth ? $t("loading") : "Your Request is In Progress" }}
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { getToken } from "@/app/infrastructures/misc/Cookies";
import { Vue, Options } from "vue-class-component";

@Options({
  props: {
    modelValue: {
      required: true
    },
    isModal: {
      default: true,
      type: Boolean
    },
    message: {
      default: "Permintaan sedang diproses",
      type: String
    }
  }
})
export default class Loading extends Vue {
  get isAuth() {
    return getToken();
  }
}
</script>
