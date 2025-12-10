import { mount } from "@vue/test-utils";
import Breadcrumbs from "@/app/ui/components/breadcrumb/index.vue";

describe("Test Breadcrumbs Component", () => {
  test("should render breadcrumbs component", () => {
    const factory = () => mount(Breadcrumbs);
    const wrapper = factory();
    wrapper.vm.goHome();
    wrapper.vm.goPath("mock");
    wrapper.vm.goDetail("mock", "mock");
    expect(wrapper).toBeTruthy();
  });
});
