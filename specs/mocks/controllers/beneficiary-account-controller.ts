export const validateBankAccount = jest.fn();
export const setErrorCauseValidationBank = jest.fn((value) => value);
export const createBeneficiaryAccount = jest.fn()
const BeneficiaryAccountControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/BeneficiaryAccountController"
);
export const deleteBeneficiaryAccount = jest.fn();
jest.mock("@/app/ui/controllers/BeneficiaryAccountController", () => ({
  BeneficiaryAccountController: {
    ...BeneficiaryAccountControllerOriginalState.BeneficiaryAccountController,
    ...BeneficiaryAccountControllerOriginalState.BeneficiaryAccountController
      .store._state.data["beneficiary-account"],
    validateBankAccount: () => validateBankAccount(),
    deleteBeneficiaryAccount: () => deleteBeneficiaryAccount(),
    setErrorCauseValidationBank: (value: string) => setErrorCauseValidationBank(value),
    createBeneficiaryAccount: () => createBeneficiaryAccount()
  },
}));
