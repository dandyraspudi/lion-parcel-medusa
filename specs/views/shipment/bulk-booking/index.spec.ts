import BulkBooking from "@/app/ui/views/shipment/bulk-booking/index.vue";
import { editClientTemplateConfiguration } from "../../../mocks/controllers/client-booking-controller";
import { mount, VueWrapper } from "@vue/test-utils";
const mockRouter = {
  push: jest.fn()
};
describe("Test Bulk Booking Index", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(BulkBooking, {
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
    expect(wrapper.vm.tabs).toBeDefined();
    expect(wrapper.vm.isShowButtonSave).toBeDefined();
  });
  test("on click tab bulk booking", () => {
    wrapper.vm.changeTabs("bulk-book");
    expect(mockRouter.push).toHaveBeenCalledWith({ name: "bulk-book" });
  });
  test("on submit edit bulk booking", () => {
    wrapper.vm.submitEdit();
    expect(editClientTemplateConfiguration).toBeCalled();
  });
  test("on is tab active", () => {
    wrapper.vm.isTabActive();
    expect(wrapper.vm.isTabActive()).toBeTruthy();
  });
});
