/* eslint-disable @typescript-eslint/camelcase */
import { LocationController } from "@/app/ui/controllers/LocationController";
import EditCountry from "@/app/ui/views/route/location/component/country/edit.vue";
import { mount, VueWrapper } from "@vue/test-utils";

import {
  getDetailCountry,
  handleError,
  setOpenModal,
  setRoute,
  _onEditCountry
} from "../../../../../mocks/controllers/location-controller";
const mockRouter = {
  push: jest.fn(),
  back: jest.fn()
};
describe("Test Edit Country", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(EditCountry, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
    LocationController.countryDetail = {
      id: 44,
      code: "AF",
      name: "AFGHANISTAN",
      currency: "AFN",
      status: "active",
      createdBy: "admin",
      updatedBy: "admin",
      createdAt: "2023-01-23T13:48:59+07:00",
      updateAt: "2023-01-23T13:48:59+07:00"
    };
    LocationController.isRoute = true;
    LocationController.cacheRoute = true;
  });
  afterEach(() => {
    wrapper.unmount();
  });
  test("if mounted/created, call get detail location country", () => {
    expect(getDetailCountry).toBeCalled();
    expect(wrapper.vm.hasChanged).toBeDefined();
  });
  test("call edit location country", () => {
    wrapper.vm._onEdit();
    expect(_onEditCountry).toBeCalled();
  });
  test("call edit location country isRoute are false", () => {
    const wrapperOnlyEdit = mount(EditCountry);
    LocationController.isRoute = false;
    wrapperOnlyEdit.vm._onEdit();
    expect(_onEditCountry).toBeCalled();
  });
  test("on go back", () => {
    wrapper.vm.goBack();
    expect(mockRouter.back).toBeCalled();
  });
  test("on fetch country data", () => {
    wrapper.vm.fetchCountryData();
    expect(getDetailCountry).toBeCalled();
  });
  test("on open/close route", () => {
    wrapper.vm.onOpenRoute();
    expect(wrapper.vm.openRoute).toBeTruthy();
  });
  test("on close route", () => {
    wrapper.vm.onCloseRoute();
    expect(wrapper.vm.openRoute).toBeFalsy();
  });
  test("on change route", () => {
    wrapper.vm.changeRoute();
    expect(setRoute).toBeCalled();
    expect(wrapper.vm.openRoute).toBeFalsy();
  });
  test("cacheRoute and routeForComparison", () => {
    wrapper.vm.cacheRoute();
    expect(wrapper.vm.cacheRoute()).toBeTruthy();
  });
  test("on open/close modal save", () => {
    wrapper.vm.onOpenSave();
    wrapper.vm.onCloseSave();
    expect(setOpenModal).toBeCalled();
  });
  test("handler close", () => {
    wrapper.vm.onOpenClosePage({ path: "/network/location/country" });
    expect(wrapper.vm.isEditTerminated).toEqual(true);
    wrapper.vm.handlerClose();
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.isEditTerminated).toEqual(false);
    wrapper.vm.handleErrorClose();
    expect(handleError).toBeCalled();
  });
  test("on Close Success", () => {
    wrapper.vm.onCloseSuccess();
    expect(mockRouter.push).toHaveBeenCalledWith("/network/location/country");
  });
  it("should be trigger beforeRouteLeave when leave to login", async () => {
    const to = { name: "login" };
    const from = {};
    const next = jest.fn();
    await EditCountry.beforeRouteLeave.call(wrapper.vm, to, from, next);
  });
  it("should be trigger beforeRouteLeave when leave router and open modal success", async () => {
    LocationController.openModalSuccess = true;
    const to = {};
    const from = {};
    const next = jest.fn();
    await EditCountry.beforeRouteLeave.call(wrapper.vm, to, from, next);
  });
  it("should be trigger beforeRouteLeave when leave router", async () => {
    const to = {};
    const from = {};
    const next = jest.fn();
    await EditCountry.beforeRouteLeave.call(wrapper.vm, to, from, next);
  });
});
