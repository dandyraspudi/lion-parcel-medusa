import GenerateSTT from "@/app/ui/views/shipment/rates-check/component/add.vue";
import LPInput from "@/app/ui/components/lp-input/index.vue";
import { shallowMount } from "@vue/test-utils";

describe("Test Add Check Tariff", () => {
  const factory = () => shallowMount(GenerateSTT);

  it("should render GenerateSTT component", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain("Generate Manual STT");
  });

  it("should open type select", () => {
    const wrapper = factory();
    wrapper.vm.onOpenTypeSelect();

    expect(wrapper.vm.typeSelect).toBeTruthy();
  });

  it("should close type select", () => {
    const wrapper = factory();
    wrapper.vm.onCloseTypeSelect();

    expect(wrapper.vm.typeSelect).toBeFalsy();
  });

  it("should select type then close type select", () => {
    const wrapper = factory();
    wrapper.vm.onSelectType("Partner", "partner");
    expect(wrapper.vm.typeName).toBe("partner");
    expect(wrapper.vm.typeSelect).toBeFalsy();
  });

  it("should set stt amount", async () => {
    const wrapper = factory();
    wrapper.findComponent(LPInput).setValue("1");
    wrapper.vm.onSelectType("Partner", "partner");

    expect(wrapper.vm.amountSTT).toBe("1");
  });
});
