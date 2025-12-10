/* eslint-disable @typescript-eslint/camelcase */
import { LegController } from "@/app/ui/controllers/LegController";
import EditLegManagement from "@/app/ui/views/route/leg-management/component/edit.vue";
import { mount, VueWrapper } from "@vue/test-utils";
import {
  editLeg,
  getLegDetail,
  getTransportDetail,
  setErrorEdit,
  setErrorTransport,
  setOpenModal,
  setRoute
} from "../../../../mocks/controllers/leg-controller";

const mockRouter = {
  push: jest.fn()
};

describe("Test Edit Leg Management", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(EditLegManagement, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
    LegController.legDetail = {
      id: 1,
      legName: "MOCK - MOCK",
      legCode: "MOCK",
      legOrigin: "MOCK",
      legDestination: "MOCK",
      legType: "MOCK",
      status: "MOCK",
      minSla: "",
      maxSla: "",
      createdAt: "MOCK",
      updatedAt: "0001-01-01T00:00:00Z",
      createdBy: "MOCK",
      updatedBy: "MOCK",
      createdName: "MOCK",
      updatedName: "MOCK",
      vendorName: "MOCK",
      transport: "MOCK",
      transportId: 0
    };
  });
  afterEach(() => {
    wrapper.unmount();
  });
  test("if mounted/created, call get detail leg Management", () => {
    expect(getLegDetail).toBeCalled();
  });
  test("call edit leg management", () => {
    wrapper.vm._onEdit();
    expect(editLeg).toBeCalled();
    expect(setOpenModal).toBeCalled();
    expect(setErrorEdit).toBeCalled();
  });
  test("on validation empty min/max sla", () => {
    wrapper = mount(EditLegManagement);
    LegController.legDetail = {
      id: 1,
      legName: "MOCK - MOCK",
      legCode: "MOCK",
      legOrigin: "MOCK",
      legDestination: "MOCK",
      legType: "MOCK",
      status: "MOCK",
      minSla: "MOCK",
      maxSla: "MOCK",
      createdAt: "MOCK",
      updatedAt: "0001-01-01T00:00:00Z",
      createdBy: "MOCK",
      updatedBy: "MOCK",
      createdName: "MOCK",
      updatedName: "MOCK",
      vendorName: "MOCK",
      transport: "MOCK",
      transportId: 0
    };
    expect(wrapper.vm.validationEmptyMin()).toBeTruthy();
    expect(wrapper.vm.validationEmptyMax()).toBeTruthy();
  });
  test("on validation min/max sla", () => {
    wrapper = mount(EditLegManagement);
    LegController.legDetail = {
      id: 1,
      legName: "MOCK - MOCK",
      legCode: "MOCK",
      legOrigin: "MOCK",
      legDestination: "MOCK",
      legType: "MOCK",
      status: "MOCK",
      minSla: "0",
      maxSla: "-1",
      createdAt: "MOCK",
      updatedAt: "0001-01-01T00:00:00Z",
      createdBy: "MOCK",
      updatedBy: "MOCK",
      createdName: "MOCK",
      updatedName: "MOCK",
      vendorName: "MOCK",
      transport: "MOCK",
      transportId: 0
    };
    expect(wrapper.vm.validationSlaMin()).toBeFalsy();
    expect(wrapper.vm.validationSlaMax()).toBeFalsy();
  });
  test("call edit leg management", () => {
    wrapper.vm._onEdit();
    expect(editLeg).toBeCalled();
    expect(setOpenModal).toBeCalled();
    expect(setErrorEdit).toBeCalled();
  });
  test("handler close", () => {
    wrapper.vm.onOpenClosePage({ path: "/network/route-management" });
    expect(wrapper.vm.isEditTerminated).toEqual(true);
    wrapper.vm.handlerClose();
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.isEditTerminated).toEqual(false);
  });
  test("on open/close route", () => {
    LegController.isRoute = true;
    wrapper = mount(EditLegManagement, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
    wrapper.vm.onOpenRoute();
    expect(wrapper.vm.openRoute).toBeTruthy();
    wrapper.vm.onCloseRoute();
    expect(wrapper.vm.openRoute).toBeFalsy();
  });
  test("on open route if is route false", () => {
    LegController.isRoute = false;
    wrapper = mount(EditLegManagement, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
    LegController.isRoute = false;
    wrapper.vm.onOpenRoute();
    expect(getTransportDetail).toBeCalled();
  });
  test("on change route", () => {
    wrapper.vm.changeRoute(false);
    expect(setRoute).toBeCalled();
    expect(wrapper.vm.openRoute).toBeFalsy();
  });
  test("on open modal success", () => {
    wrapper.vm.onOpenSave();
    expect(setOpenModal).toBeCalled();
  });
  test("on check Status Transport", () => {
    wrapper.vm.checkStatusTransport();
    expect(getTransportDetail).toBeCalled();
  });
  test("on close Error Transport", () => {
    wrapper.vm.closeErrorTransport();
    expect(setErrorTransport).toBeCalled();
  });
  it("should be trigger beforeRouteLeave when leave to login", async () => {
    const to = { name: "login" };
    const from = {};
    const next = jest.fn();
    await EditLegManagement.beforeRouteLeave.call(wrapper.vm, to, from, next);
  });
  it("should be trigger beforeRouteLeave when leave router and open modal success", async () => {
    LegController.openModalSave = true;
    const to = {};
    const from = {};
    const next = jest.fn();
    await EditLegManagement.beforeRouteLeave.call(wrapper.vm, to, from, next);
  });
  it("should be trigger beforeRouteLeave when leave router", async () => {
    const to = {};
    const from = {};
    const next = jest.fn();
    await EditLegManagement.beforeRouteLeave.call(wrapper.vm, to, from, next);
  });
});
