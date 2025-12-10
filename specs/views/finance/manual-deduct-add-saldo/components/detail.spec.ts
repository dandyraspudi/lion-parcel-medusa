import DetailManualDeductSaldo from "@/app/ui/views/finance/manual-deduct-add-saldo/components/detail.vue";
import DataWrapper from "@/app/ui/components/data-wrapper/index.vue";
import { fetchDetailManualDeductAddSaldo } from "../../../../mocks/controllers/manual-deduct-add-saldo-controller";

import { mount } from "@vue/test-utils";
describe("Test Detail manual deduct saldo", () => {
  const factory = () =>
    mount(DetailManualDeductSaldo);

  it("should render Detail manual deduct saldo", () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  it("should go back", async () => {
    const wrapper = factory();
    await wrapper.find("img").trigger("click");
    expect(wrapper.vm.$router.push).toHaveBeenCalled();
  });

  it("should open url", async () => {
    window.open = jest.fn();
    const wrapper = factory();
    await wrapper.findAllComponents(DataWrapper)[6].trigger("click");
    expect(window.open).toHaveBeenCalled();
  });

  it("should get fromat currency ", async () => {
    const wrapper = factory();
    wrapper.vm.amountSaldo;
    expect(wrapper.vm.amountSaldo).toBe("RM0")
  });
})
