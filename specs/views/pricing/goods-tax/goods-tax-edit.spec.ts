import { mount, shallowMount } from "@vue/test-utils";
import GoodsTaxEdit from "@/app/ui/views/pricing/goods-tax/component/edit.vue";
import { dateToDateString } from "@/app/infrastructures/misc/Utils";
import {
  getGoodsTaxDetail,
  handleError,
  setOpenSuccess,
  setOpenModal,
  editGoodsTax,
  setPeriodeEnd
} from "../../../mocks/controllers/goods-tax-controller";
import { GoodsTaxController } from "@/app/ui/controllers/GoodsTaxController";

const mockRouter = {
  push: jest.fn(),
  back: jest.fn()
};

describe("Goods tax edit page", () => {
  const factory = () =>
    shallowMount(GoodsTaxEdit, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  it("should mounted goods tax edit page", () => {
    const wrapper = factory();
    wrapper.vm.getDetailData();
    expect(getGoodsTaxDetail).toBeCalled();
    expect(wrapper.vm.tomorrow).toBeDefined();
    expect(wrapper.vm.id).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.isErrorEdit).toBeDefined();
    expect(wrapper.vm.isErrorSave).toBeDefined();
    expect(wrapper.vm.openSuccess).toBeDefined();
    expect(wrapper.vm.openSave).toBeDefined();
    expect(wrapper.vm.periodeEnd).toBeDefined();
    expect(wrapper.vm.detailData).toBeDefined();
  });
  it("should handle format date & formated date without time", () => {
    const wrapper = factory();
    const date = "2022-02-15T12:02:10+07:00";

    wrapper.vm.formatDate(date);
    expect(dateToDateString(date)).toContain("15 Februari 2022");
  });
  it("should handle func go back", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.back).toBeCalled();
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
    expect(editGoodsTax).toBeCalled();
  });
  it("should handle input date end", () => {
    const wrapper = factory();
    const date = "2022-02-15T12:02:10+07:00";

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

    wrapper.vm.isSaveable();
    wrapper.vm.setDeminimus(input);
    expect(wrapper.vm.deminimus).toBe("mock");
    wrapper.vm.setBiayaMasuk(input);
    expect(wrapper.vm.biayaMasuk).toBe("ock");
    wrapper.vm.setPPH(input);
    expect(wrapper.vm.PPH).toBe("ck");
    wrapper.vm.setPPN(input);
    expect(wrapper.vm.PPN).toBe("k");
  });
  it("should be trigger beforeRouteLeave when leave router", async () => {
    const wrapper = mount(GoodsTaxEdit);
    const to = {};
    const from = {};
    const next = jest.fn();
    await GoodsTaxEdit.beforeRouteLeave.call(wrapper.vm, to, from, next);
  });
  it("should be trigger beforeRouteLeave when leave router when is error and open modal success", async () => {
    const wrapper = mount(GoodsTaxEdit);
    GoodsTaxController.openSuccess = true;
    wrapper.vm.answer = true;

    const to = {};
    const from = {};
    const next = jest.fn();
    await GoodsTaxEdit.beforeRouteLeave.call(wrapper.vm, to, from, next);
  });
  it("should be trigger beforeRouteLeave when leave to login", async () => {
    const wrapper = mount(GoodsTaxEdit);
    const to = { name: "login" };
    const from = {};
    const next = jest.fn();
    await GoodsTaxEdit.beforeRouteLeave.call(wrapper.vm, to, from, next);
  });
});
