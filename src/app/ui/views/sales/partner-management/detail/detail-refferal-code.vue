<template>
  <div v-if="detailData.partnerType.toLowerCase() === 'pos'">
    <div class="py-3 pr-6">
      <hr />
    </div>
    <div class="space-y-6 ml-4">
      <Title label="Kode Referral" />
      <div class="flex gap-y-6 flex-row flex-wrap">
        <DataWrapper
          class="w-6/12"
          label="Kode Referral"
          :value="detailData.partnerReferralCode"
        />
        <DataWrapper
          class="w-6/12"
          label="Kode Referrer"
          :value="detailData.partnerReferrerCode"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";

class Props {
  detailData = prop<any>({
    type: Object,
    required: true
  });
}

@Options({
  components: {
    Title
  }
})
export default class DetailRefferalCode extends Vue.with(Props) {}
</script>
