import ExchangeRateList from "@/app/ui/views/pricing/exchange-rate/index.vue";
import ExchangeRateDetail from "@/app/ui/views/pricing/exchange-rate/component/detail.vue";
import ExchangeRateEdit from "@/app/ui/views/pricing/exchange-rate/component/edit.vue";
import ExchangeRateAdd from "@/app/ui/views/pricing/exchange-rate/component/add.vue";
import {
  initExchangeRates,
  fetchExchangeRate,
  setStatusAction,
  setFromAction,
  getDetailExchange,
  setOpenModal,
  setErrorEdit,
  setOpenModalSuccess,
  _onEditExchange,
  setPeriodeStart,
  setPeriodeEnd,
  setErrorValidation,
  _onAddExchangeRate,
  handleError
} from "../../../mocks/controllers/exchange-controller";
import { mount } from "@vue/test-utils";

describe("Exchange Rate List Page", () => {
  test("if mounted/created, call get list exchange rate", () => {
    const wrapper = mount(ExchangeRateList);
    expect(initExchangeRates).toBeCalled();
    expect(wrapper.vm.onClickRow).toBeDefined();
    expect(wrapper.vm.toPageAdd).toBeDefined();
    // expect(wrapper.text()).toContain("Semua Kurs Awal");
  });
  test("if on request, call get list exchange rate", () => {
    const wrapper = mount(ExchangeRateList);
    wrapper.vm.onRequest();
    expect(fetchExchangeRate).toBeCalled();
  });
  test("on select status exchange rate", () => {
    const wrapper = mount(ExchangeRateList);
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.statusSelect).toEqual(true);
    wrapper.vm.onSelectStatus("Pending", "pending");
    expect(wrapper.vm.statusName).toEqual("Pending");
    expect(wrapper.vm.statusSelect).toEqual(false);
    expect(setStatusAction).toBeCalled();
  });
  test("on select kurs awal", () => {
    const wrapper = mount(ExchangeRateList);
    wrapper.vm.onOpenKursAwalSelect();
    expect(wrapper.vm.kursAwalSelect).toEqual(true);
    wrapper.vm.onSelectKursAwal("USD", "usd");
    expect(wrapper.vm.kursAwalName).toEqual("USD");
    expect(wrapper.vm.kursAwalSelect).toEqual(false);
    expect(setFromAction).toBeCalled();
  });
  test("on select kurs tukar", () => {
    const wrapper = mount(ExchangeRateList);
    wrapper.vm.onOpenKursTukarSelect();
    expect(wrapper.vm.kursTukarSelect).toEqual(true);
    wrapper.vm.onSelectKursTukar("IDR", "IDR");
    expect(wrapper.vm.kursTukarName).toEqual("IDR");
    expect(wrapper.vm.kursTukarSelect).toEqual(false);
    expect(setFromAction).toBeCalled();
  });
});

describe("Exchange Rate Detail Page", () => {
  test("if mounted/created, call get detail exchange rate", () => {
    const wrapper = mount(ExchangeRateDetail);
    expect(getDetailExchange).toBeCalled();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
  });
});

describe("Exchange Rate Edit Page", () => {
  test("if mounted/created, call get detail exchange rate", () => {
    const wrapper = mount(ExchangeRateEdit);
    expect(getDetailExchange).toBeCalled();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.formatted).toBeDefined();
  });
  test("handle open/close modal", () => {
    const wrapper = mount(ExchangeRateEdit);
    // modal save
    wrapper.vm.onOpenSave();
    wrapper.vm.onCloseSave();
    expect(setOpenModal).toBeCalled();
    //  error edit
    wrapper.vm.handleErrorClose();
    expect(setErrorEdit).toBeCalled();
    expect(wrapper.vm.isErrorEdit).toEqual(false);
    // close modal success
    wrapper.vm.onCloseSuccess();
    expect(setOpenModalSuccess).toBeCalled();
  });
  test("filter input add object", () => {
    const wrapper = mount(ExchangeRateEdit);
    wrapper.vm.filterInputAddObject({ target: { value: "0" } });
    expect(wrapper.vm.addObject).toEqual("");
  });
  test("call edit exchange rate", () => {
    const wrapper = mount(ExchangeRateEdit);
    wrapper.vm._onEdit();
    expect(_onEditExchange).toBeCalled();
  });
  test("close when changed", () => {
    const wrapper = mount(ExchangeRateEdit);
    // handle open close page
    wrapper.vm.onOpenClosePage({ path: "/tarif/exchange-rate/15" });
    expect(wrapper.vm.isEditTerminated).toEqual(true);
    expect(wrapper.vm.newPath).toEqual("/tarif/exchange-rate/15");
    // handler Close
    wrapper.vm.handlerClose();
    expect(wrapper.vm.isEditTerminated).toEqual(false);
    expect(wrapper.vm.answer).toEqual(true);
    // handler Cancel Close
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.answer).toEqual(false);
    expect(wrapper.vm.isEditTerminated).toEqual(false);
  });
  test("action input date", () => {
    const wrapper = mount(ExchangeRateEdit);
    // input Date Start
    wrapper.vm.inputDateStart(new Date());
    expect(setPeriodeStart).toBeCalled();
    expect(wrapper.vm.invalidStartDate).toBe(false);
    // input Date End
    wrapper.vm.inputDateEnd(new Date());
    expect(setPeriodeEnd).toBeCalled();
    expect(wrapper.vm.invalidStartDate).toBe(false);
  });
});

describe("Exchange Rate Add Page", () => {
  test("if mounted/created, call set Error Validation", () => {
    const wrapper = mount(ExchangeRateAdd);
    expect(setErrorValidation).toBeCalled();
    expect(wrapper.text()).toContain("Nilai Kurs Awal");
    expect(_onAddExchangeRate).toBeDefined();
  });
  test("on select kurs awal", () => {
    const wrapper = mount(ExchangeRateAdd);
    wrapper.vm.onSelectKursAwal({ name: "INDONESIA - IDR", value: "IDR" });
    expect(wrapper.vm.kursAwal.value).toEqual("IDR");
    expect(wrapper.vm.kursAwal.name).toEqual("INDONESIA - IDR");
  });
  test("on select kurs tukar", () => {
    const wrapper = mount(ExchangeRateAdd);
    wrapper.vm.onOpenKursTukarSelect();
    expect(wrapper.vm.kursTukarSelect).toEqual(true);
    wrapper.vm.onSelectKursTukar("IDR", "IDR");
    expect(wrapper.vm.kursTukarName).toEqual("IDR");
    expect(wrapper.vm.kursTukarValue).toEqual("IDR");
    expect(wrapper.vm.kursTukarSelect).toEqual(false);
  });
  test("close when changed", () => {
    const wrapper = mount(ExchangeRateAdd);
    // handle open close page
    wrapper.vm.onOpenClosePage({ path: "/tarif/exchange-rate" });
    expect(wrapper.vm.isEditTerminated).toEqual(true);
    expect(wrapper.vm.newPath).toEqual("/tarif/exchange-rate");
    // handler Close
    wrapper.vm.handlerClose();
    expect(wrapper.vm.isEditTerminated).toEqual(false);
    expect(wrapper.vm.answer).toEqual(true);
    // handler Cancel Close
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.answer).toEqual(false);
    expect(wrapper.vm.isEditTerminated).toEqual(false);
  });
  test("action input date", () => {
    const wrapper = mount(ExchangeRateAdd);
    // input Date Start
    wrapper.vm.inputDateStart(new Date());
    expect(setPeriodeStart).toBeCalled();
    expect(wrapper.vm.invalidStartDate).toBe(false);
    // input Date End
    wrapper.vm.inputDateEnd(new Date());
    expect(setPeriodeEnd).toBeCalled();
    expect(wrapper.vm.invalidStartDate).toBe(false);
  });
  test("handle open/close modal", () => {
    const wrapper = mount(ExchangeRateAdd);
    // modal save
    wrapper.vm.onOpenSave();
    wrapper.vm.onCloseSave();
    expect(setOpenModal).toBeCalled();
    //  error edit
    wrapper.vm.handleErrorClose();
    expect(handleError).toBeCalled();
    // close modal success
    wrapper.vm.onCloseSuccess();
    expect(wrapper.text()).toContain("berhasil dibuat");
  });
});
