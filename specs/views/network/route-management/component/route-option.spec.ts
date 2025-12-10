/* eslint-disable @typescript-eslint/camelcase */
import { RouteController } from "@/app/ui/controllers/RouteController";
import RouteOptions from "@/app/ui/views/route/route-management/component/route-options.vue";
import { mount, VueWrapper } from "@vue/test-utils";
import { setRouteOptionData, _onGetDetail } from "../../../../mocks/controllers/route-management-controller";
const mockRouter = {
  push: jest.fn()
};
describe("Test Detail Route Management", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(RouteOptions, {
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
    expect(wrapper.vm.defaultConfirm).toBeDefined();
    expect(wrapper.vm.tmpOption).toBeDefined();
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
  test("on open opsi", () => {
    wrapper.vm.onOpenOpsi(0);
    const route = RouteController.routeDetailData.route_option as any;
    expect(route[0].isOpen).toBeTruthy();
  });
  test("on set Default Option", () => {
    wrapper.vm.setDefaultOption();
    expect(setRouteOptionData).toBeCalled();
    expect(wrapper.vm.defaultConfirm).toBeFalsy();
  });
  test("on set Default Option name is same", () => {
    wrapper.vm.tmpOption = {
      group_option_name: "OPTION_1",
      option_status: "",
      option: [],
      is_default: false
    };
    wrapper.vm.setDefaultOption();
    const route = RouteController.routeDetailData.route_option as any;
    expect(route[0].is_default).toBeTruthy();
    expect(setRouteOptionData).toBeCalled();
    expect(wrapper.vm.defaultConfirm).toBeFalsy();
  });
  test("on set Default Confirm", () => {
    wrapper.vm.setDefaultConfirm(true, []);
    expect(wrapper.vm.tmpOption).toStrictEqual([]);
    expect(wrapper.vm.defaultConfirm).toBeTruthy();
  });
  test("tooltip function", () => {
    wrapper.vm.openTooltip();
    expect(wrapper.vm.isOpenTooltip).toBeTruthy();
    wrapper.vm.closeTooltip();
    expect(wrapper.vm.isOpenTooltip).toBeFalsy();
  });
});
