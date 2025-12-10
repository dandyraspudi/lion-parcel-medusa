import { CityEntities, DistrictData } from "@/domain/entities/Location";
import { Pagination } from "@/domain/entities/Pagination";
const LocationControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/LocationController"
);

export const getCityList = jest.fn();
export const getDetailCity = jest.fn();
export const getCountryList = jest.fn();
export const getDetailCountry = jest.fn();
export const getDistrictList = jest
  .fn()
  .mockResolvedValue([new DistrictData()]);
export const getDetailDistrict = jest.fn();
export const getDetailDistrictByDistrictCode = jest.fn();
export const refreshES = jest.fn();
export const setNextPageCity = jest.fn();
export const setPrevPageCity = jest.fn();
export const getCityOriginList = jest.fn();
export const getCityDestinationList = jest.fn();
export const setFirstCountryPage = jest.fn();
export const setFirstCityPage = jest.fn();
export const setFirstDistrictPage = jest.fn();
export const selectStatusCountries = jest.fn();
export const setSelectStatusDistrict = jest.fn();
export const searchDistrict = jest.fn();
export const searchCountry = jest.fn();
export const selectStatus = jest.fn();
export const searchCity = jest.fn();
export const _onEditCountry = jest.fn();
export const _onEditCity = jest.fn();
export const _onEditDistrict = jest.fn();
export const clearSearchDistrict = jest.fn();
export const selectStatusDistrict = jest.fn();
export const setPrevPageDistrict = jest.fn();
export const setNextPageDistrict = jest.fn();
export const setPageDistrictAction = jest.fn();
export const setType = jest.fn();
export const _onGetUrsaCode = jest.fn();
export const setUrsaCode = jest.fn();
export const setCode = jest.fn();
export const setRoute = jest.fn();
export const setCod = jest.fn();
export const setOpenModal = jest.fn();
export const handleError = jest.fn();
export const setOpenModalSuccess = jest.fn();
export const clear = jest.fn();
export const selectStatusCity = jest.fn();
export const setPageCityAction = jest.fn();
export const setFreeTradeZone = jest.fn();
export const setIsSundayDelivery = jest.fn();
export const clearSearchCountry = jest.fn();
export const setNextPageCountry = jest.fn();
export const setPrevPageCountry = jest.fn();
export const setPageCountryAction = jest.fn();
export const selectStatusCountry = jest.fn();
export const getRegionList = jest.fn();
export const searchRegion = jest.fn(value => value);
export const clearSearchRegion = jest.fn();
export const selectStatusRegion = jest.fn(value => value);
export const setNextPageRegion = jest.fn();
export const setPrevPageRegion = jest.fn();
export const setPageRegionAction = jest.fn(value => value);
export const setLoadingList = jest.fn();

jest.mock("@/app/ui/controllers/LocationController", () => ({
  LocationController: {
    ...LocationControllerOriginalState.LocationController,
    ...LocationControllerOriginalState.LocationController.store._state.data[
      "location"
    ],
    countryData: { pagination: { page: 1, limit: 10 }, countryData: [] },
    countryDetail: {
      id: 0,
      code: "",
      name: "",
      currency: "",
      status: "",
      createdBy: "",
      updatedBy: "",
      createdAt: "",
      updateAt: ""
    },
    cityData: new CityEntities(new Pagination(1, 10), []),
    districtData: {
      pagination: { page: 1, limit: 10 },
      districtData: [
        {
          id: 260730,
          code: "USAN1224",
          name: ", Californa, United States",
          type: "within-city",
          cityCode: "MFM",
          cityId: 308,
          cityName: "MACAU",
          ursaCode: "0",
          originZipCode: "1111",
          destinationZipCode: "1111",
          vendorCode: "",
          status: "ACTIVE",
          isCod: "no",
          isPtPos: "no",
          createdAt: "2022-10-20T11:29:07+07:00",
          slaOrigin: 0,
          slaDestination: 0,
          minSlaOrigin: 0,
          maxSlaOrigin: 0,
          minSlaDestination: 0,
          maxSlaDestination: 0,
          originListZipCode: [],
          districtNameCityName: ", Californa, United States, MACAU"
        },
        {
          id: 260730,
          code: "USAN1224",
          name: ", Californa, United States",
          type: "within-city",
          cityCode: "MFM",
          cityId: 308,
          cityName: "MACAU",
          ursaCode: "NULL",
          originZipCode: "1111",
          destinationZipCode: "NULL",
          vendorCode: "1122",
          status: "INACTIVE",
          isCod: "no",
          isPtPos: "no",
          createdAt: "2022-10-20T11:29:07+07:00",
          slaOrigin: 0,
          slaDestination: 0,
          minSlaOrigin: 0,
          maxSlaOrigin: 0,
          minSlaDestination: 0,
          maxSlaDestination: 0,
          originListZipCode: [],
          districtNameCityName: ", Californa, United States, MACAU"
        }
      ]
    },
    districtDetail: {
      id: 0,
      code: "",
      name: "",
      type: "",
      cityCode: "",
      cityId: 0,
      cityName: "",
      ursaCode: "",
      originZipCode: "",
      destinationZipCode: "",
      vendorCode: "",
      status: "",
      isCod: "",
      isPtPos: "",
      createdBy: "",
      updatedBy: "",
      createdAt: "",
      updateAt: "",
      isFtz: ""
    },
    destinationDistrict: {
      id: 0,
      code: "",
      name: "",
      type: "",
      cityCode: "",
      cityId: 0,
      cityName: "",
      ursaCode: "",
      originZipCode: "",
      destinationZipCode: "",
      vendorCode: "",
      status: "",
      isCod: "",
      isPtPos: "",
      createdBy: "",
      updatedBy: "",
      createdAt: "",
      updateAt: "",
      isFtz: ""
    },
    isLoading: false,
    isLoadingDetailCountry: false,
    isLoadingDetailCity: false,
    isLoadingDetail: false,
    isLoadingCountry: false,
    isLoadingDistrict: false,
    isError: false,
    isErrorEdit: false,
    isErrorCauseCountry: "",
    isErrorCauseCity: "",
    isErrorCauseDistrict: "",
    SearchCity: "",
    SearchCountry: "",
    SearchDistrict: "",
    statusDistrict: "",
    statusCountry: "",
    statusCity: "",
    pageCity: 1,
    pageCountry: 1,
    pageDistrict: 1,
    limit: 10,
    message: "",
    type: "",
    isFreeTradeZone: false,
    cacheRoute: false,
    cacheFreeTradeZone: false,
    openModal: false,
    isCod: false,
    cacheCod: false,
    ursaCode: "",
    cacheUrsaCode: "",
    code: 0,
    cacheCode: 0,
    cacheType: "",
    openModalSuccess: false,
    originCityOptionsData: [
      { name: "MOCK", code: "AEG", isActive: false },
      { name: "MOCK", code: "XAE", isActive: false },
      { name: "MOCK", code: "MOCK", isActive: false }
    ],
    destinationCityOptionsData: [
      { name: "MOCK)", code: "AEG", isActive: false },
      { name: "MOCK", code: "XAE", isActive: false },
      { name: "MOCK", code: "MOCK", isActive: false }
    ],
    selectStatusCountries: () => selectStatusCountries(),
    searchCountry: () => searchCountry(),
    selectStatus: () => selectStatus(),
    searchCity: () => searchCity(),
    setSelectStatusDistrict: () => setSelectStatusDistrict(),
    searchDistrict: () => searchDistrict(),
    getCityList: () => getCityList(),
    getDetailCity: () => getDetailCity(),
    getCountryList: () => getCountryList(),
    getDetailCountry: () => getDetailCountry(),
    getDistrictList: () => getDistrictList(),
    getDetailDistrict: () => getDetailDistrict(),
    getDetailDistrictByDistrictCode: () => getDetailDistrictByDistrictCode(),
    refreshES: () => refreshES(),
    setNextPageCity: () => setNextPageCity(),
    setPrevPageCity: () => setPrevPageCity(),
    getCityOriginList: () => getCityOriginList(),
    getCityDestinationList: () => getCityDestinationList(),
    setFirstCountryPage: () => setFirstCountryPage(),
    setFirstCityPage: () => setFirstCityPage(),
    setFirstDistrictPage: () => setFirstDistrictPage(),
    _onEditCountry: () => _onEditCountry(),
    _onEditCity: () => _onEditCity(),
    _onEditDistrict: () => _onEditDistrict(),
    setLoadingDistrict: jest.fn(),
    clearSearchDistrict: () => clearSearchDistrict(),
    selectStatusDistrict: () => selectStatusDistrict(),
    setNextPageDistrict: () => setNextPageDistrict(),
    setPrevPageDistrict: () => setPrevPageDistrict(),
    setPageDistrictAction: () => setPageDistrictAction(),
    setType: () => setType(),
    _onGetUrsaCode: () => _onGetUrsaCode(),
    setUrsaCode: () => setUrsaCode(),
    setCode: () => setCode(),
    setRoute: () => setRoute(),
    setCod: () => setCod(),
    setOpenModal: () => setOpenModal(),
    handleError: () => handleError(),
    setOpenModalSuccess: () => setOpenModalSuccess(),
    clear: () => clear(),
    selectStatusCity: () => selectStatusCity(),
    setPageCityAction: () => setPageCityAction(),
    setFreeTradeZone: () => setFreeTradeZone(),
    setIsSundayDelivery: () => setIsSundayDelivery(),
    clearSearchCountry: () => clearSearchCountry(),
    setNextPageCountry: () => setNextPageCountry(),
    setPrevPageCountry: () => setPrevPageCountry(),
    setPageCountryAction: () => setPageCountryAction(),
    selectStatusCountry: () => selectStatusCountry(),
    getRegionList: () => getRegionList(),
    searchRegion: (value: string) => searchRegion(value),
    clearSearchRegion: () => clearSearchRegion(),
    selectStatusRegion: (value: string) => selectStatusRegion(value),
    setNextPageRegion: () => setNextPageRegion(),
    setPrevPageRegion: () => setPrevPageRegion(),
    setPageRegionAction: (value: number) => setPageRegionAction(value),
    setLoadingList: () => setLoadingList()
  }
}));
