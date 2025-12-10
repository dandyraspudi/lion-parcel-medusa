import ModalFormApproval from "@/app/ui/views/finance/topup-approval/components/modal-form-approval.vue";
import Dialog from "@/app/ui/components/dialog/index.vue";
import { mount } from "@vue/test-utils";
import {
  setShowTopupApprovalForm,
  setSuccessApprove,
  approveTopupApproval,
  setShowDetail,
} from "../../../../mocks/controllers/top-up-approval-controller";
import { TopupApprovalController } from "@/app/ui/controllers/TopupApprovalController";

describe("Test ModalFormApproval", () => {
  const factory = () =>
    mount(ModalFormApproval, {
      global: {
        stubs: {
          "lp-input": true,
        },
      },
    });

  it("should render ModalFormApproval", () => {
    TopupApprovalController.showTopupApprovalForm = true;
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  it("should update modal value", () => {
    const wrapper = factory();
    wrapper.findComponent(Dialog).vm.$emit("update:modelValue");
    wrapper.findComponent("lp-input-stub").vm.$emit("blur", "100");
    expect(setShowTopupApprovalForm).toHaveBeenCalled();
  });

  it("should submit confirmation modal", async () => {
    const wrapper = factory();
    await wrapper.findAll("button")[2].trigger("click");
    expect(approveTopupApproval).toHaveBeenCalled();
  });

  it("should submit success modal", async () => {
    const wrapper = factory();
    await wrapper.findAll("button")[3].trigger("click");
    expect(setSuccessApprove).toHaveBeenCalled();
  });

  it("should go to detail when submit close edit modal", async () => {
    const wrapper = factory();
    await wrapper.findAll("button")[5].trigger("click");
    expect(setShowDetail).toHaveBeenCalled();
  });
});
