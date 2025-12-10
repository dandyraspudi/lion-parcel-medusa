import { shallowMount } from "@vue/test-utils";
import UniversalFlagDex from "@/app/ui/views/universal-flag-dex/index.vue";

const validateRebuttalDex = jest.fn();

jest.mock("@/app/ui/controllers/UniversalController", () => ({
  UniversalController: {
    validateRebuttalDex: () => validateRebuttalDex(),
    isError: false,
    errorCause: "",
    isLoading: false
  }
}));

describe("Test universal flag dex page", () => {
  const factory = () => shallowMount(UniversalFlagDex);
  it("should call validate Rebuttal Dex when mounted", () => {
    const wrapper = factory();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(validateRebuttalDex).toBeCalled();
  });
});
