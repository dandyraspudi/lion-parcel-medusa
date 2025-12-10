import { mount, shallowMount } from "@vue/test-utils";
import AdjustmentPenaltyEdit from "@/app/ui/views/pricing/config-price/adjustment-penalty/edit.vue";
import { AdjustmentPenaltyController } from "@/app/ui/controllers/AdjustmentPenaltyController";
import { setOpenModal, updateAdjustmentPenalty } from "../../../../mocks/controllers/adjustment-penalty-controller";
import { dateToDateString } from "@/app/infrastructures/misc/Utils";

const mockRouter = {
  push: jest.fn()
};

describe("test adjustment penalty edit", () => {
  const factory = () =>
    shallowMount(AdjustmentPenaltyEdit, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  test("should mounted adjustment penalty edit", () => {
    const wrapper = factory();
    wrapper.vm.getDetailAdjustment();
    expect(wrapper.vm.dataDetail).toBeDefined();
    expect(wrapper.vm.isDisabled).toBeDefined();
    expect(wrapper.vm.isEditTerminated).toBeDefined();
    expect(wrapper.vm.answer).toBeDefined();
    expect(wrapper.vm.newPath).toBeDefined();
    expect(wrapper.vm.modalSave).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.isValidate).toBeDefined();
    expect(wrapper.vm.penaltyAdjustedBys).toBeDefined();
    expect(wrapper.vm.penaltyApplyList).toBeDefined();
    expect(wrapper.vm.isOpenPenaltyApply).toBeDefined();
    expect(wrapper.vm.openStatusConfigurableNonAktif).toBeDefined();
    expect(wrapper.vm.openStatusConfigurableAktif).toBeDefined();
    expect(wrapper.vm.modalSuccess).toBeDefined();
  });

  test("should go back", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(
      `/tarif/configurable-price/adjustment-penalty/1`
    );
  });

  test("should handle close success page", () => {
    const wrapper = factory();
    wrapper.vm.onCloseSuccess();
    expect(mockRouter.push).toHaveBeenCalledWith(
      `/tarif/configurable-price/adjustment-penalty/1`
    );
  });

  test("should handle on open & close page", () => {
    const wrapper = factory();
    wrapper.vm.onOpenClosePage({ path: "mock" });
    expect(wrapper.vm.isEditTerminated).toBe(true);
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.answer).toBe(false);
    expect(wrapper.vm.isEditTerminated).toBe(false);
    wrapper.vm.handlerClose();
    expect(wrapper.vm.answer).toBe(true);
    expect(wrapper.vm.isEditTerminated).toBe(false);
  });

  test("should handle on open & close select penalty apply", () => {
    const wrapper = factory();
    wrapper.vm.onOpenSelectPenaltyApply();
    expect(wrapper.vm.isOpenPenaltyApply).toBe(true);
    wrapper.vm.onCloseSelectPenaltyApply();
    expect(wrapper.vm.isOpenPenaltyApply).toBe(false);
    wrapper.vm.onOpenStatusConfigurablePrice();
  });

  test("should handle change status config price non aktif", () => {
    const wrapper = factory();
    wrapper.vm.onOpenStatusConfigurablePrice();
    wrapper.vm.changeStatusConfigurableNonAktif();
    wrapper.vm.onCloseStatusConfigurableNonAktif();
    expect(wrapper.vm.openStatusConfigurableNonAktif).toBe(false);
    expect(wrapper.vm.dataDetail.configurablePriceStatus).toBe("Inactive");
  });

  test("should handle change status config price aktif", () => {
    const wrapper = factory();
    wrapper.vm.onOpenStatusConfigurablePrice();
    wrapper.vm.changeStatusConfigurableAktif();
    wrapper.vm.onCloseStatusConfigurableAktif();
    expect(wrapper.vm.openStatusConfigurableAktif).toBe(false);
    expect(wrapper.vm.dataDetail.configurablePriceStatus).toBe("Active");
  });

  test("should handle confirmation save", () => {
    const wrapper = factory();
    wrapper.vm.confirmation();
    wrapper.vm.onOpenConfirmation();
    expect(setOpenModal).toBeCalled();
    wrapper.vm.onCloseConfirmation();
    expect(setOpenModal).toBeCalled();
  });

  test("should handle format date", () => {
    const wrapper = factory();
    const date = "2022-02-15T12:02:10+07:00";
    wrapper.vm.formatDate(date);
    expect(dateToDateString(date)).toBe("15 Februari 2022");
  });

  test("should handle submit update data", () => {
    const wrapper = factory();
    wrapper.vm.update();
    expect(updateAdjustmentPenalty).toBeCalled();
  });
  it("should be trigger beforeRouteLeave when leave router", async () => {
    const wrapper = mount(AdjustmentPenaltyEdit);
    const to = {};
    const from = {};
    const next = jest.fn();
    await AdjustmentPenaltyEdit.beforeRouteLeave.call(
      wrapper.vm,
      to,
      from,
      next
    );
  });
  it("should be trigger beforeRouteLeave when leave router when is open modal success", async () => {
    const wrapper = mount(AdjustmentPenaltyEdit);
    AdjustmentPenaltyController.openModalSuccess = true;
    const to = {};
    const from = {};
    const next = jest.fn();
    await AdjustmentPenaltyEdit.beforeRouteLeave.call(
      wrapper.vm,
      to,
      from,
      next
    );
  });
  it("should be trigger beforeRouteLeave when leave to login", async () => {
    const wrapper = mount(AdjustmentPenaltyEdit);
    const to = { name: "login" };
    const from = {};
    const next = jest.fn();
    await AdjustmentPenaltyEdit.beforeRouteLeave.call(
      wrapper.vm,
      to,
      from,
      next
    );
  });
});
