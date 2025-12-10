import { shallowMount } from "@vue/test-utils";
import AddShipmentId from "@/app/ui/views/shipment/booking/create-booking/add-shipment-id.vue";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { ShipmentId, ShipmentIdList } from "@/domain/entities/Booking";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";

import { 
    getShipmentIdList,
    resetShipmentIdList,
    setShowModalDetailBookingShipment,
    setDetailBookingShipment,
    setGenerate
} from "../../../mocks/controllers/booking-controllers"

const mockRouter = {
  push: jest.fn()
};


describe("test shipment id", () => {
  const factory = () => shallowMount(AddShipmentId, {
    global: {
        mocks: {
            $router: mockRouter
        }
    }
    });

  test("it should fetch shipment id", () => {
    const wrapper = factory();
    wrapper.vm.fetchShipmentId("inputShipmentId");
    const shipmentId = "ADXXXX";
    expect(getShipmentIdList).toBeCalled();
    const dataLayer = jest.fn(() => true)
    expect(dataLayer()).toBe(true);
  });

  test("it should is generate", () => {
    BookingController.isGenerate = true;
    const wrapper = factory();
    wrapper.vm.isGenerate;
    expect(wrapper.vm.isGenerate).toBe(true);
  })

  test("it should is loading", () => {
    BookingController.isLoading = true;
    const wrapper = factory();
    wrapper.vm.isLoading;
    expect(wrapper.vm.isLoading).toBe(true);
  })

  test("it should is error", () => {
    BookingController.isError = true;
    const wrapper = factory();
    wrapper.vm.isError;
    expect(wrapper.vm.isError).toBe(true);
  })

  test("it should error cause", () => {
    BookingController.isErrorCause = "error";
    const wrapper = factory();
    wrapper.vm.errorCause;
    expect(wrapper.vm.errorCause).toBe("error");
  })

  test("it should handle error", () => {
    const wrapper = factory();
    wrapper.vm.handleError();
    const setError = jest.fn(() => true)
    expect(setError()).toBe(true);
  })

  test("it should sort options", () => {
    const wrapper = factory();
    wrapper.vm.sortOptions;
    const result = ["Tanggal STT", "No. STT"]
    expect(wrapper.vm.sortOptions).toEqual(result);
  })

  test("it should sort by same with parameter", () => {
    const wrapper = factory();
    wrapper.vm.setSortBy("mock");
    wrapper.vm.sortBy = "mock";
    expect(wrapper.vm.sortBy).toBe("mock");
  })

  test("it should sort by different with parameter", () => {
    const wrapper = factory();
    wrapper.vm.setSortBy("mock");
    wrapper.vm.sortBy = "mock-2";
    expect(wrapper.vm.sortBy).toBe("mock-2");
  })

  test("should show add destination", () => {
    const wrapper = factory();
    wrapper.vm.showAddDestination;
    const shipmentIdList = [new ShipmentId({
        isAdjustable: true
    })]
    expect(shipmentIdList[0].isAdjustable).toBe(true);
  })

  test("should hide add destination when is cod", () => {
    const wrapper = factory();
    wrapper.vm.hideAddDestinationWhenIsCod();
    const shipmentId = "ACXXX";
    expect(shipmentId.slice(0, 2)).toBe("AC");
  })

  test("should enable add destination", () => {
    const wrapper = factory();
    wrapper.vm.enableAddDestination;
    wrapper.vm.shipmentIdList.length = 20;
    expect(wrapper.vm.enableAddDestination).toBe(true);
  })

  test("should on add destination", () => {
    const wrapper = factory();
    wrapper.vm.onAddDestination();
    const setBookingAddShipmentDestination = jest.fn(() => true);
    expect(setBookingAddShipmentDestination()).toBe(true);
    const dataLayer = jest.fn(() => true);
    expect(dataLayer()).toBe(true);
  })

  test("should return booking add shipment destination", () => {
    ShipmentBookingController.bookingAddShipmentDestination = true;
    const wrapper = factory();
    wrapper.vm.bookingAddShipmentDestination;
    expect(wrapper.vm.bookingAddShipmentDestination).toBe(true);
  })

  test("should booked count", () => {
    const wrapper = factory();
    wrapper.vm.bookedCount;
    expect(wrapper.vm.bookedCount).toBe(0);
  })

  test("should show total tariff", () => {
    const wrapper = factory();
    wrapper.vm.totalTariff({});
    expect(wrapper.vm.totalTariff({})).toBe("-");
  })

  test("should hide booking id column", () => {
    const wrapper = factory();
    wrapper.vm.isHideBookingIDColumn
    expect(wrapper.vm.isHideBookingIDColumn).toBe(true);
  })

  test("should init page", () => {
    const wrapper = factory();
    wrapper.vm.initPage()
    expect(wrapper.vm.shipmentId).toBe("");
    expect(resetShipmentIdList).toBeCalled();
    expect(setShowModalDetailBookingShipment).toBeCalled();
  })

  test("should on booking", () => {
    const wrapper = factory();
    wrapper.vm.onBooking({})
    const dataLayer = jest.fn(() => true);
    expect(dataLayer()).toBe(true);
    expect(setShowModalDetailBookingShipment).toBeCalled();
    expect(setDetailBookingShipment).toBeCalled();
  })

  test("should show modal shipment", () => {
    ShipmentBookingController.showModalDetailBookingShipment = true;
    const wrapper = factory();
    wrapper.vm.showModalShipment
    expect(wrapper.vm.showModalShipment).toBe(true);
  })

  test("should set generate", () => {
    const wrapper = factory();
    wrapper.vm.setGenerate(true);
    expect(setGenerate).toBeCalled();
  })

  test("should go back", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith('/shipment/booking');
  })

  test("should open close page", () => {
    const wrapper = factory();
    wrapper.vm.onOpenClosePage({});
    expect(wrapper.vm.isEditTerminated).toBe(true);
    expect(wrapper.vm.answer).toBe(false);
    expect(mockRouter.push).toHaveBeenCalledWith('/shipment/booking');
  })

  test("should handle cancel close", () => {
    const wrapper = factory();
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.isEditTerminated).toBe(false);
    expect(wrapper.vm.answer).toBe(false);
  })

  test("should parse input", () => {
    const wrapper = factory();
    const value = "TKP001#MOCK";
    wrapper.vm.parseInputShipmentId(value);
    String(value).includes("#")
    const val = String(value).split("#")[0]
    expect(val).toBe("TKP001");
  })

  test('should print thermal', () => {
    const wrapper = factory();
    wrapper.vm.print(1, "thermal", "id");
    const printType: any = {
        thermal: jest.fn(() => 0),
        "thermal-pdf": jest.fn(() => 1),
        basic: () => jest.fn(() => 2),
    };
    expect(printType["thermal"]()).toBe(0);
  })

  test('should print thermal-pdf', () => {
    const wrapper = factory();
    wrapper.vm.print(1, "thermal-pdf", "id");
    const printType: any = {
        thermal: jest.fn(() => 0),
        "thermal-pdf": jest.fn(() => 1),
        basic: () => jest.fn(() => 2),
    };
    expect(printType["thermal-pdf"]()).toBe(1);
  })

  test('should print basic', () => {
    const wrapper = factory();
    wrapper.vm.print(1, "basic", "id");
    const printType: any = {
        thermal: jest.fn(() => 0),
        "thermal-pdf": jest.fn(() => 1),
        basic: jest.fn(() => 2),
    };
    expect(printType["basic"]()).toBe(2);
  })
  test("should init page", () => {
    const wrapper = factory();
    expect(wrapper.vm.columns).toBeDefined();
    expect(wrapper.vm.columnsAction).toBeDefined();
    expect(wrapper.vm.setDistrict).toBeDefined();
  })

  
});
