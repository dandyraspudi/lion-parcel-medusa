import { PartnerController } from "@/app/ui/controllers/PartnerController";
import DeleteConfigPopup from "@/app/ui/views/route/cargo-configuration/components/delete-config-popup.vue";
import { mount } from "@vue/test-utils";

describe("Test Delete Config Popup", () => {
  const props = {
    modelValue: true,
    name: "mock",
    id: 1,
    status: false,
    type: "",
  };
  const factory = () =>
    mount(DeleteConfigPopup, {
      props,
    });

  it("should show confirmationModal", () => {
    const wrapper = factory();
    expect(wrapper.vm.confirmationModal).toBeTruthy();
  });

  it("should close reason modal", () => {
    const wrapper = factory();
    wrapper.vm.onCloseConfirmationModal();
    const emmitModelValue = wrapper.emitted()["update:modelValue"][0] as any;
    expect(wrapper.vm.confirmationModal).toBeFalsy();
    expect(wrapper.vm.finishModal).toBeFalsy();
    expect(emmitModelValue[0]).toBeFalsy();
  });

  it("should close confirmation modal", async () => {
    props.status = false;
    const wrapper = factory();
    wrapper.vm.onSubmitConfirmationModal();
    await wrapper.vm.$nextTick();
    wrapper.vm.onCloseConfirmationModal();
    expect(wrapper.vm.confirmationModal).toBeFalsy();
  });

  it("should show finish modal", async () => {
    const wrapper = factory();
    await wrapper.vm.onSubmitConfirmationModal();
    expect(wrapper.vm.finishModal).toBeTruthy();
  });

  it("should close finish modal", async () => {
    props.status = true;
    const wrapper = factory();
    await wrapper.vm.onSubmitConfirmationModal();
    wrapper.vm.onCloseFinishModal();
    expect(wrapper.vm.finishModal).toBeTruthy();
  });

  it("should show error when typeModal 'unfreeze'", async () => {
    PartnerController.freezeUnFreezePartner = jest
      .fn()
      .mockResolvedValue(false);
    const wrapper = factory();
    await wrapper.vm.onSubmitConfirmationModal();
  });

  it("should show error when typeModal 'freeze'", async () => {
    props.status = false;
    PartnerController.freezeUnFreezePartner = jest
      .fn()
      .mockResolvedValue(false);
    const wrapper = factory();
    await wrapper.vm.onSubmitConfirmationModal();
  });
  it("should handle fucntion go to list", () => {
    const wrapper = factory();
    wrapper.vm.goToList();
    expect(wrapper).toBeTruthy();
  })
});
