import NotificationUpdate from "@/app/ui/components/notification-update/index.vue";
import { shallowMount } from "@vue/test-utils";

describe("Test Component Notification Update", () => {
  const modelValue = false;
  const wrapper = shallowMount(NotificationUpdate, {
    props: {
      modelValue: modelValue
    }
  });
  test("should render component", () => {
    expect(wrapper.vm.modelValue).toBeFalsy();
  });
  test("on update modelValue", () => {
    wrapper.vm.onUpdate();
    expect(wrapper.vm.modelValue).toBeFalsy();
  });
});
