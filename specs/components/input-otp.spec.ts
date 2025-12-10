import { shallowMount } from "@vue/test-utils";
import InputOTP from "@/app/ui/components/input-otp/index.vue";

describe("Input OTP", () => {
  const captionError = "Kode yang dimasukkan salah, silahkan cek kembali";
  const lengthOTP = 4;
  const errorOTP = false;
  const modelValue = "";

  const wrapper = shallowMount(InputOTP, {
    props: {
      captionError: captionError,
      lengthOTP: lengthOTP,
      errorOTP: errorOTP,
      modelValue: modelValue
    }
  });

  test("should mounted when running", () => {
    expect(wrapper.vm.captionError).toBe(captionError);
    expect(wrapper.vm.lengthOTP).toBe(lengthOTP);
    expect(wrapper.vm.errorOTP).toBe(errorOTP);
  });
});
