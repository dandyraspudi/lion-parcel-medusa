import { TopUpVerificationController } from "@/app/ui/controllers/TopUpVerificationController";
import TopUpRejectPopUp from "@/app/ui/views/finance/topup-verification/topup-verification-verify/topup-reject-pop-up.vue";
import { mount } from "@vue/test-utils";

describe("Test TopUpRejectPopUp", () => {
  const factory = () =>
    mount(TopUpRejectPopUp, {
      props: {
        isShow: true,
      },
    });

  it("should render TopUpRejectPopUp", () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  it("should cancel confirmation", async () => {
    const wrapper = factory();
    await wrapper.findAll("button")[0].trigger("click");
    expect(wrapper.emitted().cancel).toBeDefined();
  });

  it("should submit confirmation", async () => {
    TopUpVerificationController.rejectTopUpVerification = jest
      .fn()
      .mockResolvedValue({ success: false });
    const wrapper = factory();
    await wrapper.find("textarea").setValue("mock");
    await wrapper.findAll("button")[1].trigger("click");
    const emitUpdate: any = wrapper.emitted()["update:isShow"][0];
    expect(emitUpdate[0]).toBeFalsy();
    await wrapper.findAll("button")[3].trigger("click");
  });

  it("should close save confirmation modal", async () => {
    const wrapper = factory();
    await wrapper.find("textarea").setValue("mock");
    await wrapper.findAll("button")[1].trigger("click");
    await wrapper.findAll("button")[2].trigger("click");
    expect(wrapper.vm.saveConfirmation).toBeFalsy();
  });

  it("should submit save confirmation modal", async () => {
    TopUpVerificationController.rejectTopUpVerification = jest
      .fn()
      .mockResolvedValue({ success: true });
    const wrapper = factory();
    await wrapper.find("textarea").setValue("mock");
    await wrapper.findAll("button")[1].trigger("click");
    await wrapper.findAll("button")[3].trigger("click");
    expect(wrapper.vm.messageFinish).toBe(
      "Permintaan top up berhasil ditolak."
    );
  });

  it("should submit save confirmation modal", async () => {
    TopUpVerificationController.rejectTopUpVerification = jest
      .fn()
      .mockResolvedValue({ message: "server" });
    const wrapper = factory();
    await wrapper.find("textarea").setValue("mock");
    await wrapper.findAll("button")[1].trigger("click");
    await wrapper.findAll("button")[3].trigger("click");
    expect(wrapper.vm.messageFinish).toBe(
      "Terjadi kesalahan pada system. Silahkan coba lagi nanti. "
    );
  });
});
