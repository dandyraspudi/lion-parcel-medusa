/* eslint-disable @typescript-eslint/camelcase */
import { flushPromises, mount } from "@vue/test-utils";
import Book from "@/app/ui/views/shipment/booking/edit-booking/edit-payment-detail/book.vue";
import {
  generatePrinData,
  editBooking,
  editBookingThenPrint
} from "../../../../mocks/controllers/booking-controllers";

const mockRouter = {
  push: jest.fn()
};

describe("Test book component", () => {
  const factory = () =>
    mount(Book, {
      global: {
        mocks: {
          $router: mockRouter,
          $route: {
              name: "/on-process-stt/"
          }
        }
      }
    });
  it("should handle book mounted", () => {
    const wrapper = factory();
    expect(wrapper.vm.isMigratingFromElexys).toBeDefined();
    expect(wrapper.vm.STTID).toBeDefined();
    expect(wrapper.vm.printData).toBeDefined();
  });
  it("should handle action and action print 0", async () => {
    const wrapper = factory();
    wrapper.vm.payload.sttId = 123;
    await flushPromises();
    wrapper.vm.action(0);
    wrapper.vm.bookPrintLater();
    expect(editBooking).toBeCalled();
  });
  it("should handle action and action print 1", async () => {
    const wrapper = factory();
    wrapper.vm.payload.sttId = 123;
    wrapper.vm.action(1);
    wrapper.vm.bookPrintThermal();
    expect(editBookingThenPrint).toBeCalled();
  });
  it("should handle action and action print 2", async () => {
    const wrapper = factory();
    wrapper.vm.payload.sttId = 123;
    wrapper.vm.action(2);
    wrapper.vm.bookPrintDoc("thermal-pdf");
    wrapper.vm.bookingAndPrintSaveDoc();
    expect(editBookingThenPrint).toBeCalled();
  });
  it("should handle generate print data & generate print data External", () => {
    const wrapper = factory();
    wrapper.vm.generatePrintData();
    expect(generatePrinData).toBeCalled();
  });
});
