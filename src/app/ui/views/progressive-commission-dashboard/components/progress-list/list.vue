<template>
  <div>
    <Card
      v-for="(step, index) in steps"
      :key="index"
      class="mb-4"
      customClass="border-none"
      :style="{
        'background-image': `url(${require(`@/app/ui/assets/images/progressive-commission/${
          progress[index] ? 'background-active' : 'background-inactive'
        }.png`)})`,
        'background-size': '100% 100%',
        'background-repeat': 'no-repeat'
      }"
    >
      <div class="flex flex-row w-full">
        <div class="flex">
          <div class="flex items-center justify-center py-2 px-5">
            <img
              v-if="index < 4"
              :src="
                require(`@/app/ui/assets/images/progressive-commission/${
                  progress[index] ? 'money-active-1' : `money-inactive-2`
                }.png`)
              "
              class="h-auto w-20"
              alt="status"
            />
            <img
              v-else
              :src="
                require(`@/app/ui/assets/images/progressive-commission/${
                  progress[index] ? 'money-active-1' : `money-inactive-4`
                }.png`)
              "
              class="h-auto w-20"
              alt="status"
            />
          </div>
          <div
            :class="
              `
              text-white text-2xl
              ${progress[index] ? 'text-shadow-active' : 'text-shadow-inactive'}
              font-bold
              tracking-wider
              py-4
            `
            "
          >
            <p>
              {{ progress[index] ? "Mendapat" : "Dapatkan" }} <br />
              Tambahan
            </p>
          </div>
          <div
            :class="
              `
              text-white
              bonus
              ${progress[index] ? 'text-shadow-active' : 'text-shadow-inactive'}
              font-bold
              tracking-wider
              py-2
              pl-4
            `
            "
          >
            <p>{{ step.bonus }}%</p>
          </div>
          <div
            class="flex flex-wrap flex-col ml-8 py-4 items-start justify-items-start"
          >
            <div
              :class="
                `
                text-white text-lg
                ${
                  progress[index]
                    ? 'text-shadow-limit-active'
                    : 'text-shadow-limit-inactive'
                }
                font-bold
                tracking-wider
              `
              "
            >
              <p>
                Untuk minimal pendapatan bulanan {{ formatPrice(step.limit) }}
              </p>
            </div>
            <div
              :class="
                `text-sm text-black-lp-300
                ${progress[index] ? 'bg-white' : 'bg-gray-lp-1300'}
                py-1 px-2
                mt-2
                rounded-lg`
              "
            >
              <p>Baca Syarat dan ketentuan untuk informasi lebih lengkap</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  </div>
</template>

<script lang="ts">
import { Vue, prop, Options } from "vue-class-component";
import { formatPrice } from "@/app/infrastructures/misc/Utils";

class Props {
  steps = prop<any[]>({
    type: Array,
    default: () => []
  });
  progress = prop<any[]>({
    type: Array,
    default: () => []
  });
}

@Options({})
export default class List extends Vue.with(Props) {
  formatPrice(val: number) {
    return formatPrice(val);
  }
}
</script>

<style scoped>
.text-shadow-active p {
  text-shadow: 2px 2px #6257ba, -2px 2px #6257ba, 2px -2px #6257ba,
    -2px -2px #6257ba, 2px 2px 5px #6257ba;
}

.text-shadow-inactive p {
  text-shadow: 2px 2px #78787a, -2px 2px #78787a, 2px -2px #78787a,
    -2px -2px #78787a, 2px 2px 5px #78787a;
}

.text-shadow-limit-active p {
  text-shadow: 1px 1px #6157ba, -1px 1px #6157ba, 1px -1px #6157ba,
    -1px -1px #6157ba, 1px 1px 5px #6157ba;
}

.text-shadow-limit-inactive p {
  text-shadow: 1px 1px #78787a, -1px 1px #78787a, 1px -1px #78787a,
    -1px -1px #78787a, 1px 1px 5px #78787a;
}

.bonus {
  font-size: 55px;
}
</style>
