/* eslint-disable @typescript-eslint/camelcase */
import { LocationController } from "@/app/ui/controllers/LocationController";
import TabsCity from "@/app/ui/views/route/location/component/city/tabs-city.vue";
import { mount, VueWrapper } from "@vue/test-utils";
import { debounce } from "lodash";
import {
  clear,
  searchCity,
  selectStatusCity,
  setFirstCityPage,
  setNextPageCity,
  setPageCityAction,
  setPrevPageCity
} from "../../../../../mocks/controllers/location-controller";
jest.mock("lodash/debounce", () => jest.fn(fn => fn));
const mockRouter = {
  push: jest.fn()
};
describe("Test Tabs City", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(TabsCity, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
    LocationController.cityData.cityData = [
      {
        id: 1,
        name: "MOCK",
        isActive: "ACTIVE",
        code: "ABE",
        timezone: "GMT+9:00",
        freeTradeZone: "yes",
        countryId: 15,
        originTransit: "MOCK",
        destinationTransit: "MOCK",
        createdBy: "test",
        updatedBy: "test",
        createdAt: "2023-01-24T16:13:16+07:00",
        updateAt: "2023-01-24T16:13:16+07:00",
        originCodeTransit: "DJJ",
        destinationCodeTransit: "DJJ",
        minimalSla: 0,
        maximalSla: 0,
        sundayDelivery: "",
        codeNameCity: "MOCK - MOCK"
      },
      {
        id: 2,
        name: "ABEWAENA",
        isActive: "INACTIVE",
        code: "ABW",
        timezone: "GMT+9",
        freeTradeZone: "yes",
        countryId: 15,
        originTransit: "",
        destinationTransit: "",
        createdBy: "test",
        updatedBy: "test",
        createdAt: "2023-01-24T16:49:23+07:00",
        updateAt: "2023-01-24T16:49:23+07:00",
        originCodeTransit: "DJJ",
        destinationCodeTransit: "DJJ",
        minimalSla: 0,
        maximalSla: 0,
        sundayDelivery: "",
        codeNameCity: "MOCK - MOCK"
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
    expect(wrapper.vm.cityListData).toBeDefined();
  });
  test("on search and clear search", () => {
    wrapper.vm.onSearch("cgk");
    expect(searchCity).toBeCalled();
    expect(setFirstCityPage).toBeCalled();
    wrapper.vm.clearSearch("cgk");
    expect(clear).toBeCalled();
    expect(setFirstCityPage).toBeCalled();
  });
  test("on open/close status select", () => {
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.statusSelect).toBeTruthy();
    wrapper.vm.onCloseStatusSelect();
    expect(wrapper.vm.statusSelect).toBeFalsy();
  });
  test("on select status", () => {
    wrapper.vm.onSelectStatus("Active", "active");
    expect(selectStatusCity).toBeCalled();
    expect(setFirstCityPage).toBeCalled();
    expect(wrapper.vm.statusName).toStrictEqual("Active");
  });
  test("on nextPage and prevPage", () => {
    wrapper.vm.nextPage();
    expect(setNextPageCity).toBeCalled();
    wrapper.vm.prevPage();
    expect(setPrevPageCity).toBeCalled();
  });
  test("action to page ", () => {
    wrapper.vm.toPage();
    debounce(setPageCityAction, 500);
    expect(setPageCityAction).toBeCalled();
  });
});
