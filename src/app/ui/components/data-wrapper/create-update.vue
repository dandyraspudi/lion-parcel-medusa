<template>
  <div>
    <div class="py-3">
      <div class="text-gray-lp-800 text-12px mb-2">
        {{ $t('bookingShipment.detail.modifiedDate') }}
      </div>
      <div
        class="mt-1 mb-0.5 font-semibold text-black-lp-300 text-12px xxl:text-14px font-normal"
      >
        {{ convertUpdatedAt }}
      </div>
      <div class="text-gray-lp-300 text-12px xxl:text-14px">
        {{ updatedBy }}
      </div>
    </div>
    <div class="py-3">
      <div class="text-gray-lp-800 text-12px mb-2">
        {{ $t('bookingShipment.detail.createdDate') }}
      </div>
      <div
        class="mt-1 mb-0.5 font-semibold text-black-lp-300 text-12px xxl:text-14px font-normal"
      >
        {{ convertCreatedAt }}
      </div>
      <div class="text-gray-lp-300 text-12px xxl:text-14px">
        {{ createdBy }}
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { formatDate } from "@/app/infrastructures/misc/Utils";

@Options({
  components: {},
  props: {
    createdBy: {
      default: "",
      type: String
    },
    updatedBy: {
      default: "",
      type: String
    },
    createdAt: {
      default: "",
      type: [String, Date]
    },
    updatedAt: {
      default: "",
      type: [String, Date]
    }
  }
})
export default class CreateUpdate extends Vue {
  props: any = this.$props;

  get convertCreatedAt() {
    return formatDate(this.props.createdAt);
  }

  get convertUpdatedAt() {
    return formatDate(this.props.updatedAt);
  }
}
</script>
