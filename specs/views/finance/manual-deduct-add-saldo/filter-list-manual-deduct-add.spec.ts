import FilterListManualDeductAdd from "@/app/ui/views/finance/manual-deduct-add-saldo/filter-list-manual-deduct-add.vue";
import Select from "@/app/ui/components/select/index.vue";
import { mount } from "@vue/test-utils";

describe("Test FilterListManualDeductAdd", () => {
  const triggerKeydown = async (element: any, keyName: string) => {
    await element.trigger("keydown", {
      key: keyName,
    });
  };
  const factory = () =>
    mount(FilterListManualDeductAdd, {
      global: {
        stubs: {
          RadioButton: true,
        },
      },
    });

  it("should render FilterListManualDeductAdd", () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  it("should change client partner type", () => {
    const wrapper = factory();
    wrapper
      .findComponent("radio-button-stub")
      .vm.$emit("update:model-value", "partner");
    expect(wrapper.vm.advanceFilter.clientPartnerType).toBe("partner");
  });

  it("should open and close select", async () => {
    const wrapper = factory();
    const select = wrapper.findComponent(Select);
    await select.find("input").trigger("focus");
    expect(wrapper.vm.isOpenTransactionType).toBeTruthy();
    await triggerKeydown(select.find("input"), "ArrowDown");
    await triggerKeydown(select.find("input"), "Enter");
    expect(wrapper.vm.isOpenTransactionType).toBeFalsy();
  });
});
