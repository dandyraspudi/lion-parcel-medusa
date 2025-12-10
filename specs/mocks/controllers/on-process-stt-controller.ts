export const initOnProcessSttList = jest.fn();
export const fetchOnProcessSttList = jest.fn();
export const setSearch = jest.fn();
export const resetPage = jest.fn();
export const setStatus = jest.fn();
export const setFilter = jest.fn();
export const resetFilter = jest.fn();

const OnProcessSttControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/OnProcessSttController"
);
jest.mock("@/app/ui/controllers/OnProcessSttController", () => ({
  OnProcessSttController: {
    ...OnProcessSttControllerOriginalState.OnProcessSttController,
    ...OnProcessSttControllerOriginalState.OnProcessSttController.store._state.data["on_process_stt"],
    initOnProcessSttList: () => initOnProcessSttList(),
    fetchOnProcessSttList: () => fetchOnProcessSttList(),
    setSearch: () => setSearch(),
    resetPage: () => resetPage(),
    setFilter: () => setFilter(),
    setStatus: () => setStatus(),
    resetFilter: () => resetFilter(),
    onProcessSttData: {
      data: []
    },
    isError: false,
    isLoading: false,
    isErrorCause: "",
    firstRequest: true
  }
}));
