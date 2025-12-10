import { shallowMount, VueWrapper } from "@vue/test-utils";
import EditBaseRate from "@/app/ui/views/pricing/base-rate/component/edit.vue";
import { BaseRateController } from "@/app/ui/controllers/BaseRateController";
import { 
  setErrorEdit, 
  setOpenSuccess, 
  setOpenModal, 
  _onEdit, 
  setPeriodeStart, 
  setPeriodeEnd,
  setRatesStatus
} from "../../../../mocks/controllers/base-rate-controller";

const mockRouter = {
  push: jest.fn()
};

describe("Test Base Rate Edit Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(EditBaseRate, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render base rate edit successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should go back when call goBack", () => {
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(
      `/tarif/base-rate/1`
    );
  });

  test("should return correct errorCause value", () => {
    expect(wrapper.vm.errorCause).toBeFalsy();
  });

  test("should call setErrorEdit when call handleErrorClose", () => {
    wrapper.vm.handleErrorClose();
    expect(setErrorEdit).toHaveBeenCalled();
  });

  test("should call setOpenSuccess when call onCloseSuccess", () => {
    wrapper.vm.onCloseSuccess();
    expect(setOpenSuccess).toHaveBeenCalled();
  });

  test("should call setOpenModal when call onOpenSave", () => {
    wrapper.vm.onOpenSave();
    wrapper.vm.onCloseSave();
    expect(setOpenModal).toHaveBeenCalled();
  });

  test("should call _onEdit when call _onEdit", () => {
    wrapper.vm._onEdit();
    expect(_onEdit).toHaveBeenCalled();
  });

  test("should return correct periodeStart value", () => {
    expect(wrapper.vm.periodeStart).toBe(BaseRateController.convertPeriodeStart);
  });

  test("should return correct periodeEnd value", () => {
    expect(wrapper.vm.periodeEnd).toBe(BaseRateController.convertPeriodeEnd);
  });

  test("should call setPeriodeStart when call inputDateStart", () => {
    wrapper.vm.inputDateStart(new Date());
    expect(setPeriodeStart).toHaveBeenCalled();
  });

  test("should call setPeriodeEnd when call inputDateEnd", () => {
    wrapper.vm.inputDateEnd(new Date());
    expect(setPeriodeEnd).toHaveBeenCalled();
  });

  test("should set isEditTerminated to true when call onOpenClosePage", () => {
    const to = {
      path: '/'
    };
    wrapper.vm.onOpenClosePage(to);
    expect(wrapper.vm.isEditTerminated).toBeTruthy();
  });

  test("should set isEditTerminated to false when call handlerClose", () => {
    wrapper.vm.handlerClose();
    expect(wrapper.vm.isEditTerminated).toBeFalsy();
  });

  test("should set answer and isEditTerminated to false when call handlerCancelClose", () => {
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.answer).toBeFalsy();
    expect(wrapper.vm.isEditTerminated).toBeFalsy();
  });

  test("should return correct ellipsisString value", () => {
    const text = 
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.";
    const ellipsisText = "Lorem Ipsum is simply dummy text of the printing a...";
    expect(wrapper.vm.ellipsisString(text)).toBe(ellipsisText);
  });

  test("should set value when call onOpenRatesStatus", () => {
    wrapper.vm.onOpenRatesStatus(true);
    expect(wrapper.vm.openRatesStatus).toBeTruthy();
  });

  test("should return correct isCacheRatesStatus value", () => {
    expect(wrapper.vm.isCacheRatesStatus).toBe(BaseRateController.isCacheRatesStatus);
  });

  test("should call setRatesStatus when call changeRatesStatus", () => {
    wrapper.vm.changeRatesStatus();
    expect(setRatesStatus).toHaveBeenCalled();
  });
})
