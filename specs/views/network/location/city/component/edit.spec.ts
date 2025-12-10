/* eslint-disable @typescript-eslint/camelcase */
import { LocationController } from "@/app/ui/controllers/LocationController";
import EditCity from "@/app/ui/views/route/location/component/city/edit.vue";
import { CityData } from "@/domain/entities/Location";
import { mount, VueWrapper } from "@vue/test-utils";

import {
  getDetailCity,
  setFreeTradeZone,
  setRoute,
  _onEditCity,
  setOpenModal,
  setIsSundayDelivery,
  handleError,
  refreshES
} from "../../../../../mocks/controllers/location-controller";
const mockRouter = {
  push: jest.fn(),
  back: jest.fn()
};
describe("Test Edit City", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(EditCity, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
    LocationController.cityDetail = new CityData({
      id: 404,
      name: "MOCK",
      isActive: "ACTIVE",
      code: "ABE",
      timezone: "GMT+9:00",
      freeTradeZone: "yes",
      countryId: 15,
      originTransit: "MOCK",
      destinationTransit: "MOCK",
      createdBy: "admin",
      updatedBy: "admin",
      createdAt: "2023-01-24T16:13:16+07:00",
      updateAt: "2023-01-24T16:13:16+07:00",
      originCodeTransit: "DJJ",
      destinationCodeTransit: "DJJ",
      minimalSla: "-" as any,
      maximalSla: "-" as any,
      sundayDelivery: "0",
      codeNameCity: "ABE - MOCK"
    });
    LocationController.cacheRoute = true;
  });
  afterEach(() => {
    wrapper.unmount();
  });
  test("if mounted/created, call get detail location city", () => {
    expect(getDetailCity).toBeCalled();
    expect(wrapper.vm.hasChanged).toBeDefined();
  });
  test("call edit location city", () => {
    LocationController.isRoute = true;
    LocationController.isFreeTradeZone = true;
    LocationController.isSundayDelivery = true;
    wrapper.vm._onEdit();
    expect(_onEditCity).toBeCalled();
  });
  test("call edit location city if isRoute, isFTZ, isSundayDel are false", () => {
    const wrapperOnlyEdit = mount(EditCity);
    LocationController.isRoute = false;
    LocationController.isFreeTradeZone = false;
    LocationController.isSundayDelivery = false;
    wrapperOnlyEdit.vm._onEdit();
    expect(_onEditCity).toBeCalled();
  });
  test("on go back", () => {
    wrapper.vm.goBack();
    expect(mockRouter.back).toBeCalled();
  });
  test("on fetch city data", () => {
    wrapper.vm.fetchCityData();
    expect(getDetailCity).toBeCalled();
  });
  test("on open/close status select", () => {
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.statusSelect).toBeTruthy();
    wrapper.vm.onCloseStatusSelect();
    expect(wrapper.vm.statusSelect).toBeFalsy();
  });
  test("on open/close status select", () => {
    wrapper.vm.onSelectStatus("wib");
    expect(wrapper.vm.statusName).toStrictEqual("wib");
  });
  test("on open/close route", () => {
    LocationController.isRoute = true;
    wrapper.vm.onOpenRoute();
    expect(wrapper.vm.openRoute).toBeFalsy();
  });
  test("on close route", () => {
    wrapper.vm.onCloseRoute();
    expect(wrapper.vm.openRoute).toBeFalsy();
  });
  test("on open route if route false", () => {
    LocationController.isRoute = false;
    wrapper.vm.onOpenRoute();
    expect(setRoute).toBeCalled();
  });
  test("on change route", () => {
    wrapper.vm.changeRoute();
    expect(setRoute).toBeCalled();
    expect(wrapper.vm.openRoute).toBeFalsy();
  });
  test("cacheRoute and routeForComparison", () => {
    wrapper.vm.cacheRoute();
    expect(wrapper.vm.cacheRoute()).toBeTruthy();
    wrapper.vm.routeForComparison();
    expect(wrapper.vm.routeForComparison()).toBeFalsy();
  });
  test("free trade zone", () => {
    wrapper.vm.changeFreeTradeZone();
    expect(setFreeTradeZone).toBeCalled();
    wrapper.vm.cacheFreeTradeZone();
    expect(wrapper.vm.cacheFreeTradeZone()).toBeFalsy();
    wrapper.vm.freeTradeZoneForComparison();
    expect(wrapper.vm.freeTradeZoneForComparison()).toBeFalsy();
  });
  test("on open/close modal save", () => {
    wrapper.vm.onOpenSave();
    wrapper.vm.onCloseSave();
    expect(setOpenModal).toBeCalled();
  });
  test("on set sunday delivery", () => {
    wrapper.vm.changeSundayDelivery();
    expect(setIsSundayDelivery).toBeCalled();
  });
  test("handler close", () => {
    wrapper.vm.onOpenClosePage({ path: "/network/location/city" });
    expect(wrapper.vm.isEditTerminated).toEqual(true);
    wrapper.vm.handlerClose();
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.isEditTerminated).toEqual(false);
    wrapper.vm.handleErrorClose();
    expect(handleError).toBeCalled();
  });
  test("on Close Success", () => {
    wrapper.vm.onCloseSuccess();
    expect(refreshES).toBeCalled();
  });
  it("should be trigger beforeRouteLeave when leave to login", async () => {
    const to = { name: "login" };
    const from = {};
    const next = jest.fn();
    await EditCity.beforeRouteLeave.call(wrapper.vm, to, from, next);
  });
  it("should be trigger beforeRouteLeave when leave router and open modal success", async () => {
    LocationController.openModalSuccess = true;
    const to = {};
    const from = {};
    const next = jest.fn();
    await EditCity.beforeRouteLeave.call(wrapper.vm, to, from, next);
  });
  it("should be trigger beforeRouteLeave when leave router", async () => {
    const to = {};
    const from = {};
    const next = jest.fn();
    await EditCity.beforeRouteLeave.call(wrapper.vm, to, from, next);
  });
});
