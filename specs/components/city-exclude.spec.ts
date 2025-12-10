import CityExclude from "@/app/ui/components/city-exclude/index.vue";
import { GoodsTaxController } from "@/app/ui/controllers/GoodsTaxController";
import { shallowMount, VueWrapper } from "@vue/test-utils";
import { getCityList } from "../mocks/controllers/goods-tax-controller";

describe("Test City Exclude Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(CityExclude, {
      props: {
        isDisabled: true,
        format: (e: any) => e,
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render city exclude successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should return correct selectedValueName value when its empty", () => {
    expect(wrapper.vm.selectedValueName).toBe("");
  });

  test("should return correct selectedValue value", () => {
    const selectedValue = [ { name: '-', code: '-', freeTradeZone: '' } ];
    expect(JSON.stringify(wrapper.vm.selectedValue)).toBe(JSON.stringify(selectedValue));
  });

  test("should return correct selectedValue value if radioValue is No City", () => {
    const selectedValue = [{ name: "No City", code: "no_city", freeTradeZone: "" }];
    wrapper.vm.radioValue = "No City";
    expect(JSON.stringify(wrapper.vm.selectedValue)).toBe(JSON.stringify(selectedValue));
  });

  test("should return correct parseNoCityValue value when modelValue is empty", () => {
    expect(wrapper.vm.parseNoCityValue).toBe("Custom City");
  });

  test("should return correct watchModelValue value", () => {
    expect(wrapper.vm.watchModelValue).toBe("");
  });

  test("should set customCityOpened to false and set selectedCustomCity value when call onSelectCustomCity", () => {
    const customCity = { name: "Only FTZ City", code: "ftz" };
    wrapper.vm.onSelectCustomCity(customCity);
    expect(wrapper.vm.customCityOpened).toBeFalsy();
    expect(JSON.stringify(wrapper.vm.selectedCustomCity)).toBe(JSON.stringify(customCity));
  });

  test("should call getCityList when call fetchCity", () => {
    wrapper.vm.fetchCity("search", "ftz");
    expect(getCityList).toHaveBeenCalled();
  });

  test("should call getCityList when call onFocusCity", () => {
    wrapper.vm.onFocusCity("search", "ftz");
    expect(getCityList).toHaveBeenCalled();
  });

  test("should return correct cityList value when cityData is empty", () => {
    expect(JSON.stringify(wrapper.vm.cityList)).toBe(JSON.stringify([]));
  });

  test("should return correct isLoadingCity value", () => {
    expect(wrapper.vm.isLoadingCity).toBe(GoodsTaxController.isLoadingAdd);
  });

  test("should clear selectedFtz data when call onReset and ftz is yes", () => {
    wrapper.vm.onReset("yes");
    expect(JSON.stringify(wrapper.vm.selectedFtz)).toBe(JSON.stringify([]));
  });

  test("should clear selectedNonFtz data when call onReset", () => {
    wrapper.vm.onReset("no");
    expect(JSON.stringify(wrapper.vm.selectedNonFtz)).toBe(JSON.stringify([]));
  });
});