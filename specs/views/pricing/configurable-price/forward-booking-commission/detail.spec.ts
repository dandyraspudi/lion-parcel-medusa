import { shallowMount } from "@vue/test-utils";
import ForwardBookingCommissionDetail from "@/app/ui/views/pricing/config-price/forward-booking-commission/forward-booking-commission-detail/index.vue";
import ForwardBookingCommissionDetailSectionAppliedTo from "@/app/ui/views/pricing/config-price/forward-booking-commission/forward-booking-commission-detail/forward-booking-commission-detail-section-applied-to.vue";
import ForwardBookingCommissionDetailSectionCommission from "@/app/ui/views/pricing/config-price/forward-booking-commission/forward-booking-commission-detail/forward-booking-commission-detail-section-commission.vue";
import ForwardBookingCommissionDetailSectionGeneralConfig from "@/app/ui/views/pricing/config-price/forward-booking-commission/forward-booking-commission-detail/forward-booking-commission-detail-section-general-config.vue";
import startCase from "lodash/startCase";

const mockRouter = {
  push: jest.fn()
};

describe("test forward booking commission detail", () => {
  const factory = () =>
    shallowMount(ForwardBookingCommissionDetail, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  test("should mounted forward booking commission detail", () => {
    const wrapper = factory();
    expect(wrapper.vm.detailData).toBeDefined();
    expect(wrapper.vm.isAbleToEdit).toBeDefined();
  });

  test("should mounted forward booking commission detail section applied to", () => {
    const wrapper = shallowMount(
      ForwardBookingCommissionDetailSectionAppliedTo
    );
    expect(wrapper.vm.detailData).toBeDefined();
    expect(wrapper.vm.commissionAppliedTo).toBeDefined();
    expect(wrapper.vm.availableShipmentPrefix).toBeDefined();
  });

  test("should mounted forward booking commission detail section general config", () => {
    const wrapper = shallowMount(
      ForwardBookingCommissionDetailSectionGeneralConfig
    );
    expect(wrapper.vm.detailData).toBeDefined();
  });

  test("should mounted forward booking commission detail section commission", () => {
    const wrapper = shallowMount(
      ForwardBookingCommissionDetailSectionCommission
    );
    expect(wrapper.vm.detailData).toBeDefined();
    expect(wrapper.vm.configForwardCommission).toBeDefined();
    expect(wrapper.vm.commission).toBeDefined();
    wrapper.vm.titleCase("mock");
    wrapper.vm.convertCommissionParameter("mock");
    expect(startCase("mock")).toBe("Mock");
  });

  test("should go back", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(`/tarif/configurable-price`);
  });

  test("should go to edit page", () => {
    const wrapper = factory();
    wrapper.vm.goEdit();
    expect(mockRouter.push).toHaveBeenCalledWith(`/tarif/configurable-price`);
  });
});
