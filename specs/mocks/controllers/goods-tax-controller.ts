import { CityEntities } from "@/domain/entities/Location";
import { Pagination } from "@/domain/entities/Pagination";

export const getGoodsTaxList = jest.fn();
export const getCityList = jest.fn();
export const initFetchGoodsTax = jest.fn();
export const setFirstPage = jest.fn();
export const setFirstRequest = jest.fn();
export const setError = jest.fn();
export const setErrorCause = jest.fn();
export const setAdvanceFilterData = jest.fn();
export const fetchGoodsTax = jest.fn();
export const getGoodsTaxDetail = jest.fn();
export const handleError = jest.fn();
export const setOpenSuccess = jest.fn();
export const setOpenModal = jest.fn();
export const editGoodsTax = jest.fn();
export const setPeriodeEnd = jest.fn();
export const setPeriodeStart = jest.fn();
export const setErrorValidation = jest.fn();
export const setIsExist = jest.fn();
export const addGoodsTax = jest.fn();
jest.mock("@/app/ui/controllers/GoodsTaxController", () => ({
  GoodsTaxController: {
    getGoodsTaxList: () => getGoodsTaxList(),
    getCityList: () => getCityList(),
    initFetchGoodsTax: () => initFetchGoodsTax(),
    setFirstPage: () => setFirstPage(),
    setFirstRequest: () => setFirstRequest(),
    setError: () => setError(),
    setErrorCause: () => setErrorCause(),
    setAdvanceFilterData: () => setAdvanceFilterData(),
    fetchGoodsTax: () => fetchGoodsTax(),
    getGoodsTaxDetail: () => getGoodsTaxDetail(),
    handleError: () => handleError(),
    setOpenSuccess: () => setOpenSuccess(),
    setOpenModal: () => setOpenModal(),
    editGoodsTax: () => editGoodsTax(),
    setPeriodeEnd: () => setPeriodeEnd(),
    setPeriodeStart: () => setPeriodeStart(),
    setErrorValidation: () => setErrorValidation(),
    setIsExist: () => setIsExist(),
    addGoodsTax: () => addGoodsTax(),
    disableSubmit: false,
    errorMessage: false,
    isErrorValidation: false,
    isExist: false,
    isLoading: false,
    isError: false,
    errorCause: false,
    isErrorEdit: false,
    isErrorSave: false,
    openSuccess: false,
    openModal: false,
    periodeStart: new Date(),
    periodeEnd: new Date(),
    cityData: new CityEntities(new Pagination(1, 10), [
      {
        id: 0,
        name: "",
        isActive: "",
        code: "",
        timezone: "",
        freeTradeZone: "",
        countryId: 0,
        originTransit: "",
        destinationTransit: "",
        createdBy: "",
        updatedBy: "",
        createdAt: "",
        updateAt: "",
        originCodeTransit: "",
        destinationCodeTransit: "",
        minimalSla: 0,
        maximalSla: 0,
        sundayDelivery: "",
        codeNameCity: ""
      }
    ]),
    goodsTaxList: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: [
        {
          id: 0,
          goodsTaxOriginCityName: "MOCK",
          goodsTaxCommodityName: "",
          goodsTaxCommodityCode: "MOCK",
          goodsTaxDeminimus: 3,
          goodsTaxCoverCharge: 0,
          goodsTaxPPN: 0,
          goodsTaxPPH: 0,
          goodsTaxStartDate: "MOCK",
          goodsTaxEndDate: "MOCK",
          goodsTaxStatus: ""
        },
        {
          id: 1,
          goodsTaxOriginCityName: "MOCK",
          goodsTaxCommodityName: "",
          goodsTaxCommodityCode: "MOCK",
          goodsTaxDeminimus: 2,
          goodsTaxCoverCharge: 0,
          goodsTaxPPN: 0,
          goodsTaxPPH: 0,
          goodsTaxStartDate: "MOCK",
          goodsTaxEndDate: "MOCK",
          goodsTaxStatus: ""
        }
      ]
    },
    goodsTax: {
      id: 0,
      goodsTaxOriginCityName: "MOCK",
      goodsTaxCommodityName: "MOCK",
      goodsTaxCommodityCode: "MOCK",
      goodsTaxDeminimus: 3,
      goodsTaxCoverCharge: 0,
      goodsTaxPPN: 0,
      goodsTaxPPH: 0,
      goodsTaxStartDate: "MOCK",
      goodsTaxEndDate: "MOCK",
      goodsTaxStatus: "MOCK",
      goodsTaxCreatedAt: "MOCK",
      goodsTaxCreatedName: "MOCK",
      goodsTaxUpdatedAt: "MOCK",
      goodsTaxUpdatedName: "MOCK"
    }
  }
}));
