/* eslint-disable @typescript-eslint/camelcase */
const RouteControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/RouteController"
);
export const _onGetList = jest.fn();
export const setSearch = jest.fn();
export const setFirstPage = jest.fn();
export const setStatus = jest.fn();
export const _onGetDetail = jest.fn();
export const setRouteOptionData = jest.fn();
export const setErrorEdit = jest.fn();
export const setOpenModal = jest.fn();
export const setRoute = jest.fn();
export const setOpenSuccess = jest.fn();
export const _onEdit = jest.fn();
export const fetchRouteManagement = jest.fn();
export const setNextPage = jest.fn();
export const setPrevPage = jest.fn();
export const setPageAction = jest.fn();
export const searchAction = jest.fn();
export const getLocationSearchList = jest.fn();
export const selectSearchOriginAction = jest.fn();
export const selectSearchDestinationAction = jest.fn();

jest.mock("@/app/ui/controllers/RouteController", () => ({
  RouteController: {
    ...RouteControllerOriginalState.RouteController,
    ...RouteControllerOriginalState.RouteController.store._state.data["route"],
    _onGetList: () => _onGetList(),
    errorCause: "",
    setSearch: () => setSearch(),
    setFirstPage: () => setFirstPage(),
    setStatus: () => setStatus(),
    _onGetDetail: () => _onGetDetail(),
    setRouteOptionData: () => setRouteOptionData(),
    setErrorEdit: () => setErrorEdit(),
    setOpenModal: () => setOpenModal(),
    setRoute: () => setRoute(),
    setOpenSuccess: () => setOpenSuccess(),
    _onEdit: () => _onEdit(),
    fetchRouteManagement: () => fetchRouteManagement(),
    setNextPage: () => setNextPage(),
    setPrevPage: () => setPrevPage(),
    setPageAction: () => setPageAction(),
    searchAction: () => searchAction(),
    getLocationSearchList: () => getLocationSearchList(),
    selectSearchOriginAction: () => selectSearchOriginAction(),
    selectSearchDestinationAction: () => selectSearchDestinationAction()
  }
}));
