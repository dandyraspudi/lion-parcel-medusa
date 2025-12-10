/* eslint-disable @typescript-eslint/camelcase */
import { RouteController } from "@/app/ui/controllers/RouteController";
import DetailRouteManagement from "@/app/ui/views/route/route-management/component/detail.vue";
import { mount, VueWrapper } from "@vue/test-utils";
import { _onGetDetail } from "../../../../mocks/controllers/route-management-controller";
const mockRouter = {
  push: jest.fn()
};
describe("Test Detail Route Management", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(DetailRouteManagement, {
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
      route_option: [],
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
  it("should render get detail", async () => {
    expect(_onGetDetail).toBeCalled();
    expect(wrapper.text()).toContain("Rute Pengiriman");
    expect(wrapper.vm.errorCause).toBe("");
  });
  test("on click to list route management", () => {
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith("/network/route-management");
  });
  test("on click to edit notification", () => {
    wrapper.vm.goEdit(2);
    expect(mockRouter.push).toHaveBeenCalledWith(
      "/network/route-management/2/edit"
    );
  });
  test("on ellipsis String", () => {
    wrapper.vm.ellipsisString("josua");
    expect(wrapper.vm.ellipsisString("josua")).toStrictEqual("josua");
  });
  test("on type route format text", () => {
    wrapper.vm.typeRoute("city-city");
    expect(wrapper.vm.typeRoute("city-city")).toStrictEqual("City to City");
  });
});
