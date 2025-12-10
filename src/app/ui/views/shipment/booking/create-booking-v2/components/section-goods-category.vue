<template>
  <DataWrapper label="Kategori Barang" class="w-full mr-4 mt-2" :fontSize="14">
    <template v-for="(item, index) in goodsNames" :key="index">
      <card
        v-if="isExpanded ? true : index < 3"
        class="p-4 mt-2 bg-gray-lp-1500"
        :isShadow="false"
      >
        <div class="text-gray-lp-600 text-wrapper">
          {{ wrapText(item) }}
        </div>
      </card>
    </template>
    <div v-if="goodsNames.length > 3" class="flex flex-row py-4 gap-1 items-center cursor-pointer" @click="setExpand">
      <lp-button
        :title="expandedTitle"
        :flat="true"
        :compact="true"
        textColor="red-lp-300"
      />
      <img
        v-if="isExpanded"
        src="@/app/ui/assets/svg/chevron-up-red.svg"
        :class="`w-4`"
        alt="up"
      />
      <img
        v-else
        src="@/app/ui/assets/svg/chevron-down-red.svg"
        :class="`w-4`"
        alt="down"
      />
    </div>
  </DataWrapper>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";

class Props {
  goodsNames = prop<any[]>({
    required: true
  });
}

@Options({
  components: { },
})

export default class SectionGoodsCategory extends Vue.with(Props) {
  isExpanded = false;

  wrapText(text: string) {
    let wrappedText = text;
    if (text.length > 200) {
      wrappedText = text.substring(0, 200) + '...';
    }
    return wrappedText
  }

  setExpand() {
    this.isExpanded = !this.isExpanded;
  }

  get expandedTitle() {
    return this.isExpanded ? "Sembunyikan" : "Lihat semua";
  }
}
</script>

<style scoped>
div.text-wrapper {
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>