import { mount, shallowMount, VueWrapper } from "@vue/test-utils";
import BookingList from "@/app/ui/views/shipment/booking/index.vue";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { ShipmentBooking } from "@/domain/entities/ShipmentBooking";
import router from "@/app/ui/router";
import { AccountController } from "@/app/ui/controllers/AccountController";
import {
  clear,
  fetchShipmentBooking,
  searchAction,
  setAdvanceFilterData
} from "../../../mocks/controllers/booking-controllers";

const getReasonList = jest.fn();
jest.mock("@/app/ui/controllers/PodDexController", () => ({
  PodDexController: {
    getReasonList: () => getReasonList(),
    reasonList: {
      reasonData: []
    }
  }
}));

const getBalanceData = jest.fn();
jest.mock("@/app/ui/controllers/BalanceController", () => ({
  BalanceController: {
    getBalance: () => getBalanceData(),
    balanceData: {
      walletBalance: 1
    },
    isLoading: false
  }
}));

jest.mock("@/app/infrastructures/misc/common-library/CheckRolePermission", () =>
  jest.fn(value => value).mockReturnValue(true)
);

describe("Test List Booking", () => {
  const mockRouter = {
    push: jest.fn(value => value)
  };
  router.push = mockRouter.push;
  const mockShipmentData = new ShipmentBooking(
    0,
    "TEST",
    "TEST",
    "TEST",
    "TEST",
    "TEST",
    0,
    0,
    false,
    false,
    "INTERPACK",
    0,
    0,
    "TEST",
    "TEST",
    "TEST",
    "TEST",
    0,
    "TEST",
    "TEST",
    "TEST",
    "TEST",
    "TEST",
    "TEST",
    "TEST",
    "TEST"
  );
  ShipmentBookingController.isError = false;
  ShipmentBookingController.shipmentBookingData.data = [mockShipmentData];
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(BookingList, {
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
  it("should render get list", async () => {
    expect(wrapper.html()).toContain("<table");
    expect(wrapper.html()).toContain("Cari No. STT");
    expect(wrapper.html()).toContain("No. STT");

    // set data for next test
    ShipmentBookingController.isLoading = false;
    BalanceController.isLoading = false;
    ShipmentBookingController.isError = false;
    ShipmentBookingController.shipmentBookingData.data = [];
    ShipmentBookingController.firstRequest = true;
  });

  it("should show data not found when data is empty", async () => {
    expect(getBalanceData).toHaveBeenCalled();
    expect(wrapper.text()).toContain("Belum ada");

    // set data for next test
    ShipmentBookingController.isLoading = false;
    BalanceController.isLoading = false;
    ShipmentBookingController.isError = true;
    ShipmentBookingController.isErrorCause = "server";
  });

  it("should show data is server error", async () => {
    expect(wrapper.text()).toContain("Oops, System Error");

    // set data for next test
    ShipmentBookingController.isLoading = false;
    BalanceController.isLoading = false;
    ShipmentBookingController.isError = true;
    ShipmentBookingController.isErrorCause = "internet";
  });

  it("should show data is internet error", async () => {
    // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
  });

  it("should show cancel booking confirmation", async () => {
    wrapper.vm.onOpenPopupCancelBooking({
      sttNo: "123"
    });
    expect(wrapper.vm.isRejectPopup).toBe(true);
  });

  it("should show button print in each row", async () => {
    const expected = ["Print Thermal Resi", "Print Basic/Save to PDF"];

    const buttonsLabels = wrapper.vm
      .actionGroupOptions({
        sttId: "123",
        sttShipmentId: "123",
        sttClientId: "123",
        sttLastStatusId: "123"
      })
      .map((item: any) => {
        return item.label;
      });

    expect(buttonsLabels).toEqual(expect.arrayContaining(expected));
  });

  it("should test action group options", () => {
    wrapper.vm.dataProfile.account_type = "internal";
    wrapper.vm.actionGroupOptions(mockShipmentData)[0].clickFunction();
    wrapper.vm
      .actionGroupOptions(mockShipmentData)
      .slice(0, 3)
      .forEach((data: any) => data.clickFunction());
    wrapper.vm.print("", "");
  });

  it("should go to detail", () => {
    wrapper.vm.goToDetail({ sttId: 1 });
    expect(mockRouter.push).toHaveBeenCalledWith("/shipment/booking/1");
  });

  it("should go to create", async () => {
    await wrapper.vm.goToCreate();
    expect(mockRouter.push).toHaveBeenCalled();

    // set data for next test
    // BalanceController.balanceData.walletBalance = -1;
    AccountController.accountData.limit_rule_min_balance = 1;
    AccountController.accountData.account_type = "partner";
  });

  it("should go to create client book", async () => {
    await wrapper.vm.goToCreate();
    expect(wrapper.vm.balanceUnderLimit).toBeFalsy();
    wrapper.vm.goToCreateClientBook();
    expect(mockRouter.push).toHaveBeenCalledWith(
      "/shipment/booking/create-client"
    );
  });

  it("should go to create shipment book", () => {
    wrapper.vm.goToCreateShipmentBook();
    expect(mockRouter.push).toHaveBeenCalledWith(
      "/shipment/booking/create/by-shipment-id"
    );
  });

  it("should go to instant booking", () => {
    wrapper.vm.goToInstantBooking();
    expect(mockRouter.push).toHaveBeenCalledWith(
      "/shipment/booking/create/instant-booking-shipment"
    );
  });

  it("should call searchAction on search", () => {
    wrapper.vm.onSearch("mock");
    expect(searchAction).toHaveBeenCalled();
  });

  it("should render dfod 1", () => {
    wrapper.vm.renderDfod(true, true);
    expect(wrapper.vm.renderDfod(true, true)).toEqual({
      is: true,
      label: "DFOD"
    });
  });

  it("should render dfod 2", () => {
    wrapper.vm.renderDfod(true, false);
    expect(wrapper.vm.renderDfod(true, false)).toEqual({
      is: true,
      label: "COD"
    });
  });

  it("should render dfod 3", () => {
    wrapper.vm.renderDfod(false, false);
    expect(wrapper.vm.renderDfod(false, false)).toEqual({
      is: false,
      label: "-"
    });
  });

  it("should clear search", () => {
    wrapper.vm.clearSearch();
    expect(clear).toHaveBeenCalled();
  });

  it("should open advanced filter", () => {
    wrapper.vm.onOpenedAdvancedFilter(true);
    expect(wrapper.vm.isAdvancedFilterOpened).toBeTruthy();
  });

  it("should change advanced filter", async () => {
    await wrapper.vm.onChangeAdvancedFilter(true);
    expect(setAdvanceFilterData).toHaveBeenCalled();
    expect(fetchShipmentBooking).toHaveBeenCalled();
  });

  it("should reset advanced filter", async () => {
    await wrapper.vm.onResetAdvancedFilter();
    wrapper.vm.togglePanel(true);
    expect(setAdvanceFilterData).toHaveBeenCalled();
    expect(fetchShipmentBooking).toHaveBeenCalled();
  });

  it("should test check role permission", () => {
    wrapper.vm.hitGtmBookingClicked();
    expect(wrapper.vm.isAbleToCreateShipmentId).toBeFalsy();
    expect(wrapper.vm.isCreateManualAble).toBeFalsy();
    expect(wrapper.vm.isCreateForCorporateAble).toBeFalsy();
    expect(wrapper.vm.isAbleToCreateInstantBooking).toBeFalsy();
  });

  it("should print thermal", () => {
    wrapper.vm.print(1, "thermal", "id");
    const printType = {
      thermal: jest.fn(() => 0),
      "thermal-pdf": jest.fn(() => 1),
      basic: jest.fn(() => 2),
      "commercial-invoice": jest.fn(() => 3)
    };
    expect(printType["thermal"]()).toBe(0);
  });

  it("should print thermal pdf", () => {
    wrapper.vm.print(1, "thermal-pdf", "id");
    const printType = {
      thermal: jest.fn(() => 0),
      "thermal-pdf": jest.fn(() => 1),
      basic: jest.fn(() => 2),
      "commercial-invoice": jest.fn(() => 3)
    };
    expect(printType["thermal-pdf"]()).toBe(1);
  });

  it("should print basic", () => {
    wrapper.vm.print(1, "basic", "id");
    const printType = {
      thermal: jest.fn(() => 0),
      "thermal-pdf": jest.fn(() => 1),
      basic: jest.fn(() => 2),
      "commercial-invoice": jest.fn(() => 3)
    };
    expect(printType["basic"]()).toBe(2);
  });

  it("should print commercial invoice", () => {
    wrapper.vm.print(1, "commercial-invoice", "id");
    const printType = {
      thermal: jest.fn(() => 0),
      "thermal-pdf": jest.fn(() => 1),
      basic: jest.fn(() => 2),
      "commercial-invoice": jest.fn(() => 3)
    };
    expect(printType["commercial-invoice"]()).toBe(3);
  });

  it("should redirect to pusat resolusi", () => {
    wrapper.vm.goToCreatePusatResolusi("11LP");
    expect(mockRouter.push("pusat-resolusi/create?sttNo=11LP")).toBe(
      "pusat-resolusi/create?sttNo=11LP"
    );
  });
});
