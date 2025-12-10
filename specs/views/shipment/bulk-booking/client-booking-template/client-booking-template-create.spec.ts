import { shallowMount } from "@vue/test-utils";
import ClientBookingTemplateCreate from "@/app/ui/views/shipment/bulk-booking/client-booking-tab/create.vue";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";
import { createClientTemplateConfiguration } from "../../../../mocks/controllers/client-booking-controller";

const mockRouter = {
  push: jest.fn()
};

describe("test client booking template create", () => {
  const factory = () =>
    shallowMount(ClientBookingTemplateCreate, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  test("should change tabs", () => {
    const wrapper = factory();
    expect(wrapper.vm.clientName).toBeDefined();
    wrapper.vm.changeTabs("bulk-book");
  });

  test("should detect tab currently active", () => {
    const wrapper = factory();
    wrapper.vm.isTabActive("bulk-book");
  });

  test("should set client code", () => {
    const wrapper = factory();
    wrapper.vm.setClientCode(1);
  });

  test("should handle extarct file", () => {
    const wrapper = factory();
    wrapper.vm.extractFile();
  });

  test("should handle submit", () => {
    const wrapper = factory();
    wrapper.vm.submit();
    expect(createClientTemplateConfiguration).toBeCalled();
    expect(GTMCommonEvent("client_template_save_clicked")).toBe(true)
  });

  test("should handle cancel", () => {
    const wrapper = factory();
    wrapper.vm.cancel();
    wrapper.vm.directList();
  });

  test("should handle success submit", () => {
    const wrapper = factory();
    wrapper.vm.successSubmit();
    expect(wrapper.vm.submitDisable).toBeDefined();
    expect(wrapper.vm.isLoadingPosClient).toBeDefined();
    expect(wrapper.vm.form).toBeDefined();
    expect(wrapper.vm.isClearFile).toBeDefined();
    expect(wrapper.vm.posClientList).toBeDefined();
    expect(wrapper.vm.isSuccess).toBeDefined();
  });
});
