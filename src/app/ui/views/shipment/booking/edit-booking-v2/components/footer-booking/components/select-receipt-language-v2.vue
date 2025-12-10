<template>
  <div class="relative" v-click-outside="forceCloseListAvailableLanguage">
    <div class="text-12px xxl:text-14px text-gray-lp-300 font-semibold">
      Bahasa resi
    </div>
    <div
      class="flex items-center cursor-pointer select-none border border-gray-lp-400 rounded-md py-1 px-1 bg-white"
      @click="toggleListAvailableLanguage"
      style="height: 36px;"
    >
      <img
        class="self-center w-6 mr-3 ml-2"
        :alt="activeLocale?.flag"
        :src="require(`@/app/ui/assets/svg/flag/${activeLocale.flag}.svg`)"
      />
      <div class="flex flex-grow text-14px text-gray-lp-300 uppercase">
        {{ activeLocale.name.toLowerCase() === "english" ? "ENG" : "INA" }}
      </div>
      <div class="ml-4">
        <img
          alt=""
          class="cursor-pointer select-none w-4"
          :src="
            require(`@/app/ui/assets/svg/${
              showListAvailableLanguage
                ? 'chevron-up-new'
                : 'chevron-down-new'
            }.svg`)
          "
        />
      </div>
    </div>
    <div
      v-show="showListAvailableLanguage"
      class="absolute border-l w-72 border-r flex flex-col bg-white rounded-lg shadow top-parent"
      :style="customStyleList"
    >
      <div class="border-b border-gray-lp-400">
        <div class="font-semibold text-16px p-4">Bahasa Resi</div>
      </div>
      <div class="px-4 cursor-pointer">
        <template v-for="(language, index) in availableLanguage" :key="index">
          <hr />
          <div
            @click="changeLanguageReceipt(language.value)"
            class="grid grid-cols-4 py-4"
          >
            <img
              class="self-center w-4"
              :alt="language.flag"
              :src="require(`@/app/ui/assets/svg/flag/${language.flag}.svg`)"
            />
            <div class="text-14px font-medium text-gray-lp-300 col-span-3">
              {{ language.name }}
            </div>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import { I18N_LOCALES } from "@/i18n/locales";
class Props {
  customStyleList = prop<string>({
    default: "margin-top: 25px",
    type: String
  });
}
@Options({})
export default class SelectReceiptLanguageV2 extends Vue.with(Props) {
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
    const languangesUsed = this.$i18n.availableLocales.slice(0, 2)
    return languangesUsed.map((locale: string) => {
      return I18N_LOCALES[locale];
    });
  }

  showListAvailableLanguage = false;
  toggleListAvailableLanguage() {
    this.showListAvailableLanguage = !this.showListAvailableLanguage;
  }
  forceCloseListAvailableLanguage() {
    this.showListAvailableLanguage = false;
  }

  changeLanguageReceipt(value: string) {
    this.$i18n.locale = value;
    this.toggleListAvailableLanguage();
  }
}
</script>

<style scoped>
div.top-parent {
  position: absolute;
  bottom: 100%;
}
</style>