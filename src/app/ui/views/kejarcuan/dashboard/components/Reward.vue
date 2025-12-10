<template>
  <div>
    <div class="py-2 text-lg text-black-lp-30 flex flex-row">
      <p>Hadiah</p>
    </div>
    <Card
      v-for="(reward, index) in rewards"
      :key="index"
      :class="
        `${reward.active ? 'bg-red-lp-100' : 'bg-gray-lp-1200'} mb-4 pt-5`
      "
    >
      <div class="flex flex-row w-full">
        <div class="w-2/12 relative">
          <img
            :src="
              require(`@/app/ui/assets/svg/kejarcuan/${
                reward.active ? 'active-' : 'inactive-'
              }${reward.icon ? reward.icon : 1}.svg`)
            "
            class="h-auto w-24 bottom-0 left-0 absolute"
            alt="status"
          />
        </div>
        <div :class="`${reward.active ? 'w-7/12' : 'w-10/12'} pb-2`">
          <h2
            :class="
              `${
                reward.active ? 'text-white' : 'text-black-lp-300'
              } text-14px font-bold`
            "
          >
            {{ reward.level }}
          </h2>
          <p
            :class="
              `${
                reward.active ? 'text-white' : 'text-black-lp-300'
              } paragraph-space text-12px pb-3`
            "
          >
            {{ reward.description }}
          </p>
        </div>
        <div class="w-3/12 relative" v-if="reward.active">
          <img
            :src="
              require(`@/app/ui/assets/svg/kejarcuan/checklist-kejarcuan.svg`)
            "
            class="bottom-0 left-0 absolute"
            alt="checklist"
          />
        </div>
      </div>
    </Card>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";

@Options({
  props: {
    rewards: {
      default: [],
      type: Array
    }
  },
  components: {}
})
export default class Reward extends Vue {}
</script>
<style scoped>
.paragraph-space {
  line-height: 1.5;
}
</style>
