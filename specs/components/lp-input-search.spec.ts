import { flushPromises, mount } from "@vue/test-utils";
import LpInputSearch from "@/app/ui/components/lp-input-search/index.vue";
import { addDriver } from "../mocks/controllers/pickup-manifest-controller";

const mockRouter = {
  push: jest.fn()
};

describe("Test Lp Input Search Component", () => {
  const factory = () =>
    mount(LpInputSearch, {
      global: {
        mocks: {
          $router: mockRouter
        }
      },
      props: {
        modelValue: "mock",
        keyName: "name",
        keyValue: "value",
        isDisabled: false,
        longTrim: 50,
        options: [
          { name: "All", value: "all" },
          { name: "Mock1", value: "mock1" },
          { name: "Mock2", value: "mock2" },
          { name: "Mock3", value: "mock3" },
          { name: "Mock4", value: "mock4" },
          { name: "Mock5", value: "mock5" }
        ]
      }
    });
  test("should render lp input search component", () => {
    const wrapper = factory();
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.errorCause).toBeDefined();
  });
  test("should handle open and close select", () => {
    const wrapper = factory();
    wrapper.vm.onOpenSelect(true);
    expect(wrapper.vm.isOpenMenu).toBe(true);
    wrapper.vm.closeSelect();
    expect(wrapper.vm.filterSearch).toBe("mock");
  });
  test("should handle search and onFocus", () => {
    const inputValue = { target: { value: "mock" } };

    const wrapper = factory();
    wrapper.vm.onFocus();
    wrapper.vm.onSearch(inputValue);
    expect(wrapper.vm.filterSearch).toBe("mock");
    expect(wrapper.vm.isOpenMenu).toBe(false);
  });
  test("should handle logic selected items", () => {
    const inputValue = { value: "mock" };

    const wrapper = factory();
    wrapper.vm.ellipsisValue("mock");
    wrapper.vm.isSelected(inputValue);
    wrapper.vm.onChooseSelect(inputValue);
    expect(wrapper.vm.isOpenMenu).toBe(false);
  });
  test("should handle add driver and license plate", () => {
    const wrapper = factory();
    wrapper.vm.handleOpenPlus(true);
    expect(wrapper.vm.openPlus).toBe(true);
    wrapper.vm.clearDriverForm();
    expect(wrapper.vm.driver.name).toBe("");
    expect(wrapper.vm.driver.phone).toBe("");
    wrapper.vm.clearLicensePlateForm();
    expect(wrapper.vm.licensePlate).toBe("");
  });
  test("should handle submit driver", async () => {
    const wrapper = factory();
    wrapper.vm.driver.name = "driver";
    wrapper.vm.driver.phone = "08997873874";
    await flushPromises();
    wrapper.vm.submitDriver();
    expect(addDriver).toBeCalled();
  });
  test("should handle submit license plate", () => {
    const wrapper = factory();
    wrapper.vm.licensePlate = "D 1234 BK";
    wrapper.vm.submitLicensePlate();
    expect(wrapper.vm.openPlus).toBe(false);
  });
  test("should handle filter input", () => {
    const inputValue = { target: { value: "mock" } };

    const wrapper = factory();
    wrapper.vm.handleErrorClose();
    wrapper.vm.filterInputDriverName(inputValue);
    wrapper.vm.filterInputDriverPhone(inputValue);
    wrapper.vm.filterInputLicensePlate(inputValue);
    wrapper.vm.onSearchFilter();
    expect(wrapper.vm.onFilter).toBe(true);
    expect(wrapper.vm.isOpenMenu).toBe(true);
  });
  test("should handle open edit beneficiary account", () => {
    const wrapper = factory();
    wrapper.vm.handleOpenEditBeneficiaryAccount();
    expect(mockRouter.push).toHaveBeenCalledWith(
      `/cod-income/beneficiary-account`
    );
  });
});
