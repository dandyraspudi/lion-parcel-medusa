import { mount, VueWrapper } from "@vue/test-utils";
import NotificationDetail from "@/app/ui/views/notification/detail.vue";

const mockRouter = {
  push: jest.fn()
};
describe("Test Notification Detail", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(NotificationDetail, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });
  it("should render successfully", () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.id).toBeDefined();
    expect(wrapper.vm.detailData).toBeDefined();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.initialNameNotification).toBeDefined();
  });
  test("on open show image", () => {
    wrapper.vm.onOpenShowImage();
    expect(wrapper.vm.isShow).toBeTruthy();
    wrapper.vm.onCloseShowImage();
    expect(wrapper.vm.isShow).toBeFalsy();
  });
  test("on go back", () => {
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith("/notifications");
  });
});
