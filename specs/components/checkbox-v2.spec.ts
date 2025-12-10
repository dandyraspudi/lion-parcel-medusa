import { mount } from "@vue/test-utils";
import CheckboxV2 from "@/app/ui/components/check-box-v2/index.vue";

describe("Test  Checkbox V2 Component", () => {
  const factory = () => mount(CheckboxV2);

  test("should render Ceckbox v2 component", () => {
    const wrapper = factory();
    expect(wrapper).toBeTruthy();
  });
  test("should handle function checked", () => {
    const wrapper = factory();
    wrapper.vm.onChecked();
    wrapper.vm.setDefault();
    expect(wrapper.vm.valueChecked).toBe(false);
  });
});
