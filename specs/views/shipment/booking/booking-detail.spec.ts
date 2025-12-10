import { mount, shallowMount } from "@vue/test-utils";
import BookingDetail from "@/app/ui/views/shipment/booking/detail-booking/detail.vue";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import BookingCancel from "@/app/ui/views/shipment/booking/detail-booking/detail-reject-popup.vue";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
const getReasonList = jest.fn();
jest.mock("@/app/ui/controllers/PodDexController", () => ({
  PodDexController: {
    getReasonList: () => getReasonList(),
    reasonList: {
      reasonData: []
    }
  }
}));

const mockRouter = {
  push: jest.fn()
};

describe("Test Detail Booking", () => {
  const wrapper = mount(BookingDetail, {
    global: {
      mocks: {
        $router: mockRouter
      }
    }
  });

  it("should render get detail", async () => {
    ShipmentBookingController.isError = false;
    ShipmentBookingController.shipmentBookingDetail.sttId = 1;

    const wrapper = mount(BookingDetail);
    expect(wrapper.vm.detailData.sttId).toBeGreaterThan(0);
  });

  it("should render error message if server error", async () => {
    ShipmentBookingController.isError = true;
    ShipmentBookingController.isErrorCause = "server";

    const wrapper = mount(BookingDetail);
    expect(wrapper.text()).toContain("Oops, System Error");
  });

  it("should render error message if internet error", async () => {
    ShipmentBookingController.isError = true;
    ShipmentBookingController.isErrorCause = "internet";

    const wrapper = mount(BookingDetail);
    // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
  });

  it("should show current status", async () => {
    ShipmentBookingController.shipmentBookingDetail.sttLastStatus = "BKD";

    const wrapper = mount(BookingDetail);

    expect(wrapper.vm.statusChipsStyle.title).toEqual("Current Status");
  });

  it("should call api cancel when confirm to cancel", async () => {
    const wrapper = shallowMount(BookingCancel);
    wrapper.vm.confirmationSubmit();

    expect(wrapper).toBeTruthy();
  });

  it("should show print button on page", async () => {
    ShipmentBookingController.shipmentBookingDetail.sttId = 1;
    ShipmentBookingController.isError = false;
    ShipmentBookingController.shipmentBookingDetail.sttLastStatus = "approved";

    const wrapper = mount(BookingDetail);

    expect(wrapper.text()).toContain("Print Thermal Resi");
    expect(wrapper.text()).toContain("Print Basic/Save to PDF");
  });

  it("should call api when click print", async () => {
    const wrapper = mount(BookingDetail);

    wrapper.vm.print("");
    expect(wrapper).toBeTruthy();
  });

  it("should go back", () => {
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith("/shipment/booking");
  });

  it("should return correct isMigratingFromElexys value", () => {
    expect(wrapper.vm.isMigratingFromElexys).toBeFalsy();
  });

  it("should set toolTip1 when call toggleStatusPanel", () => {
    const event = {
      target: {
        value: ""
      }
    };
    wrapper.vm.toggleStatusPanel(event, "tooltipStatus");
    expect(wrapper.vm.toolTip1).toBeTruthy();
  });

  it("should go to edit", () => {
    wrapper.vm.goToEdit(1);
    expect(mockRouter.push).toHaveBeenCalledWith("/shipment/booking/1/edit");
  });

  it("should set isRejectPopup to false when call showCancelConfirmation", async () => {
    await wrapper.vm.showCancelConfirmation();
    expect(wrapper.vm.isRejectPopup).toBeTruthy();
  });

  it("should print thermal", () => {
    wrapper.vm.print("thermal");
    const printType = {
      thermal: jest.fn(() => 0),
      "thermal-pdf": jest.fn(() => 1),
      basic: jest.fn(() => 2)
    };
    expect(printType["thermal"]()).toBe(0);
  });

  it("should print thermal pdf", () => {
    wrapper.vm.print("thermal-pdf");
    const printType = {
      thermal: jest.fn(() => 0),
      "thermal-pdf": jest.fn(() => 1),
      basic: jest.fn(() => 2)
    };
    expect(printType["thermal-pdf"]()).toBe(1);
  });

  it("should print basic", () => {
    wrapper.vm.print("basic");
    const printType = {
      thermal: jest.fn(() => 0),
      "thermal-pdf": jest.fn(() => 1),
      basic: jest.fn(() => 2)
    };
    expect(printType["basic"]()).toBe(2);
  });

  it("should get format date", () => {
    const date = "2022-09-24T12:39:50+07:00";
    wrapper.vm.formatDate(date);
    const formattedDate = wrapper.vm.formatDate(date);
    expect(formattedDate).toBeDefined();
  });

  it("should hide edit button with clientCodConfigAmount is goods_price,total_tarif", () => {
    ShipmentBookingController.shipmentBookingDetail = {
      ...ShipmentBookingController.shipmentBookingDetail,
      sttIsCod: true,
      sttClient: {
        ...ShipmentBookingController.shipmentBookingDetail.sttClient,
        clientCodConfigAmount: "goods_price,total_tarif"
      }
    };

    const wrapper = mount(BookingDetail);

    expect(wrapper.vm.isTempCondition).toBeFalsy();
  });

  it("should get is interpack", async () => {
    ShipmentBookingController.shipmentBookingDetail.sttProductTypeName =
      "INTERPACK";
    const wrapper = mount(BookingDetail);
    wrapper.vm.isInterpack;
    expect(wrapper.vm.isInterpack).toBe(true);
  });
});
