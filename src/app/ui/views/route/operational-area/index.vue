<template>
  <div class="flex flex-col font-montserrat overflow-hidden pt-4">
    <div class="flex flex-row text-20px py-2">
      <button
        v-for="tab in tabs"
        :key="tab.name"
        @click="changeTabs(tab.name)"
        :class="
          ` w-48 font-semibold hover:text-red-lp-100 focus:outline-none ${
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
import TabsCSV from "./component/csv/tabs-csv.vue";
import TabsUrsa from "./component/ursa/tabs-ursa.vue";

@Options({
  components: {
    TabsCSV,
    TabsUrsa
  }
})
export default class OperationalArea extends Vue {
  // Tabs
  tabs = [
    { name: "TabsCSV", title: "Daftar CSV" },
    { name: "TabsUrsa", title: "Daftar Ursa" },
  ];
  currentTab = "TabsCSV";

  changeTabs(value: string) {
    this.currentTab = value;
  }
}
</script>
