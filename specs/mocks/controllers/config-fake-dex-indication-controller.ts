import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { ConfigFakeDexIndicationDetail } from "@/domain/entities/ConfigFakeDexIndication";

const ConfigFakeDexIndicationControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/ConfigFakeDexIndicationController"
);
export const getList = jest.fn().mockResolvedValue(new ResponsePayloadV2());
export const edit = jest.fn();
export const getDetail = jest.fn().mockResolvedValue(
  new ResponsePayloadV2({
    data: new ConfigFakeDexIndicationDetail()
  })
);
export const editConfig = jest.fn().mockResolvedValue(
  new ResponsePayloadV2({
    success: true,
    code: 200,
    message: "success"
  })
)

jest.mock("@/app/ui/controllers/ConfigFakeDexIndicationController", () => ({
  ConfigFakeDexIndicationController: {
    ...ConfigFakeDexIndicationControllerOriginalState.ConfigFakeDexIndicationController,
    ...ConfigFakeDexIndicationControllerOriginalState
      .ConfigFakeDexIndicationController.store._state.data[
      "config-fake-dex-indication"
    ],
    getList: () => getList(),
    edit: () => edit(),
    getDetail: () => getDetail(),
    editConfig: ()=> editConfig()
  }
}));
