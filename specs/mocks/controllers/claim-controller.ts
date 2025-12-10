import { ClaimEntities } from "@/domain/entities/Claim";
import { Pagination } from "@/domain/entities/Pagination";

export const GetDetailClaim = jest.fn()
export const createClaim = jest.fn()
export const getDataClaimList = jest.fn()
export const setClaimData = jest.fn()
export const setLoading = jest.fn()
export const setError = jest.fn()
export const fetchDataClaimList = jest.fn()
export const initDataClaimList = jest.fn()
export const loadDataClaimList = jest.fn()
export const setFirstPage = jest.fn()
export const setFirstRequest = jest.fn()
export const onSearchValue = jest.fn()
export const setSearch = jest.fn()
export const onClearSearch = jest.fn()
export const onSelectStatus = jest.fn()
export const setStatus = jest.fn()
export const onSelectCategory = jest.fn()
export const setCategory = jest.fn()

jest.mock("@/app/ui/controllers/ClaimController", () => ({
    ClaimController: {
        claimData: new ClaimEntities(new Pagination(1, 20), []),
        isLoading: false,
        isError: false,
        errorCause: "",
        searchValue: "",
        status: "",
        category: "",
        firstRequest: false,
        GetDetailClaim: () => GetDetailClaim(),
        createClaim: () => createClaim(),
        getDataClaimList: () => getDataClaimList(),
        setClaimData: () => setClaimData(),
        setLoading: () => setLoading(),
        setError: () => setError(),
        fetchDataClaimList: () => fetchDataClaimList(),
        initDataClaimList: () => initDataClaimList(),
        loadDataClaimList: () => loadDataClaimList(),
        setFirstPage: () => setFirstPage(),
        setFirstRequest: () => setFirstRequest(),
        onSearchValue: () => onSearchValue(),
        setSearch: () => setSearch(),
        onClearSearch: () => onClearSearch(),
        onSelectStatus: () => onSelectStatus(),
        setStatus: () => setStatus(),
        onSelectCategory: () => onSelectCategory(),
        setCategory: () => setCategory()
    }
}))