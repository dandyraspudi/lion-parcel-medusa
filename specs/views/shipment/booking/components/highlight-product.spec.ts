import { shallowMount } from "@vue/test-utils";
import ProductPoster from "@/app/ui/views/shipment/booking/component/product-poster/components/higlight-products.vue";

describe("test product poster", () => {
  const factory = () => shallowMount(ProductPoster);

  test("it mounted", () => {
    const wrapper = factory();
    wrapper.vm.setActive()
    expect(wrapper.emitted("setActive")).toStrictEqual([[]]);
  });

  
});
