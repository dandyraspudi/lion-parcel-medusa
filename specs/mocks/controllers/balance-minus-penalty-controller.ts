import {
  BalanceMinusPenaltyDetail,
  BalancePenaltyNotification,
  NotificationsAll
} from "@/domain/entities/BalanceMinusPenalty";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

const BalanceMinusPenaltyControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/BalanceMinusPenaltyController"
);
export const getList = jest.fn().mockResolvedValue(
  new ResponsePayloadV2({
    data: [new BalanceMinusPenaltyDetail()]
  })
);
export const getDetail = jest.fn().mockResolvedValue(
  new ResponsePayloadV2({
    data: new BalanceMinusPenaltyDetail()
  })
);
export const edit = jest.fn().mockResolvedValue(true);
export const getAllNotifications = jest.fn().mockResolvedValue([new NotificationsAll()]);
export const getBalancePenaltyNotification = jest
  .fn()
  .mockResolvedValue(new BalancePenaltyNotification());

jest.mock("@/app/ui/controllers/BalanceMinusPenaltyController", () => ({
  BalanceMinusPenaltyController: {
    ...BalanceMinusPenaltyControllerOriginalState.BalanceMinusPenaltyController
      .store._state.data["balance-minus-penalty"],
    getList: () => getList(),
    getAllNotifications: () => getAllNotifications(),
    getDetail: () => getDetail(),
    edit: () => edit(),
    getBalancePenaltyNotification: () => getBalancePenaltyNotification()
  }
}));
