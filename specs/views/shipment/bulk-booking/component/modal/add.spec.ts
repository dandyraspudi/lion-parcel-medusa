import BulkBookingModalAdd from "@/app/ui/views/shipment/bulk-booking/component/modal/add.vue";
import {
  setStatusClearFile,
  setIsOpenUploadBulkBooking,
  uploadBulkBooking,
  setFormAddBulkBooking,
  getPosClientList,
  setFormatTemplate
} from "../../../../../mocks/controllers/client-booking-controller";
import { mount, VueWrapper } from "@vue/test-utils";
import { debounce } from "lodash";
import { BulkBookingController } from "@/app/ui/controllers/BulkBookingController";
import { BulkBookingAddForm } from "@/domain/entities/BulkBooking";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";

jest.mock("lodash/debounce", () => jest.fn(fn => fn));
const mockRouter = {
  push: jest.fn()
};
describe("Test Bulk Booking Reupload Modal", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(BulkBookingModalAdd, {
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
    BulkBookingController.form = new BulkBookingAddForm({
      formatTemplate: ""
    });
  });
  it("should render successfully", () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.isClearFile).toBeDefined();
    expect(wrapper.vm.isDisabled).toBeDefined();
    expect(wrapper.vm.resultUpload).toBeDefined();
    expect(wrapper.vm.isUploadFailed).toBeDefined();
    expect(wrapper.vm.isOpenBulkBooking).toBeDefined();
    expect(wrapper.vm.posClientList).toBeDefined();
    expect(wrapper.vm.isLoadingPosClient).toBeDefined();
    expect(wrapper.vm.listTemplate).toBeDefined();
    expect(wrapper.vm.filterTemplate).toBeDefined();
  });
  test("on click to bulk download", () => {
    wrapper.vm.goToBulkDownload();
    expect(mockRouter.push).toHaveBeenCalledWith("/bulk-action/bulk-download");
  });
  test("on add bulk download", async () => {
    await wrapper.vm._onAdd();
    expect(uploadBulkBooking).toBeCalled();
    expect(setFormAddBulkBooking).toBeCalled();
    expect(setStatusClearFile).toBeCalled();
    expect(GTMCommonEvent("upload_bulk_booking_upload_clicked")).toBe(true)
  });
  test("on close error upload", () => {
    wrapper.vm.onCloseErrorUpload();
    expect(wrapper.vm.resultUpload.length).toEqual(0);
  });
  test("on close error upload", () => {
    wrapper.vm.onCloseUploadBulkBooking();
    expect(setIsOpenUploadBulkBooking).toBeCalled();
  });
  test("on open/close select", () => {
    wrapper.vm.onOpenSelect();
    expect(wrapper.vm.isOpenSelect).toBeTruthy();
    wrapper.vm.onCloseSelect();
    expect(wrapper.vm.isOpenSelect).toBeFalsy();
  });
  test("on fetch pos client", () => {
    wrapper.vm.fetchPosClient("pos");
    debounce(getPosClientList, 500);
    expect(getPosClientList).toBeCalled();
    wrapper.vm.fetchPosClient("");
    debounce(getPosClientList, 500);
    expect(getPosClientList).toBeCalled();
  });
  test("on fetch pos client search no words", () => {
    wrapper.vm.fetchPosClient("");
    debounce(getPosClientList, 500);
    expect(getPosClientList).toBeCalled();
  });
  test("on open/close select template", () => {
    wrapper.vm.onOpenSelectTemplate();
    expect(wrapper.vm.isOpenSelectTemplate).toBeTruthy();
    wrapper.vm.onCloseSelectTemplate();
    expect(wrapper.vm.isOpenSelectTemplate).toBeFalsy();
  });
  test("on select template", () => {
    wrapper.vm.onSelectTemplate("Genesis Template", "genesis_template");
    expect(setFormatTemplate).toBeCalled();
  });
});
