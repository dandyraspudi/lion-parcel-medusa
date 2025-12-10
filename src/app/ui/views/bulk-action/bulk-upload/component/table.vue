<template>
  <table aria-describedby="data-table-genesis" class="w-full mt-8">
    <thead>
      <tr>
        <th
          v-for="(column, index) in columns"
          :id="`${replaceWhiteSpaces(column.name)}-${index}`"
          :key="index"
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
      <tr
        v-for="(item, index) in data"
        :key="index"
        @click="onClick(item)"
        :class="isOnClick && 'cursor-pointer hover:bg-gray-lp-100'"
      >
        <td
          v-for="(column, indexColumn) in columns"
          :key="indexColumn"
          :class="
            `px-4 py-6 xl:py-6 text-12px xxl:text-14px border-b border-gray-lp-400 ${indexColumn ===
              columns.length - 1 && 'text-center'}`
          "
        >
          <button
            v-if="indexColumn === columns.length - 1"
            @click="
              event => {
                onOpenAttachment(item, index, !isOpenAttachment);
                event.stopPropagation();
              }
            "
            class="focus:outline-none"
          >
            <div
              class="py-1 px-2 bg-white rounded border border-gray-lp-400 text-gray-lp-600"
              style="box-shadow: 0 0 2px 0.5px #e0e0e0"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="none"
                viewBox="0 0 20 20"
              >
                <path
                  fill="currentColor"
                  d="M6 10c0 .53-.21 1.04-.586 1.414C5.04 11.79 4.53 12 4 12c-.53 0-1.04-.21-1.414-.586C2.21 11.04 2 10.53 2 10c0-.53.21-1.04.586-1.414C2.96 8.21 3.47 8 4 8c.53 0 1.04.21 1.414.586C5.79 8.96 6 9.47 6 10zm6 0c0 .53-.21 1.04-.586 1.414C11.04 11.79 10.53 12 10 12c-.53 0-1.04-.21-1.414-.586C8.21 11.04 8 10.53 8 10c0-.53.21-1.04.586-1.414C8.96 8.21 9.47 8 10 8c.53 0 1.04.21 1.414.586C11.79 8.96 12 9.47 12 10zm4 2c.53 0 1.04-.21 1.414-.586C17.79 11.04 18 10.53 18 10c0-.53-.21-1.04-.586-1.414C17.04 8.21 16.53 8 16 8c-.53 0-1.04.21-1.414.586C14.21 8.96 14 9.47 14 10c0 .53.21 1.04.586 1.414.375.375.884.586 1.414.586z"
                />
              </svg>
            </div>
          </button>
          <div v-else v-sanitize-html="column.render(item, index)" />
        </td>
      </tr>
    </tbody>
  </table>
</template>
<script lang="ts">
import { PropType } from "vue";
import { Options, Vue } from "vue-class-component";
import { replaceWhiteSpaces } from "@/app/infrastructures/misc/Utils";

@Options({
  props: {
    columns: {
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
    onOpenAttachment: {
      default: Function as PropType<() => void>,
      type: Function
    },
    clickOutside: {
      default: Function as PropType<() => void>,
      type: Function
    },
    isOnClick: {
      default: true,
      type: Boolean
    },
    isOpenAttachment: {
      default: true,
      type: Boolean
    }
  }
})
export default class Table extends Vue {
  replaceWhiteSpaces = replaceWhiteSpaces;
}
</script>
