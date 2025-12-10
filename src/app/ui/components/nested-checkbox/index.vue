<template>
  <div id="nested-checkbox">
    <div class="p-field-checkbox text-left">
      <Checkbox
        :id="parent.keyName"
        v-model="parentCheckboxChecked"
        @change="onParentUpdated"
        :binary="true"
        :disabled="parent.disabled"
      />
      <label
        :class="
          `ml-4 text-px xxl:text-${parent.textSize}px text-black-lp-100 font-${parent.labelWeight}`
        "
      >
        {{ parent.label }}
        <span v-show="parent.hint" class="text-gray-lp-500 font-normal">{{
          parent.hint
        }}</span>
      </label>
    </div>
    <div class="ml-8 grid grid-rows-5 grid-flow-col gap-4 mt-2">
      <div
        class="p-field-checkbox text-left"
        v-for="(item, index) in childItems"
        :key="item.keyName"
      >
        <Checkbox
          v-if="childCheckboxes[index]"
          :id="item.keyName"
          v-model="childCheckboxes[index].value"
          @change="onChildUpdated(item)"
          :binary="true"
          :disabled="item.disabled"
        />
        <label
          :class="
            `ml-4 text-px xxl:text-${item.textSize}px text-black-lp-100 font-${item.labelWeight}`
          "
        >
          {{ item.label }}
          <span v-show="item.hint" class="text-gray-lp-500 font-normal">{{
            item.hint
          }}</span>
        </label>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import Checkbox from "primevue/checkbox";
import { NestedCheckboxItem } from "@/domain/entities/MainApp";

class Props {
  parent = prop<NestedCheckboxItem>({
    required: true,
    type: NestedCheckboxItem,
  });
  childItems = prop<Array<NestedCheckboxItem>>({
    default: [],
    type: Array,
  });
}
@Options({
  emits: ["childUpdated", "parentUpdated"],
  components: {
    Checkbox,
  },
})
export default class NestedCheckbox extends Vue.with(Props) {
  mounted() {
    this.childCheckboxes = this.childItems;
    this.parentCheckboxChecked = this.parent.value;
  }

  parentCheckboxChecked = false;

  childCheckboxes: NestedCheckboxItem[] = [];
  onParentUpdated() {
    this.childCheckboxes = this.childCheckboxes.map(
      (shipment: NestedCheckboxItem) => ({
        ...shipment,
        value: this.parentCheckboxChecked,
      })
    );
    this.$emit("parentUpdated", this.parentCheckboxChecked);
  }

  onChildUpdated(item: NestedCheckboxItem) {
    const selectedChild = this.childCheckboxes.every(
      (shipment: NestedCheckboxItem) => shipment.value
    );
    this.parentCheckboxChecked = selectedChild;
    this.$emit("childUpdated", item);
  }
}
</script>
<style>
#nested-checkbox .p-checkbox-disabled .p-highlight {
  background-color: #A7A8AA !important;
  border-color: #A7A8AA !important;
}
#nested-checkbox .p-checkbox-disabled .p-checkbox-box:not(.p-highlight) {
  background-color: #A7A8AA !important;
  border-color: #E0E0E0 !important;
}
</style>
