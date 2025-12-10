import { shallowMount } from "@vue/test-utils";
import ForwardBookingCommissionEdit from "@/app/ui/views/pricing/config-price/forward-booking-commission/forward-booking-commission-edit/index.vue";
import ForwardBookingCommissionEditSectionAppliedTo from "@/app/ui/views/pricing/config-price/forward-booking-commission/forward-booking-commission-edit/forward-booking-commission-edit-section-applied-to.vue";
import ForwardBookingCommissionEditSectionCommission from "@/app/ui/views/pricing/config-price/forward-booking-commission/forward-booking-commission-edit/forward-booking-commission-edit-section-commission.vue";
import ForwardBookingCommissionEditSectionGeneralConfig from "@/app/ui/views/pricing/config-price/forward-booking-commission/forward-booking-commission-edit/forward-booking-commission-edit-section-general-config.vue";
import { editForwardBookingCommission } from "../../../../mocks/controllers/forward-booking-commission-controller";

const mockRouter = {
  push: jest.fn()
};

describe("test forward booking commission edit", () => {
  const factory = () =>
    shallowMount(ForwardBookingCommissionEdit, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  test("should mounted forward booking commission edit", () => {
    const wrapper = factory();
    expect(wrapper.vm.detailData).toBeDefined();
  });

  test("should mounted forward booking commission edit section applied to", () => {
    const wrapper = shallowMount(ForwardBookingCommissionEditSectionAppliedTo);
    expect(wrapper.vm.detailData).toBeDefined();
    expect(wrapper.vm.commissionAppliedTo).toBeDefined();
    expect(wrapper.vm.commissionShipmentPrefix).toBeDefined();
    expect(wrapper.vm.availableShipmentPrefix).toBeDefined();
    expect(wrapper.vm.disabledShipmentPrefix).toBeDefined();
    wrapper.vm.onChangeCommissionAppliedTo();
    wrapper.vm.isShipmentPrefixDisabled();
    wrapper.vm.onOpenStatus();
    expect(wrapper.vm.openStatus).toBe(true);
    wrapper.vm.onCloseStatus();
    expect(wrapper.vm.openStatus).toBe(false);
    wrapper.vm.changeStatus();
    expect(wrapper.vm.detailData.configurablePriceStatus).toBe("Inactive");
  });

  test("should mounted forward booking commission edit section general config", () => {
    const wrapper = shallowMount(
      ForwardBookingCommissionEditSectionGeneralConfig
    );
    expect(wrapper.vm.detailData).toBeDefined();
  });

  test("should mounted forward booking commission edit section commission", () => {
    const wrapper = shallowMount(ForwardBookingCommissionEditSectionCommission);
    expect(wrapper.vm.detailData).toBeDefined();
    expect(wrapper.vm.configForwardCommission).toBeDefined();
    expect(wrapper.vm.commisionReference).toBeDefined();
    wrapper.vm.formatCommissionAmount("mock");
    wrapper.vm.onOpenParameterSelect();
    expect(wrapper.vm.parameterSelect).toBeTruthy();
    wrapper.vm.onCloseParameterSelect();
    expect(wrapper.vm.parameterSelect).toBeFalsy();
    wrapper.vm.onSelectParameter("mock", "mock");
    expect(wrapper.vm.configForwardCommission.commissionParameter).toBe("mock");
  });

  test("should go back", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(
      `/tarif/configurable-price/forward-booking-commission/1`
    );
  });

  test("should handle save data", () => {
    const wrapper = factory();
    wrapper.vm.onOpenSave();
    expect(wrapper.vm.openModal).toBeTruthy();
    wrapper.vm.onCloseSave();
    expect(wrapper.vm.openModal).toBeFalsy();
    wrapper.vm._onEdit();
    expect(editForwardBookingCommission).toBeCalled();
  });
});
