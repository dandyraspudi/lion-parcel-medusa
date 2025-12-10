import {
  LastBalanceData,
  LastBalanceEntities,
} from "@/domain/entities/LastBalance";
import { Pagination } from "@/domain/entities/Pagination";

export const fetchLastBalanceList = jest.fn();
export const setSearch = jest.fn();
export const setFirstPage = jest.fn();
export const initLastBalanceList = jest.fn();

jest.mock("@/app/ui/controllers/LastBalanceController", () => ({
  LastBalanceController: {
    setSearch: () => setSearch(),
    setFirstPage: () => setFirstPage(),
    initLastBalanceList: () => initLastBalanceList(),
    fetchLastBalanceList: () => fetchLastBalanceList(),
    isLoading: false,
    isError: false,
    errorCause: "",
    search: "mock",
    firstRequest: true,
    lastBalanceList: new LastBalanceEntities(new Pagination(1, 20, 0), [
      {
        idClientPartner: 1,
        codeClientPartner: "mock",
        nameClientPartner: "mock",
        lastBalance: -1,
        lastTransaction: "mock",
      },
      new LastBalanceData(),
    ]),
  },
}));
