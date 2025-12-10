<template>
  <div class="w-full border flex flex-col rounded-lg">
    <div class="px-6 py-4">
      <TooltipV2
        :text="title"
        :fontSize="20"
        fontWeight="semibold"
        :description="description"
      />
    </div>
    <div :class="`grid grid-cols-${column}`">
      <template v-for="(item, index) of data" :key="index">
        <Card
          :loading="loading"
          :title="item.title"
          :icon="item.icon"
          :background-color="backgroundColor"
          :border-color="borderColor"
          :background-color-icon="backgroundColorIcon"
          :icon-color="iconColor"
          :totalStt="item.totalStt"
          :startDate="item.start"
          :endDate="item.end"
          :data="item"
        />
      </template>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import Card from "../../card/index.vue";

class Props {
  data = prop<Array<any>>({
    default: [],
    type: Array
  });
  loading = prop<boolean>({
    default: false,
    type: Boolean
  });
  title = prop<string>({
    default: "",
    type: String
  });
  description = prop<string>({
    default: "",
    type: String
  });
  backgroundColor = prop<string>({
    default: "",
    type: String
  });
  borderColor = prop<string>({
    default: "",
    type: String
  });
  backgroundColorIcon = prop<string>({
    default: "",
    type: String
  });
  iconColor = prop<string>({
    default: "white",
    type: String
  });
  column = prop<number>({
    default: 1,
    type: Number
  });
}
@Options({ components: { Card } })
export default class LayoutCard extends Vue.with(Props) {
  get styles() {
    return {
      backgroundColor: this.backgroundColor.includes("bg")
        ? this.backgroundColor
        : `bg-${this.backgroundColor}`,
      iconColor: this.iconColor.includes("text")
        ? this.iconColor
        : `text-${this.iconColor}`
    };
  }
}
</script>
