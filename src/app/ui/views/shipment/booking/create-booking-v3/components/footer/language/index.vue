<template>
  <div
    class="relative bg-gray-lp-1000 rounded-lg px-2 pt-1 pb-2"
    v-click-outside="forceCloseListAvailableLanguage"
  >
    <div class="text-12px xxl:text-14px text-gray-lp-300 font-semibold pb-2">
      {{ $t("bookingV3.receiptLanguage") }}
    </div>
    <button
      class="flex items-center cursor-pointer select-none"
      @click="toggleListAvailableLanguage"
      @focus="onFocusListLanguage"
      @mousedown="isMouseDown = true"
      @mouseup="isMouseDown = false"
      style="height: 10px; width: 164px;"
      :id="id"
      :tabindex="showListAvailableLanguage ? -1 : 0"
    >
      <img
        class="self-center w-6 mr-2"
        alt="globe-icon"
        src="@/app/ui/assets/svg/ics_o_globe.svg"
      />
      <div class="flex text-gray-lp-300 text-16px font-semibold">
        {{ activeLocale.name }}
      </div>
      <div class="ml-1">
        <img
          alt=""
          class="cursor-pointer select-none w-4"
          :src="
            require(`@/app/ui/assets/svg/${
              showListAvailableLanguage ? 'chevron-up-new' : 'chevron-down-new'
            }.svg`)
          "
        />
      </div>
    </button>
    <div
      v-show="showListAvailableLanguage"
      class="absolute border-l w-72 border-r flex flex-col bg-white rounded-lg shadow top-parent"
    >
      <div class="border-b border-gray-lp-400">
        <div class="font-semibold text-16px p-4">{{ $t("bookingV3.receiptLanguage")  }}</div>
      </div>
      <div class="cursor-pointer">
        <template v-for="(language, index) in availableLanguage" :key="index">
          <hr />
          <button
            :ref="`changeLanguage-${index}`"
            @click="changeLanguageReceipt(language.value)"
            class="grid grid-cols-4 p-4 w-full"
            @keydown="onItemKeydown"
          >
            <img
              class="self-center w-4"
              :alt="language.flag"
              :src="require(`@/app/ui/assets/svg/flag/${language.flag}.svg`)"
            />
            <div class="text-14px font-medium text-gray-lp-300 col-span-3 text-left">
              {{ language.name }}
            </div>
          </button>
        </template>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import { I18N_LOCALES } from "@/i18n/locales";
class Props {
  id = prop<string>({
    default: "",
    type: String
  });
}
@Options({})
export default class SelectReceiptLanguage extends Vue.with(Props) {
  currentIndex = 0;
  isMouseDown = false;

  mounted() {
    this.$i18n.locale = "en";
  }
  unmounted() {
    this.$i18n.locale = "id";
  }
  get activeLocale() {
    return I18N_LOCALES[this.$i18n.locale];
  }
  get availableLanguage() {
    const languangesUsed = this.$i18n.availableLocales.slice(0, 2);
    return languangesUsed.map((locale: string) => {
      return I18N_LOCALES[locale];
    });
  }

  showListAvailableLanguage = false;
  toggleListAvailableLanguage() {
    this.showListAvailableLanguage = !this.showListAvailableLanguage;
    this.$nextTick(() => {
      if (this.showListAvailableLanguage) {
        const ref = this.$refs["changeLanguage-0"] as any
        ref?.focus();
      }
    })
  }
  forceCloseListAvailableLanguage() {
    this.showListAvailableLanguage = false;
  }

  changeLanguageReceipt(value: string) {
    this.$i18n.locale = value;
    this.toggleListAvailableLanguage();
  }

  onFocusListLanguage() {
    if(!this.isMouseDown) {
      this.toggleListAvailableLanguage();
    }
  }


  onItemKeydown(e: KeyboardEvent) {
    const lastIndex = this.currentIndex + 1 === this.availableLanguage.length;
    if ((e.key === "Escape" || (e.key === "Tab" && lastIndex) || (e.key === "Tab" && e.shiftKey))) {
      this.currentIndex = 0;
      (this.$refs as any)[`changeLanguage-${this.currentIndex}`]?.focus();
      setTimeout(() => {
        this.forceCloseListAvailableLanguage();
      }, 50)
    } else if (e.key === "ArrowDown" || (e.key === "Tab" && !lastIndex)) {
      e.preventDefault();
      const nextIndex = (this.currentIndex + 1) % this.availableLanguage.length;
      (this.$refs as any)?.[`changeLanguage-${nextIndex}`]?.focus();
      this.currentIndex = nextIndex;
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prevIndex = (this.currentIndex - 1 + this.availableLanguage.length) % this.availableLanguage.length;
      (this.$refs as any)?.[`changeLanguage-${prevIndex}`]?.focus();
      this.currentIndex = prevIndex;
    }
  }
}
</script>

<style scoped>
div.top-parent {
  position: absolute;
  bottom: 100%;
}
</style>
