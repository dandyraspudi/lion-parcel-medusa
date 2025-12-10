import { shallowMount, VueWrapper } from "@vue/test-utils";
import MessagingServiceConfigurationDictionary from "@/app/ui/views/messaging-service-configuration/messaging-service-configuration-form/messaging-service-configuration-dictionary.vue";

const mockRouter = {
  push: jest.fn()
};

describe("Test Messaging Service Configuration Dictionary", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(MessagingServiceConfigurationDictionary, {
      global: {
        mocks: {
          $router: mockRouter,
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render messaging service configuration dictionary successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should set activeTab value when call activateTab", () => {
    wrapper.vm.activateTab("tag_definition");
    expect(wrapper.vm.activeTab).toBe("tag_definition");
  });
});
