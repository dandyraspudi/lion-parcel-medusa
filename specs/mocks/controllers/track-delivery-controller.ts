import { TrackDeliveryEntities } from "@/domain/entities/TrackDelivery";
import { Pagination } from "@/domain/entities/Pagination";

export const getDataTrackList = jest.fn()
export const initDataTrackingList = jest.fn()
export const setFirstRequest = jest.fn()
export const setFirstPage = jest.fn()
export const fetchTryDataPackages = jest.fn()
export const fetchDataTrackList = jest.fn()
export const setTrackDeliveryOutPackages = jest.fn()
export const setError = jest.fn()
export const setErrorCause = jest.fn()
export const setLoading = jest.fn()
export const setAdvanceFilterData = jest.fn()
export const setDefaultFilter = jest.fn()
export const setDefaultAdvanceFilter = jest.fn()
export const setStatusCategory = jest.fn()
export const setIsFromMe = jest.fn()
export const setPath = jest.fn()
export const setConsignePhone = jest.fn()
export const onSearchValue = jest.fn()
export const setSearch = jest.fn()
export const setStartDate = jest.fn()
export const setEndDate = jest.fn()

jest.mock("@/app/ui/controllers/TrackDeliveryController", () => ({
    TrackDeliveryController: {
        trackDeliveryPackages: new TrackDeliveryEntities(new Pagination(1, 10), []),
        isLoading: false,
        isError: false,
        errorCause: "",
        statusCategory: "",
        isFromMe: false,
        search: "",
        advanceFilterData: {
            product: [],
            status: [],
            codType: "",
            statusPerformance: ""
        },
        dateRange: {
            startDate: new Date(new Date(new Date().setDate(new Date().getDate() - 6))),
            endDate: new Date(new Date(new Date().setDate(new Date().getDate())))
        },
        firstRequest: false,
        path: "",
        consigneePhone: "",
        getDataTrackList: () => getDataTrackList(),
        initDataTrackingList: () => initDataTrackingList(),
        setFirstRequest: () => setFirstRequest(),
        setFirstPage: () => setFirstPage(),
        fetchTryDataPackages: () => fetchTryDataPackages(),
        fetchDataTrackList: () => fetchDataTrackList(),
        setTrackDeliveryOutPackages: () => setTrackDeliveryOutPackages(),
        setError: () => setError(),
        setErrorCause: () => setErrorCause(),
        setLoading: () => setLoading(),
        setAdvanceFilterData: () => setAdvanceFilterData(),
        setDefaultFilter: () => setDefaultFilter(),
        setDefaultAdvanceFilter: () => setDefaultAdvanceFilter(),
        setStatusCategory: () => setStatusCategory(),
        setIsFromMe: () => setIsFromMe(),
        setPath: () => setPath(),
        setConsignePhone: () => setConsignePhone(),
        onSearchValue: () => onSearchValue(),
        setSearch: () => setSearch(),
        setStartDate: () => setStartDate(),
        setEndDate: () => setEndDate() 
    }
}))