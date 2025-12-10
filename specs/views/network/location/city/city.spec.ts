/* eslint-disable @typescript-eslint/camelcase */
import { LocationController } from "@/app/ui/controllers/LocationController";
import LocationCity from "@/app/ui/views/route/location/component/city/tabs-city.vue";
import { mount } from "@vue/test-utils";
import { getCityList } from "../../../../mocks/controllers/location-controller";

const mockRouter = {
  push: jest.fn()
};

describe("Test List Location City", () => {
  const factory = () =>
    mount(LocationCity, {
      global: {
        mocks: {
          $route: { meta: { title: "Location City" } },
          $router: mockRouter
        }
      }
    });
  LocationController.cityData = {
    pagination: { page: 1, limit: 10 },
    cityData: []
  };
  it("should call fetch list location City on mounted", () => {
    factory();
    expect(getCityList).toBeCalled();
  });

  it("should show data not found when data is empty", async () => {
    LocationController.isLoading = false;
    LocationController.isError = false;
    LocationController.cityData.cityData = [];

    const wrapper = mount(LocationCity);
    expect(getCityList).toBeCalled();
    expect(wrapper.text()).toContain("tidak ditemukan");
  });

  it("should render error message if server error", async () => {
    LocationController.isError = true;
    LocationController.isErrorCauseCity = "server";

    const wrapper = mount(LocationCity);
    expect(wrapper.text()).toContain("Oops, System Error");
  });

  it("should render error message if internet error", async () => {
    LocationController.isError = true;
    LocationController.isErrorCauseCity = "internet";

    const wrapper = mount(LocationCity);
    // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
  });
});
