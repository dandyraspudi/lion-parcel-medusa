/* eslint-disable @typescript-eslint/camelcase */
import { RouteController } from "@/app/ui/controllers/RouteController";
import RouteManagement from "@/app/ui/views/route/route-management/index.vue";
import { mount, VueWrapper } from "@vue/test-utils";
import { debounce } from "lodash";
import {
  fetchRouteManagement,
  getLocationSearchList,
  searchAction,
  selectSearchDestinationAction,
  selectSearchOriginAction,
  setFirstPage,
  setNextPage,
  setPageAction,
  setPrevPage,
  setSearch,
  setStatus,
  _onGetList
} from "../../../mocks/controllers/route-management-controller";
jest.mock("lodash/debounce", () => jest.fn(fn => fn));
const mockRouter = {
  push: jest.fn()
};

describe("Test List Route Management", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(RouteManagement, {
      global: {
        mocks: {
          router: mockRouter,
          $route: { meta: { title: "Route Management" } }
        }
      }
    });
    RouteController.routeData.data = [
      {
        id: 1,
        route_name: "ATAMBUA - JEPANG",
        route_code: "ABU-HND",
        route_count_option: 2,
        route_status: "Active",
        route_type: "City To City"
      },
      {
        id: 2,
        route_name: "ATAMBUA - JEPANG",
        route_code: "ABU-HND",
        route_count_option: 2,
        route_status: "Inactive",
        route_type: "City To City"
      }
    ];
    RouteController.locationSearchOriginList.locationSearchData = [
      {
        id: 15548,
        code: "JBR00388",
        ursaCode: "10SAM",
        name: "JAKA MULYA, BEKASI SELATAN, BEKASI - BEKASI",
        type: "district"
      },
      {
        id: 15545,
        code: "JBR00385",
        ursaCode: "10SAM",
        name: "JAKA SAMPURNA, BEKASI BARAT, BEKASI - BEKASI",
        type: "district"
      }
    ];
    RouteController.locationSearchDestinationList.locationSearchData = [
      {
        id: 93291,
        code: "SMU175",
        ursaCode: "MA",
        name: "MEDAN AMPLAS, MEDAN - Medan",
        type: "district"
      }
    ];
  });
  afterEach(() => {
    wrapper.unmount();
  });
  it("should call fetch list route management on mounted", () => {
    expect(_onGetList).toBeCalled();
    expect(setSearch).toBeCalled();
    expect(setFirstPage).toBeCalled();
    expect(setStatus).toBeCalled();
  });
  it("should render successfully", () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.columns).toBeDefined();
    expect(wrapper.vm.listData).toBeDefined();
    expect(wrapper.vm.pagination).toBeDefined();
    expect(wrapper.vm.page).toBeDefined();
    expect(wrapper.vm.limit).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
  });
  test("on reload", () => {
    wrapper.vm.onReload();
    expect(_onGetList).toBeCalled();
  });
  test("on Request", () => {
    wrapper.vm.onRequest();
    expect(fetchRouteManagement).toBeCalled();
  });
  test("on nextPage and prevPage", () => {
    wrapper.vm.nextPage();
    expect(setNextPage).toBeCalled();
    wrapper.vm.prevPage();
    expect(setPrevPage).toBeCalled();
  });
  test("on open/close status select", () => {
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.statusSelect).toBeTruthy();
    wrapper.vm.onCloseStatusSelect();
    expect(wrapper.vm.statusSelect).toBeFalsy();
    wrapper.vm.onSelectStatus("Active", "active");
    expect(setStatus).toBeCalled();
    expect(searchAction).toBeCalled();
  });
  test("action to page ", () => {
    wrapper.vm.toPage();
    debounce(setPageAction, 500);
    expect(setPageAction).toBeCalled();
  });
  test("on select search origin ", () => {
    wrapper.vm.onSelectSearchOrigin("jaka");
    expect(getLocationSearchList).toBeCalled();
  });
  test("on open select search origin ", () => {
    wrapper.vm.selectSearchOriginValue = "medan";
    wrapper.vm.onOpenSelectSearchOrigin();
    expect(getLocationSearchList).toBeCalled();
  });
  test("on open select search origin if value empty ", () => {
    wrapper.vm.selectSearchOriginValue = "";
    wrapper.vm.onOpenSelectSearchOrigin();
    expect(getLocationSearchList).toBeCalled();
  });
  test("on close select search origin ", () => {
    wrapper.vm.onCloseSelectSearchOrigin();
    expect(wrapper.vm.statusSelectSearchOrigin).toBeFalsy();
  });
  test("on choose select search origin ", () => {
    wrapper.vm.onChooseSelectSearchOrigin("jaka", "CGK");
    expect(wrapper.vm.selectSearchOriginValue).toStrictEqual("jaka");
    expect(wrapper.vm.statusSelectSearchOrigin).toBeFalsy();
    expect(selectSearchOriginAction).toBeCalled();
  });
  test("on select search destination ", () => {
    wrapper.vm.onSelectSearchDestination("jaka");
    expect(getLocationSearchList).toBeCalled();
  });
  test("on open select search destination ", () => {
    wrapper.vm.selectSearchDestinationValue = "medan";
    wrapper.vm.onOpenSelectSearchDestination();
    expect(getLocationSearchList).toBeCalled();
  });
  test("on open select search destination if value empty ", () => {
    wrapper.vm.selectSearchOriginValue = "";
    wrapper.vm.onOpenSelectSearchDestination();
    expect(getLocationSearchList).toBeCalled();
  });
  test("on close select search destination ", () => {
    wrapper.vm.onCloseSelectSearchDestination();
    expect(wrapper.vm.statusSelectSearchDestination).toBeFalsy();
  });
  test("on choose select search destination ", () => {
    wrapper.vm.onChooseSelectSearchDestination("jaka", "CGK");
    expect(wrapper.vm.selectSearchDestinationValue).toStrictEqual("jaka");
    expect(wrapper.vm.statusSelectSearchDestination).toBeFalsy();
    expect(selectSearchDestinationAction).toBeCalled();
  });
});
