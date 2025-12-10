<template>
  <div
    class="
      flex flex-row
      bg-gray-lp-200
      w-200px
      m-5
      text-center
      rounded-md
      border border-gray-lp-400
    "
  >
    <div class="text-24px text-center w-48 " v-if="captcha && captcha.length">
      <div
        v-for="(c, i) in captcha"
        :key="i"
        :style="{
          fontSize: getFontSize() + 'px',
          fontWeight: 800,
          transform: 'rotate(' + getRotationAngle() + 'deg)'
        }"
        class="inline-block tracking-wides"
      >
        {{ c }}
      </div>
    </div>
    <div class="p-2">
      <Icons
        name="refresh"
        color="white"
        class="cursor-pointer bg-red-lp-300 rounded-md"
        @click="createCaptcha"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { prop, Vue, Options } from "vue-class-component";

class Props {
  modelValue = prop<string>({
    required: true
  });
}

@Options({
  emits: ["resetCapctha"]
})
export default class Capctha extends Vue.with(Props) {
  created() {
    this.createCaptcha();
  }

  captchaLength = 5;
  captcha: any = [];
  createCaptcha() {
    let tempCaptcha = "";
    for (let i = 0; i < this.captchaLength; i++) {
      tempCaptcha += this.getRandomCharacter();
    }
    this.captcha = tempCaptcha.split("");
    this.$emit("resetCaptcha", "");
    this.$emit("update:modelValue", this.captcha.join(""));
  }

  getRandomCharacter() {
    const symbols = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const randomNumber = Math.floor(Math.random() * 36);
    return symbols[randomNumber];
  }

  getFontSize() {
    const fontVariations = [14, 20, 30, 36, 40];
    return fontVariations[Math.floor(Math.random() * 5)];
  }

  getRotationAngle() {
    const rotationVariations = [5, 10, 20, 25, -5, -10, -20, -25];
    return rotationVariations[Math.floor(Math.random() * 8)];
  }
}
</script>
