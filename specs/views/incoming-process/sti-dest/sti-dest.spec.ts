/* eslint-disable @typescript-eslint/camelcase */
import { mount } from "@vue/test-utils";
import STIDest from "@/app/ui/views/incoming-process/sti-dest/index.vue";
import { StiDestController } from "@/app/ui/controllers/StiDestController";
import {
  StiDestData} from "@/domain/entities/StiDest";
import {
  fetchStiDestList,
  setEndDate,
  setStartDate,
  setSearch,
  setFilter
} from "../../../mocks/controllers/sti-dest-controller";

describe("Test STI Dest list page", () => {
  const factory = () =>
    mount(STIDest, {
      global: {
        mocks: {
          $route: { meta: { title: "Station Transit In Destination" } }
        }
      }
    });
  it("should call fetch list sti-dest on mounted", () => {
    factory();
    expect(fetchStiDestList).toBeCalled();
    expect(setFilter).toBeCalled();
  });
  it("should render table if data exist", () => {
    StiDestController.stiDestList.data = [
      new StiDestData(0, "", "", "", "", 0, 0, 0, 0, "", "")
    ];
    const wrapper = factory();
    expect(wrapper.text()).toContain("Station Transit In Destination");
    expect(wrapper.text()).toContain("Kota Kedatangan");
    expect(wrapper.text()).toContain("Total STT");
  });
  test("set periode method", () => {
    const wrapper = factory();
    wrapper.vm.setDateRange([new Date(), new Date()]);
    expect(setEndDate).toBeCalled();
    expect(setStartDate).toBeCalled();
  });
  test("go to update method", () => {
    const wrapper = factory();
    wrapper.vm.goToUpdate();
    expect(wrapper).toBeTruthy();
  });
  test("search method", () => {
    const wrapper = factory();
    wrapper.vm.onSearch();
    expect(setSearch).toBeCalled();
    expect(fetchStiDestList).toBeCalled();
    wrapper.vm.clearSearch();
    expect(setSearch).toBeCalled();
    expect(fetchStiDestList).toBeCalled();
  });
});
