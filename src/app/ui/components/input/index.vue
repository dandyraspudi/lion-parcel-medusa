<template>
  <div>
    <div class="inline-block relative w-full" v-if="isPassword">
      <input
        :type="passwordType"
        :v-model="password"
        :placeholder="placeholder"
        class="w-full mt-4 h-10 pl-4 border shadow-md font-montserrat focus:outline-none"
        :class="{
          'border-red-lp-700': errorPassword,
          'border-2': !errorPassword
        }"
      />
      <button
        @click="showPassword"
        class="cursor-pointer absolute inset-y-0 right-0 flex items-center px-6 pt-4 text-gray-500 focus:outline-none"
      >
        <img
          v-if="iconType === 'eye'"
          src="@/app/ui/assets/svg/eye.svg"
          alt=""
          class="h-6"
        />
        <img
          v-else
          src="@/app/ui/assets/svg/invisible.svg"
          alt=""
          class="h-6"
        />
      </button>
      <div
        v-show="errorPassword"
        class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 mr-10 mt-4"
      >
        <img
          src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
          class="w-5 mr-3"
          alt="warning"
        />
      </div>
    </div>
    <div class="inline-block relative w-full" v-else>
      <input
        type="text"
        :v-model="value"
        :placeholder="placeholder"
        class="w-full h-10 pl-4 border shadow-md font-montserrat focus:outline-none"
        :class="{
          'border-red-700': errorValue,
          'border-2': !errorValue
        }"
      />
      <div
        v-show="errorValue"
        class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700"
      >
        <img
          src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
          class="w-5 mr-3"
          alt="warning"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";

@Options({
  name: "Input",
  props: {
    isPassword: {
      default: false,
      type: Boolean
    },
    placeholder: {
      default: "",
      type: String
    },
    password: {
      default: "",
      type: String
    },
    value: {
      default: "",
      type: String
    },
    errorPassword: {
      default: false,
      type: Boolean
    },
    errorValue: {
      default: false,
      type: Boolean
    }
  }
})
export default class extends Vue {
  public passwordType = "password";
  public iconType = "eye-slash";

  public showPassword() {
    if (this.passwordType === "password" && this.iconType === "eye-slash") {
      this.passwordType = "text";
      this.iconType = "eye";
    } else {
      this.passwordType = "password";
      this.iconType = "eye-slash";
    }
  }
}
</script>
