/* eslint-disable @typescript-eslint/camelcase */
import { RouteController } from "@/app/ui/controllers/RouteController";
import EditRoute from "@/app/ui/views/route/route-management/component/edit.vue";
import { mount, VueWrapper } from "@vue/test-utils";
import {
  _onGetDetail,
  setErrorEdit,
  setOpenModal,
  setRoute,
  setOpenSuccess,
  _onEdit
} from "../../../../mocks/controllers/route-management-controller";
const mockRouter = {
  push: jest.fn()
};
describe("Test Edit Route Management", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(EditRoute, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
    RouteController.routeDetailData = {
      id: 1,
      route_name: "mock",
      route_code: "mock",
      route_count_option: 0,
      route_status: "mock",
      route_type: "city-city",
      origin_location: "mock",
      destination: "mock",
      created_at: "",
      created_by: "mock",
      updated_at: "",
      updated_by: "mock",
      route_option: [
        {
          group_option_name: "OPTION_1",
          option_status: "active",
          option: [
            {
              option_name: "ATAMBUA - JAKARTA",
              option_type: "city-city",
              option_transport: "cargo",
              option_vendor_name: "PT. Lion Mentari Airlines",
              option_transport_min_sla: 24,
              option_transport_max_sla: 48
            },
            {
              option_name: "JAKARTA - JEPANG",
              option_type: "city-city",
              option_transport: "cargo",
              option_vendor_name: "PT. Lion Mentari Airlines",
              option_transport_min_sla: 144,
              option_transport_max_sla: 192
            }
          ],
          is_default: true,
          isOpen: false
        },
        {
          group_option_name: "OPTION_5",
          option_status: "active",
          option: [
            {
              option_name: "ATAMBUA - KUPANG",
              option_type: "city-city",
              option_transport: "truck",
              option_vendor_name: "PT. Lion Express",
              option_transport_min_sla: 1,
              option_transport_max_sla: 48
            },
            {
              option_name: "KUPANG - JAKARTA",
              option_type: "city-city",
              option_transport: "cargo",
              option_vendor_name: "PT. Lion Mentari Airlines",
              option_transport_min_sla: 24,
              option_transport_max_sla: 48
            },
            {
              option_name: "JAKARTA - JEPANG",
              option_type: "city-city",
              option_transport: "cargo",
              option_vendor_name: "PT. Lion Mentari Airlines",
              option_transport_min_sla: 144,
              option_transport_max_sla: 192
            }
          ],
          is_default: false,
          isOpen: false
        } as any
      ],
      slaCityToCity: [
        {
          productName: "regpack",
          minSla: 1,
          maxSla: 2
        }
      ]
    };
  });
  afterEach(() => {
    wrapper.unmount();
  });
  it("should render successfully", () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.detailData).toBeDefined();
    expect(wrapper.vm.canActiveRoute).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.isDisabled).toBeDefined();
    expect(wrapper.vm.openRoute).toBeDefined();
    expect(wrapper.vm.isRoute).toBeDefined();
    expect(wrapper.vm.openSuccess).toBeDefined();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.isErrorEdit).toBeDefined();
  });
  it("should render get detail", async () => {
    expect(_onGetDetail).toBeCalled();
    expect(wrapper.vm.errorCause).toBe("");
  });
  test("on ellipsis String if any text", () => {
    wrapper.vm.ellipsisString("josua");
    expect(wrapper.vm.ellipsisString("josua")).toStrictEqual("josua");
  });
  test("on type route format text", () => {
    wrapper.vm.typeRoute("city-city");
    expect(wrapper.vm.typeRoute("city-city")).toStrictEqual("City to City");
  });
  test("on type route if empty", () => {
    wrapper.vm.typeRoute("");
    expect(wrapper.vm.typeRoute("")).toStrictEqual("");
  });
  test("on format date", () => {
    wrapper.vm.formatDate("2021-08-14T18:00:46+07:00");
    expect(wrapper.vm.formatDate("2021-08-14T18:00:46+07:00")).toContain(
      "14 Agustus 2021"
    );
  });
  test("on format date empty", () => {
    wrapper.vm.formatDate("");
    expect(wrapper.vm.formatDate("")).toStrictEqual("");
  });
  test("on handle Error Close", () => {
    wrapper.vm.handleErrorClose();
    expect(setErrorEdit).toBeCalled();
  });
  test("on go back", () => {
    wrapper.vm.goBack();
    expect(setOpenModal).toBeCalled();
    expect(mockRouter.push).toHaveBeenCalledWith("/network/route-management/1");
  });
  test("on open/close route", () => {
    wrapper.vm.onOpenRoute();
    expect(wrapper.vm.openRoute).toBeTruthy();
    wrapper.vm.onCloseRoute();
    expect(wrapper.vm.openRoute).toBeFalsy();
  });
  test("on change route", () => {
    wrapper.vm.changeRoute(false);
    expect(setRoute).toBeCalled();
    expect(wrapper.vm.openRoute).toBeFalsy();
  });
  test("on close success", () => {
    wrapper.vm.onCloseSuccess();
    expect(setOpenSuccess).toBeCalled();
    expect(wrapper.vm.openRoute).toBeFalsy();
  });
  test("on open/close modal save", () => {
    wrapper.vm.onOpenSave();
    wrapper.vm.onCloseSave();
    expect(setOpenModal).toBeCalled();
  });
  test("on edit route management", async () => {
    await wrapper.vm.onEdit();
    expect(setOpenModal).toBeCalled();
    expect(_onEdit).toBeCalled();
  });
  test("handler close", () => {
    wrapper.vm.onOpenClosePage({ path: "/network/route-management" });
    expect(wrapper.vm.isEditTerminated).toEqual(true);
    wrapper.vm.handlerClose();
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.isEditTerminated).toEqual(false);
  });
  it("should be trigger beforeRouteLeave when leave to login", async () => {
    const to = { name: "login" };
    const from = {};
    const next = jest.fn();
    await EditRoute.beforeRouteLeave.call(wrapper.vm, to, from, next);
  });
  it("should be trigger beforeRouteLeave when leave router and open modal success", async () => {
    RouteController.openSuccess = true;
    const to = {};
    const from = {};
    const next = jest.fn();
    await EditRoute.beforeRouteLeave.call(wrapper.vm, to, from, next);
  });
  it("should be trigger beforeRouteLeave when leave router", async () => {
    const to = {};
    const from = {};
    const next = jest.fn();
    await EditRoute.beforeRouteLeave.call(wrapper.vm, to, from, next);
  });
});
