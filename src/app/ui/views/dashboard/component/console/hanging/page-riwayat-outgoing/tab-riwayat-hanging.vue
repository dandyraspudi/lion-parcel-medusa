<template>
  <div class="flex-grow flex flex-col min-h-0 gap-y-2">
    <Card class="p-3 flex-grow flex flex-col min-h-0" rounded="2xl">
      <div class="flex-grow flex flex-col min-h-0 gap-y-2">
        <FilterHistory @filter="filter" />

        <div class="flex-1 overflow-y-auto">
          <EmptyState
            v-if="dataTableNoData.empty"
            customHeaderMessage="Belum ada riwayat"
            customMessage="Anda belum memiliki riwayat apa pun saat ini."
          />
          <ErrorMessage
            v-else-if="dataTableNoData.notFound || dataTableNoData.error"
            :errorType="
              dataTableNoData.notFound ? 'notfound' : dataTable.error.type
            "
            :onTryAgain="getHistoryHanging"
          />
          <div
            v-else
            class="border-gray-lp-1400 w-full flex-grow rounded-xl border"
          >
            <table class="text-black-lp-300 w-full border-collapse text-sm">
              <thead
                class="bg-gray-lp-1000 border-gray-1400 sticky top-0 z-10 border-b font-bold"
              >
                <tr>
                  <th class="p-4 text-left rounded-tl-xl">
                    No.
                  </th>
                  <th class="p-4 text-left">
                    No. Manifest Bagging/STI
                  </th>
                  <th class="p-4 text-left">
                    No. STT
                  </th>
                  <th class="p-4 text-left">
                    Hanging
                  </th>
                  <th class="p-4 text-left">
                    Status Keberadaan Paket
                  </th>
                  <th class="p-4 text-left">
                    Lokasi keberadaan paket
                  </th>
                  <th class="p-4 text-center rounded-tr-xl">
                    Keterangan
                  </th>
                </tr>
              </thead>

              <tbody class="bg-white">
                <template v-if="dataTable.loading">
                  <tr v-for="row in 10" :key="row">
                    <td
                      v-for="col in 7"
                      :key="col"
                      class="px-4 py-5"
                      :class="{
                        'rounded-bl-xl': col === 1 && row === 10,
                        'rounded-br-xl': col === 7 && row === 10
                      }"
                    >
                      <Skeleton height="20px" width="100%" />
                    </td>
                  </tr>
                </template>
                <template v-else>
                  <tr
                    v-for="(item, index) in dataTable.data"
                    :key="item.manifestNo"
                    class="border-t border-gray-lp-1400"
                  >
                    <td
                      class="px-4 py-1.5"
                      :class="{
                        'rounded-bl-xl': index === dataTable.data.length - 1
                      }"
                    >
                      {{ index + 1 + offset }}
                    </td>

                    <td class="px-4 py-1 font-bold">
                      {{ item.manifestNo || "-" }}
                    </td>

                    <td class="px-4 py-1.5">
                      <div class="overflow-ellipsis text-left font-bold">
                        {{ item.sttNo || "-" }}
                      </div>

                      <div
                        class="inline-block px-2 rounded-full text-xs font-medium bg-gray-100 text-black-lp-300 leading-5"
                      >
                        {{ item.aggregator ? "Aggregator" : "Non Aggregator" }}
                      </div>
                    </td>

                    <td class="px-4 py-1.5">
                      <div
                        class="inline-block px-2 py-1 rounded-md text-sm font-medium"
                        :style="getHangingStyle(item.hangingDays)"
                      >
                        {{ item.hangingDays || "-" }} Hari
                      </div>
                    </td>

                    <td class="px-4 py-1.5">
                      <div class="flex flex-col justify-center items-center">
                        <div
                          class="inline-block px-2 rounded-full text-sm font-medium leading-5"
                          :style="getStatusStyle(item.existenceStatus)"
                        >
                          {{ getStatusLabel(item.existenceStatus) }}
                        </div>

                        <div
                          v-if="
                            item.existenceStatus !== 'belum_ditemukan' &&
                              item.existenceStatus
                          "
                          class="flex justify-center items-center text-black-lp-300 text-10px mt-1"
                        >
                          <div class="overflow-ellipsis leading-4">
                            {{
                              `${item.username} - ${$moment(
                                item.createdAt
                              ).format("DD MMM YYYY HH:mm")}`
                            }}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td class="px-4 py-1.5">
                      {{ item.existenceLocation || "-" }}
                    </td>

                    <td
                      class="px-4 py-1.5"
                      :class="{
                        'rounded-br-xl': index === dataTable.data.length - 1
                      }"
                    >
                      <div
                        class="flex flex-col justify-center items-center text-black-lp-300 text-10px"
                      >
                        <div
                          class="inline-block px-2 mb-1 rounded-full text-xs font-medium bg-gray-lp-200 text-black-lp-300 w-max leading-5"
                        >
                          {{ item.status || "-" }}
                        </div>

                        <div class="overflow-ellipsis font-bold leading-4">
                          {{ item.username || "-" }}
                        </div>

                        <div class="overflow-ellipsis leading-3">
                          {{
                            $moment(item.createdAt).format("DD MMM YYYY HH:mm")
                          }}
                        </div>
                      </div>
                    </td>
                  </tr>
                </template>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Card>

    <Card
      v-if="!dataTable.loading && dataTable.data?.length"
      class="px-3"
      paginationPaddingVertical="py-0"
      rounded="2xl"
    >
      <PaginationV3
        v-model:pagination="dataTable.pagination"
        autoFetch
        :renderedData="dataTable.data.length"
        @set-page="getHistoryHanging"
      />
    </Card>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, onMounted, ref } from "vue";
import FilterHistory from "../components/filter-history.vue";
import {
  HistoryHanging,
  HistoryHangingIncomingFilterRequest,
  RiwayatHangingLasmileRequest
} from "@/domain/entities/HangingIncoming";
import { SttHangingController } from "@/app/ui/controllers/SttHangingController";
import { debounce } from "lodash";
import {
  formatDate,
  parsingErrorResponse
} from "@/app/infrastructures/misc/Utils";
import PaginationV3 from "@/app/ui/components/pagination-v3/index.vue";
import moment from "moment";
import {
  getHangingStyle,
  getStatusLabel,
  getStatusStyle
} from "../shared/modules";

export default defineComponent({
  name: "TabHistoryHangingOutgoing",
  components: { FilterHistory, PaginationV3 },
  setup() {
    // ----------------------------------------------------------
    // State
    // ----------------------------------------------------------
    const dataTable = ref<HistoryHanging>(new HistoryHanging());

    // ----------------------------------------------------------
    // Methods
    // ----------------------------------------------------------
    const getHistoryHanging = async () => {
      try {
        dataTable.value.loading = true;

        const {
          params,
          pagination: { page }
        } = dataTable.value;

        dataTable.value.params.page = page;

        const res = await SttHangingController.getHistoryHangingOutgoing(
          new RiwayatHangingLasmileRequest({
            ...params,
            days: params.days?.length ? params.days.join(",") : "",
            startDate: params.startDate
              ? moment(params.startDate).format("YYYY-MM-DD")
              : "",
            endDate: params.endDate
              ? moment(params.endDate).format("YYYY-MM-DD")
              : ""
          })
        );

        dataTable.value = new HistoryHanging({
          ...res,
          params: dataTable.value.params
        });
      } catch (error) {
        dataTable.value.error = parsingErrorResponse(error);
      } finally {
        dataTable.value.loading = false;
      }
    };

    const getByFilter = debounce(
      (params: HistoryHangingIncomingFilterRequest) => {
        dataTable.value.params.page = 1;
        dataTable.value.params = params;
        getHistoryHanging();
      },
      250
    );

    const filter = (params: HistoryHangingIncomingFilterRequest) => {
      dataTable.value.loading = true;
      getByFilter(params);
    };

    // ----------------------------------------------------------
    // Computed
    // ----------------------------------------------------------
    const offset = computed(
      () =>
        dataTable.value.pagination.limit * (dataTable.value.pagination.page - 1)
    );

    const dataTableNoData = computed(() => {
      const {
        data,
        loading,
        params: { days, endDate, existenceStatus, search, startDate },
        error
      } = dataTable.value;

      const hasFilter = [
        days?.length,
        endDate,
        existenceStatus,
        search,
        startDate
      ].some(Boolean);

      const isEmpty = !data.length && !loading;

      return {
        empty: isEmpty && !hasFilter,
        notFound: isEmpty && hasFilter,
        error: isEmpty && error
      };
    });

    // ----------------------------------------------------------
    // Lifecycle
    // ----------------------------------------------------------
    onMounted(async () => {
      await getHistoryHanging();
    });

    return {
      dataTable,
      filter,
      offset,
      dataTableNoData,
      getHistoryHanging,
      formatDate,
      getHangingStyle: getHangingStyle,
      getStatusLabel: getStatusLabel,
      getStatusStyle: getStatusStyle
    };
  }
});
</script>
