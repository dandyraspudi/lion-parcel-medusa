import { mount } from "@vue/test-utils";
import BalanceTransaction from "@/app/ui/views/finance/balance-transaction/index.vue";
import { BalanceTransactionControllers } from "@/app/ui/controllers/BalanceTransactionControllers";
import { ClientController } from "@/app/ui/controllers/ClientController";

import { fetchBalanceTransactionList } from "../../../mocks/controllers/balance-transaction-controller";
import { BalanceController } from "@/app/ui/controllers/BalanceController";

describe("test balance transaction", () => {
  const factory = () => mount(BalanceTransaction);

  test("should mounted list balance transaction", () => {
    const wrapper = factory();
    wrapper.vm.fetchBalanceTransactionList();
    expect(fetchBalanceTransactionList).toBeCalled();
  });

  it("should get isLoading", () => {
    BalanceTransactionControllers.isLoading = true;
    BalanceTransactionControllers.balanceTransactionData.data[0].pgTrxStatus =
      "failed";
    const wrapper = factory();

    expect(wrapper.vm.isLoading).toBe(true);
  });

  it("should get errorCause", () => {
    BalanceTransactionControllers.errorCause = "error";
    const wrapper = factory();

    expect(wrapper.vm.errorCause).toBe("error");
  });

  it("should get isLoading partner", () => {
    ClientController.isLoading = true;
    BalanceTransactionControllers.balanceTransactionData.data[0].pgTrxStatus =
      "rejected";
    const wrapper = factory();

    expect(wrapper.vm.isLoadingClientPartner).toBe(true);
  });

  it("should select tipe transaksi", () => {
    BalanceTransactionControllers.balanceTransactionData.data[0].pgTrxStatus =
      "success";
    const wrapper = factory();
    const param = {
      id: 0,
      value: "saldo"
    };
    wrapper.vm.onSelect(param);
    expect(wrapper.vm.transactionType).toEqual(param);
    expect(wrapper.vm.form.type).toEqual(param.value);
  });

  it("should select tipe partner", () => {
    BalanceTransactionControllers.balanceTransactionData.data[0].pgTrxStatus =
      "approved";
    const wrapper = factory();
    const param = {
      id: 0,
      type: "pos"
    };
    wrapper.vm.onChangeClient(param);
    expect(wrapper.vm.clientPartner).toEqual(param);
    expect(wrapper.vm.form.actorId).toEqual(param.id);
    expect(wrapper.vm.form.actorType).toEqual(param.type);
  });

  it("should set periode", () => {
    BalanceTransactionControllers.balanceTransactionData.data[0].pgTrxStatus =
      "request";
    const wrapper = factory();
    const param = [
      "Tue Apr 12 2022 08:31:34 GMT+0700 (Western Indonesia Time)",
      "Thu May 12 2022 08:31:34 GMT+0700 (Western Indonesia Time"
    ];
    wrapper.vm.setPeriode(param);
    expect(wrapper.vm.minDate).toBeNull();
    expect(wrapper.vm.maxDate).toBeNull();
    expect(wrapper.vm.form.startDate).toEqual("2022-04-12");
    expect(wrapper.vm.form.endDate).toEqual("2022-05-12");
  });

  it("should set filter", () => {
    const wrapper = factory();
    wrapper.vm.goFilter();
    expect(fetchBalanceTransactionList).toBeCalled();
  });

  it("should fetchClientPartner", () => {
    ClientController.setLoading = jest.fn();
    const wrapper = mount(BalanceTransaction, {
      global: {
        stubs: {
          SelectSearch: true
        }
      }
    });
    wrapper.vm.setDay(new Date().getDay());
    wrapper.vm.setDay();
    wrapper.findComponent("select-search-stub").vm.$emit("filter");
    expect(ClientController.setLoading).toHaveBeenCalled();
    wrapper.unmount();
  });

  it("should getDownloadBalanceReportMutation", async () => {
    BalanceController.getDownloadBalanceReportMutation = jest.fn();
    const wrapper = mount(BalanceTransaction, {
      global: {
        stubs: {
          "lp-button": true
        }
      }
    });
    await wrapper.findAll("lp-button-stub")[1].trigger("click");
    expect(
      BalanceController.getDownloadBalanceReportMutation
    ).toHaveBeenCalled();
  });
});
