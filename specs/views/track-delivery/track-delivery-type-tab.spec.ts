import { VueWrapper, mount } from "@vue/test-utils";
import TrackDelivery from "@/app/ui/views/track-delivery/delivery-tab/index.vue";
import { TrackDeliveryController } from "@/app/ui/controllers/TrackDeliveryController";
import debounce from "lodash/debounce";

import {
  setPath,
  setStatusCategory,
  setIsFromMe,
  setConsignePhone,
  setDefaultFilter,
  onSearchValue,
  setStartDate,
  setEndDate,
  initDataTrackingList,
  fetchTryDataPackages,
  setAdvanceFilterData,
  setFirstPage,
} from "../../mocks/controllers/track-delivery-controller";
import * as constant from "@/app/infrastructures/misc/Constants";

describe("test tab track delivery type", () => {
  jest.useFakeTimers();
  let wrapper: VueWrapper<any>;
  const mockRoute = {
    name: "performa-pengiriman",
  };
  const factory = () =>
    mount(TrackDelivery, {
      global: {
        mocks: {
          $route: mockRoute,
        },
      },
    });
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });
  test("it mounted", () => {
    expect(wrapper.vm.setDefaultFilter).toBeDefined();
    Object.assign(mockRoute, { query: { q: "mock" } });
  });

  test("it should set default filter", () => {
    wrapper.vm.setDefaultFilter();
    expect(setPath).toBeCalled();
    expect(setDefaultFilter).toBeCalled();
  });

  test("it should change tab", () => {
    wrapper.vm.changeTab("paket-kiriman-anda");
    expect(setStatusCategory).toBeCalled();
    expect(setIsFromMe).toBeCalled();
    expect(setConsignePhone).toBeCalled();
    expect(wrapper.vm.setDefaultFilter).toBeDefined();
    expect(wrapper.vm.onResetDateRange).toBeDefined();

    Object.assign(process.env, {
      VUE_APP_IS_SENDER: "true",
    });
    Object.defineProperty(constant, "IS_SENDER_ACCOUNT", {
      value: true,
    });
    wrapper = factory();
    wrapper.vm.changeTab("paket-untuk-anda");
    expect(wrapper.vm.tabKeyActive).toEqual("paket-untuk-anda");

    mockRoute.name = "pengiriman-aktif";
    wrapper = factory();
    wrapper.vm.changeTab("paket-kiriman-anda");
  });

  test("it should get search value", () => {
    TrackDeliveryController.search = "11LP";
    wrapper = factory();
    expect(wrapper.vm.searchValue).toBe("11LP");
  });

  test("it should set search", () => {
    wrapper.vm.onSearch("");
    expect(onSearchValue).toBeCalled();
    wrapper.vm.onSearch("11LP");
    expect(TrackDeliveryController.search).toBe("11LP");
    wrapper.vm.onSearch("11");
  });

  test("it should clear search", () => {
    wrapper.vm.clearSearch();
    expect(onSearchValue).toBeCalled();
  });

  test("it should show Start Date", () => {
    TrackDeliveryController.dateRange.startDate = new Date("2022-12-28");
    wrapper = factory();
    expect(wrapper.vm.startDate).toStrictEqual(new Date("2022-12-28"));
  });

  test("it should show End Date", () => {
    TrackDeliveryController.dateRange.endDate = new Date("2022-12-28");
    wrapper = factory();
    expect(wrapper.vm.endDate).toStrictEqual(new Date("2022-12-28"));
  });

  test("it should set period", () => {
    expect(setStartDate).toBeCalled();
    expect(setEndDate).toBeCalled();
    expect(setStatusCategory).toBeCalled();
    expect(setIsFromMe).toBeCalled();
    expect(wrapper.vm.onRequest).toBeDefined();
  });

  test("it should request data", () => {
    TrackDeliveryController.isError = false;
    TrackDeliveryController.errorCause = "";
    wrapper = factory();
    wrapper.vm.onRequest();
    expect(initDataTrackingList).toBeCalled();
  });

  test("it should fetch data", () => {
    TrackDeliveryController.isError = false;
    TrackDeliveryController.errorCause = "";
    wrapper = factory();
    wrapper.vm.fetchDataPackages();
    expect(fetchTryDataPackages).toBeCalled();
  });

  test("it should change advance filter", () => {
    wrapper.vm.onChangeAdvancedFilter();
    debounce(setAdvanceFilterData, 500);
    expect(setAdvanceFilterData).toBeCalled();
  });

  test("should set periode", () => {
    wrapper.vm.setPeriode(["6-7-2023", "6-8-2023"]);
    jest.runOnlyPendingTimers();
    expect(setStartDate).toHaveBeenCalled();
    expect(setEndDate).toHaveBeenCalled();
    expect(setStatusCategory).toHaveBeenCalled();
    expect(setIsFromMe).toHaveBeenCalled();
    expect(setFirstPage).toHaveBeenCalled();
  });
});

