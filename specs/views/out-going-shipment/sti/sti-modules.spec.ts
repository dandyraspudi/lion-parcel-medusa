import { AccountController } from "@/app/ui/controllers/AccountController";
import { STIController } from "@/app/ui/controllers/STIController";
import StiModules from "@/app/ui/views/out-going-shipment/sti/component/modules/generate.vue";
import { StiManifestStt } from "@/domain/entities/STI";
import { mount } from "@vue/test-utils";
import { closeLoading } from "../../../mocks/controllers/main-app-controller";

jest.mock(
  "@/app/ui/views/out-going-shipment/sti/component/modules/manifest-pdf-v2",
  () => jest.fn()
);

describe("test sti modules generate", () => {
  const elem = document.createElement("div");
  if (document.body) {
    document.body.appendChild(elem);
  }
  const factory = () =>
    mount(StiModules, {
      attachTo: elem
    });

  it("should mount generate file", () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  it("should print", async () => {
    const wrapper = factory();
    STIController.stiManifestData.stt = [new StiManifestStt()];
    await wrapper.vm.print(1);
    expect(closeLoading).toHaveBeenCalled();
  });

  it("should printSummary", async () => {
    AccountController.accountData.account_type = "partner";
    const wrapper = factory();
    STIController.stiManifestData.stt = [new StiManifestStt()];
    await wrapper.vm.printSummary(1);
    expect(closeLoading).toHaveBeenCalled();
  });
});
