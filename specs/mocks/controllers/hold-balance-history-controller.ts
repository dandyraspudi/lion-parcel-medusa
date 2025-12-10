const HoldBalanceHistoryControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/HoldBalanceHistoryController"
);
export const getList = jest.fn();

jest.mock("@/app/ui/controllers/HoldBalanceHistoryController", () => ({
  HoldBalanceHistoryController: {
    ...HoldBalanceHistoryControllerOriginalState.HoldBalanceHistoryController,
    ...HoldBalanceHistoryControllerOriginalState.HoldBalanceHistoryController
      .store._state.data["hold-balance-history"],
    getList: () => getList()
  }
}));
