import { mount } from "@vue/test-utils";
import ClientBookingTemplateDetail from "@/app/ui/views/shipment/bulk-booking/client-booking-tab/detail.vue";

import { getDetailClientBooking } from "../../../../mocks/controllers/client-booking-controller";

const mockRouter = {
  push: jest.fn()
};

describe("test client booking template detail", () => {
  const factory = () =>
    mount(ClientBookingTemplateDetail, {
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
    expect(wrapper.vm.headerClient).toBeDefined();
    expect(wrapper.vm.headerGenesis).toBeDefined();
    expect(wrapper.vm.detailData).toBeDefined();
    expect(wrapper.vm.createdAt).toBeDefined();
    expect(wrapper.vm.updatedAt).toBeDefined();
    expect(wrapper.vm.error).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
  });

  test("should change tabs", () => {
    const wrapper = factory();
    wrapper.vm.changeTabs("bulk-book");
  });

  test("should detect tab currently active", () => {
    const wrapper = factory();
    wrapper.vm.isTabActive("bulk-book");
  });

  test("should handle on try again", () => {
    const wrapper = factory();
    wrapper.vm.onTryAgain();
  });

  test("should click button edit then redirect url", () => {
    const wrapper = factory();
    wrapper.vm.goToEdit({
      id: 1
    });
  });
});
