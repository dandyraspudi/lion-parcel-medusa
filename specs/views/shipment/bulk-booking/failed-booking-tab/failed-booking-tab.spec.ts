import FailedBulkBookingTab from "@/app/ui/views/shipment/bulk-booking/failed-booking-tab/index.vue";
import { BulkBookingEntities } from "@/domain/entities/BulkBooking";
import { Pagination } from "@/domain/entities/Pagination";
import { mount, VueWrapper } from "@vue/test-utils";
import { setIsOpenReUploadBulkBooking } from "../../../../mocks/controllers/client-booking-controller";
import { BulkBookingController } from "@/app/ui/controllers/BulkBookingController";

describe("Test Failed Booking Tab List", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(FailedBulkBookingTab);
    BulkBookingController.bulkBookingList = new BulkBookingEntities(
      new Pagination(1, 20),
      [
        {
          uploadId: "mock",
          activityName: "mock",
          documentType: "mock",
          createdFor: "client",
          createdForCode: "mock",
          createdAt: new Date(),
          createdBy: "admin",
          totalStt: 1,
          totalSttSuccess: 1,
          status: "Failed",
          archiveFile: "mock",
          failedFile: "mock"
        },
        {
          uploadId: "mock",
          activityName: "mock",
          documentType: "mock",
          createdFor: "client",
          createdForCode: "mock",
          createdAt: new Date(),
          createdBy: "admin",
          totalStt: 1,
          totalSttSuccess: 1,
          status: "Success",
          archiveFile: "mock",
          failedFile: "mock"
        }
      ]
    );
  });
  afterEach(() => {
    wrapper.unmount();
  });
  it("should render successfully", () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.dataTable).toBeDefined();
    expect(wrapper.vm.pagination).toBeDefined();
    expect(wrapper.vm.chevronUp).toBeDefined();
    expect(wrapper.vm.columns).toBeDefined();
    expect(wrapper.vm.status).toBeDefined();
  });
  test("on close/open reupload bulk booking", () => {
    wrapper.vm.onOpenUploadBulkBooking();
    wrapper.vm.onCloseUploadBulkBooking();
    expect(setIsOpenReUploadBulkBooking).toBeCalled();
  });
});
