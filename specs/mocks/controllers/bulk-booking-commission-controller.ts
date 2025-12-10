import { BulkBookingCommissionDetail } from "@/domain/entities/BulkBookingCommission";

export const createBulkBookingCommission = jest.fn();
export const fetchBulkBookingCommissionList = jest.fn();
export const initBulkBookingCommissionList = jest.fn();
export const getBulkBookingCommissionList = jest.fn();
export const fetchBulkBookingCommissionDetail = jest.fn();
export const searchAction = jest.fn();
export const setFirstPage = jest.fn();
export const setFirst = jest.fn();
export const setSearch = jest.fn();
export const setStatus = jest.fn();
export const setBulkBookingCommissionList = jest.fn();
export const setLoading = jest.fn();
export const setError = jest.fn();
export const setErrorCause = jest.fn();
export const setOpenSuccess = jest.fn();
export const setFailed = jest.fn();
export const setFailedMessage = jest.fn();
export const setBulkBookingCommissionDetail = jest.fn();
export const resetForm = jest.fn();
jest.mock("@/app/ui/controllers/BulkBookingCommissionController", () => ({
  BulkBookingCommissionController: {
    createBulkBookingCommission: () => createBulkBookingCommission(),
    fetchBulkBookingCommissionList: () => fetchBulkBookingCommissionList(),
    initBulkBookingCommissionList: () => initBulkBookingCommissionList(),
    getBulkBookingCommissionList: () => getBulkBookingCommissionList(),
    fetchBulkBookingCommissionDetail: () => fetchBulkBookingCommissionDetail(),
    searchAction: () => searchAction(),
    setFirstPage: () => setFirstPage(),
    setFirst: () => setFirst(),
    setSearch: () => setSearch(),
    setStatus: () => setStatus(),
    setBulkBookingCommissionList: () => setBulkBookingCommissionList(),
    setLoading: () => setLoading(),
    setError: () => setError(),
    setErrorCause: () => setErrorCause(),
    setOpenSuccess: () => setOpenSuccess(),
    setFailed: () => setFailed(),
    setFailedMessage: () => setFailedMessage(),
    resetForm: () => resetForm(),
    setBulkBookingCommissionDetail: () => setBulkBookingCommissionDetail(),
    isLoading: false,
    isError: false,
    errorCause: "",
    bulkBookingCommissionList: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: []
    },
    bulkBookingCommissionDetail: new BulkBookingCommissionDetail(),
    search: "",
    status: "",
    form: {
      documentTypeName: "Booking Commission",
      documentTypeValue: "booking-commission",
      activityName: "",
      description: "",
      bookingSource: { name: "", value: "" },
      appliedTo: { name: "", value: "" },
      shipmentId: [] as Array<{ name: string; value: string }>,
      tierBase: { name: "", value: "" },
      tierReferencePrice: { name: "", value: "" },
      commissionReferencePrice: { name: "", value: "" },
      commissionType: { name: "", value: "" },
      quantifier: { name: "", value: "" },
      tierCalculation: [
        { from: "0", to: "0", commission: "0" },
        { from: "0", to: "0", commission: "0" },
        { from: "0", to: "0", commission: "0" },
        { from: "0", to: "0", commission: "0" },
        { from: "0", to: "0", commission: "0" }
      ],
      file: "" as any
    },
    openSuccess: false,
    isFailed: "",
    failedMessage:
      "Konfigurasi komisi booking sudah pernah dibuat,<br />silakan ke halaman detail edit untuk mengubah<br />konfigurasi."
  }
}));
