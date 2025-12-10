import { shallowMount } from "@vue/test-utils";
import ProductPoster from "@/app/ui/views/shipment/booking/component/product-poster/components/less-products.vue";

describe("test product poster", () => {
  const factory = () => shallowMount(ProductPoster);

  test("it mounted", () => {
    const wrapper = factory();
    wrapper.vm.unExpandProduct()
    expect(wrapper.emitted("unExpand")).toStrictEqual([[]]);
  });

  
});
