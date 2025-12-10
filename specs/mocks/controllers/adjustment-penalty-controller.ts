export const setOpenModal = jest.fn();
export const updateAdjustmentPenalty = jest.fn();

jest.mock("@/app/ui/controllers/AdjustmentPenaltyController", () => ({
  AdjustmentPenaltyController: {
    isLoading: false,
    isErrorCause: "",
    adjustmentPenaltyDetail: {
      configurablePriceId: 5,
      configurablePriceName: "Stt Adjustment Penalty",
      configurablePriceType: "Stt Adjustment",
      configurablePriceDescription:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
      configurablePriceStatus: "Active",
      configurablePriceCreatedAt: "2021-05-07T11:19:45+07:00",
      configurablePriceCreatedBy: "",
      configurablePriceUpdatedAt: "2022-02-15T12:02:10+07:00",
      configurablePriceUpdatedBy: "admin",
      configurableSttAdjustment: {
        sttAdjustmentId: 1,
        sttAdjustmentConfigurableId: 5,
        penaltyAdjustedBy: "internal,consolidator-origin",
        penaltyApplyFor: "pos",
        mapPenaltyAdjustedBy: [
          {
            name: "internal",
            value: "internal"
          },
          {
            name: "consolidator-origin",
            value: "consolidator-origin"
          }
        ]
      }
    },
    getDetailAdjustmentPenalty: jest.fn(),
    updateAdjustmentPenalty: () => updateAdjustmentPenalty(),
    setOpenModal: () => setOpenModal(),
    setOpenModalSuccess: jest.fn(),
    loadingUpdate: false,
    openModal: false,
    openModalSuccess: false,
    isErrorUpdate: false,
    errorCauseUpdate: "",
    isError: false,
    isverified: false,
    openModalFailed: false
  }
}));
