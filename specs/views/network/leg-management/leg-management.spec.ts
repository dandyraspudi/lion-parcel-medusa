/* eslint-disable @typescript-eslint/camelcase */
import { LegController } from "@/app/ui/controllers/LegController";
import LegManagement from "@/app/ui/views/route/leg-management/index.vue";
import { mount, VueWrapper } from "@vue/test-utils";
import { debounce } from "lodash";
import {
  getLegList,
  setFirstPage,
  setStatus,
  searchAction,
  clear,
  selectStatusAction,
  setNextPage,
  setPrevPage,
  setPageAction,
  getLocationSearchList,
  selectSearchOriginAction,
  selectSearchDestinationAction
} from "../../../mocks/controllers/leg-controller";

const mockRouter = {
  push: jest.fn()
};
jest.mock("lodash/debounce", () => jest.fn(fn => fn));
describe("Test List Leg Management", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(LegManagement, {
      global: {
        mocks: {
          router: mockRouter
        }
      }
    });
    LegController.legData.data = [
      {
        id: 1,
        legName: "NGANJUK - BOGOR",
        legCode: "CCX-BGR-TV3",
        legOrigin: "CCX",
        legDestination: "BGR",
        legType: "City to City",
        status: "Active",
        minSla: 144,
        maxSla: 216,
        createdAt: "2022-12-20T09:02:53+07:00",
        updatedAt: "2022-12-20T09:02:53+07:00",
        createdBy: "mock",
        updatedBy: "mock",
        vendorName: "PT. LION EXPRESS",
        transport: "Truck",
        transportId: 0,
        createdName: "mock",
        updatedName: "mock"
      },
      {
        id: 2,
        legName:
          "NGANJUK - MOCKmokcomocomcockcmocmcocmocmcomcomcocmocmcomcocmcomcomcocmcomcomcmockockocmcocokoccomcocockocmockoccmocmocmocmockmockmockcomcomc",
        legCode: "CCX-BGR-TV3",
        legOrigin: "CCX",
        legDestination: "BGR",
        legType: "City to City",
        status: "Inactive",
        minSla: 144,
        maxSla: 216,
        createdAt: "2022-12-20T09:02:53+07:00",
        updatedAt: "2022-12-20T09:02:53+07:00",
        createdBy: "mock",
        updatedBy: "mock",
        vendorName: "PT. LION EXPRESS",
        transport: "Truck",
        transportId: 0,
        createdName: "mock",
        updatedName: "mock"
      }
    ];
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should call fetch list leg management on mounted", () => {
    expect(getLegList).toBeCalled();
    expect(setFirstPage).toBeCalled();
    expect(setStatus).toBeCalled();
  });
  test("on search route leg", () => {
    wrapper.vm.onSearch("mock");
    expect(wrapper.vm.search).toBe("mock");
    expect(setFirstPage).toBeCalled();
    expect(searchAction).toBeCalled();
  });
  test("on search route leg if no character", () => {
    wrapper.vm.onSearch("");
    expect(wrapper.vm.search).toBe("");
    expect(setFirstPage).toBeCalled();
    expect(searchAction).toBeCalled();
  });
  test("on clear search", () => {
    wrapper.vm.clearSearch();
    expect(wrapper.vm.search).toBe("");
    expect(clear).toBeCalled();
    expect(setFirstPage).toBeCalled();
  });
  test("on open/close status select", () => {
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.statusSelect).toBeTruthy();
    wrapper.vm.onCloseStatusSelect();
    expect(wrapper.vm.statusSelect).toBeFalsy();
    wrapper.vm.onSelectStatus("Active", "active");
    expect(selectStatusAction).toBeCalled();
    expect(wrapper.vm.statusName).toBe("Active");
  });
  test("on search route leg if no character", () => {
    wrapper.vm.getListLeg();
    expect(getLegList).toBeCalled();
  });
  test("on nextPage and prevPage", () => {
    wrapper.vm.nextPage();
    expect(setNextPage).toBeCalled();
    wrapper.vm.prevPage();
    expect(setPrevPage).toBeCalled();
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
