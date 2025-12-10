import { mount } from "@vue/test-utils";
import PartnerManagementDetail from "@/app/ui/views/sales/partner-management/detail/index.vue";

import { getPartnerDetail } from "../../../mocks/controllers/partner-controller";

const mockRouter = {
  push: jest.fn()
};

describe("test partner management detail", () => {
  const factory = () =>
    mount(PartnerManagementDetail, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  test("it should mounted", () => {
    const wrapper = factory();
    expect(getPartnerDetail).toBeCalled();
    expect(wrapper.vm.detailData).toBeDefined();
    expect(wrapper.vm.isPosParent).toBeDefined();
    expect(wrapper.vm.getTitle).toBeDefined();
    expect(wrapper.vm.id).toBeDefined();
  });

  test("should go back", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(`/partner/pos`);
  });

  test("should download QR Code", () => {
    const wrapper = factory();
    wrapper.vm.downloadQRCode();
  });

  test("should handle freeze unfreeze", () => {
    const wrapper = factory();
    wrapper.vm.handleFreezeUnFreeze();
    expect(wrapper.vm.freezeUnFreezeModal).toBe(true);
  });

  test("should go to edit", () => {
    const wrapper = factory();
    wrapper.vm.goToEdit();
    expect(mockRouter.push).toHaveBeenCalledWith(`/partner/pos`);
  });
});
