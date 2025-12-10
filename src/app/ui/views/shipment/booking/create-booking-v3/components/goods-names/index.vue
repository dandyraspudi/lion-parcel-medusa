<template>
  <card class="p-3 bg-white" rounded="xl" :isShadow="false">
    <div class="flex flex-col gap-y-1 text-sm">
      <span class="font-semibold text-black-lp-300">
        Kategori barang
      </span>

      <div class="text-black-lp-100 line-clamp-2">
        {{ goodsNames }}
      </div>
    </div>
  </card>
</template>

<script lang="ts">
import { Vue, prop } from "vue-class-component";

class Props {
  goodsNames = prop<string>({
    required: true,
    default: "",
    type: String
  });
}

export default class GoodsNames extends Vue.with(Props) {}
</script>
