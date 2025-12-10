import { shallowMount } from "@vue/test-utils";
import Input from "@/app/ui/components/input/index.vue";

describe("Test Input", () => {
  const isPassword = false;
  const errorPassword = false;
  const errorValue = false;
  const placeholder = "";
  const password = "";
  const value = "";

  const wrapper = shallowMount(Input, {
    props: {
      value: value,
      isPassword: isPassword,
      errorPassword: errorPassword,
      placeholder: placeholder,
      password: password,
      errorValue: errorValue,
    }
  });

  test("should mounted when running", () => {
    expect(wrapper.vm.value).toBe(value);
    expect(wrapper.vm.password).toBe(password);
    expect(wrapper.vm.isPassword).toBe(isPassword);
    expect(wrapper.vm.errorPassword).toBe(errorPassword);
    expect(wrapper.vm.errorValue).toBe(errorValue);
    expect(wrapper.vm.placeholder).toBe(placeholder);
  });
});

const factory = (values = {}) => {
    return shallowMount(Input, {
        props: {
          ...values
        }
    });
}
  
describe("Input", () => {
    it("renders input if isPassword is true, check input class if errorPassword is true", () => {
        const wrapper = factory(
            { 
                isPassword: true,
                errorPassword: true
            }
        )
  
        expect(wrapper.find(".border-red-lp-700").exists()).toBeTruthy();
        expect(wrapper.find(".border-2").exists()).toBeFalsy();
    });

    it("renders input if isPassword is true, check input class if errorPassword is false", () => {
        const wrapper = factory(
            { 
                isPassword: true,
                errorPassword: false
            }
        )
  
        expect(wrapper.find(".border-red-lp-700").exists()).toBeFalsy();
        expect(wrapper.find(".border-2").exists()).toBeTruthy();
    });

    it("renders input if isPassword is false, check input class if errorValue is true", () => {
        const wrapper = factory(
            { 
                isPassword: false,
                errorValue: true
            }
        )
  
        expect(wrapper.find(".border-red-700").exists()).toBeTruthy();
        expect(wrapper.find(".border-2").exists()).toBeFalsy();
    });

    it("renders input if isPassword is false, check input class if errorValue is false", () => {
        const wrapper = factory(
            { 
                isPassword: false,
                errorValue: false
            }
        )
  
        expect(wrapper.find(".border-red-700").exists()).toBeFalsy();
        expect(wrapper.find(".border-2").exists()).toBeTruthy();
    });

    it("renders input password has button", () => {
        const wrapper = factory(
            { 
                isPassword: true
            }
        )
        expect(wrapper.find("button").exists()).toBe(true);
    });

    it("renders input has not button if isPassword is false", () => {
        const wrapper = factory(
            { 
                isPassword: false
            }
        )
        expect(wrapper.find("button").exists()).toBe(false);
    });

    it("check passwordType and iconType if button showPassword is click", async () => {
        const wrapper = factory(
            { 
                isPassword: true
            }
        )

        wrapper.vm.passwordType = "password";
        await wrapper.find("button").trigger("click");
        expect(wrapper.vm.passwordType).toBe("text");
        expect(wrapper.vm.iconType).toBe("eye");

        wrapper.vm.passwordType = "text";
        await wrapper.find("button").trigger("click");
        expect(wrapper.vm.passwordType).toBe("password");
        expect(wrapper.vm.iconType).toBe("eye-slash");
    });
})
