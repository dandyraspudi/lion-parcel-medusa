import { shallowMount, VueWrapper } from "@vue/test-utils";
import MultipleSelectSearch from "@/app/ui/components/multiple-select-search/index.vue";

describe("Test Multiple Select Search", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(MultipleSelectSearch);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render multiple select search successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should set isAllActive value when call isValueActive", () => {
    wrapper.vm.isValueActive(false);
    expect(wrapper.vm.isAllActive).toBeFalsy();
  });

  test("should set valueSearch when call onSearch", () => {
    const value = "item";
    wrapper.vm.onSearch(value);
    expect(wrapper.vm.valueSearch).toBe(value);
  });
});
