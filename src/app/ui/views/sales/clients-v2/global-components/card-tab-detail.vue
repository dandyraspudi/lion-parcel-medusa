<template>
  <section>
    <Card rounded="xl">
      <div
        class="flex flex-row justify-between items-center p-6 border-b border-red-lp-900"
      >
        <h1 class="text-xl font-semibold">{{ title }}</h1>
        <LpButton
          textColor="white"
          fontWeight="semibold"
          :textSize="14"
          :title="buttonLabel"
          @click="onClickDetail"
        />
      </div>
      <div class="tab-container w-full flex flex-row">
        <div class="flex-1 flex flex-col bg-gray-lp-1000 overflow-auto">
          <button
            v-for="tab of tabs"
            :key="tab.name"
            class="text-gray-lp-600 font-semibold tab-item text-left p-4 border-b-2 border-gray-lp-1000 text-base"
            :class="{ 'tab-active': isTabActive(tab.name) }"
            @click="() => changeTab(tab.name)"
          >
            {{ tab.name }}
          </button>
        </div>
        <div class="tab-content">
          <div v-for="tab of tabs" :key="tab.name">
            <slot v-if="isTabActive(tab.name)" :name="tab.slotName" />
          </div>
        </div>
      </div>
    </Card>
  </section>
</template>
<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";

export type CardTab = {
  name: string;
  slotName: string;
};

class Props {
  tabs = prop<CardTab[]>({
    default: () => [],
    required: true,
    type: Array,
  });
  title = prop<string>({
    default: "Detail",
    required: true,
    type: String,
  });
  buttonLabel = prop<string>({
    default: "Ubah detail",
    required: false,
    type: String,
  });
  detailClient = prop<any>({
    default: "",
    type: Object,
  });
}

@Options({
  emits: ["action"],
})
export default class CardTabDetail extends Vue.with(Props) {
  activeTab = "";
  beforeMount() {
    if (this.tabs.length) {
      this.activeTab = this.tabs[0].name;
    }
  }

  isTabActive(tab: string) {
    return this.activeTab === tab;
  }

  changeTab(tab: string) {
    this.activeTab = tab;
  }

  get routerForm() {
    return this.$route.meta.form;
  }

  get isParent() {
    return this.detailClient.clientType.toLowerCase() === "client induk";
  }

  onClickDetail() {
    this.$router.push(
      `/client/${this.detailClient.id}/edit-client-${
        this.isParent ? "parent" : "branch"
      }/${this.routerForm === "management" ? "management" : "registration"}`
    );
    this.$emit("action");
  }
}
</script>
<style scoped>
.tab-item:hover,
.tab-item.tab-active {
  @apply text-red-lp-510 bg-white border-red-lp-1700;
}

.tab-container {
  min-height: 555px;
}

.tab-content {
  flex: 2;
  padding: 30px;
}
</style>
