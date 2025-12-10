<template>
  <div
    class="bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative"
  >
    <Header class="items-center">
      <div class="flex w-9/12 gap-x-4">
        <Search
          :value="searchValue"
          :onInput="onSearchLastBalance"
          class="w-4/12"
          :placeholder="placeholderSearch"
          :onClear="onClearSearchLastBalance"
        />
      </div>
    </Header>
    <ErrorMessage
      v-if="
        firstRequest &&
          lastBalanceList.data.length === 0 &&
          !isLoading &&
          !isError
      "
      error-title="Tidak Ada Saldo Terakhir"
      error-image="noData_empty"
      error-message="POS atau Klien masih belum melakukan top up saldo"
    />
    <ErrorMessage
      v-else-if="lastBalanceList.data.length === 0 && !isLoading && !isError"
      error-title="Tidak Ada Saldo Terakhir"
      error-image="data-not-found"
      error-message="POS atau Klien masih belum melakukan top up saldo"
    />
    <TableV2
      v-else
      @request="fetchLastBalanceList"
      v-model:pagination="lastBalanceList.pagination"
      :loading="isLoading"
      :columns="columns"
      :data="lastBalanceList.data"
      class="my-2"
      :errorCause="errorCause"
      paginationStyle="v3"
      :borderBottom="false"
    />
  </div>
</template>

<script lang="ts">
import { Vue, prop } from "vue-class-component";
import { LastBalanceController } from "@/app/ui/controllers/LastBalanceController";

class Props {
  placeholderSearch = prop<string>({
    default: ""
  });
  tab = prop<string>({
    default: ""
  });
  columns = prop<Array<any>>({
    default: []
  });
}

export default class PageListLastBalance extends Vue.with(Props) {
  fetchLastBalanceList() {
    LastBalanceController.fetchLastBalanceList(this.tab);
  }
  get lastBalanceList() {
    return LastBalanceController.lastBalanceList;
  }
  get isLoading() {
    return LastBalanceController.isLoading;
  }
  get isError() {
    return LastBalanceController.isError;
  }
  get errorCause() {
    return LastBalanceController.errorCause;
  }
  get firstRequest() {
    return LastBalanceController.firstRequest;
  }

  // search
  get searchValue() {
    return LastBalanceController.search;
  }
  set searchValue(value: string) {
    LastBalanceController.setSearch(value);
  }
  onSearchLastBalance(value: string) {
    LastBalanceController.setFirstPage();
    this.searchValue = value;
    this.fetchLastBalanceList();
  }
  onClearSearchLastBalance() {
    LastBalanceController.setFirstPage();
    this.onSearchLastBalance("");
  }
}
</script>
