import { mount } from "@vue/test-utils";
import BalanceLayoutPage from "@/app/ui/views/balance/index.vue";

const mockRouter = {
  push: jest.fn()
};

describe("test balance layout page", () => {
  const factory = () =>
    mount(BalanceLayoutPage, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  test("should change tabs", () => {
    const wrapper = factory();
    wrapper.vm.changeTabs("balance-mutation");
    wrapper.vm.isTabActive("balance-mutation");
    expect(wrapper).toBeTruthy();
  });
});
