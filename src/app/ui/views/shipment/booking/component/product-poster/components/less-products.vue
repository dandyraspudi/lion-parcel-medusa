<template>
  <div v-if="version === 'v1'" class="flex flex-row justify-end" @click="unExpandProduct">
    <Icons
      name="chevron-left"
      class="text-red-lp-100 cursor-pointer w-5 h-5"
    />
    <p
      class="text-red-lp-100 text-14px font-semibold cursor-pointer"
    >
      Lihat Lebih Sedikit
    </p>
  </div>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";

class Props {
  loading = prop<boolean>({
    default: false,
    type: Boolean,
  });
  version = prop<string>({
    default: '',
    type: String,
  });
}
@Options({
  emits: ["unExpand"],
})
export default class LessProducts extends Vue.with(Props) {
  unExpandProduct() {
    this.$emit("unExpand");
  }
}
</script>
