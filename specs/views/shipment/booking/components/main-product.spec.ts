import { shallowMount } from "@vue/test-utils";
import ProductPoster from "@/app/ui/views/shipment/booking/component/product-poster/components/main-products.vue";

describe("test product poster", () => {
  const factory = () => shallowMount(ProductPoster);

  test("it mounted", () => {
    const wrapper = factory();
    wrapper.vm.setActive(1, "regpack")
    expect(wrapper.emitted("setActive")).toStrictEqual([[{
        index: 1, 
        product: "regpack"
    }]]);
  });

  
});
