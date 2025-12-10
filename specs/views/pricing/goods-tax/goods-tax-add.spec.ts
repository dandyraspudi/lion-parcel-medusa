import { mount, shallowMount } from "@vue/test-utils";
import GoodsTaxAdd from "@/app/ui/views/pricing/goods-tax/component/add.vue";
import {
  handleError,
  setOpenSuccess,
  setOpenModal,
  addGoodsTax,
  setPeriodeEnd,
  setPeriodeStart,
  getCityList,
  setIsExist,
  setErrorValidation
} from "../../../mocks/controllers/goods-tax-controller";
import { GoodsTaxController } from "@/app/ui/controllers/GoodsTaxController";

const mockRouter = {
  push: jest.fn()
};

describe("Goods tax add page", () => {
  const factory = () =>
    shallowMount(GoodsTaxAdd, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  it("should mounted goods tax edit page", () => {
    const wrapper = factory();
    expect(setPeriodeStart).toBeCalled();
    expect(setPeriodeEnd).toBeCalled();

    expect(wrapper.vm.periodeStart).toBeDefined();
    expect(wrapper.vm.periodeEnd).toBeDefined();
    expect(wrapper.vm.tomorrow).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.openSuccess).toBeDefined();
    expect(wrapper.vm.openSave).toBeDefined();
    expect(wrapper.vm.periodeEnd).toBeDefined();
    expect(wrapper.vm.disableSubmit).toBeDefined();
    expect(wrapper.vm.errorMessage).toBeDefined();
    expect(wrapper.vm.isErrorValidation).toBeDefined();
    expect(wrapper.vm.cityList).toBeDefined();
    expect(wrapper.vm.commodityList).toBeDefined();
    expect(wrapper.vm.isExist).toBeDefined();
  });
  it("should handle func go back", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith("/tarif/goods-tax/");
  });
  it("should handle func handle error close", () => {
    const wrapper = factory();
    wrapper.vm.handleErrorClose();
    expect(handleError).toBeCalled();
  });
  it("should handle func tooltip", () => {
    const wrapper = factory();
    wrapper.vm.onOpenDeminimus(true);
    expect(wrapper.vm.isOpenDeminimus).toBe(true);
    wrapper.vm.onOpenBiayaMasuk(true);
    expect(wrapper.vm.isOpenBiayaMasuk).toBe(true);
    wrapper.vm.onOpenPPH(true);
    expect(wrapper.vm.isOpenPPH).toBe(true);
    wrapper.vm.onOpenPPN(true);
    expect(wrapper.vm.isOpenPPN).toBe(true);
  });
  it("should handle save data", () => {
    const wrapper = factory();
    wrapper.vm.onCloseSuccess();
    expect(setOpenSuccess).toBeCalled();
    wrapper.vm.onOpenSave();
    wrapper.vm.onCloseSave();
    expect(setOpenModal).toBeCalled();
    wrapper.vm.onSave();
    expect(addGoodsTax).toBeCalled();
  });
  it("should handle input date end", () => {
    const wrapper = factory();
    const date = new Date();

    wrapper.vm.inputDateStart(date);
    expect(setPeriodeStart).toBeCalled();
    wrapper.vm.inputDateEnd(date);
    expect(setPeriodeEnd).toBeCalled();
  });
  it("should handle close when changed", () => {
    const wrapper = factory();
    wrapper.vm.onOpenClosePage({ path: "mock" });
    expect(wrapper.vm.isEditTerminated).toBe(true);
    wrapper.vm.handlerClose();
    expect(wrapper.vm.answer).toBe(true);
    expect(wrapper.vm.isEditTerminated).toBe(false);
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.answer).toBe(false);
    expect(wrapper.vm.isEditTerminated).toBe(false);
  });
  it("should handle func payload", () => {
    const wrapper = factory();
    const input = { target: { value: " mock" } };

    expect(wrapper.vm.isSaveable).toBeFalsy();
    wrapper.vm.setDeminimus(input);
    expect(wrapper.vm.deminimus).toBe("mock");
    wrapper.vm.setBiayaMasuk(input);
    expect(wrapper.vm.biayaMasuk).toBe("ock");
    wrapper.vm.setPPH(input);
    expect(wrapper.vm.PPH).toBe("ck");
    wrapper.vm.setPPN(input);
    expect(wrapper.vm.PPN).toBe("k");
  });

  it("should handle select commodity", () => {
    const wrapper = factory();

    wrapper.vm.onOpenCommodity();
    expect(wrapper.vm.isOpenCommodity).toBe(true);
    wrapper.vm.onCloseCommodity();
    expect(wrapper.vm.isOpenCommodity).toBe(false);
    wrapper.vm.onChooseCommodity("mock", "mock");
    expect(wrapper.vm.commodityName).toBe("mock");
    expect(wrapper.vm.commodityValue).toBe("mock");
    expect(setIsExist).toBeCalled();
    expect(setErrorValidation).toBeCalled();
  });
  it("should be trigger beforeRouteLeave when leave router", async () => {
    const wrapper = mount(GoodsTaxAdd);
    const to = {};
    const from = {};
    const next = jest.fn();
    await GoodsTaxAdd.beforeRouteLeave.call(wrapper.vm, to, from, next);
  });
  it("should be trigger beforeRouteLeave when leave router when is error and open modal success", async () => {
    const wrapper = mount(GoodsTaxAdd);
    GoodsTaxController.openSuccess = true;
    wrapper.vm.answer = true;

    const to = {};
    const from = {};
    const next = jest.fn();
    await GoodsTaxAdd.beforeRouteLeave.call(wrapper.vm, to, from, next);
  });
  it("should be trigger beforeRouteLeave when leave to login", async () => {
    const wrapper = mount(GoodsTaxAdd);
    const to = { name: "login" };
    const from = {};
    const next = jest.fn();
    await GoodsTaxAdd.beforeRouteLeave.call(wrapper.vm, to, from, next);
  });
});
