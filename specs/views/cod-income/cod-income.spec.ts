import { mount } from "@vue/test-utils";
import CodIncomeList from "@/app/ui/views/cod-income/index.vue";
import { CodIncomeController } from "@/app/ui/controllers/CodIncomeController";
import { getBalanceTransactionType } from "../../mocks/controllers/balance-transaction-controller";

const getBalance = jest.fn();
const setOpenModalWithdraw = jest.fn();
const setSearch = jest.fn();
const setStartDate = jest.fn();
const setEndDate = jest.fn();
const fetchCodIncomeList = jest.fn();
const setAdvanceFilterData = jest.fn();
const exportCodTransaction = jest.fn();
const onReset = jest.fn();
jest.mock("@/app/ui/controllers/CodIncomeController", () => ({
  CodIncomeController: {
    setSearch: () => setSearch(),
    setStartDate: () => setStartDate(),
    setEndDate: () => setEndDate(),
    fetchCodIncomeList: () => fetchCodIncomeList(),
    setAdvanceFilterData: () => setAdvanceFilterData(),
    exportCodTransaction: () => exportCodTransaction(),
    onReset: () => onReset(),
    setFirstPage: () => jest.fn(),
    isLoading: false,
    isOpenModalTopup: false,
    search: "",
    advanceFilterData: {
      type: { name: "", value: "" }
    },
    filter: {
      startDate: "",
      endDate: ""
    },
    codIncomeData: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: []
    }
  }
}));
jest.mock("@/app/ui/controllers/BalanceController", () => ({
  BalanceController: {
    getBalance: () => getBalance(),
    setOpenModalWithdraw: () => setOpenModalWithdraw(),
    balanceData: {
      walletId: 123,
      walletActorType: "MOCK",
      walletActorId: 123,
      walletBalance: 123,
      walletBalanceCod: 123,
      walletCreatedAt: "",
      walletUpdatedAt: ""
    },
    isOpenModalWithdraw: false
  }
}));

describe("COD Transaction list page", () => {
  test("If mounted / created, call fetch transaction list", () => {
    const wrapper = mount(CodIncomeList);
    expect(getBalanceTransactionType).toBeCalled();
    expect(wrapper.text()).toContain("Penghasilan COD");
  });
  test("Display Data Not Found COD Transaction List", () => {
    const wrapper = mount(CodIncomeList);
    expect(wrapper.text()).toContain(
      "Oops.. Belum ada data yang dapat ditampilkan"
    );
  });
  test("Display Data COD Transaction List", () => {
    CodIncomeController.codIncomeData.data = [
      {
        genesisTransactionId: "INT0BKD1632902861007/CODFEE",
        type: "cod_fee",
        activity: "debit",
        amountTransaction: 0,
        dateTransaction: "2021-09-29T15:07:41+07:00",
        transactionMadeBy: "",
        bankName: "mandiri",
        bankAccountNumber: "1111222233333",
        bankAccountName: "Mandiri Simulator A",
        genesisReferenceId: "CL13362BKD1632902861000",
        sttNumber: "19LP1632902859040",
        status: "success",
        note: "",
        sttElexysNumber: "19-21-063855",
        lastBalance: 1000
      }
    ];
    const wrapper = mount(CodIncomeList);
    expect(wrapper.text()).toContain("Genesis Transaksi ID");
    expect(wrapper.text()).toContain("Tipe");
    expect(wrapper.text()).toContain("Aktivitas");
    expect(wrapper.text()).toContain("Jumlah");
  });
  test("Filter COD Transaction List", () => {
    const wrapper = mount(CodIncomeList);
    // search
    wrapper.vm.onSearch("test");
    expect(setSearch).toBeCalled();
    expect(fetchCodIncomeList).toBeCalled();
    wrapper.vm.clearSearch();
    //date
    wrapper.vm.setDay(new Date());
    expect(setStartDate).toBeCalled();
    expect(setStartDate).toBeCalled();
    expect(fetchCodIncomeList).toBeCalled();
    wrapper.vm.cancelRangePick();
  });
  test("Able to open & close popup withdraw", () => {
    const wrapper = mount(CodIncomeList);
    wrapper.vm.openModalWithdraw();
    wrapper.vm.closeModalWithdraw();
    expect(wrapper).toBeTruthy();
  });
});
