/* eslint-disable @typescript-eslint/camelcase */
export const setSearch = jest.fn();
export const setStatus = jest.fn();
export const _onGetList = jest.fn();
export const setFirstPage = jest.fn();
export const setResetPeriodeStart = jest.fn();
export const setResetPeriodeEnd = jest.fn();
export const setResetPeriodeTimeStart = jest.fn();
export const setResetPeriodeTimeEnd = jest.fn();
export const getCityDestinationList = jest.fn();
export const getCityOriginList = jest.fn();
export const getProductList = jest.fn();
export const getCommodityList = jest.fn();
export const _onGetDetail = jest.fn();
export const _onAdd = jest.fn();
export const setPeriodeStart = jest.fn();
export const setPeriodeEnd = jest.fn();


jest.mock("@/app/ui/controllers/EmbargoController", () => ({
  EmbargoController: {
    _onGetList: () => _onGetList(),
    setSearch: () => setSearch(),
    setFirstPage: () => setFirstPage(),
    setStatus: () => setStatus(),
    _onGetDetail: () => _onGetDetail(),
    setResetPeriodeStart: () => setResetPeriodeStart(),
    setResetPeriodeEnd: () => setResetPeriodeEnd(),
    setResetPeriodeTimeStart: () => setResetPeriodeTimeStart(),
    setResetPeriodeTimeEnd: () => setResetPeriodeTimeEnd(),
    getCityOriginList: () => getCityOriginList(),
    getCityDestinationList: () => getCityDestinationList(),
    getProductList: () => getProductList(),
    getCommodityList: () => getCommodityList(),
    _onAdd: () => _onAdd(),
    setPeriodeStart: () => setPeriodeStart(),
    setPeriodeEnd: () => setPeriodeEnd(),
    setPeriodeStartTime: () => jest.fn(),
    setPeriodeEndTime: () => jest.fn(),
    embargoData: [
      {
        id: 581,
        embargo_name: "MOCK",
        embargo_origin_id: "MOCK",
        embargo_destination_id: "MOCK",
        embargo_product_type: "MOCK",
        embargo_commodity_type: "MOCK",
        embargo_max_weight: 400,
        embargo_min_weight: 0,
        embargo_start_date_time: "2022-08-23T00:00:00+07:00",
        embargo_end_datetime: "2022-11-15T00:00:00+07:00",
        embargo_created_at: "2021-08-22T14:38:25+07:00",
        embargo_created_by: 0,
        embargo_updated_at: "2022-04-19T13:31:09+07:00",
        embargo_updated_by: 1,
        status: "pending",
        service_type: "MOCK"
      }
    ],
    embargoDetailData: {
      embargo_id: 512,
      embargo_name: "MOCK",
      max_weight: 400,
      start_date_time: "2021-08-23T00:00:00+07:00",
      end_date_time: "2022-07-31T00:00:00+07:00",
      status: "active",
      product_type: "MOCK",
      product_type_detail: [
        {
          product_type_id: 1,
          product_type_code: "MOCK",
          product_type_description: "MOCK"
        }
      ],
      origin_id: "MOCK",
      origin_detail: [{ id: 293, name: "BALIKPAPAN", code: "MOCK" }],
      destination_id: "MOCK",
      destination_detail: [{ id: 250, name: "MOCK", code: "MOCK" }],
      commodity_type: "MOCK",
      commodity_type_detail: [
        { commodity_id: "MOCK", commodity_name: "MOCK", commodity_code: "MOCK" }
      ],
      created_at: "2021-08-22T14:38:25+07:00",
      updated_at: "2021-08-22T22:20:33+07:00",
      created_by: "",
      updated_by: "",
      service_type: "package"
    },
    originCityOptionsData: [],
    destinationCityOptionsData: [],
    commodityOptionsData: [],
    productOptionsData: [],
    embargoName: ""
  }
}));
