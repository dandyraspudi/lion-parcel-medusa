import { mount } from "@vue/test-utils";
import PpobModal from "@/app/ui/components/ppob-popup-modal/index.vue";

describe("Test PPOB Modal Component", () => {
  const factory = () => mount(PpobModal);

  test("should render PPOB Modal component", () => {
    const wrapper = factory();

    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.posID).toBeDefined();
    expect(wrapper.vm.dateTime).toBeDefined();
    expect(wrapper.vm.EncryptPosID).toBeDefined();
  });
  test("should handle function close modal", () => {
    const wrapper = factory();
    wrapper.vm.closeDialog();
    wrapper.vm.forceCloseDialog();
    expect(wrapper.vm.modelValue).toBe(false);
  });
});
