import { shallowMount } from "@vue/test-utils";
import AdjustmentPenaltyDetail from "@/app/ui/views/pricing/config-price/adjustment-penalty/detail.vue";

const mockRouter = {
  push: jest.fn()
};

describe("test adjustment penalty detail", () => {
  const factory = () =>
    shallowMount(AdjustmentPenaltyDetail, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  test("should mounted adjustment penalty detail", () => {
    const wrapper = factory();
    wrapper.vm.getDetailAdjustment();
    expect(wrapper.vm.detailData).toBeDefined();
    expect(wrapper.vm.id).toBeDefined();
    expect(wrapper.vm.configurableId).toBeDefined();
    expect(wrapper.vm.convertCreatedAt).toBeDefined();
    expect(wrapper.vm.convertUpdatedAt).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
  });

  test("should go back", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(`/tarif/configurable-price`);
  });

  test("should go to edit page", () => {
    const wrapper = factory();
    wrapper.vm.goToEdit();
    expect(mockRouter.push).toHaveBeenCalledWith(`/tarif/configurable-price`);
  });
});
