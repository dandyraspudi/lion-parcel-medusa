/* eslint-disable @typescript-eslint/camelcase */
import {
  ConfigPriceData,
  ConfigPriceDetail
} from "@/domain/entities/ConfigPrice";

export const _onGetList = jest.fn();
export const setSearch = jest.fn();
export const setFirstPage = jest.fn();
export const setNextPage = jest.fn();
export const setPrevPage = jest.fn();
export const setStatus = jest.fn();

jest.mock("@/app/ui/controllers/ConfigPriceController", () => ({
  ConfigPriceController: {
    isLoading: false,
    isError: false,
    page: 1,
    limit: 10,
    search: "",
    status: "",
    errorCause: "",
    _onGetList: () => _onGetList(),
    setSearch: () => setSearch(),
    setFirstPage: () => setFirstPage(),
    setStatus: () => setStatus(),
    setNextPage: () => setNextPage(),
    setPrevPage: () => setPrevPage(),
    configPriceData: [
      new ConfigPriceData({
        id: 1,
        configurablePriceName: "MOCK",
        configurablePriceType: "MOCK",
        configurablePriceDescription: "MOCK",
        configurablePriceStatus: "active",
        configurablePriceCreatedAt: "MOCK",
        configurablePriceCreatedBy: "MOCK",
        configurablePriceUpdatedAt: "MOCK",
        configurablePriceUpdatedBy: "MOCK",
        configurablePriceDetail: new ConfigPriceDetail({
          heavyweightSurchargeId: 1,
          heavyweightSurchargeCommodityInclude: {
            product_types: ["REGPACK", "JAGOPACK", "ONEPACK", "INTERPACK"]
          },
          heavyweightSurchargeCreatedAt: "2020-12-19T06:44:15+07:00",
          heavyweightSurchargeCreatedBy: "Admin hh",
          heavyweightSurchargeUpdatedAt: "2023-03-07T18:41:04+07:00",
          heavyweightSurchargeUpdatedBy: "Admin hh",
          heavyweightSurchargeStatus: "Active"
        })
      })
    ]
  }
}));
