import Page from "@/app/ui/views/dashboard/component/ppob/index.vue";
import { VueWrapper, mount } from "@vue/test-utils";

describe("Test PPOB page", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(Page);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render ", () => {
    expect(wrapper).toBeTruthy();
  });

  it("should display dialog ", () => {
    expect(wrapper.vm.ppobDialogModelValue).toBeFalsy();
    wrapper.vm.togglePPOBDialog(true);
    expect(wrapper.vm.ppobDialogModelValue).toBeTruthy();
  });
});
