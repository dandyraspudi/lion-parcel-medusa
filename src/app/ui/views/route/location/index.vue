<template>
  <div class="flex flex-col font-montserrat overflow-hidden pt-4">
    <div class="flex flex-row text-20px py-2">
      <button
        v-for="tab in tabs"
        :key="tab.name"
        @click="changeTabs(tab.name)"
        :class="
          `pb-4 px-6 font-semibold hover:text-red-lp-100 focus:outline-none ${
            currentTab === tab.name
              ? 'text-red-lp-100 border-b-2 border-red-lp-100'
              : 'text-gray-lp-600 border-b border-gray-lp-400'
          }`
        "
      >
        {{ tab.title }}
      </button>
      <div class="w-full border-b border-gray-lp-400"></div>
    </div>
    <component v-bind:is="currentTab"></component>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import TabsCity from "./component/city/tabs-city.vue";
import TabsDistrict from "./component/district/tabs-district.vue";
import TabsCountry from "./component/country/tabs-country.vue";
import TabsRegion from "./component/region/tabs-region.vue";

@Options({
  components: {
    TabsCity,
    TabsDistrict,
    TabsCountry,
    TabsRegion
  }
})
export default class Location extends Vue {
  // Tabs
  tabs = [
    { name: "TabsCountry", title: "Country" },
    { name: "TabsRegion", title: "Region" },
    { name: "TabsCity", title: "City" },
    { name: "TabsDistrict", title: "District" }
  ];
  currentTab = "TabsCountry";

  changeTabs(value: string) {
    this.currentTab = value;
  }
}
</script>
