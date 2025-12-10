export const setErrorPrint = jest.fn();
export const setErrorPrintCause = jest.fn();
export const setSttFailed = jest.fn();
export const setOpenSuccess = jest.fn();
export const getDetailSttNumber = jest.fn();
export const setStiScIdToGeneratePdf = jest.fn();
export const setPeriodeStart = jest.fn();
export const setPeriodeEnd = jest.fn();
export const setFirstPage = jest.fn();
export const fetchStiSCList = jest.fn();

const StiSCControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/StiSCController"
);
jest.mock("@/app/ui/controllers/StiSCController", () => ({
  StiSCController: {
    ...StiSCControllerOriginalState.StiSCController,
    ...StiSCControllerOriginalState.StiSCController.store._state.data["sti_sc"],
    setErrorPrint: () => setErrorPrint(),
    setErrorPrintCause: () => setErrorPrintCause(),
    setSttFailed: () => setSttFailed(),
    setOpenSuccess: () => setOpenSuccess(),
    getStiSCManifestDetail: () => jest.fn(),
    getDetailSttNumber: () => getDetailSttNumber(),
    setStiScIdToGeneratePdf: () => setStiScIdToGeneratePdf(),
    setPeriodeStart: () => setPeriodeStart(),
    setPeriodeEnd: () => setPeriodeEnd(),
    setFirstPage: () => setFirstPage(),
    fetchStiSCList: () => fetchStiSCList()

  },
}));
