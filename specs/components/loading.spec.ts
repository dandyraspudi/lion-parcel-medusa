import Loading from "@/app/ui/components/loading/index.vue";
import Spinner from "@/app/ui/components/loading/spinner.vue";

import { shallowMount } from "@vue/test-utils";

describe("Test Component Notification Update", () => {
  const props = {
    modelValue: false,
    isModal: true,
    message: "Permintaan sedang diproses"
  };
  const wrapper = shallowMount(Loading, {
    props: {
      modelValue: props.modelValue,
      isModal: props.isModal,
      message: props.message
    }
  });
  test("should render component", () => {
    expect(wrapper.vm.modelValue).toBeFalsy();
    expect(wrapper.vm.isModal).toBeTruthy();
    expect(wrapper.vm.message).toStrictEqual("Permintaan sedang diproses");
  });
});

describe("Test Component Spinner Loading", () => {
  const props = {
    color: "white"
  };
  const wrapper = shallowMount(Spinner, {
    props: {
      color: props.color
    }
  });
  test("should render component", () => {
    expect(wrapper.vm.color).toBe("white");
  });
});
