export const fetchPickupManifestList = jest.fn();
export const getPrintDataList = jest.fn().mockResolvedValue(true);
export const setPeriodeStart = jest.fn();
export const setPeriodeEnd = jest.fn();
export const setErrorPrintList = jest.fn();
export const setErrorCausePrintList = jest.fn();
export const getDrivers = jest.fn();
export const getDetailStt = jest.fn();
export const updatePickup = jest.fn();
export const setSttListBkd = jest.fn();
export const setErrorCause = jest.fn();
export const getSttListChecklist = jest.fn();
export const setErrorUpdate = jest.fn();
export const addDriver = jest.fn();
export const setErrorModal = jest.fn();
export const setSttFailedUpdate = jest.fn();

jest.mock("@/app/ui/controllers/PickupManifestController", () => ({
  PickupManifestController: {
    fetchPickupManifestList: () => fetchPickupManifestList(),
    pickupManifestList: {
      data: []
    },
    setPeriodeStart: () => setPeriodeStart(),
    periodeStart: "",
    setPeriodeEnd: () => setPeriodeEnd(),
    periodeEnd: "",
    getPrintDataList: () => getPrintDataList(),
    isErrorPrintList: false,
    isErrorCausePrintList: "",
    setErrorPrintList: () => setErrorPrintList(),
    setErrorCausePrintList: () => setErrorCausePrintList(),
    isLoadingPrintDataList: false,
    getDrivers: () => getDrivers(),
    getDetailStt: () => getDetailStt(),
    updatePickup: () => updatePickup(),
    setSttListBkd: () => setSttListBkd(),
    setErrorCause: () => setErrorCause(),
    getSttListChecklist: () => getSttListChecklist(),
    isErrorUpdate: false,
    isErrorCauseUpdate: "",
    setErrorUpdate: () => setErrorUpdate(),
    addDriver: () => addDriver(),
    setErrorModal: () => setErrorModal(),
    setSttFailedUpdate: () => setSttFailedUpdate(),
    errorCause: ""
  }
}));
