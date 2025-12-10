export const _onGetListPartner = jest.fn();
export const _onGetCLientMappingList = jest.fn();
export const getListOfActor = jest.fn();
export const setClientPartnerData = jest.fn();
export const retryUploadClientRate = jest.fn();
export const setLoading = jest.fn();
export const _onGetList = jest.fn();
export const _onGetListParent = jest.fn();

jest.mock("@/app/ui/controllers/ClientController", () => ({
  ClientController: {
    _onGetListPartner: () => _onGetListPartner(),
    _onGetCLientMappingList: () => _onGetCLientMappingList(),
    getListOfActor: () => getListOfActor(),
    setClientPartnerData: () => setClientPartnerData(),
    retryUploadClientRate: () => retryUploadClientRate(),
    setLoading: () => setLoading(),
    _onGetList: () => _onGetList(),
    _onGetListParent: () => _onGetListParent(),
    clientMappingData: [],
    clientPartnerData: [],
    clientParentData: []
  }
}));
