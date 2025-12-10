import {
    ConsolidatorEntities
} from "@/domain/entities/Consolidator";
import { Pagination } from "@/domain/entities/Pagination";

export const getConsolidatorList = jest.fn()
export const initDataTable = jest.fn()
export const fetchDataTable = jest.fn()
export const searchAction = jest.fn()
export const setFirstPage = jest.fn()
export const clear = jest.fn()
export const setLoading = jest.fn()
export const setSearch = jest.fn()
export const setError = jest.fn()
export const setConsolidatorData = jest.fn()
export const setErrorCause = jest.fn()
export const setFirstRequest = jest.fn()
export const setFilterConsolidator = jest.fn()

jest.mock("@/app/ui/controllers/ConsolidatorController", () => ({
    ConsolidatorController: {
        getConsolidatorList: () => getConsolidatorList(),
        initDataTable: () => initDataTable(),
        fetchDataTable: () => fetchDataTable(),
        searchAction: () => searchAction(),
        setFirstPage: () => setFirstPage(),
        clear: () => clear(),
        setLoading: () => setLoading(),
        setSearch: () => setSearch(),
        setError: () => setError(),
        setConsolidatorData: () => setConsolidatorData(),
        setErrorCause: () => setErrorCause(),
        setFirstRequest: () => setFirstRequest(),
        setFilterConsolidator: () => setFilterConsolidator(),
        consolidatorData: new ConsolidatorEntities(new Pagination(1, 10), []),
        isLoading: false,
        isError: false,
        isErrorCause: "",
        search: "",
        filterConsolidator: {
            statusContract: "",
            statusPartner: "",
            originCity: {
                name: "",
                code: ""
            }
        },
        firstRequest: true
    }

}));