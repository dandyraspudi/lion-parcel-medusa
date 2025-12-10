import { mount } from "@vue/test-utils";
import ReferralBelanja from "@/app/ui/views/dashboard/component/referral-belanja/index.vue";
import ReferralBelanjaActive from "@/app/ui/views/dashboard/component/referral-belanja/active.vue";
import ReferralBelanjaInactive from "@/app/ui/views/dashboard/component/referral-belanja/inactive.vue";

const mockRouter = {
  push: jest.fn()
};

describe("Test Active Referal Belanja Component", () => {
  const wrapper = mount(ReferralBelanjaActive);
  it("should render Referal Belanja component", () => {
    expect(wrapper).toBeDefined();
  });
  it("should handle auto autoCopyLink ", () => {
    wrapper.vm.autoCopyLink();
    expect(wrapper.vm.copyNotification).toBe(true);
    wrapper.vm.removeCopyNotification();
    expect(wrapper.vm.copyNotification).toBe(false);
  });
});

describe("Test Inactive Referal Belanja Component", () => {
  const wrapper = mount(ReferralBelanjaInactive);
  it("should render Referal Belanja component", () => {
    expect(wrapper).toBeDefined();
  });
});

describe("Test Referal Belanja Component", () => {
  const wrapper = mount(ReferralBelanja);
  it("should render Referal Belanja component", () => {
    expect(wrapper).toBeDefined();
  });
  it("should handle close modal", () => {
    wrapper.vm.closeModal();
    expect(wrapper).toBeDefined();
  });
});
