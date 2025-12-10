const BaseRateControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/BaseRateController",
)

export const getBaseRatesList = jest.fn();
export const setErrorEdit = jest.fn();
export const setOpenSuccess = jest.fn();
export const setOpenModal = jest.fn();
export const _onEdit = jest.fn();
export const setPeriodeStart = jest.fn();
export const setPeriodeEnd = jest.fn();
export const setRatesStatus = jest.fn();

jest.mock("@/app/ui/controllers/BaseRateController", () => ({
  BaseRateController: {
    ...BaseRateControllerOriginalState.BaseRateController,
    ...BaseRateControllerOriginalState.BaseRateController.store._state.data[
      "baserates"
    ],
    getBaseRatesList: () => getBaseRatesList(),
    setErrorEdit: () => setErrorEdit(),
    setOpenSuccess: () => setOpenSuccess(),
    setOpenModal: () => setOpenModal(),
    _onEdit: () => _onEdit(),
    setPeriodeStart: () => setPeriodeStart(),
    setPeriodeEnd: () => setPeriodeEnd(),
    setRatesStatus: () => setRatesStatus(),
    baseRatesData: {
      data: []
    }
  }
}));
