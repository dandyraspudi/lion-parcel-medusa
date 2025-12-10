import { PartnerController } from "@/app/ui/controllers/PartnerController";
import FreezeUnfreezePopup from "@/app/ui/views/sales/partner-management/freeze-unfreeze-popup.vue";
import { mount } from "@vue/test-utils";

describe("Test Freeze Unfreeze Popup", () => {
  const props = {
    modelValue: true,
    name: "mock",
    id: 1,
    status: false,
    type: "",
  };
  const factory = () =>
    mount(FreezeUnfreezePopup, {
      props,
    });

  it("should render FreezeUnfreezePopup", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain("Konfirmasi Pembekuan");
  });

  it("should show confirmationModal", () => {
    props.status = true;
    const wrapper = factory();
    expect(wrapper.vm.confirmationModal).toBeTruthy();
  });

  it("should close reason modal", () => {
    const wrapper = factory();
    wrapper.vm.onCloseConfirmationModal();
    const emmitModelValue = wrapper.emitted()["update:modelValue"][0] as any;
    expect(wrapper.vm.confirmationModal).toBeFalsy();
    expect(wrapper.vm.reasonModal).toBeTruthy();
    expect(wrapper.vm.finishModal).toBeFalsy();
    expect(wrapper.vm.partnerFreezeReason).toBe("");
    expect(emmitModelValue[0]).toBeFalsy();
  });

  it("should close confirmation modal", async () => {
    props.status = false;
    const wrapper = factory();
    wrapper.vm.onSubmitReasonModal();
    await wrapper.vm.$nextTick();
    wrapper.vm.onCloseConfirmationModal();
    expect(wrapper.vm.reasonModal).toBeTruthy();
    expect(wrapper.vm.confirmationModal).toBeFalsy();
  });

  it("should show finish modal", async () => {
    PartnerController.freezeUnFreezePartner = jest.fn().mockResolvedValue(true);
    const wrapper = factory();
    await wrapper.vm.onSubmitConfirmationModal();
    expect(wrapper.vm.finishModal).toBeTruthy();
    expect(wrapper.vm.isError).toBeFalsy();
  });

  it("should close finish modal", async () => {
    props.status = true;
    const wrapper = factory();
    await wrapper.vm.onSubmitConfirmationModal();
    wrapper.vm.onCloseFinishModal();
    expect(wrapper.vm.finishModal).toBeFalsy();
    expect(wrapper.emitted().finish).toBeDefined();
  });

  it("should show error when typeModal 'unfreeze'", async () => {
    PartnerController.freezeUnFreezePartner = jest
      .fn()
      .mockResolvedValue(false);
    const wrapper = factory();
    await wrapper.vm.onSubmitConfirmationModal();
    expect(wrapper.vm.errorTitle).toBe("Pengaktifan Gagal !");
  });

  it("should show error when typeModal 'freeze'", async () => {
    props.status = false;
    PartnerController.freezeUnFreezePartner = jest
      .fn()
      .mockResolvedValue(false);
    const wrapper = factory();
    await wrapper.vm.onSubmitConfirmationModal();
    expect(wrapper.vm.errorTitle).toBe("Pembekuan Gagal !");
  });
});
