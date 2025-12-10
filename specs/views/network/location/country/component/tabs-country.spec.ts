/* eslint-disable @typescript-eslint/camelcase */
import { LocationController } from "@/app/ui/controllers/LocationController";
import TabsCountry from "@/app/ui/views/route/location/component/country/tabs-country.vue";
import { mount, VueWrapper } from "@vue/test-utils";
import { debounce } from "lodash";
import {
  clearSearchCountry,
  searchCountry,
  selectStatusCountry,
  setFirstCountryPage,
  setNextPageCountry,
  setPageCountryAction,
  setPrevPageCountry
} from "../../../../../mocks/controllers/location-controller";
jest.mock("lodash/debounce", () => jest.fn(fn => fn));
const mockRouter = {
  push: jest.fn()
};
describe("Test Tabs Country", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(TabsCountry, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
    LocationController.countryData.countryData = [
      {
        id: 44,
        code: "AF",
        name: "AFGHANISTAN",
        currency: "AFN",
        status: "inactive",
        createdBy: "2023-01-23T13:48:59+07:00",
        updatedBy: "",
        createdAt: "2023-01-23T13:48:59+07:00",
        updateAt: ""
      },
      {
        id: 46,
        code: "DZ",
        name: "ALGERIA",
        currency: "DZD",
        status: "active",
        createdBy: "2023-01-23T13:53:36+07:00",
        updatedBy: "",
        createdAt: "2023-01-23T13:53:36+07:00",
        updateAt: ""
      }
    ];
  });

  afterEach(() => {
    wrapper.unmount();
  });
  it("should render successfully", () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.columns).toBeDefined();
    expect(wrapper.vm.statusSelect).toBeDefined();
    expect(wrapper.vm.countryListData).toBeDefined();
  });
  test("on search and clear search", () => {
    wrapper.vm.onSearch("cgk");
    expect(searchCountry).toBeCalled();
    expect(setFirstCountryPage).toBeCalled();
    wrapper.vm.clearSearch("cgk");
    expect(clearSearchCountry).toBeCalled();
    expect(setFirstCountryPage).toBeCalled();
  });
  test("on open/close status select", () => {
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.statusSelect).toBeTruthy();
    wrapper.vm.onCloseStatusSelect();
    expect(wrapper.vm.statusSelect).toBeFalsy();
  });
  test("on select status", () => {
    wrapper.vm.onSelectStatus("Active", "active");
    expect(selectStatusCountry).toBeCalled();
    expect(setFirstCountryPage).toBeCalled();
    expect(wrapper.vm.statusName).toStrictEqual("Active");
  });
  test("on nextPage and prevPage", () => {
    wrapper.vm.nextPage();
    expect(setNextPageCountry).toBeCalled();
    wrapper.vm.prevPage();
    expect(setPrevPageCountry).toBeCalled();
  });
  test("action to page ", () => {
    wrapper.vm.toPage();
    debounce(setPageCountryAction, 500);
    expect(setPageCountryAction).toBeCalled();
  });
});
