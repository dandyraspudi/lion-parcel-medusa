<template>
  <div class="relative" v-click-outside="forceCloseListAvailableLanguage">
    <div class="text-12px xxl:text-14px text-gray-lp-300">
      Resi Dalam Bahasa
    </div>
    <div
      class="flex items-center cursor-pointer select-none"
      @click="toggleListAvailableLanguage"
    >
      <img
        class="self-center w-6 mr-3"
        :alt="activeLocale.flag"
        :src="require(`@/app/ui/assets/svg/flag/${activeLocale.flag}.svg`)"
      />
      <div class="text-20px text-red-lp-300 font-semibold uppercase">
        {{ activeLocale.name }}
      </div>
      <div class="ml-4">
        <img
          alt=""
          class="cursor-pointer select-none"
          :src="
            require(`@/app/ui/assets/svg/${
              showListAvailableLanguage
                ? 'chevron-up-light'
                : 'chevron-down-light'
            }.svg`)
          "
        />
      </div>
    </div>
    <div
      v-show="showListAvailableLanguage"
      class="absolute border-l w-72 border-r flex flex-col bg-white rounded-bl rounded-br shadow"
      :style="customStyleList"
    >
      <div class="border-b border-gray-lp-400">
        <div class="font-semibold text-16px p-4">Pilih Bahasa Resi</div>
      </div>
      <div class="px-4 cursor-pointer">
        <template v-for="(language, index) in availableLanguage" :key="index">
          <hr />
          <div
            @click="changeLanguageReceipt(language.value)"
            class="grid grid-cols-4 py-4"
          >
            <img
              class="self-center w-6"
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
export default class SelectReceiptLanguage extends Vue.with(Props) {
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
