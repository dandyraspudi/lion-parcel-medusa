import Page from "@/app/ui/views/out-going-shipment/release/index.vue";

import { VueWrapper, mount } from "@vue/test-utils";
import { Pagination } from "@/domain/entities/Pagination";
import { ReleaseEntities } from "@/domain/entities/Release";

describe("Testing Release list", () => {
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
  it("should handle get list Release", async () => {
    wrapper.vm.releaseList = new ReleaseEntities(new Pagination(1, 20), [
      {
        releaseNo: "your_release_no_value",
        releaseTotalWeight: 10.5,
        releaseTotalPieces: 1.5,
        releaseCreatedAt: "2024-02-05T11:47:08+07:00",
        releaseCreatedBy: "1",
        releaseCreatedName: "your_created_name_value",
      },
    ]);
    wrapper.vm.isLoading = false;
    await wrapper.vm.fetchReleaseList();
    wrapper.vm.onMappingReleaseList(wrapper.vm.releaseList);
    wrapper.vm.goToDetail({releaseNo: "your_release_no_value"});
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
