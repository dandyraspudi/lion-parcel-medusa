import { mount } from "@vue/test-utils";
import Download from "@/app/ui/views/shipment/rates-check/component/download.vue";

describe("Test Check Tariff Download", () => {
  const factory = () => mount(Download);

  it("should render download", () => {
    const wrapper = factory();

    expect(wrapper.text()).toContain(
      "Sebelum mendownload daftar manual STT, pastikan kembali daftar"
    );
  });

  it("should open status select", async () => {
    const wrapper = factory();
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.selectClientOrPartner).toBeTruthy();
  });

  it("should close status select", () => {
    const wrapper = factory();
    wrapper.vm.onCloseStatusSelect();

    expect(wrapper.vm.selectClientOrPartner).toBeFalsy();
  });

  it("should select status", () => {
    const wrapper = factory();

    wrapper.vm.onSelectStatus("Blibli");

    expect(wrapper.vm.nameClientOrPartner).toBe("Blibli");
    expect(wrapper.vm.selectClientOrPartner).toBeFalsy();
  });

  it("should open status renewal select", () => {
    const wrapper = factory();

    wrapper.vm.onOpenStatusSelectRenewal();

    expect(wrapper.vm.statusSelectRenewal).toBeTruthy();
  });

  it("should close status renewal select", () => {
    const wrapper = factory();

    wrapper.vm.onCloseStatusSelectRenewal();

    expect(wrapper.vm.statusSelectRenewal).toBeFalsy();
  });

  it("should select renewal status", () => {
    const wrapper = factory();

    wrapper.vm.onSelectStatusRenewal("Blibli");

    expect(wrapper.vm.statusNameRenewal).toBe("Blibli");
    expect(wrapper.vm.statusSelectRenewal).toBeFalsy();
  });

  it("should submit download", () => {
    const wrapper = factory();

    wrapper.vm.handlerClose();

    expect(wrapper.vm.isEditTerminated).toBeFalsy();
    expect(wrapper.vm.answer).toBeTruthy();
  });

  it("should cancel download", () => {
    const wrapper = factory();

    wrapper.vm.handlerCancelClose();

    expect(wrapper.vm.answer).toBeFalsy();
    expect(wrapper.vm.isEditTerminated).toBeFalsy();
  });

  it("should close page", () => {
    const wrapper = factory();

    wrapper.vm.onOpenClosePage({ path: "/" });

    expect(wrapper.vm.isEditTerminated).toBeTruthy();
    expect(wrapper.vm.newPath).toBe("/");
  });
});
