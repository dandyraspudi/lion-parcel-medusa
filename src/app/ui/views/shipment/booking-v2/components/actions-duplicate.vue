<template>
  <OverlayPanel :ref="`op${index}`" appendTo="body" style="width: auto;">
    <template
      v-for="option in groupOptions(item, columnKey)"
      :key="option.label"
    >
      <LpButton
        @click="
          (event) => {
            option.clickFunction(item, index);
            $refs[`op${index}`]?.hide();
          }
        "
        class="w-52"
        flat
        dense
        :iconLeft="option.icon"
        :title="option.label"
      />
      <hr v-if="index < groupOptions(item).length - 1" />
    </template>
  </OverlayPanel>
</template>
<script lang="ts">
import { PropType } from "vue";
import { Options, Vue, prop } from "vue-class-component";
import OverlayPanel from "primevue/overlaypanel";

class Props {
  groupOptions = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  index = prop<number>({
    default: 0,
    type: Number
  });
}
@Options({
  components: {
    OverlayPanel
  }
})
export default class ActionsDuplicate extends Vue.with(Props) {}
</script>
