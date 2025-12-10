<template>
  <table aria-describedby="data-table-genesis" class="w-full mt-8">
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
    <tbody v-if="data.length > 0">
      <template v-for="(item, index) in data" :key="index">
        <tr
          @click="
            isDetailAble && !item.subData?.length ? onClick(item) : () => {}
          "
          class="hover:bg-gray-lp-100"
          :class="{
            'cursor-pointer': isDetailAble
          }"
        >
          <td
            v-for="(column, indexColumn) in columns"
            :key="indexColumn"
            :class="
              `${column.styleBody} px-4 py-6 xl:py-6 text-12px xxl:text-14px ${
                !item.subData?.length ? 'border-b' : ''
              }  border-gray-lp-400`
            "
          >
            <div v-sanitize-html="column.render(item, index)"></div>
          </td>
        </tr>
        <tr v-if="item.subData?.length">
          <td
            :colspan="columns.length"
            class="border-b border-gray-lp-400 pl-16"
          >
            <Accordion
              label="Daftar Jenis Pengiriman"
              class="text-12px xxl:text-14px mb-5 bg-gray-lp-1000"
              :defaultOpened="false"
              bgColor="bg-gray-lp-1000"
              titleFontWeight="font-normal"
            >
              <tr
                v-for="(dataExpand, indexExpand) in item.subData"
                :key="indexExpand"
                @click="isDetailAble ? onClick(dataExpand) : () => {}"
                :class="{
                  'cursor-pointer': isDetailAble
                }"
              >
                <td
                  v-for="(column, indexColumn) in columnsCollipsible"
                  :key="indexColumn"
                  :class="
                    `${column.styleBody} px-4 py-6 xl:py-6 text-12px xxl:text-14px border-b border-gray-lp-400`
                  "
                >
                  <div
                    v-sanitize-html="column.render(dataExpand, indexExpand)"
                  />
                </td>
              </tr>
            </Accordion>
          </td>
        </tr>
      </template>
    </tbody>
  </table>
</template>
<script lang="ts">
import { PropType } from "vue";
import { Options, Vue } from "vue-class-component";
import { replaceWhiteSpaces } from "@/app/infrastructures/misc/Utils";
import Accordion from "@/app/ui/components/accordion/index.vue";

@Options({
  components: {
    Accordion
  },
  props: {
    columns: {
      default: [],
      type: Array
    },
    columnsCollipsible: {
      default: [],
      type: Array
    },
    data: {
      default: [],
      type: Array
    },
    onClick: {
      default: Function as PropType<() => void>,
      type: Function
    },
    isDetailAble: {
      type: Boolean,
      default: false
    }
  }
})
export default class Table extends Vue {
  replaceWhiteSpaces = replaceWhiteSpaces;
}
</script>
