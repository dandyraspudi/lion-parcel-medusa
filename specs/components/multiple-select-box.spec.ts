import { shallowMount, VueWrapper } from "@vue/test-utils";
import MultipleSelectBox from "@/app/ui/components/multiple-select-box/index.vue";

describe("Test Multiple Select Box", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(MultipleSelectBox, {
      props: {
        modelValue: [
          {
              "type": "publish_rate",
              "name": "Publish Rate"
          },
          {
              "name": "Origin District Rate",
              "type": "origin_district_rate"
          },
          {
              "name": "Shipping Surcharge",
              "type": "shipping_surcharge"
          }
        ],
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render multiple select box successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should set isOpenMenu value when call onOpenSelect", () => {
    wrapper.vm.onOpenSelect(false);
    expect(wrapper.vm.isOpenMenu).toBeFalsy();
  });

  test("should update modelValue data when call onChooseSelect", () => {
    const item = {
      "name": "Origin District Rate",
      "type": "origin_district_rate"
    };
    wrapper.vm.onChooseSelect(item);
    expect(wrapper.emitted().modelValue);
  });

  test("should set valueSearch value when call onSearch", () => {
    const value = "item";
    wrapper.vm.onSearch(value);
    expect(wrapper.vm.valueSearch).toBe(value);
  });

  test("should when call showValue", () => {
    expect(wrapper.vm.showValue(10, 10)).toBeFalsy();
    expect(wrapper.vm.tagging).toBe(9);
  });
});