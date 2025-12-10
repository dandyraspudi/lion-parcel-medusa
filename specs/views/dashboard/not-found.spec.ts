import { shallowMount } from "@vue/test-utils";
import notFoundPage from "@/app/ui/views/not-found/index.vue";

const mockRouter = {
  replace: jest.fn()
};

describe("test not found page", () => {
  const factory = () => shallowMount(notFoundPage);
  it("should handle go to dashboard page", () => {
    const wrapper = factory();
    wrapper.vm.goToDashboard();
    expect(wrapper).toBeTruthy();
  });
});
