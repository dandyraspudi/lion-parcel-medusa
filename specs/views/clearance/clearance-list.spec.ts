import Page from "@/app/ui/views/out-going-shipment/clearance/index.vue";

import { VueWrapper, mount } from "@vue/test-utils";
import {
  setPeriodeEnd,
  setPeriodeStart,
  setSearch,
} from "../../mocks/controllers/clearance-controller";

describe("Testing Clearance list", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Page, {
      props: {},
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("mounted", () => {
    expect(wrapper).toBeTruthy();
  });
  it("should handle get list clearance", () => {
    wrapper.vm.clearanceList = [
      {
        clearanceNo: "your_clearence_no_value",
        clearanceTotalWeight: 10.5,
        clearanceTotalPieces: 1.5,
        clearanceCreatedAt: "2024-02-05T11:47:08+07:00",
        clearanceCreatedBy: 1,
        clearanceCreatedName: "your_created_name_value",
      },
    ];
    wrapper.vm.fetchClearanceList();
    wrapper.vm.goToDetail(wrapper.vm.clearanceList);
    wrapper.vm.goToUpdate();
    expect(wrapper).toBeTruthy();
  });
  test("set periode method", () => {
    const wrapper = factory();
    wrapper.vm.setDay({
      id: new Date(),
    });
    wrapper.vm.setDateRange(["", ""]);
    wrapper.vm.cancelRangePick();
    expect(wrapper).toBeTruthy();
  });
  test("search method", () => {
    const wrapper = factory();
    wrapper.vm.onSearch("");
    wrapper.vm.clearSearch();
    expect(wrapper).toBeTruthy();
  });
});
