import { BaggingGroupingListEntities } from "@/domain/entities/BaggingGrouping";
import { Pagination } from "@/domain/entities/Pagination";

export const getBaggingGroupingList = jest.fn();
export const fetchBaggingGroupingList = jest.fn();
export const initBaggingGroupingList = jest.fn();
export const resetFilter = jest.fn();
export const setFirstPage = jest.fn();
export const setBaggingGroupingList = jest.fn();
export const setFirstRequest = jest.fn();
export const setError = jest.fn();
export const setErrorCause = jest.fn();
export const setFilter = jest.fn();
export const setLoading = jest.fn();
export const getCityList = jest.fn();

jest.mock("@/app/ui/controllers/BaggingGroupingController", () => ({
  BaggingGroupingController: {
    isLoading: false,
    isError: false,
    errorCause: "",
    firstRequest: false,
    baggingGroupingList: new BaggingGroupingListEntities({
      pagination: new Pagination(1, 20),
      data: []
    }),
    filter: {
      destinationId: "" as any,
      regionId: "" as any,
      status: ""
    },
    getBaggingGroupingList: () => getBaggingGroupingList(),
    fetchBaggingGroupingList: () => fetchBaggingGroupingList(),
    initBaggingGroupingList: () => initBaggingGroupingList(),
    resetFilter: () => resetFilter(),
    setFirstPage: () => setFirstPage(),
    setBaggingGroupingList: () => setBaggingGroupingList(),
    setFirstRequest: () => setFirstRequest(),
    setError: () => setError(),
    setErrorCause: () => setErrorCause(),
    setFilter: () => setFilter(),
    setLoading: () => setLoading(),
    getCityList: () => getCityList()
  }
}));
