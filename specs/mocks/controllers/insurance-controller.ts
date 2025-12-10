import { DetailInsurance } from "@/domain/entities/Insurance";

export const getDetailInsurance = jest.fn();
export const editInsurance = jest.fn();
export const setModalSave = jest.fn();
export const setStatusInsurance = jest.fn();

jest.mock("@/app/ui/controllers/InsuranceController", () => ({
  InsuranceController: {
    isLoading: false,
    isError: false,
    errorCause: "",
    isStatusInsurance: false,
    insurance: new DetailInsurance(),
    modalSave: false,
    modalSuccess: false,
    messageSuccess: "",
    getDetailInsurance: () => getDetailInsurance(),
    editInsurance: () => editInsurance(),
    setModalSave: () => setModalSave(),
    setStatusInsurance: () => setStatusInsurance()
  }
}));
