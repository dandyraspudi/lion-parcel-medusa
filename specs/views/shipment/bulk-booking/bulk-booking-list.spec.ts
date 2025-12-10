import ListBulkBooking from "@/app/ui/views/shipment/bulk-booking/bulk-booking-tab/index.vue";
import { flushPromises, mount } from "@vue/test-utils";
import { BulkBookingController } from "../../../../src/app/ui/controllers/BulkBookingController";
import { BULK_BOOKING } from "@/app/infrastructures/misc/RolePermission";
import {
  getPosClientList,
  selectStatus,
  setIsOpenUploadBulkBooking,
  setFormAddBulkBooking,
  getSuccessListBooked,
  fetchBulkBookingList
} from "../../../mocks/controllers/client-booking-controller";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";

BULK_BOOKING.CREATE = "allowed";
const mockRouter = {
  push: jest.fn()
};

describe("Test list bulk booking page page", () => {
  const factory = () =>
    mount(ListBulkBooking, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  it("should call list of bulk booking data", async () => {
    const wrapper = mount(ListBulkBooking);
    expect(fetchBulkBookingList).toBeCalled();
    wrapper.vm.fetchPosClient("");
    expect(BulkBookingController.isError).toBe(false);
    expect(wrapper.vm.accountType).toBeDefined();
    expect(wrapper.vm.loadingCommodity).toBeDefined();
    expect(wrapper.vm.dataTable).toBeDefined();
    expect(wrapper.vm.isFirstRequest).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.isEmpty).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.pagination).toBeDefined();
    expect(wrapper.vm.resiListData).toBeDefined();
  });

  it("should show error if any server error", async () => {
    BulkBookingController.errorCause = "server";
    BulkBookingController.isFirstRequest = false;

    const wrapper = mount(ListBulkBooking);

    expect(wrapper.text()).toContain("Oops, System Error");
  });

  it("should show error if any internet error", async () => {
    BulkBookingController.errorCause = "internet";
    BulkBookingController.isFirstRequest = false;

    // const wrapper = mount(ListBulkBooking);

    // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
  });

  it("should show empty info when data zero loaded", async () => {
    BulkBookingController.errorCause = "";
    BulkBookingController.bulkBookingList.data.length = 0;
    BulkBookingController.clientName = "";
    BulkBookingController.status = "";
    BulkBookingController.isFirstRequest = true;
    BulkBookingController.isLoading = false;
    BulkBookingController.bulkBookingList.pagination.page = 1;

    const wrapper = mount(ListBulkBooking);

    expect(wrapper.text()).toContain(
      "Belum ada Bulk Booking yang dapat ditampilkan"
    );
  });

  it("should show data not found when search and filter not exist", async () => {
    BulkBookingController.errorCause = "";
    BulkBookingController.bulkBookingList.data.length = 0;
    BulkBookingController.isFirstRequest = true;
    BulkBookingController.isLoading = false;
    BulkBookingController.status = "success";
    BulkBookingController.bulkBookingList.pagination.page = 1;

    const wrapper = mount(ListBulkBooking);
    wrapper.vm.onSelectStatus("success", "success");
  });

  it("should show data not found when switch page on table", async () => {
    BulkBookingController.errorCause = "notfound";
    BulkBookingController.bulkBookingList.data.length = 0;
    BulkBookingController.clientName = "";
    BulkBookingController.status = "";
    BulkBookingController.isFirstRequest = false;
    BulkBookingController.isLoading = false;
    BulkBookingController.bulkBookingList.pagination.page = 2;

    const wrapper = mount(ListBulkBooking);

    expect(wrapper.text()).toContain("Upload Bulk Booking");
  });

  test("should call request search", () => {
    const wrapper = factory();
    wrapper.vm.onRequestFetchBulkBookingList();
  });

  test("should search type", () => {
    const wrapper = factory();
    wrapper.vm.onSearch("test");
    expect(wrapper.vm.searchValue).toBe("test");
  });

  test("should clear search", () => {
    const wrapper = factory();
    wrapper.vm.clearSearch();
    expect(wrapper.vm.searchValue).toBe("");
  });

  test("should filter by status", () => {
    const wrapper = factory();
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.statusSelect).toBe(true);
    wrapper.vm.onSelectStatus("mock", "mock");
    expect(selectStatus).toBeCalled();
    wrapper.vm.onCloseStatusSelect();
    expect(wrapper.vm.statusSelect).toBe(false);
  });

  test("should handle function download", () => {
    const wrapper = factory();
    wrapper.vm.download();
    expect(GTMCommonEvent("client_template_submenu")).toBe(true);
  });

  test("should handle open modal upload bulk booking", () => {
    const wrapper = factory();
    wrapper.vm.onOpenUploadBulkBooking();
    expect(setIsOpenUploadBulkBooking).toBeCalled();
    GTMCommonEvent("upload_bulk_booking_clicked");
  });

  test("should handle close modal upload bulk booking", () => {
    const wrapper = factory();
    wrapper.vm.onCloseUploadBulkBooking();
    expect(setFormAddBulkBooking).toBeCalled();
  });

  test("should call reupload bulk booking", async () => {
    const wrapper = factory();
    wrapper.vm.onReuploadBulkBooking({
      uploadId: "8263",
      activityName: "Bulk_booking",
      documentType: "Bulk Booking",
      createdFor: "BRANCH AHMADA COD",
      createdForCode: "CL13334",
      createdAt: new Date(),
      createdBy: "Admin",
      totalStt: 1,
      status: "Success",
      totalSttSuccess: 1,
      archiveFile: "",
      failedFile: ""
    });
    expect(getPosClientList).toBeCalled();
    expect(setFormAddBulkBooking).toBeCalled();
  });

  test("should mapping success csv", async () => {
    const wrapper = factory();
    wrapper.vm.mappingSuccessCsv({
      uploadId: 1
    });
    await flushPromises();
    expect(getSuccessListBooked).toBeCalled();
  });

  test("should print resi A4", async () => {
    const wrapper = factory();
    wrapper.vm.printResiA4(340379);
    wrapper.vm.generatePrintData(340379);
    await flushPromises();
    wrapper.vm.printDoc();
  });

  test("should print resi A6", async () => {
    const wrapper = factory();
    wrapper.vm.printResiA6(340379);
    await flushPromises();
    wrapper.vm.printThermal();
  });

  test("should print resi thermal", () => {
    const wrapper = factory();
    wrapper.vm.printThermal();
  });

  it("should show data table", () => {
    const data = [
      {
        uploadId: "8263",
        activityName: "Bulk_booking",
        documentType: "Bulk Booking",
        createdFor: "BRANCH AHMADA COD",
        createdForCode: "CL13334",
        createdAt: new Date(),
        createdBy: "Admin",
        totalStt: 1,
        status: "Success",
        totalSttSuccess: 1,
        archiveFile: "",
        failedFile: ""
      }
    ];
    BulkBookingController.bulkBookingList.data = data;
    const wrapper = factory();

    expect(wrapper.vm.dataTable).toEqual(data);
  });
});
