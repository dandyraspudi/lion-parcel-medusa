import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { ConfigPriceCodDetail } from "@/domain/entities/ConfigPriceCod";

const ConfigPriceCodControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/ConfigPriceCodController"
);
export const getDetail = jest.fn().mockResolvedValue(
  new ResponsePayloadV2({
    data: new ConfigPriceCodDetail()
  })
);

jest.mock("@/app/ui/controllers/ConfigPriceCodController", () => ({
  ConfigPriceCodController: {
    ...ConfigPriceCodControllerOriginalState.ConfigPriceCodController,
    ...ConfigPriceCodControllerOriginalState.ConfigPriceCodController.store
      ._state.data["config-price-cod"],
    getDetail: () => getDetail()
  }
}));
