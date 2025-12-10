<template>
  <table aria-describedby="lazy-load-data-table-genesis" class="w-full mt-8">
    <thead>
      <tr>
        <th
          v-for="(column, index) in columns"
          :key="index"
          :id="`${replaceWhiteSpaces(column.name)}-${index}`"
          :class="
            `${
              column.styleHead
            } font-semibold bg-gray-lp-700 text-12px xxl:text-14px px-4 py-4 text-black-lp-200 ${index ===
              0 && 'rounded-l-lg'} ${index === columns.length - 1 &&
              'rounded-r-lg'}`
          "
        >
          {{ column.name }}
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="index in 5" :key="index" class="cursor-wait">
        <td
          v-for="(column, indexColumn) in columns"
          :key="indexColumn"
          class="px-4 py-6 xl:py-6 text-12px xxl:text-14px border-b border-gray-lp-400"
        >
          <Skeleton height="1.3rem" />
        </td>
      </tr>
    </tbody>
  </table>
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import { replaceWhiteSpaces } from "@/app/infrastructures/misc/Utils";

@Options({
  components: {
    Skeleton
  },
  props: {
    columns: {
      default: [],
      type: Array
    }
  }
})
export default class TableLazyLoad extends Vue {
  replaceWhiteSpaces = replaceWhiteSpaces;
}
</script>
