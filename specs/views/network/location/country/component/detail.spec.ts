/* eslint-disable @typescript-eslint/camelcase */
import LocationCountryDetail from "@/app/ui/views/route/location/component/country/detail.vue";
import { mount, VueWrapper } from "@vue/test-utils";
import { getDetailCountry } from "../../../../../mocks/controllers/location-controller";
const mockRouter = {
  push: jest.fn()
};
describe("Test Detail Location Country", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(LocationCountryDetail, {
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
    expect(getDetailCountry).toBeCalled();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.text()).toContain("Country ID");
    expect(wrapper.text()).toContain("Country Code");
    expect(wrapper.text()).toContain("Country Name");
  });
  test("on format date", () => {
    wrapper.vm.formatDate("2021-08-14T18:00:46+07:00");
    expect(
      wrapper.vm.formatDate("2021-08-14T18:00:46+07:00").length
    ).toBeGreaterThan(5);
  });
  test("on fetch city", () => {
    wrapper.vm.fetchCountryData();
    expect(getDetailCountry).toBeCalled();
  });
  test("on go back", () => {
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith("/network/location");
  });
  test("on go edit", () => {
    wrapper.vm.goEdit(1);
    expect(mockRouter.push).toHaveBeenCalledWith(
      "/network/location/country/edit/1"
    );
  });
});
