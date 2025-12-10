import { mount } from "@vue/test-utils";
import Snackbar from "@/app/ui/components/snackbar/index.vue";
import SnackbarCopy from "@/app/ui/components/snackbar-copy/index.vue";
import { setSnackbarPositivity } from "../mocks/controllers/main-app-controller";

describe("Test Snackbar Component", () => {
  const wrapper = mount(Snackbar, {
    props: {
      modelValue: true
    }
  });

  test("should render snackbar successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should handle close snackbar", () => {
    wrapper.vm.closeSnackbar();
    expect(setSnackbarPositivity).toBeTruthy();
  });
});

describe("Test Snackbar Copy Component", () => {
  const wrapper = mount(SnackbarCopy, {
    props: {
      modelValue: true
    }
  });

  test("should render snackbar successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should handle close snackbar", () => {
    wrapper.vm.enter();
    expect(wrapper).toBeTruthy();
  });
});
