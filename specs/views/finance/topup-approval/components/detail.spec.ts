import Detail from "@/app/ui/views/finance/topup-approval/components/detail.vue";
import {
  setShowDetail,
  setShowTopupRejectionForm,
  setShowTopupApprovalForm,
} from "../../../../mocks/controllers/top-up-approval-controller";
import { mount } from "@vue/test-utils";
import { TopupApprovalController } from "@/app/ui/controllers/TopupApprovalController";

describe("Test Detail Topup approval", () => {
  const factory = () =>
    mount(Detail, {
      global: {
        stubs: {
          "lp-button": true,
        },
      },
    });
  it("should render detail", () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  it("should close modal", async () => {
    TopupApprovalController.detailData.tumStatus = "pending";
    const wrapper = factory();
    await wrapper.find("img").trigger("click");
    expect(setShowDetail).toHaveBeenCalled();
  });

  it("should setShowTopupApprovalForm and setShowDetail", async () => {
    TopupApprovalController.detailData.tumStatus = "verified";
    const wrapper = factory();
    await wrapper.findAll("lp-button-stub")[1].trigger("click");
    expect(setShowTopupApprovalForm).toHaveBeenCalled();
    expect(setShowDetail).toHaveBeenCalled();
  });

  it("should setShowTopupRejectionForm and setShowDetail", async () => {
    TopupApprovalController.detailData.tumStatus = "verification rejected";
    const wrapper = factory();
    await wrapper.findAll("lp-button-stub")[0].trigger("click");
    expect(setShowTopupRejectionForm).toHaveBeenCalled();
    expect(setShowDetail).toHaveBeenCalled();

    TopupApprovalController.detailData.tumStatus = "approved";
    factory();
    await wrapper.findAll(".cursor-pointer")[1].trigger("click");
  });

  it("should show error", () => {
    TopupApprovalController.isErrorDetail = true;
    const wrapper = factory();
    expect(wrapper.vm.isError).toBeTruthy();
  });
});
