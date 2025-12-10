import { mount } from "@vue/test-utils";
import LocationTabs from "@/app/ui/views/route/location/index.vue";

const mockRouter = {
  push: jest.fn(),
};

describe("test location tabs", () => {
  const factory = () =>
    mount(LocationTabs, {
      global: {
        mocks: {
          $router: mockRouter,
        },
      },
    });

  test("should change tabs", () => {
    const wrapper = factory();
    wrapper.vm.changeTabs("TabsCountry");
    expect(wrapper.vm.currentTab).toBe("TabsCountry");
  });
});
