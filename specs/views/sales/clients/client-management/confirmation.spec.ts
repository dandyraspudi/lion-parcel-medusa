import { shallowMount, VueWrapper } from "@vue/test-utils";
import Confirmation from "@/app/ui/views/sales/clients/client-management/component/confirmation.vue";

describe("Test Client Management", () => {
  let wrapper: VueWrapper<any>;
  const factory = (typeConfirm: number, clientName: string) =>
    shallowMount(Confirmation, {
      props: {
        typeConfirm: typeConfirm,
        clientName: clientName
      }
    });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render successfully", () => {
    wrapper = factory(0, "mock");
    expect(wrapper).toBeTruthy();
  });
  it("should submit approve renew rates successfully", async () => {
    wrapper = factory(0, "mock");
    await wrapper.vm.confirmationSubmit();
    expect(wrapper.vm.messageFinish).toContain(
      "Persetujuan pembaruan harga “mock” berhasil !"
    );
    expect(wrapper.emitted().success).toBeTruthy();
  });
  it("should submit reject renew rates successfully", async () => {
    wrapper = factory(1, "mock");
    await wrapper.vm.confirmationSubmit();
    expect(wrapper.vm.messageFinish).toContain(
      "Penolakan pembaruan harga Client “mock” berhasil !"
    );
    expect(wrapper.emitted().success).toBeTruthy();
  });
});
