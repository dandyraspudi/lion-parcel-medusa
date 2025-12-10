import { PartnerSubconsoleEntities } from "@/domain/entities/PartnerSubconsole";
import { Pagination } from "@/domain/entities/Pagination";

export const getPartnerSubconsoleList = jest.fn();
export const initDataTable = jest.fn();
export const fetchPartnerSubconsoleList = jest.fn();
export const searchAction = jest.fn();
export const setFirstPage = jest.fn();
export const clear = jest.fn();
export const setLoading = jest.fn();
export const setSearch = jest.fn();
export const setError = jest.fn();
export const setConsolidatorData = jest.fn();
export const setErrorCause = jest.fn();
export const setFirstRequest = jest.fn();
export const setAdvancedFilter = jest.fn();

jest.mock("@/app/ui/controllers/PartnerSubconsoleController", () => ({
  PartnerSubconsoleController: {
    getPartnerSubconsoleList: () => getPartnerSubconsoleList(),
    initDataTable: () => initDataTable(),
    fetchPartnerSubconsoleList: () => fetchPartnerSubconsoleList(),
    searchAction: () => searchAction(),
    setFirstPage: () => setFirstPage(),
    clear: () => clear(),
    setLoading: () => setLoading(),
    setSearch: () => setSearch(),
    setError: () => setError(),
    setConsolidatorData: () => setConsolidatorData(),
    setErrorCause: () => setErrorCause(),
    setFirstRequest: () => setFirstRequest(),
    setAdvancedFilter: () => setAdvancedFilter(),
    partnerSubconsoleList: new PartnerSubconsoleEntities(
      new Pagination(1, 10),
      [{ "partnerSubconsoleId": 10113, "partnerSubconsoleName": "SUBCONS BATAM", "partnerSubconsoleCode": "CONS10113", "partnerSubconsoleDistrict": "BALOI PERMAI, BATAM KOTA, BATAM", "partnerSubconsoleCity": "BATAM", "partnerConsoleName": "TERMINAL TIKET", "partnerSubconsoleEndContract": new Date(), "partnerSubconsoleContractStatus": "active", "partnerSubconsoleStatus": false }, { "partnerSubconsoleId": 10240, "partnerSubconsoleName": "Sub Con Jog Robot", "partnerSubconsoleCode": "SUB10240", "partnerSubconsoleDistrict": "DEPOK, SLEMAN", "partnerSubconsoleCity": "JOGJAKARTA", "partnerConsoleName": "CV. SINAR KARYA TIMUR MANDIRI", "partnerSubconsoleEndContract": new Date(), "partnerSubconsoleContractStatus": "", "partnerSubconsoleStatus": true },]
    ),
    isLoading: false,
    isError: false,
    isErrorCause: "",
    filter: {
      search: "",
      district: ""
    },
    advancedFilter: {
      statusContract: "",
      statusPartner: "",
      originCity: {
        name: "",
        code: ""
      }
    },
    isFirstRequest: true
  }
}));
