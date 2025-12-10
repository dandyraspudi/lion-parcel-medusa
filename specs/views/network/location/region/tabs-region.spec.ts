import { LocationController } from "@/app/ui/controllers/LocationController";
import TabsRegion from "@/app/ui/views/route/location/component/region/tabs-region.vue";
import { RegionCity, RegionData, RegionEntities } from "@/domain/entities/Location";
import { Pagination } from "@/domain/entities/Pagination";
import { mount, VueWrapper } from "@vue/test-utils";
import {
  getRegionList,
  searchRegion,
  clearSearchRegion,
  selectStatusRegion,
  setPageRegionAction,
  setNextPageRegion,
  setPrevPageRegion,
} from "../../../../mocks/controllers/location-controller";

describe("Test tabs region", () => {
  if (typeof String.prototype.replaceAll === "undefined") {
    String.prototype.replaceAll = function(match, replace) {
      return this.replace(new RegExp(match, "g"), () => `${replace}`);
    };
  }
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(TabsRegion);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render tabs region with empty data", () => {
    expect(getRegionList).toHaveBeenCalled();
    expect(wrapper.text()).toContain("Belum Ada Grup Wilayah");

    // set data for next test
    LocationController.regionData = new RegionEntities({
      pagination: new Pagination(1, 10),
      regionData: [
        new RegionData({
          regionName: "Jawa 1",
          regionCode: "11",
          regionCities: [new RegionCity({
            regionCityRegionCode: "SMG"
          })],
          regionStatus: "active",
        }),
        new RegionData({ regionCities: undefined }),
      ],
    });
  });

  it("should render region data", () => {
    expect(wrapper.html()).toContain("Jawa 1");
  });

  it("should search region", () => {
    wrapper.vm.onSearch("jawa");
    expect(searchRegion).toHaveBeenCalledWith("jawa");
  });

  it("should clear search", () => {
    wrapper.vm.clearSearch();
    expect(clearSearchRegion).toHaveBeenCalled();
  });

  it("should open, select, and close status select", () => {
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.statusSelect).toBeTruthy();
    wrapper.vm.onSelectStatus("Active", "active");
    expect(selectStatusRegion).toHaveBeenCalledWith("active");
    expect(wrapper.vm.statusName).toBe("Active");
    expect(wrapper.vm.statusSelect).toBeFalsy();
  });

  it("should go to next page, prev page, and to page", async () => {
    wrapper.vm.nextPage();
    expect(setNextPageRegion).toHaveBeenCalled();
    wrapper.vm.prevPage();
    expect(setPrevPageRegion).toHaveBeenCalled();
    await wrapper.vm.toPage(3);
    expect(setPageRegionAction).toHaveBeenCalledWith(3);
  });
});
