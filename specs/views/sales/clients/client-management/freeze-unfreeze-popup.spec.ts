import { shallowMount, VueWrapper } from "@vue/test-utils";
import FreezeUnfreezePopup from "@/app/ui/views/sales/clients/client-management/component/freeze-unfreeze-popup.vue";

describe("Test Client Management", () => {
  let wrapper: VueWrapper<any>;
  const factory = (modelValue: boolean, name: string, id: number, type: string, status: boolean) =>
    shallowMount(FreezeUnfreezePopup, {
      props: {
        modelValue: modelValue,
        name: name,
        id: id,
        type: type,
        status: status
      }
    });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render client induk successfully", async() => {
    wrapper = factory(true, "mock", 1, "Client Induk", true);
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.isFormValid).toBeDefined();
    expect(wrapper.vm.clientName).toBe("mock");
    expect(wrapper.vm.clientId).toBe(1);
    expect(wrapper.vm.clientType).toBe("induk");

    wrapper.vm.toggleSoftShow(true);
    expect(wrapper.vm.showingDialog).toBeTruthy();
    await wrapper.vm.togglePopup(true);
    expect(wrapper.emitted("update:modelValue")).toBeTruthy();

    wrapper.vm.onChangeStatus("active");
    expect(wrapper.vm.freezeReason).toBe("");

    wrapper.vm.confirmationChangeStatus();
    await wrapper.vm.submitChangeStatus();
    expect(wrapper.emitted().success).toBeTruthy();
  });
  it("should render client cabang successfully", async() => {
    wrapper = factory(true, "mock", 1, "Client Cabang", true);
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.isFormValid).toBeDefined();
    expect(wrapper.vm.clientName).toBe("mock");
    expect(wrapper.vm.clientId).toBe(1);
    expect(wrapper.vm.clientType).toBe("cabang");

    wrapper.vm.toggleSoftShow(true);
    expect(wrapper.vm.showingDialog).toBeTruthy();
    await wrapper.vm.togglePopup(true);
    expect(wrapper.emitted("update:modelValue")).toBeTruthy();

    wrapper.vm.onChangeStatus("active");
    expect(wrapper.vm.freezeReason).toBe("");

    wrapper.vm.confirmationChangeStatus();
    await wrapper.vm.submitChangeStatus();
    expect(wrapper.emitted().success).toBeTruthy();
  });
});
