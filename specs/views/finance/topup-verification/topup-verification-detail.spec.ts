import TopUpVerificationDetailPage from "@/app/ui/views/finance/topup-verification/topup-verification-detail/index.vue";
import TopUpVerificationDetailFooter from "@/app/ui/views/finance/topup-verification/topup-verification-detail/topup-verification-detail-footer.vue";
import { mount } from "@vue/test-utils";
import { downloadFile } from "@/app/infrastructures/misc/Utils";
import { TopUpVerificationController } from "@/app/ui/controllers/TopUpVerificationController";
import { AccountController } from "@/app/ui/controllers/AccountController";

jest.mock("@/app/infrastructures/misc/Utils");

describe("Test detail verification page", () => {
  const factory = () => mount(TopUpVerificationDetailPage);
  const setDataStatus = (status: string[]) => {
    for (let i = 0; i < status.length; i++) {
      TopUpVerificationController.topUpVerificationDetail.status = status[i];
      factory();
    }
  };
  it("should render detail verification page", () => {
    const wrapper = factory();
    setDataStatus([
      "pending",
      "approved",
      "rejected",
      "verified",
      "verification_rejected",
    ]);
    expect(wrapper).toBeDefined();
    expect(wrapper.text()).toContain("Detail Rekening Pengirim");
  });

  it("should download", async () => {
    const wrapper = factory();
    wrapper.vm.formatDate();
    await wrapper.find(".cursor-pointer").trigger("click");
    expect(downloadFile).toHaveBeenCalled();
  });

  it("should show error message", async () => {
    TopUpVerificationController.isError = true;
    const wrapper = factory();
    expect(wrapper.text()).toContain("Oops, System Error");
  });

  it("should get chip status style", () => {
    const wrapper = factory();
    wrapper.vm.chipsStatusStyle;
    expect(wrapper.vm.chipsStatusStyle).toEqual({"color": "red-lp-600", "textColor": "red-lp-500"});
  })
});

describe("Test topup verification detail footer", () => {
  AccountController.accountData.role_type = "admin_finance_verify";
  const wrapper = mount(TopUpVerificationDetailFooter);

  it("should render TopUpVerificationDetailFooter", () => {
    expect(wrapper).toBeDefined();
    expect(wrapper.vm.permissionCheck).toBeTruthy();
  });
});
