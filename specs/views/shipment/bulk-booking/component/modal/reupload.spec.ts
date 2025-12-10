import BulkBookingReupload from "@/app/ui/views/shipment/bulk-booking/component/modal/reupload.vue";
import {
  setOpenModalSuccess,
  setIsOpenReUploadBulkBooking
} from "../../../../../mocks/controllers/client-booking-controller";
import { mount, VueWrapper } from "@vue/test-utils";
const mockRouter = {
  push: jest.fn()
};
describe("Test Bulk Booking Reupload Modal", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(BulkBookingReupload, {
      global: {
        mocks: {
          $router: mockRouter
        }
      },
      props: {
        onClose: jest.fn()
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });
  test("on click to bulk download", () => {
    wrapper.vm.goToBulkDownload();
    expect(mockRouter.push).toHaveBeenCalledWith("/bulk-action/bulk-download");
  });
  test("on add", () => {
    wrapper.vm._onAdd();
    expect(setOpenModalSuccess).toBeCalled();
  });
  test("on close upload bulk booking", () => {
    wrapper.vm.onCloseUploadBulkBooking();
    expect(setIsOpenReUploadBulkBooking).toBeCalled();
  });
  it("should render successfully", () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.checked).toBeDefined();
    expect(wrapper.vm.typeName).toBeDefined();
    expect(wrapper.vm.form).toBeDefined();
    expect(wrapper.vm.isClearFile).toBeDefined();
    expect(wrapper.vm.isDisabled).toBeDefined();
    expect(wrapper.vm.isOpenModalSuccess).toBeDefined();
    expect(wrapper.vm.clientName).toBeDefined();
  });
});
