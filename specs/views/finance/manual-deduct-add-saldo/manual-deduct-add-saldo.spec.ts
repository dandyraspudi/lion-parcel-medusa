/* eslint-disable @typescript-eslint/camelcase */
import { ManualDeductAddSaldoController } from "@/app/ui/controllers/ManualDeductAddSaldoController";
import ManualDeductAddSaldo from "@/app/ui/views/finance/manual-deduct-add-saldo/index.vue";
import { mount } from "@vue/test-utils";
import {
  setOpenModalDownload,
  setPeriodeEnd,
  setPeriodeStart,
} from "../../../mocks/controllers/manual-deduct-add-saldo-controller";
import router from "@/app/ui/router";
import { FINANCE_MANUAL_DEDUCT_ADD_SALDO } from "@/app/infrastructures/misc/RolePermission";

describe("Test Manual Deduct Add Saldo List", () => {
  const elem = document.createElement("div");
  if (document.body) {
    document.body.appendChild(elem);
  }
  const factory = () =>
    mount(ManualDeductAddSaldo, {
      attachTo: elem,
      global: {
        stubs: {
          "time-range-picker": true,
          "filter-list-manual-deduct-add": true,
        },
      },
    });
  it("should render ManualDeductAddSaldo", () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  it("should open modal download", async () => {
    ManualDeductAddSaldoController.manualDeductAddSaldoList.data[0].activityName =
      "credit";
    ManualDeductAddSaldoController.manualDeductAddSaldoList.data[0].status =
      "failed";
    const wrapper = factory();
    await wrapper.findAll("button")[0].trigger("click");
    expect(setOpenModalDownload).toHaveBeenCalled();
  });

  it("should close modal download", async () => {
    ManualDeductAddSaldoController.manualDeductAddSaldoList.data[0].status =
      "partially";
    ManualDeductAddSaldoController.isOpenModalDownload = true;
    const wrapper = factory();
    await wrapper.findAll("button")[3].trigger("click");
    expect(setOpenModalDownload).toHaveBeenCalled();
  });

  it("should go to create", async () => {
    router.push = jest.fn();
    FINANCE_MANUAL_DEDUCT_ADD_SALDO.CREATE = "allowed";
    const wrapper = factory();
    await wrapper.findAll("button")[1].trigger("click");
    expect(router.push).toHaveBeenCalled();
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

  it("should open advanced filter", () => {
    const wrapper = factory();
    wrapper
      .findComponent("filter-list-manual-deduct-add-stub")
      .vm.$emit("opened", true);
    expect(wrapper.vm.isAdvancedFilterOpened).toBeTruthy();
  });

  it("should router push on click row", () => {
    const wrapper = factory();
    wrapper.vm.onClickRow(
      ManualDeductAddSaldoController.manualDeductAddSaldoList.data[0]
    );
    expect(router.push).toHaveBeenCalled();
  });

  it("should convert icon", () => {
    const wrapper = factory();
    wrapper.vm.convertStatusIcon("success")
    expect(wrapper.vm.convertStatusIcon("success")).toBeTruthy()
  })

  it("should convert color succsess", () => {
    const wrapper = factory();
    wrapper.vm.convertColor("success");
    expect(wrapper.vm.convertColor("success")).toBe("text-green-lp-100")
  })

  it("should convert color failed", () => {
    const wrapper = factory();
    wrapper.vm.convertColor("failed");
    expect(wrapper.vm.convertColor("failed")).toBe("text-red-lp-750")
  })

  it("should convert color pending", () => {
    const wrapper = factory();
    wrapper.vm.convertColor("pending");
    expect(wrapper.vm.convertColor("pending")).toBe("text-yellow-lp-100")
  })
});

