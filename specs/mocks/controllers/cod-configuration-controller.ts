const CodConfigurationControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/CodConfigurationController"
);
export const getList = jest.fn();
export const create = jest.fn();
export const editCodConfiguration = jest.fn();
export const getDetailCodConfigurationRetail = jest.fn()

jest.mock("@/app/ui/controllers/CodConfigurationController", () => ({
  CodConfigurationController: {
    ...CodConfigurationControllerOriginalState.CodConfigurationController,
    ...CodConfigurationControllerOriginalState.CodConfigurationController.store
      ._state.data["cod-configuration"],
    getList: () => getList(),
    editCodConfiguration: () => editCodConfiguration,
    getDetailCodConfigurationRetail: () => getDetailCodConfigurationRetail
  }
}));
