import { mount } from "@vue/test-utils";
import ClientBookingTemplateEdit from "@/app/ui/views/shipment/bulk-booking/client-booking-tab/edit.vue";

import { getDetailClientBooking } from "../../../../mocks/controllers/client-booking-controller";

const mockRouter = {
  push: jest.fn()
};

describe("test client booking template edit", () => {
  const factory = () =>
    mount(ClientBookingTemplateEdit, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  test("should mounted detail client booking template", () => {
    const wrapper = factory();
    expect(getDetailClientBooking).toBeCalled();
    wrapper.vm.fetchDetail();
    expect(wrapper.vm.tempExcel).toBeDefined();
  });

  test("should change tabs", () => {
    const wrapper = factory();
    wrapper.vm.changeTabs("bulk-book");
  });

  test("should detect tab currently active", () => {
    const wrapper = factory();
    wrapper.vm.isTabActive("bulk-book");
  });

  test("should handle add header", () => {
    const wrapper = factory();
    wrapper.vm.onAddHeader();
  });

  test("should handle success submit", () => {
    const wrapper = factory();
    wrapper.vm.successSubmit();
  });
});
