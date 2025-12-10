import ModalWithdraw from "@/app/ui/views/finance/manual-deduct-add-saldo/components/modal-download.vue";
import Select from "@/app/ui/components/select/index.vue";
import { mount } from "@vue/test-utils";
import {
  setOpenModalSuccess,
  setOpenModalDownload,
  getDeductReports,
  setPeriodeEnd,
  setPeriodeStart,
} from "../../../../mocks/controllers/manual-deduct-add-saldo-controller";

describe("Test Modal download", () => {
  const triggerKeydown = async (element: any, keyName: string) => {
    await element.trigger("keydown", {
      key: keyName,
    });
  };
  const factory = () =>
    mount(ModalWithdraw, {
      global: {
        stubs: {
          "time-range-picker": true,
        },
      },
    });

  it("should render modal download", () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  it("should open and close transaction type select", async () => {
    const wrapper = factory();
    const select = wrapper.findComponent(Select);
    await select.find("input").trigger("focus");
    expect(wrapper.vm.transactionTypeSelect).toBeTruthy();
    await triggerKeydown(select.find("input"), "ArrowDown");
    await triggerKeydown(select.find("input"), "Enter");
    expect(wrapper.vm.transactionTypeSelect).toBeFalsy();
  });

  it("should open and close type select", async () => {
    const wrapper = factory();
    const select = wrapper.findAllComponents(Select)[1];
    await select.find("input").trigger("focus");
    expect(wrapper.vm.typeSelect).toBeTruthy();
    await triggerKeydown(select.find("input"), "ArrowDown");
    await triggerKeydown(select.find("input"), "Enter");
    expect(wrapper.vm.typeSelect).toBeFalsy();
  });

  it("should set date range on select range picker", () => {
    const wrapper = factory();
    const startDate = new Date();
    const endDate = new Date(new Date().setDate(new Date().getDate() + 2));
    wrapper
      .findComponent("time-range-picker-stub")
      .vm.$emit("select", [startDate, endDate]);
    expect(setPeriodeStart).toHaveBeenCalled();
    expect(setPeriodeEnd).toHaveBeenCalled();
  });

  it("should set day on dayclick range picker", () => {
    const wrapper = factory();
    wrapper
      .findComponent("time-range-picker-stub")
      .vm.$emit("dayClick", { id: 1 });
    expect(setPeriodeStart).toHaveBeenCalled();
    expect(setPeriodeEnd).toHaveBeenCalled();
    wrapper
      .findComponent("time-range-picker-stub")
      .vm.$emit("dayClick", { id: 1 });
  });

  it("should cancel range pick on cancelRangePick range picker", () => {
    const wrapper = factory();
    wrapper
      .findComponent("time-range-picker-stub")
      .vm.$emit("dayClick", { id: 1 });
    wrapper
      .findComponent("time-range-picker-stub")
      .vm.$emit("dayClick", { id: 1 });
    wrapper.findComponent("time-range-picker-stub").vm.$emit("cancelRangePick");
    expect(setPeriodeStart).toHaveBeenCalled();
    expect(setPeriodeEnd).toHaveBeenCalled();
  });

  it("should download report", () => {
    const wrapper = factory();
    wrapper.vm.onDownloadReport();
    expect(getDeductReports).toHaveBeenCalled();
  });

  it("should close modal success", async () => {
    const wrapper = factory();
    await wrapper.findAll("button")[2].trigger("click");
    expect(setOpenModalSuccess).toHaveBeenCalled();
    expect(setOpenModalDownload).toHaveBeenCalled();
  });
});
