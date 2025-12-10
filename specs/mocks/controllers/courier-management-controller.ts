const CourierManagementControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/CourierManagementController"
);
export const getList = jest.fn();
export const downloadFile = jest.fn();
export const getDetail = jest.fn();
export const createCourier = jest.fn();
export const editCourier = jest.fn();

jest.mock("@/app/ui/controllers/CourierManagementController", () => ({
  CourierManagementController: {
    ...CourierManagementControllerOriginalState.CourierManagementController,
    ...CourierManagementControllerOriginalState.CourierManagementController
      .store._state.data["courier-management"],
    getList: () => getList(),
    createCourier: () => createCourier(),
    downloadFile: () => downloadFile(),
    getDetail: () => getDetail(),
    editCourier: () => editCourier(),
  }
}));
