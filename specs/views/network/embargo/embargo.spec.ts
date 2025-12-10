import EmbargoList from "@/app/ui/views/route/embargo/index.vue";
import DetailEmbargo from "@/app/ui/views/route/embargo/component/detail.vue";
import AddEmbargo from "@/app/ui/views/route/embargo/component/add.vue";
import EditEmbargo from "@/app/ui/views/route/embargo/component/edit.vue";
import { mount } from "@vue/test-utils";
import {
  _onGetList,
  setStatus,
  setSearch,
  _onGetDetail,
  getCityOriginList,
  getCityDestinationList,
  getProductList,
  getCommodityList,
  setResetPeriodeEnd,
  setResetPeriodeStart,
  _onAdd,
  setPeriodeStart,
  setPeriodeEnd,
  setResetPeriodeTimeEnd,
  setResetPeriodeTimeStart
} from "../../../mocks/controllers/embargo-controller";
describe("Embargo list page", () => {
  test("if mounted/created, call get list commodity", () => {
    const wrapper = mount(EmbargoList);
    expect(_onGetList).toBeCalled();
    expect(wrapper.text()).toContain("ID Embargo");
  });
  test("on reload", () => {
    const wrapper = mount(EmbargoList);
    wrapper.vm.onReload();
    expect(_onGetList).toBeCalled();
  });
  test("on select status", () => {
    const wrapper = mount(EmbargoList);
    wrapper.vm.onSelectStatus("Active", "active");
    expect(wrapper.vm.statusName).toBe("Active");
    expect(setStatus).toBeCalled();
    expect(_onGetList).toBeCalled();
  });
  test("on search", () => {
    const wrapper = mount(EmbargoList);
    wrapper.vm.onSearch("embargo");
    // clear search
    wrapper.vm.clearSearch();
    expect(setSearch).toBeCalled();
    expect(_onGetList).toBeCalled();
  });
});

describe("Detail embargo page", () => {
  test("if mounted/created, call get detail embargo", () => {
    const wrapper = mount(DetailEmbargo);
    expect(_onGetDetail).toBeCalled();
    expect(wrapper.text()).toContain("Tanggal Dibuat");
  });
});

describe("Add embargo page", () => {
  test("If mounted/created, call list commodity, call product call origin and destination city", () => {
    const wrapper = mount(AddEmbargo);
    expect(getCommodityList).toBeCalled();
    expect(getCityOriginList).toBeCalled();
    expect(getCityDestinationList).toBeCalled();
    expect(getProductList).toBeCalled();
    expect(setResetPeriodeEnd).toBeCalled();
    expect(setResetPeriodeStart).toBeCalled();
    expect(wrapper.text()).toContain("Periode Embargo");
  });
  test("on create add embargo", () => {
    const wrapper = mount(AddEmbargo);
    wrapper.vm._onCreate();
    expect(_onAdd).toBeCalled();
  });
  test("handler close", () => {
    const wrapper = mount(AddEmbargo);
    wrapper.vm.onOpenClosePage({ path: "/network/embargo" });
    expect(wrapper.vm.isEditTerminated).toEqual(true);
    wrapper.vm.handlerClose();
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.isEditTerminated).toEqual(false);
  });
  test("convert date time", () => {
    const wrapper = mount(AddEmbargo);
    wrapper.vm.convertDateTime(
      new Date("2024-01-05T14:48:00.000Z"),
      new Date("2024-01-05T14:48:00.000Z")
    );
    wrapper.vm.inputDateStartTime(new Date("2024-01-05T14:48:00.000Z"));
    wrapper.vm.inputDateEndTime(new Date("2024-01-05T14:48:00.000Z"));
  });
});

describe("Edit embargo page", () => {
  test("If mounted/created, call list commodity, call product call origin and destination city", () => {
    const wrapper = mount(EditEmbargo);
    expect(_onGetDetail).toBeCalled();
    expect(getCommodityList).toBeCalled();
    expect(getCityOriginList).toBeCalled();
    expect(getCityDestinationList).toBeCalled();
    expect(getProductList).toBeCalled();
    expect(wrapper.text()).toContain("Detail Produk");
  });
  test("handler close", () => {
    const wrapper = mount(EditEmbargo);
    wrapper.vm.onOpenClosePage({ path: "/network/embargo" });
    expect(wrapper.vm.isEditTerminated).toEqual(true);
    wrapper.vm.handlerClose();
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.isEditTerminated).toEqual(false);
  });
  test("set periode date", () => {
    const wrapper = mount(EditEmbargo);
    wrapper.vm.inputDateStart("");
    expect(setPeriodeStart).toBeCalled();
    wrapper.vm.inputDateEnd("");
    expect(setPeriodeEnd).toBeCalled();
  });
  test("convert date time", () => {
    const wrapper = mount(EditEmbargo);
    wrapper.vm.convertDateTime(
      new Date("2024-01-05T14:48:00.000Z"),
      new Date("2024-01-05T14:48:00.000Z")
    );
    wrapper.vm.inputDateEndTime(new Date("2024-01-05T14:48:00.000Z"));
  });
});
