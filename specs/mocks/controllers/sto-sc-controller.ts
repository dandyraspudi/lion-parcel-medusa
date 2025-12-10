import { ListSTOSC, RequestListStoSC } from "@/domain/entities/StoSC";

const StoSCControllerOriginalState = jest.requireActual(
    "@/app/ui/controllers/StoSCController"
);
export const setFilterSTOSCList = jest.fn();
export const fetchSTOSCList = jest.fn();
export const setFirstPage = jest.fn();
export const setSearch = jest.fn();
export const getDetailSTOSC = jest.fn();


jest.mock("@/app/ui/controllers/StoSCController", () => ({
    StoSCController: {
        ...StoSCControllerOriginalState.StoSCController,
        ...StoSCControllerOriginalState.StoSCController.store._state.data["sto_sc"],
        setFilterSTOSCList: () => setFilterSTOSCList(),
        fetchSTOSCList: () => fetchSTOSCList(),
        setFirstPage: () => setFirstPage(),
        setSearch: () => setSearch(),
        getDetailSTOSC: () => getDetailSTOSC(),
        errCause : "",
        stoSCList: new ListSTOSC({pagination: {limit: 20, page: 1}}),
        filterSTOSC: new RequestListStoSC({ startDate: '2021-10-10', endDate: '2021-10-10', stoScNo: 'dsadsadsa' })
    },
}));
