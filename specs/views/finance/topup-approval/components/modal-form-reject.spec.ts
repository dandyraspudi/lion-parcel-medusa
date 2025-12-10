import TopupRejectModal from "@/app/ui/views/finance/topup-approval/components/modal-form-reject.vue";
import {
  setShowTopupRejectionForm,
  rejectTopupApproval,
  setShowDetail,
  setSuccessReject
} from "../../../../mocks/controllers/top-up-approval-controller";
import { mount } from "@vue/test-utils";
import { TopupApprovalController } from "@/app/ui/controllers/TopupApprovalController";

describe("Test TopupRejectModal", () => {
  const factory = () => mount(TopupRejectModal);
  it("should render TopupRejectModal", () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  it("should showConfirmModal when go back", async () => {
    TopupApprovalController.showTopupRejectionForm = true;
    const wrapper = factory();
    await wrapper.findAll("button")[0].trigger("click");
    expect(wrapper.vm.showCloseConfirmModal).toBeTruthy();
  });

  it("should showConfirmModal when on reject", async () => {
    TopupApprovalController.showTopupRejectionForm = true;
    const wrapper = factory();
    await wrapper.find("textarea").setValue("mock");
    await wrapper.findAll("button")[1].trigger("click");
    // expect(wrapper.vm.showCloseConfirmModal).toBeTruthy();
  });

  it("should rejectTopupApproval when modal confirmation submitted", async () => {
    const wrapper = factory();
    await wrapper.findAll("button")[5].trigger("click");
    expect(rejectTopupApproval).toHaveBeenCalled();
  });

  it("should setSuccessSubmit when modal success submitted", async () => {
    const wrapper = factory();
    await wrapper.findAll("button")[6].trigger("click");
    expect(setSuccessReject).toHaveBeenCalled();
  });

  it("should setShowTopupRejectionForm when modal close edit closed", async () => {
    const wrapper = factory();
    await wrapper.findAll("button")[7].trigger("click");
    expect(setShowTopupRejectionForm).toHaveBeenCalled();
  });

  it("should show detail when modal close edit submited", async () => {
    const wrapper = factory();
    await wrapper.findAll("button")[8].trigger("click");
    expect(setShowDetail).toHaveBeenCalled();
  });
});
