<template>
  <div
    class="w-full h-full justify-center items-center flex flex-col mx-auto text-14px xxl:text-14px overflow-hidden"
    :class="customClass"
  >
    <img
      :src="require(`@/app/ui/assets/svg/${icon}.svg`)"
      class="mx-auto"
      :class="`${customClassImage}`"
      :alt="icon"
    />
    <span
      v-if="customHeaderMessage"
      class="text-black-lp-300 font-semibold pt-4"
    >
      {{ customHeaderMessage }}
    </span>
    <span
      v-if="customMessage"
      :class="`text-gray-lp-600 ${customHeaderMessage ? 'py-3' : 'py-2'}`"
    >
      {{ customMessage }}
    </span>
    <p v-else class="text-gray-lp-600 py-2">
      {{ messageEmptyError }}
    </p>
    <LpButton
      @click="$emit('action')"
      v-if="buttonAction"
      v-bind="buttonAction"
    />
  </div>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import { AccountController } from "@/app/ui/controllers/AccountController";

class Props {
  data = prop<string>({
    default: "",
    type: String
  });
  customMessage = prop<string>({
    default: "",
    type: String
  });
  customHeaderMessage = prop<string>({
    default: "",
    type: String
  });
  buttonAction = prop<boolean>({
    required: false,
    type: Boolean
  });
  icon = prop<string>({
    default: "noData_empty",
    type: String
  });
  customClass = prop<string>({
    default: "",
    type: String
  });
  customClassImage = prop<string>({
    default: "mt-12",
    type: String
  });
}

@Options({
  emits: ["action"],
  components: {}
})
export default class EmptyList extends Vue.with(Props) {
  get accountIForeign() {
    return AccountController.accountData.accountIsForeign;
  }

  get messageEmptyError() {
    return this.accountIForeign ? this.data : `Belum ada ${this.data} yang dapat ditampilkan`
  }
}
</script>
