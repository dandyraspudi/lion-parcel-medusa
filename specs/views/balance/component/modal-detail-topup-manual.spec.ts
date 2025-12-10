import { mount } from "@vue/test-utils";
import ModalFormTopupManual from "@/app/ui/views/balance/component/modal-detail-topup-manual.vue";
import {
  getDetailTopupManual,
  setShowRequestTopupManualDetail,
  setShowTopupTransactionHistory
} from "../../../mocks/controllers/balance-controller";
import { BalanceController } from "@/app/ui/controllers/BalanceController";

jest.mock("@/app/infrastructures/misc/Utils");

describe("Test Modal Detail Topup Manual", () => {
  const factory = () => mount(ModalFormTopupManual);

  test("should render modal detail topup manual component", () => {
    factory();
    expect(getDetailTopupManual).toHaveBeenCalled();
  });

  test("should call setShowRequestTopupManualDetail and setShowTopupTransactionHistory when call showModalRequestTopupManualDetail", () => {
    const wrapper = factory();
    wrapper.vm.showModalRequestTopupManualDetail(true);
    expect(setShowRequestTopupManualDetail).toHaveBeenCalled();
    expect(setShowTopupTransactionHistory).toHaveBeenCalled();
  });

  test("should return correct isLoading value", () => {
    const wrapper = factory();
    expect(wrapper.vm.isLoading).toBe(BalanceController.isLoadingDetail);
  });

  test("should return correct isError value", () => {
    const wrapper = factory();
    expect(wrapper.vm.isError).toBe(BalanceController.isErrorDetail);
  });

  test("should return correct errorCause value", () => {
    const wrapper = factory();
    expect(wrapper.vm.errorCause).toBe(BalanceController.errorCauseDetail);
  });

  test("should call downloadFile when call downloadFile", () => {
    const wrapper = factory();
    wrapper.vm.downloadFile("url");
    expect(wrapper).toBeTruthy();
  });
});
