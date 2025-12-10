import { HubList } from "@/domain/entities/Hub";

const HubControllerOriginalState = jest.requireActual(
    "@/app/ui/controllers/HubController"
);
export const initDataTable = jest.fn()
export const fetchDataTable = jest.fn()
export const searchAction = jest.fn()
export const clear = jest.fn()
export const setFilterHub = jest.fn()

jest.mock("@/app/ui/controllers/HubController", () => ({
    HubController: {
        ...HubControllerOriginalState.HubController,
        ...HubControllerOriginalState.HubController.store._state.data["hub"],
        hubList: new HubList(),
        initDataTable: () => initDataTable(),
        fetchDataTable: () => fetchDataTable(),
        searchAction: () => searchAction(),
        clear: () => clear(),
        setFilterHub: () => setFilterHub(),
    }
}))