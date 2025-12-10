import { mount } from "@vue/test-utils";
import Captcha from "@/app/ui/components/captcha/index.vue";

describe("Test Captcha Component", () => {
  test("should render captcha component", () => {
    const factory = () => mount(Captcha);
    const wrapper = factory();
    expect(wrapper).toBeTruthy();
  });
});
