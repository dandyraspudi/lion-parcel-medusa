/* eslint-disable @typescript-eslint/camelcase */
import { LocationController } from "@/app/ui/controllers/LocationController";
import LocationCountry from "@/app/ui/views/route/location/component/country/tabs-country.vue";
import { mount } from "@vue/test-utils";
import { getCountryList } from "../../../../mocks/controllers/location-controller";

const mockRouter = {
  push: jest.fn()
};

describe("Test List Location Country", () => {
  const factory = () =>
    mount(LocationCountry, {
      global: {
        mocks: {
          $route: { meta: { title: "Location Country" } },
          $router: mockRouter
        }
      }
    });

  it("should call fetch list location Country on mounted", () => {
    factory();
    expect(getCountryList).toBeCalled();
  });

  it("should show data not found when data is empty", async () => {
    LocationController.isLoading = false;
    LocationController.isError = false;
    LocationController.countryData.countryData = [];

    const wrapper = mount(LocationCountry);
    expect(getCountryList).toBeCalled();
    expect(wrapper.text()).toContain("tidak ditemukan");
  });

  it("should render error message if server error", async () => {
    LocationController.isError = true;
    LocationController.isErrorCauseCountry = "server";

    const wrapper = mount(LocationCountry);
    expect(wrapper.text()).toContain("Oops, System Error");
  });

  it("should render error message if internet error", async () => {
    LocationController.isError = true;
    LocationController.isErrorCauseCountry = "internet";

    const wrapper = mount(LocationCountry);
    // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
  });
});
