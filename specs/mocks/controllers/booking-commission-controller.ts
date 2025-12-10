import { BookingCommissionDetail } from "@/domain/entities/BookingCommission";
import { ShipmentPrefix } from "@/domain/entities/ShipmentBooking";

export const initBookingCommissionList = jest.fn();
export const getBookingCommissionList = jest.fn();
export const setAdvanceFilterData = jest.fn();
export const fetchBookingCommissionDetail = jest.fn();
export const setFirstPage = jest.fn();
export const setBookingCommissionForm = jest.fn();
export const setSuccessSave = jest.fn();
export const addBookingCommission = jest.fn();
export const editBookingCommission = jest.fn();
export const fetchListShipmentPrefix = jest.fn().mockResolvedValue([
  new ShipmentPrefix({
    prefix: "MOCK",
    name: "MOCK"
  })
]);

jest.mock("@/app/ui/controllers/BookingCommissionControllers", () => ({
  BookingCommissionController: {
    initBookingCommissionList: () => initBookingCommissionList(),
    getBookingCommissionList: () => getBookingCommissionList(),
    setAdvanceFilterData: () => setAdvanceFilterData(),
    fetchBookingCommissionDetail: () => fetchBookingCommissionDetail(),
    setBookingCommissionForm: () => setBookingCommissionForm(),
    fetchListShipmentPrefix: () => fetchListShipmentPrefix(),
    setFirstPage: () => setFirstPage(),
    setSuccessSave: () => setSuccessSave(),
    addBookingCommission: () => addBookingCommission(),
    isError: false,
    isLoading: false,
    errorCause: "",
    bookingCommissionList: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: []
    },
    advanceFilterData: {
      bookingSource: { name: "", value: "" },
      appliedTo: { name: "", value: "" },
      shipmentPrefix: "",
      cityOriginCode: "",
      cityDestinationCode: "",
      shipmentProduct: "",
      commodity: ""
    },
    bookingCommissionDetail: {
      commissionId: 599,
      commissionCode: "BC599",
      commissionBookingSource: "pos",
      commissionFor: "for_client",
      commissionShipmentId: [
        {
          name: "TOKOPEDIA",
          prefix: "TKP"
        }
      ],
      commissionOriginCity: { name: "ALL", value: "ALL" },
      commissionDestinationCity: { name: "ALL", value: "ALL" },
      commissionProduct: { name: "ALL" },
      commissionCommodity: { name: "ALL", code: "ALL" },
      commissionTierBase: "chargeable_weight",
      commissionPriceTierReference: "",
      commissionPriceReference: "client",
      commissionType: "percentage",
      commissionQuantifier: "publish_rate",
      commissionStatus: "active",
      commissionCreatedAt: "2022-01-21T15:37:14+07:00",
      commissionCreatedBy: "admin",
      commissionUpdatedAt: "2022-01-21T15:37:14+07:00",
      commissionUpdatedBy: "admin",
      commissionCalculationTier: [
        { tier: 0, startAmount: "0,1", endAmount: "1", commissionAmount: "10" },
        { tier: 0, startAmount: "1,1", endAmount: "2", commissionAmount: "11" },
        { tier: 0, startAmount: "2,1", endAmount: "3", commissionAmount: "12" },
        { tier: 0, startAmount: "3,1", endAmount: "4", commissionAmount: "13" },
        {
          tier: 0,
          startAmount: "4,1",
          endAmount: "100",
          commissionAmount: "20"
        }
      ]
    },
    successSave: false,
    bookingCommissionForm: new BookingCommissionDetail(),
    editBookingCommission: () => editBookingCommission()
  }
}));
