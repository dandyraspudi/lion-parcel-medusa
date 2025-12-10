import { PosEntities } from "@/domain/entities/Pos";
import { Pagination } from "@/domain/entities/Pagination";

export const getPosList = jest.fn()
export const initPosList = jest.fn()
export const fetchPostList = jest.fn()
export const initPagination = jest.fn();
export const setPosList = jest.fn();
export const setSearch = jest.fn();
export const setLoading = jest.fn();
export const setError = jest.fn();
export const setErrorCause = jest.fn();
export const setFirstRequest = jest.fn();
export const setAdvancedFilter = jest.fn();
export const setDefaultPosList = jest.fn();

jest.mock("@/app/ui/controllers/PosController", () => ({
    PosController: {
        getPosList: () => getPosList(),
        initPosList: () => initPosList(),
        fetchPostList: () => fetchPostList(),
        initPagination: () => initPagination(),
        setPosList: () => setPosList(),
        setSearch: () => setSearch(),
        setLoading: () => setLoading(),
        setError: () => setError(),
        setErrorCause: () => setErrorCause(),
        setFirstRequest: () => setFirstRequest(),
        setAdvancedFilter: () => setAdvancedFilter(),
        setDefaultPosList: () => setDefaultPosList(),
        isLoading: false,
        isError: false,
        errorCause: "",
        posList: new PosEntities(new Pagination(0, 10), []),
        search: "",
        firstRequest: true,
        advancedFilter: {
            statusContract: "",
            statusPartner: "",
            originCity: {
              name: "",
              code: ""
            }
        }
    }
}));
