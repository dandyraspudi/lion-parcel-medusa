export const handleError = jest.fn();
export const sendEmail = jest.fn();
export const setCloseModal = jest.fn();
export const logout = jest.fn();
export const sendLogin = jest.fn((params: any) => {
  return params.email === "ihsan" && params.password === "ihsan";
});

export const setShowHubList = jest.fn();

jest.mock("@/app/ui/controllers/AuthController", () => ({
  AuthController: {
    isLoading: false,
    errorCause: "",
    logout: () => logout(),
    handleErrorLogout: jest.fn(),
    isErrorInternetOrSystem: false,
    verificationAcountErrorMessage: false,
    isError: false,
    isverified: false,
    openModalFailed: false,
    openModalSuccess: false,
    handleError: () => handleError(),
    verificationAccount: jest.fn(),
    setError: jest.fn(),
    setVerificationAcountErrorMessage: jest.fn(),
    sendEmail: () => sendEmail(),
    isErrorForget: false,
    setCloseModal: () => setCloseModal(),
    sendLogin: (params: any) => sendLogin(params),
    setShowHubList: () => setShowHubList(),
    isErrorWrongEmail: false, // mock wrong email/username
    isErrorWrongPassword: false, // mock wrong password
    isInactiveAccount: false // mock inactive
  }
}));
