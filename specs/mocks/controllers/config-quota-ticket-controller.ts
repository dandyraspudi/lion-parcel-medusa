import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { ConfigQuotaTicketDetail } from "@/domain/entities/ConfigQuotaTicket";
import { UserData } from "@/domain/entities/User";

const ConfigQuotaTicketControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/ConfigQuotaTicketController"
);
export const getList = jest.fn().mockResolvedValue(new ResponsePayloadV2());
export const editConfig = jest.fn(x => x);
export const editAccount = jest.fn(x => x);
export const getDetail = jest.fn().mockResolvedValue(
  new ResponsePayloadV2({
    data: new ConfigQuotaTicketDetail({
      userList: [
        new UserData({
          isError: false
        })
      ]
    })
  })
);

jest.mock("@/app/ui/controllers/ConfigQuotaTicketController", () => ({
  ConfigQuotaTicketController: {
    ...ConfigQuotaTicketControllerOriginalState.ConfigQuotaTicketController,
    ...ConfigQuotaTicketControllerOriginalState.ConfigQuotaTicketController
      .store._state.data["config-quota-ticket"],
    getList: () => getList(),
    editConfig: (x: any) => editConfig(x),
    editAccount: (x: any) => editAccount(x),
    getDetail: () => getDetail()
  }
}));
