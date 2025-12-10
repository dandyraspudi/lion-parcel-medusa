export const downloadFile = jest.fn();
export const setOpenModalSuccess = jest.fn();
export const selectFilterStatus = jest.fn();
export const selectFilterClientPartner = jest.fn();
export const initManualSTT = jest.fn();
export const setIsOpenManualSTT = jest.fn();
export const fetchManualSTTList = jest.fn();
export const searchAction = jest.fn();
export const clear = jest.fn();
export const selectStatusAction = jest.fn();
export const selectClientPartnerAction = jest.fn();
jest.mock("@/app/ui/controllers/ManualSTTController", () => ({
  ManualSTTController: {
    isError: false,
    isErrorCause: "",
    firstRequest: true,
    ManualSTTData: {
      data: [],
      pagination: { page: 1, limit: 10 },
    },
    downloadFile: () => downloadFile(),
    setOpenModalSuccess: () => setOpenModalSuccess(),
    selectFilterStatus: () => selectFilterStatus(),
    selectFilterClientPartner: () => selectFilterClientPartner(),
    initManualSTT: () => initManualSTT(),
    fetchManualSTTList: () => fetchManualSTTList(),
    searchAction: () => searchAction(),
    clear: () => clear(),
    selectStatusAction: () => selectStatusAction(),
    selectClientPartnerAction: () => selectClientPartnerAction(),
    setIsOpenManualSTT: (val: any) => setIsOpenManualSTT(val),
  },
}));

