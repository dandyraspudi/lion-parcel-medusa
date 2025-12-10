import { mount } from "@vue/test-utils";
import ClientPage from "@/app/ui/views/sales/clients/index.vue";

const mockRouter = {
  push: jest.fn()
};

describe("test client management", () => {
  const factory = () =>
    mount(ClientPage, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  test("should change tabs", () => {
    const wrapper = factory();
    wrapper.vm.changeTabs("client-registration");
  });

  test("should detect tab currently active", () => {
    const wrapper = factory();
    wrapper.vm.isTabActive("client-registration");
  });
});
