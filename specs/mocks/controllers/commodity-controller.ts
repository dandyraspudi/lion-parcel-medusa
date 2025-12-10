/* eslint-disable @typescript-eslint/camelcase */
export const getCommodityList = jest.fn();
export const setListToFirstPage = jest.fn();
export const setStatus = jest.fn();
export const initListCommodities = jest.fn();
export const fetchListCommodities = jest.fn();
export const getCommodityDetail = jest.fn();
export const setSurchargeApplicable = jest.fn();
export const setDocumentSurcharge = jest.fn();
export const setStatusCommodity = jest.fn();
export const setMinimumPrice = jest.fn();
export const setMinimumPriceView = jest.fn();
export const editCommodity = jest.fn();
export const setModalSave = jest.fn();

const CommodityControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/CommodityController"
);

jest.mock("@/app/ui/controllers/CommodityController", () => ({
  CommodityController: {
    ...CommodityControllerOriginalState.CommodityController,
    ...CommodityControllerOriginalState.CommodityController.store._state.data[
      "commodity"
    ],
    setListToFirstPage: () => setListToFirstPage(),
    setStatus: () => setStatus(),
    getCommodityList: () => getCommodityList(),
    initListCommodities: () => initListCommodities(),
    fetchListCommodities: () => fetchListCommodities(),
    getCommodityDetail: () => getCommodityDetail(),
    setMinimumPrice: () => setMinimumPrice(),
    setSurchargeApplicable: () => setSurchargeApplicable(),
    setDocumentSurcharge: () => setDocumentSurcharge(),
    setStatusCommodity: () => setStatusCommodity(),
    setMinimumPriceView: () => setMinimumPriceView(),
    editCommodity: () => editCommodity(),
    setModalSave: () => setModalSave(),
    commodities: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: [
        {
          commodity_id: 1,
          commodity_code: "MOCK",
          commodity_name: "MOCK",
          commodity_group: "MOCK",
          hs_code: "MOCK",
          commodity_status: "MOCK"
        },
        {
          commodity_id: 2,
          commodity_code: "MOCK",
          commodity_name: "MOCK",
          commodity_group: "MOCK",
          hs_code: "MOCK",
          commodity_status: "MOCK"
        }
      ]
    },
    commodityListOptions: [
      {
        name: "MOCK",
        code: 1
      }
    ],
    commodity: {
      commodity_id: 1,
      commodity_code: "MOCK",
      commodity_name: "MOCK",
      commodity_group: "MOCK",
      hs_code: "84323100",
      commodity_status: "inactive",
      description: "",
      commodity_surcharge_applicable: "no",
      commodity_document_surcharge: "no",
      commodity_service_type: "MOCK",
      commodity_min_price: 0,
      created_at: "MOCK",
      updated_at: "MOCK",
      created_by: "",
      updated_by: "admin"
    },
    isLoading: false,
    isSurchangeApplicable: false,
    openStatusCommodity: false,
    openDocumentSurcharge: false
  }
}));
