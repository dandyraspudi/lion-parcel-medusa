import { mount } from "@vue/test-utils";
import OtopackWarning from "@/app/ui/views/shipment/rates-check/component/otopack-warning.vue";

describe("Test Check Tariff Warning", () => {
  const factory = (isNotAllProduct = false) =>
    mount(OtopackWarning, {
      props: {
        isNotAllProduct: isNotAllProduct
      }
    });

  it("should render warning component", () => {
    const wrapper = factory();

    expect(wrapper.exists()).toBeTruthy();
  });

  it("should render with isNotAllProduct true", () => {
    const wrapper = factory(true);

    expect(wrapper.text()).toContain("tidak termasuk Asuransi");
  });
});
