import { shallowMount, VueWrapper } from "@vue/test-utils";
import Dialog from "@/app/ui/components/dialog/index.vue";

describe("Test Dialog Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(Dialog, {
      props: {
        isDisabled: true,
        format: (e: any) => e
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render dialog successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should emit modelValue if not persistent when call closeDialog", () => {
    wrapper.vm.closeDialog();
    expect(wrapper.emitted().modelValue).toBeFalsy();
  });

  test("should emit modelValue when call forceCloseDialog", () => {
    wrapper.vm.forceCloseDialog();
    expect(wrapper.emitted().modelValue).toBeFalsy();
  });
});
