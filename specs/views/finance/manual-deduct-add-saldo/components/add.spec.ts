import AddDeductSaldo from "@/app/ui/views/finance/manual-deduct-add-saldo/components/add.vue";
import Select from "@/app/ui/components/select/index.vue";
import { mount } from "@vue/test-utils";
import {
  setOpenModal,
  createDeductSaldo
} from "../../../../mocks/controllers/manual-deduct-add-saldo-controller";
import { ManualDeductAddSaldoController } from "@/app/ui/controllers/ManualDeductAddSaldoController";

describe("Test Add deduct saldo", () => {
  const triggerKeydown = async (element: any, keyName: string) => {
    await element.trigger("keydown", {
      key: keyName,
    });
  };
  const factory = () => mount(AddDeductSaldo, {
    global: {
      stubs: {
        SelectSearch: true,
        "lp-input": true,
      }
    }
  });

  it("should render Add deduct saldo", () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  it("should go back", async () => {
    const wrapper = factory();
    await wrapper.find("img").trigger("click");
    await AddDeductSaldo.beforeRouteLeave.call(wrapper.vm, {}, {}, jest.fn());
    expect(wrapper.vm.$router.push).toHaveBeenCalled();
  });

  it("should validate count", () => {
    const wrapper = factory();
    wrapper.findAllComponents("lp-input-stub")[1].vm.$emit("change", "0")
    wrapper.findAllComponents("lp-input-stub")[1].vm.$emit("change", "1.000")
  });

  it("should open and close account type select", async () => {
    const wrapper = factory();
    const select = wrapper.findComponent(Select);
    await select.find("input").trigger("focus");
    await triggerKeydown(select.find("input"), "ArrowDown");
    await triggerKeydown(select.find("input"), "Enter");

    const selectAccount = wrapper.findAllComponents(Select)[1];
    await selectAccount.find("input").trigger("focus");
    expect(wrapper.vm.isOpenAccountType).toBeTruthy();
    await triggerKeydown(selectAccount.find("input"), "ArrowDown");
    await triggerKeydown(selectAccount.find("input"), "Enter");
    expect(wrapper.vm.isOpenAccountType).toBeFalsy();
  });

  it("should open and close transaction type select", async () => {
    const wrapper = factory();
    const select = wrapper.findComponent(Select);
    await select.find("input").trigger("focus");
    expect(wrapper.vm.isOpenTransactionType).toBeTruthy();
    await triggerKeydown(select.find("input"), "ArrowDown");
    await triggerKeydown(select.find("input"), "ArrowDown");
    await triggerKeydown(select.find("input"), "ArrowDown");
    await triggerKeydown(select.find("input"), "Enter");
    expect(wrapper.vm.isOpenTransactionType).toBeFalsy();
  });

  it("should change partner data", () => {
    const wrapper = factory();
    wrapper.findComponent("select-search-stub").vm.$emit("change",{code: "mock"})
    expect(wrapper.vm.form.partnerCode).toBe("mock")
  });

  it("should cancel save modal", async () => {
    const wrapper = factory();
    await wrapper.findAll("button")[1].trigger("click");
    expect(setOpenModal).toHaveBeenCalled();
  });
  
  it("should submit save modal", async () => {
    ManualDeductAddSaldoController.openModal = true;
    const wrapper = factory();
    await wrapper.findAll("button")[2].trigger("click");
    expect(setOpenModal).toHaveBeenCalled();
    expect(createDeductSaldo).toHaveBeenCalled(); 
  });

  it("should submit success modal", async () => {
    ManualDeductAddSaldoController.openSuccess = true;
    const wrapper = factory();
    await AddDeductSaldo.beforeRouteLeave.call(wrapper.vm, {}, {}, jest.fn());
    await wrapper.findAll("button")[3].trigger("click");
    expect(wrapper.vm.$router.push).toHaveBeenCalled();
  });
  
  it("should cancel close modal", async () => {
    const wrapper = factory();
    await AddDeductSaldo.beforeRouteLeave.call(wrapper.vm, {}, {}, jest.fn());
    await wrapper.findAll("button")[4].trigger("click");
    expect(wrapper.vm.answer).toBeFalsy();
  });

  it("should cancel close modal", async () => {
    ManualDeductAddSaldoController.openSuccess = false;
    const wrapper = factory();
    await wrapper.findAll("button")[5].trigger("click");
    expect(wrapper.vm.answer).toBeTruthy();
    await AddDeductSaldo.beforeRouteLeave.call(wrapper.vm, {}, {}, jest.fn());
  });

  it("should get prefix currency", async () => {
    const wrapper = factory();
    wrapper.vm.prefixCurrency
    expect(wrapper.vm.prefixCurrency).toBe("IDR")
  });
});
