import { BaggingGroupingController } from "@/app/ui/controllers/BaggingGroupingController";
import BaggingGrouping from "@/app/ui/views/route/bagging-grouping/index.vue";
import { shallowMount } from "@vue/test-utils";
import { debounce } from "lodash";
import {
  initBaggingGroupingList,
  setFirstPage,
  fetchBaggingGroupingList,
  getCityList
} from "../../../mocks/controllers/bagging-grouping-controller";
jest.mock("lodash/debounce", () => jest.fn(fn => fn));
describe("Bagging Grouping list page", () => {
  const wrapper = shallowMount(BaggingGrouping);
  test("if mounted/created, call get list bagging grouping", () => {
    expect(initBaggingGroupingList).toBeCalled();
    expect(wrapper.vm.pagination).toBeDefined();
    expect(wrapper.vm.listData).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.firstRequest).toBeDefined();
    expect(wrapper.vm.filterData).toBeDefined();
  });
  test("action on select destination", () => {
    wrapper.vm.onSelectDestination("CGK");
    expect(BaggingGroupingController.filter.destinationId).toBe("CGK");
    expect(setFirstPage).toBeCalled();
    expect(fetchBaggingGroupingList).toBeCalled();
  });
  test("action on select region", () => {
    wrapper.vm.onSelectRegion("SUB");
    expect(BaggingGroupingController.filter.regionId).toBe("SUB");
    expect(setFirstPage).toBeCalled();
    expect(fetchBaggingGroupingList).toBeCalled();
  });
  test("action on select status", () => {
    wrapper.vm.onSelectStatus("Active", "active");
    expect(wrapper.vm.statusName).toBe("Active");
    expect(BaggingGroupingController.filter.status).toBe("active");
    expect(setFirstPage).toBeCalled();
    expect(fetchBaggingGroupingList).toBeCalled();
  });
  test("action on Request Origin/Destination", () => {
    //origin
    wrapper.vm.getCityList("");
    debounce(getCityList, 500);
    //destination
    wrapper.vm.getCityList("");
    debounce(getCityList, 500);
  });
  test("action on Request", () => {
    wrapper.vm.onRequest();
    expect(fetchBaggingGroupingList).toBeCalled();
  });
});
