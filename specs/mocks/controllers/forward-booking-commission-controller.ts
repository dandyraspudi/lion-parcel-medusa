export const editForwardBookingCommission = jest.fn();

jest.mock("@/app/ui/controllers/ForwardBookingCommissionController", () => ({
  ForwardBookingCommissionController: {
    isLoading: false,
    isErrorCause: "",
    getDetailForwardBookingCommission: jest.fn(),
    editForwardBookingCommission: () => editForwardBookingCommission(),
    setCommissionAppliedTo: jest.fn(),
    setCommissionShipmentPrefix: jest.fn(),
    disabledShipmentPrefix: ["T1", "TKLP", "B1", "B2", "TKP-01"],
    openModal: false,
    openModalSuccess: false,
    isErrorUpdate: false,
    errorCauseUpdate: "",
    isError: false,
    isverified: false,
    openModalFailed: false,
    availableShipmentPrefix: [
      "AG",
      "AI",
      "DO",
      "TKP-01",
      "AD",
      "ACA",
      "T1",
      "AO",
      "ACB",
      "TKLP",
      "AP",
      "ACR",
      "B1",
      "AS",
      "CCR",
      "B2"
    ],
    forwardBookingCommissionDetail: {
      id: 6,
      configurablePriceName: "Forward Booking Commission",
      configurablePriceType: "Forward Booking Commission",
      configurablePriceDescription: "Untuk Perhitungan Forward Rate Commission",
      configurablePriceStatus: "Active",
      configurablePriceCreatedAt: "2022-05-18T15:56:39+07:00",
      configurablePriceCreatedBy: "",
      configurablePriceUpdatedAt: "2023-01-02T23:31:42+07:00",
      configurablePriceUpdatedBy: "elytha",
      configurablePriceForwardBookingCommission: {
        commissionId: 1,
        commission: "10",
        commissionReference: "total_harga_forward_rate",
        commissionType: "percentage",
        commissionParameter: "origin_forward_rate,destination_forward_rate",
        commissionAppliedTo: "shipment,client,retail",
        commissionPrefix: "DO,AI,ACA,ACB,AO,AP,AS,ACR,CCR,AD"
      }
    }
  }
}));
