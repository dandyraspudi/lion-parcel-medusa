import { CMSBannerController } from "@/app/ui/controllers/CMSBannerController";
import DetailCMSBanner from "@/app/ui/views/cms-banner/detail/index.vue";
import { mount } from "@vue/test-utils";

describe("Test DetailCMSBanner", () => {
  CMSBannerController.getBannerDetail = jest.fn().mockResolvedValue({});
  const factory = () => mount(DetailCMSBanner);
  it("should render DetailCMSBanner", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    wrapper.vm.goToEdit();
    expect(wrapper).toBeDefined();
    CMSBannerController.getBannerDetail = jest
      .fn()
      .mockRejectedValue({ type: "error" });
    factory();
  });
});
