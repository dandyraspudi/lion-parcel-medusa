/* eslint-disable @typescript-eslint/camelcase */
import LocationCityDetail from "@/app/ui/views/route/location/component/city/detail-city.vue";
import { mount, VueWrapper } from "@vue/test-utils";
import { getDetailCity } from "../../../../../mocks/controllers/location-controller";
const mockRouter = {
  push: jest.fn()
};
describe("Test Detail Location City", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(LocationCityDetail, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });
  it("should render get detail", async () => {
    expect(getDetailCity).toBeCalled();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.text()).toContain("City ID");
    expect(wrapper.text()).toContain("City Code");
    expect(wrapper.text()).toContain("City Name");
    expect(wrapper.text()).toContain("Origin Transit");
    expect(wrapper.text()).toContain("Destination Transit");
    expect(wrapper.text()).toContain("Min. SLA");
    expect(wrapper.text()).toContain("Max. SLA");
    expect(wrapper.text()).toContain("Timezone");
    expect(wrapper.text()).toContain("Free Trade Zone");
    expect(wrapper.text()).toContain("Status Rute");
    expect(wrapper.text()).toContain("Tanggal Dibuat");
    expect(wrapper.text()).toContain("Terakhir Diubah");
  });
  test("on format date", () => {
    wrapper.vm.formatDate("2021-08-14T18:00:46+07:00");
    expect(
      wrapper.vm.formatDate("2021-08-14T18:00:46+07:00").length
    ).toBeGreaterThan(5);
  });
  test("on fetch city", () => {
    wrapper.vm.fetchCityData();
    expect(getDetailCity).toBeCalled();
  });
  test("on go back", () => {
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith("/network/location");
  });
  test("on go edit", () => {
    wrapper.vm.goEdit(1);
    expect(mockRouter.push).toHaveBeenCalledWith(
      "/network/location/city/edit/1"
    );
  });
});
