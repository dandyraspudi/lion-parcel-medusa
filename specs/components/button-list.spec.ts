import { mount } from "@vue/test-utils";
import ButtonList from "@/app/ui/components/button-list/index.vue";

describe("Test ButtonList Component", () => {
  test("should render ButtonList component", () => {
    const factory = () => mount(ButtonList);
    const wrapper = factory();
    wrapper.vm.showDownloadChoice();
    wrapper.vm.toggleTooltip("mock");
    wrapper.vm.hideToggle("mock");
    wrapper.vm.onCloseAnywhere(true);
    expect(wrapper).toBeTruthy();
  });
});
