import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { ServiceDelayDetail } from "@/domain/entities/ServiceDelay";

const ServiceDelayControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/ServiceDelayController"
);
export const getList = jest.fn();
export const create = jest.fn();
export const getDetail = jest.fn().mockResolvedValue(
  new ResponsePayloadV2({
    data: new ServiceDelayDetail()
  })
);

jest.mock("@/app/ui/controllers/ServiceDelayController", () => ({
  ServiceDelayController: {
    ...ServiceDelayControllerOriginalState.ServiceDelayController,
    ...ServiceDelayControllerOriginalState.ServiceDelayController.store._state
      .data["service-delay"],
    getList: () => getList(),
    create: () => create(),
    getDetail: () => getDetail()
  }
}));
