export const getDetailHeavyWeightSurcharge = jest.fn();
export const getCommodityList = jest.fn();
export const _onEdit = jest.fn();

jest.mock("@/app/ui/controllers/HeavyWeightSurchargeController", () => ({
  HeavyWeightSurchargeController: {
    isLoading: false,
    isLoadingDetail: false,
    isError: false,
    isErrorEdit: false,
    isErrorCause: "",
    openModal: false,
    openModalSuccess: false,
    getDetailHeavyWeightSurcharge: () => getDetailHeavyWeightSurcharge(),
    commodityOptionsData: [],
    isLoadingCommodity: false,
    getCommodityList: () => getCommodityList(),
    _onEdit: () => _onEdit()
  }
}));
