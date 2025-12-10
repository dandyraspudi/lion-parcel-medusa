import { mount } from "@vue/test-utils";
import EmbargoWarning from "@/app/ui/views/shipment/rates-check/component/embargo-warning.vue";

describe("Test Check Tariff Warning", () => {
  const factory = (isFullEmbargo = false) =>
    mount(EmbargoWarning, {
      props: {
        isFullEmbargo: isFullEmbargo
      }
    });

  it("should render warning component", () => {
    const wrapper = factory();

    expect(wrapper.exists()).toBeTruthy();
  });

  it("should render with isFullEmbargo true", () => {
    const wrapper = factory(true);

    expect(wrapper.text()).toContain(
      ""
    );
  });
});
