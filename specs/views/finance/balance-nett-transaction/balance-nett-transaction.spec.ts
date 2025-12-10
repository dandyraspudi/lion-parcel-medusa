import { mount } from "@vue/test-utils";
import BalanceNettTransaction from "@/app/ui/views/finance/balance-nett-transaction/index.vue";
import { BalanceTransactionControllers } from "@/app/ui/controllers/BalanceTransactionControllers";
import { ClientController } from "@/app/ui/controllers/ClientController";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import {
  fetchBalanceTransactionList,
  setFirstRequest,
  setFirstPage
} from "../../../mocks/controllers/balance-transaction-controller";
import {
  setLoading,
  _onGetListPartner
} from "../../../mocks/controllers/client-controller";
import { BalanceTransactionData } from "@/domain/entities/BalanceTransaction";

describe("test balance transaction", () => {
  const factory = () => mount(BalanceNettTransaction);

  test("should mounted list balance transaction", () => {
    const wrapper = factory();
    wrapper.vm.fetchBalanceTransactionList();
    expect(fetchBalanceTransactionList).toBeCalled();
  });

  test("should fetch balance transaction", () => {
    const wrapper = factory();
    wrapper.vm.fetchBalanceTransactionList;
    expect(fetchBalanceTransactionList).toBeCalled();
  });

  it("should get is loading", () => {
    BalanceTransactionControllers.isLoading = true;
    BalanceTransactionControllers.balanceTransactionData.data[0].pgTrxStatus =
      "failed";
    const wrapper = factory();
    wrapper.vm.isLoading;
    expect(wrapper.vm.isLoading).toBe(true);
  });

  it("should get error", () => {
    BalanceTransactionControllers.isError = true;
    const wrapper = factory();
    wrapper.vm.isError;
    expect(wrapper.vm.isError).toBe(true);
  });

  it("should get error cause", () => {
    BalanceTransactionControllers.errorCause = "error";
    const wrapper = factory();
    wrapper.vm.errorCause;
    expect(wrapper.vm.errorCause).toBe("error");
  });

  it("should get loading partner", () => {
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

  it("should get balance transaction list", () => {
    const data = [
      {
        pgTrxId: 0,
        pgTrxSttNo: "",
        pgTrxNo: "",
        pgTrxType: "",
        pgTrxActivity: "",
        pgTrxAmount: 0,
        pgTrxLastBalance: 0,
        pgTrxLastBalanceCod: 0,
        pgTrxActorId: 0,
        pgTrxActorType: "",
        pgTrxBeneficiaryName: "",
        pgTrxBeneficiaryAccount: "",
        pgTrxBeneficiaryBank: "",
        pgTrxSessionId: 0,
        pgTrxRefNo: "",
        pgTrxStatus: "",
        pgTrxVa: "",
        pgTrxCreatedAt: "",
        pgTrxNote: "",
        pgTrxVaPartnerName: ""
      }
    ];
    BalanceTransactionControllers.balanceTransactionData.data = data;
    const wrapper = factory();
    wrapper.vm.balanceTransactionList;
    expect(wrapper.vm.balanceTransactionList).toEqual(data);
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

  it("should fetch client partner", () => {
    ClientController.setLoading = jest.fn();
    const wrapper = mount(BalanceNettTransaction, {
      global: {
        stubs: {
          SelectSearch: true
        }
      }
    });
    wrapper.vm.setDay(new Date().getDay());
    wrapper.findComponent("select-search-stub").vm.$emit("filter");
    expect(ClientController.setLoading).toHaveBeenCalled();
    wrapper.unmount();
  });

  it("should getDownloadBalanceReportMutation", async () => {
    BalanceController.getDownloadBalanceReportMutation = jest.fn();
    const wrapper = mount(BalanceNettTransaction, {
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

  it("should get chip status success", () => {
    const wrapper = factory();
    const param = "success".toLowerCase();
    wrapper.vm.chipsStatusStyle(param);
    const color = wrapper.vm.chipsStatusStyle(param);
    expect(color).toBe("bg-green-lp-300 text-green-lp-200");
  });

  it("should get chip status failed", () => {
    const wrapper = factory();
    const param = "failed".toLowerCase();
    wrapper.vm.chipsStatusStyle(param);
    const color = wrapper.vm.chipsStatusStyle(param);
    expect(color).toBe("bg-red-300 text-red-lp-200");
  });

  it("should get chip status failed", () => {
    const wrapper = factory();
    const param = "approved".toLowerCase();
    wrapper.vm.chipsStatusStyle(param);
    const color = wrapper.vm.chipsStatusStyle(param);
    expect(color).toBe("bg-blue-lp-200 text-blue-lp-300");
  });

  it("should get chip status rejected", () => {
    const wrapper = factory();
    const param = "rejected".toLowerCase();
    wrapper.vm.chipsStatusStyle(param);
    const color = wrapper.vm.chipsStatusStyle(param);
    expect(color).toBe("bg-gray-lp-200 text-gray-lp-300");
  });

  it("should get chip status rejected", () => {
    const wrapper = factory();
    const param = "request".toLowerCase();
    wrapper.vm.chipsStatusStyle(param);
    const color = wrapper.vm.chipsStatusStyle(param);
    expect(color).toBe("bg-yellow-lp-200 text-yellow-lp-100");
  });

  it("should fetch client partner", () => {
    const wrapper = factory();
    wrapper.vm.fetchClientPartner("pos");
    expect(setLoading);
  });

  it("should get list client partner", () => {
    const wrapper = factory();
    wrapper.vm.getListClientPartner("pos");
    expect(_onGetListPartner).toBeCalled();
  });

  it("should get client partner data", () => {
    const expects = ClientController.clientPartnerData.map((item: any) => {
      return {
        ...item,
        name: `(${item.code}) ${item.name}`
      };
    });
    const wrapper = factory();
    wrapper.vm.clientPartnerData;
    expect(wrapper.vm.clientPartnerData).toEqual(expects);
  });

  it("should show pagination", () => {
    const pagination = (BalanceTransactionControllers.balanceTransactionData.pagination = {
      page: 1,
      limit: 10
    });
    const wrapper = factory();
    wrapper.vm.pagination;
    expect(wrapper.vm.pagination).toEqual(pagination);
  });

  it("should filter disable", () => {
    const wrapper = factory();
    wrapper.vm.filterDisable;
    expect(wrapper.vm.filterDisable).toBe(true);
  });

  it("should go filter", () => {
    const wrapper = factory();
    wrapper.vm.goFilter();
    expect(setFirstRequest).toBeCalled();
    expect(setFirstPage).toBeCalled();
    expect(fetchBalanceTransactionList).toBeCalled();
  });

  it("should first request", () => {
    const wrapper = factory();
    wrapper.vm.isFirstRequest;
    expect(wrapper.vm.isFirstRequest).toBe(true);
  });

  it("format price malaysia currency", () => {
    BalanceTransactionControllers.balanceTransactionData.data = [
      new BalanceTransactionData({
        pgTrxAmount: 1500
      })
    ];
    const wrapper = factory();
    expect(wrapper.vm.clientCurrency).toBe("IDR");
  });
});
