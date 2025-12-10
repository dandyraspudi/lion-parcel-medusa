import { Pagination } from "@/domain/entities/Pagination";
import {
  HistoryPoinData,
  HistorySaldoData,
  HistoryPoinEntities,
  HistorySaldoEntities,
} from "@/domain/entities/SaldoPoin";

export const setSearch = jest.fn();
export const resetFilter = jest.fn();
export const setPeriodeEnd = jest.fn();
export const setFirstRequest = jest.fn();
export const setPeriodeStart = jest.fn();
export const getHistoryPoinSaldoList = jest.fn();
export const initHistoryPoinSaldoList = jest.fn();
jest.mock("@/app/ui/controllers/SaldoPoinController", () => ({
  SaldoPoinController: {
    historyPoinData: new HistoryPoinEntities({
      pagination: new Pagination(1, 30),
      data: [
        {
          id: "1",
          invoiceNumber: "1",
          activity: "mock",
          amount: 1,
          transactionDate: "mock",
          note: "mock",
          expiredDate: "mock",
        },
        new HistoryPoinData(),
      ],
    }),
    historySaldoData: new HistorySaldoEntities({
      pagination: new Pagination(1, 30),
      data: [
        {
          id: "1",
          shipmentId: "1",
          saldoType: "mock",
          activity: "mock",
          amount: -1,
          transactionDate: "mock",
          note: "mock",
          accountBank: "mock",
          accountName: "mock",
          accountNumber: "mock",
          refNumber: "123",
          status: "approved",
        },
        {
          id: "1",
          shipmentId: "",
          saldoType: "",
          activity: "",
          amount: 1,
          transactionDate: "",
          note: "",
          accountBank: "",
          accountName: "",
          accountNumber: "",
          refNumber: "",
          status: "waiting",
        },
        new HistorySaldoData(),
      ],
    }),
    setSearch: () => setSearch(),
    resetFilter: () => resetFilter(),
    setPeriodeEnd: () => setPeriodeEnd(),
    setPeriodeStart: () => setPeriodeStart(),
    setFirstRequest: () => setFirstRequest(),
    getHistoryPoinSaldoList: () => getHistoryPoinSaldoList(),
    initHistoryPoinSaldoList: () => initHistoryPoinSaldoList(),
  },
}));
