const ConfigPriceRtsHQControllerOriginalState = jest.requireActual(
    "@/app/ui/controllers/ConfigPriceRtsHQController"
);
  
export const editConfigPriceRtsHQ = jest.fn();
export const getDetailConfigPriceRtsHQ = jest.fn();

jest.mock("@/app/ui/controllers/ConfigPriceRtsHQController", () => ({
    ConfigPriceRtsHQController: {
        ...ConfigPriceRtsHQControllerOriginalState.ConfigPriceRtsHQController,
        ...ConfigPriceRtsHQControllerOriginalState.ConfigPriceRtsHQController.store._state.data["config-price-rtshq"],
        editConfigPriceRtsHQ: () => editConfigPriceRtsHQ,
        getDetailConfigPriceRtsHQ: () => getDetailConfigPriceRtsHQ()
    }
}));
  