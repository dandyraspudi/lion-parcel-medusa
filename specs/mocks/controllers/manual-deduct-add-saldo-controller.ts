import { ManualDeductAddSaldoData } from "@/domain/entities/ManualDeductAddSaldo";

export const setPeriodeStart = jest.fn();
export const setPeriodeEnd = jest.fn();
export const getManualDeductAddSaldoList = jest.fn();
export const setFirstPage = jest.fn();
export const setAdvanceFilterData = jest.fn();
export const setOpenModalSuccess = jest.fn();
export const setOpenModalDownload = jest.fn();
export const setOpenModal = jest.fn();
export const setOpenSuccess = jest.fn();
export const getDeductReports = jest.fn();
export const createDeductSaldo = jest.fn();
export const fetchDetailManualDeductAddSaldo = jest.fn();

jest.mock("@/app/ui/controllers/ManualDeductAddSaldoController", () => ({
  ManualDeductAddSaldoController: {
    setPeriodeStart: () => setPeriodeStart(),
    setPeriodeEnd: () => setPeriodeEnd(),
    getManualDeductAddSaldoList: () => getManualDeductAddSaldoList(),
    setFirstPage: () => setFirstPage(),
    setAdvanceFilterData: () => setAdvanceFilterData(),
    setOpenModal: () => setOpenModal(),
    setOpenSuccess: () => setOpenSuccess(),
    setOpenModalSuccess: () => setOpenModalSuccess(),
    setOpenModalDownload: () => setOpenModalDownload(),
    getDeductReports: () => getDeductReports(),
    createDeductSaldo: () => createDeductSaldo(),
    fetchDetailManualDeductAddSaldo: () => fetchDetailManualDeductAddSaldo(),
    isError: false,
    isLoadingDetail: false,
    isErrorDetail: false,
    isOpenModalDownload: false,
    periodeStart: "",
    periodeEnd: "",
    manualDeductAddSaldoList: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: [
        {
          id: 1,
          genesisTransactionId: "",
          clientPartnerName: "",
          type: "",
          activityName: "",
          amountSaldo: 0,
          transferProof: "mock",
          createdAt: new Date(),
          createdBy: "",
          status: "success",
          notes: "mock"
        }
      ]
    },
    detailManualDeductAddSaldo: {
      id: 1,
      genesisTransactionId: "",
      clientPartnerName: "",
      type: "",
      activityName: "",
      amountSaldo: 0,
      transferProof: "mock",
      createdAt: new Date(),
      createdBy: "",
      status: "success",
      notes: "mock",
      currency: "MYR"
    },
    advanceFilterData: {
      clientPartnerType: "",
      clientPartner: "",
      createdBy: "",
      type: ""
    }
  }
}));
