/* eslint-disable @typescript-eslint/camelcase */
const LegControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/LegController"
);
export const getLegList = jest.fn();
export const setFirstPage = jest.fn();
export const setStatus = jest.fn();
export const getLegDetail = jest.fn();
export const editLeg = jest.fn();
export const setOpenModal = jest.fn();
export const setErrorEdit = jest.fn();
export const searchAction = jest.fn();
export const clear = jest.fn();
export const selectStatusAction = jest.fn();
export const setNextPage = jest.fn();
export const setPrevPage = jest.fn();
export const setPageAction = jest.fn();
export const getLocationSearchList = jest.fn();
export const selectSearchOriginAction = jest.fn();
export const selectSearchDestinationAction = jest.fn();
export const setRoute = jest.fn();
export const getTransportDetail = jest.fn();
export const setErrorTransport = jest.fn();
jest.mock("@/app/ui/controllers/LegController", () => ({
  LegController: {
    ...LegControllerOriginalState.LegController,
    ...LegControllerOriginalState.LegController.store._state.data["leg"],
    getLegList: () => getLegList(),
    setFirstPage: () => setFirstPage(),
    setStatus: () => setStatus(),
    getLegDetail: () => getLegDetail(),
    editLeg: () => editLeg(),
    setOpenModal: () => setOpenModal(),
    setErrorEdit: () => setErrorEdit(),
    searchAction: () => searchAction(),
    clear: () => clear(),
    selectStatusAction: () => selectStatusAction(),
    setNextPage: () => setNextPage(),
    setPrevPage: () => setPrevPage(),
    setPageAction: () => setPageAction(),
    getLocationSearchList: ()=> getLocationSearchList(),
    selectSearchOriginAction: ()=> selectSearchOriginAction(),
    selectSearchDestinationAction: ()=> selectSearchDestinationAction(),
    setRoute: ()=> setRoute(),
    getTransportDetail: ()=> getTransportDetail(),
    setErrorTransport: ()=> setErrorTransport(),
  }
}));
