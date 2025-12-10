<template>
  <div class="flex flex-col overflow-hidden pt-4 w-full bg-white">
    <div class="flex gap-x-6 text-20px border-b border-gray-lp-400">
      <button
        v-for="tab in tabs"
        :key="tab.name"
        @click="changeTabs(tab.name)"
        :class="
          `pb-4 font-semibold hover:text-red-lp-100 focus:outline-none ${
            isTabActive(tab.name)
              ? 'text-red-lp-100 border-b-2 border-red-lp-100'
              : 'text-gray-lp-600'
          }`
        "
      >
        {{ tab.title }}
      </button>
    </div>
    <div class="bulk-download">
      <router-view />
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";

@Options({
  components: {}
})
export default class Client extends Vue {
  // Tabs
  tabs = [
    { name: "existing-data", title: "Data Tersedia" },
    { name: "template", title: "Template" }
  ];

  changeTabs(value: string) {
    this.$router.push({
      name: value
    });
  }

  isTabActive(name: string) {
    return name === this.$route.name;
  }
}
</script>
<style scoped>
.bulk-download ::v-deep(#detailLayoutData > div:nth-child(2) > div) {
  max-height: 123px;
}

.bulk-download ::v-deep(#detailLayoutData),
.bulk-download ::v-deep(.detail-parent > div:nth-child(2)) {
  max-height: calc(100vh / var(--viewport-scale));
  padding-bottom: 15rem;
}
@media only screen and (max-width: 768px) {
  .bulk-download {
    height: calc(100vh / var(--viewport-scale));
  }
  .bulk-download ::v-deep(.detail-parent) {
    flex-direction: column-reverse;
    justify-content: flex-start;
  }
  .bulk-download ::v-deep(#detailLayoutData) {
    max-height: calc(100vh / var(--viewport-scale));
    width: 100%;
    padding-right: 0;
    overflow-x: hidden;
  }
  .bulk-download
    ::v-deep(.detail-parent > div:nth-child(2) div > div:nth-child(1)) {
    padding-left: 0;
  }
  .bulk-download ::v-deep(.detail-parent > div:nth-child(2) div > div) {
    width: 100%;
    padding-left: 1rem;
  }
  .bulk-download ::v-deep(.detail-parent > div:nth-child(2)) {
    width: 100%;
    padding-left: 0;
    margin-bottom: 10px;
    height: 200px;
    border-left-width: 0;
    padding-bottom: 20px;
    border-bottom-width: 1px;
  }
}
</style>
