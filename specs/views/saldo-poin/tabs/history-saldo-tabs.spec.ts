import HistorySaldoTabs from "@/app/ui/views/saldo-poin/tabs/history-saldo-tabs.vue";
import { mount } from "@vue/test-utils";
import {
  setSearch,
  getHistoryPoinSaldoList,
} from "../../../mocks/controllers/saldo-poin-controller";

describe("Test HistorySaldoTabs", () => {
  const factory = () => mount(HistorySaldoTabs);
  it("should render HistorySaldoTabs", () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
    wrapper.unmount();
  });
  it("should test function on filter search", () => {
    const wrapper = factory();
    wrapper.vm.onSearch();
    wrapper.vm.clearSearch();
    expect(setSearch).toHaveBeenCalled();
    expect(getHistoryPoinSaldoList).toHaveBeenCalled();
  });
  it("should set errorTimeRange when time range more than 30 days", () => {
    const wrapper = factory();
    const startDate = new Date();
    const endDate = new Date(new Date().setDate(new Date().getDate() + 32));
    wrapper.vm.setPeriode([startDate, endDate]);
    expect(wrapper.vm.isErrorTimeRange).toBeTruthy();
  });
});
