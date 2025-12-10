<template>
  <div
    class="fixed right-0 bottom-0 rounded-full bg-gray-lp-800 cursor-pointer mr-4"
    style="padding: 10px; margin-bottom: 85px"
    @click="doScroll"
  >
    <img
      :src="require('@/app/ui/assets/svg/arrow-right-white.svg')"
      alt="control-action"
      class="w-6 transition-all"
      :style="
        scrollPercent === 100
          ? 'transform: rotate(-90deg);'
          : 'transform: rotate(90deg);'
      "
    />
  </div>
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";

@Options({
  emits: ["update:isExpand", "update:selectedItem", "select"],
  props: {
    targetRef: {
      required: true
    },
    scrollPercent: {
      default: 0,
      type: Number
    }
  }
})
export default class CustomSelect extends Vue {
  openSelect = false;
  props: any = this.$props;

  doScroll() {
    if (this.props.scrollPercent === 100) {
      this.scrollTop();
    } else {
      this.scrollBottom();
    }
  }

  scrollTop() {
    this.props.targetRef.scroll({
      top: 0,
      behavior: "smooth"
    });
  }

  scrollBottom() {
    this.props.targetRef.scroll({
      top:
        this.props.targetRef.scrollHeight - this.props.targetRef.offsetHeight,
      behavior: "smooth"
    });
  }
}
</script>
