import { ErrorMessageEntities } from "@/domain/entities/MainApp";

const MainAppControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/MainAppController"
);

export const showMessageModal = jest.fn();
export const setOpenMessageModal = jest.fn();
export const closeMessageModal = jest.fn();
export const setMessageEntities = jest.fn();
export const showErrorMessage = jest.fn();
export const setSnackbarMessage = jest.fn();
export const setSnackbarTimeout = jest.fn();
export const setSnackbar = jest.fn();
export const closeErrorMessage = jest.fn();
export const showLoading = jest.fn();
export const closeLoading = jest.fn();
export const setAutoClose = jest.fn(value => value);
export const setSnackbarPositivity = jest.fn();
export const showResponseModal = jest.fn();
export const setErrorMessageEntities = jest.fn();
export const closeResponseModal= jest.fn()

jest.mock("@/app/ui/controllers/MainAppController", () => ({
  MainAppController: {
    ...MainAppControllerOriginalState.MainAppController,
    ...MainAppControllerOriginalState.MainAppController.store._state.data[
      "app-layout"
    ],
    showMessageModal: () => showMessageModal(),
    closeMessageModal: () => closeMessageModal(),
    setMessageEntities: () => setMessageEntities(),
    setOpenMessageModal: () => setOpenMessageModal(),
    showErrorMessage: () => showErrorMessage(),
    messageEntities: {
      title: "",
      message: "",
      textCancel: "",
      textSuccess: "",
      onSubmit: "",
      onClose: {},
      image: ""
    },
    errorMessageEntities: new ErrorMessageEntities(),
    messageModal: false,
    showLoading: () => showLoading(),
    closeLoading: () => closeLoading(),
    setAutoClose: (value: boolean) => setAutoClose(value),
    setSnackbarMessage: () => setSnackbarMessage(),
    setSnackbarTimeout: () => setSnackbarTimeout(),
    setSnackbar: () => setSnackbar(),
    setSnackbarPositivity: () => setSnackbarPositivity(),
    screenSize: {
      width: 1440,
      height: 768
    },
    loadingModal: false,
    isCollapseSidebar: false,
    snackbar: false,
    closeErrorMessage: () => closeErrorMessage(),
    showResponseModal: () => showResponseModal(),
    setErrorMessageEntities: () => setErrorMessageEntities(),
    closeResponseModal: () => closeResponseModal()
  }
}));
