<template>
  <div
    :class="
      `w-full bg-pink-lp-200 mt-2 rounded-lg flex flex-row ${
        isDetail ? 'block-warning-detail' : 'block-warning'
      }`
    "
  >
    <img
      :src="
        require(`@/app/ui/assets/svg/${
          isDetail ? 'warning-embargo-detail' : 'warning-embargo'
        }.svg`)
      "
      :class="
        `left-0 ${
          isDetail
            ? 'icon-warning-detail top-0'
            : 'icon-warning bottom-0 rounded-l-lg'
        }`
      "
      alt=""
    />

    <div :class="`text-red-lp-100 text-xs md:text-base pt-4`" style="margin-left: -30px;">
      {{ warning }}
    </div>
  </div>
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";

@Options({
  props: {
    isDetail: {
      default: false,
      type: Boolean
    },
    isFullEmbargo: {
      default: false,
      type: Boolean
    }
  }
})
export default class RatesCheck extends Vue {
  props: any = this.$props;
  get warning() {
    if (this.props.isFullEmbargo) {
      return this.$t('shipmentRates.errorFullEmbargo');
    } else {
      return this.$t('shipmentRates.errorPartialEmbargo');
    }
  }
}
</script>
<style scoped>
.block-warning {
  height: 60px;
}
.icon-warning {
  height: 54px;
}
.text-bottom {
  padding-bottom: 12px;
}
.block-warning-detail {
  height: 65px;
}
.icon-warning-detail {
  height: 65px;
}
</style>
