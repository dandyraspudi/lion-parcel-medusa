/* eslint-disable @typescript-eslint/camelcase */
import CommodityList from "@/app/ui/views/pricing/commodity/index.vue";
import DetailCommodity from "@/app/ui/views/pricing/commodity/component/detail.vue";
import EditCommodity from "@/app/ui/views/pricing/commodity/component/edit.vue";
import { mount } from "@vue/test-utils";
import {
  initListCommodities,
  fetchListCommodities,
  setStatus,
  setListToFirstPage,
  getCommodityDetail,
  setSurchargeApplicable,
  setDocumentSurcharge,
  setStatusCommodity,
  setMinimumPriceView,
  editCommodity,
  setModalSave
} from "../../../mocks/controllers/commodity-controller";

describe("Commodity list page", () => {
  test("if mounted/created, call get list commodity", () => {
    const wrapper = mount(CommodityList);
    expect(initListCommodities).toBeCalled();
    expect(wrapper.text()).toContain("ID Komoditas");
  });
  test("on request", () => {
    const wrapper = mount(CommodityList);
    wrapper.vm.onRequest();
    expect(fetchListCommodities).toBeCalled();
  });
  test("on select status", () => {
    const wrapper = mount(CommodityList);
    wrapper.vm.onSelectStatus("Active", "active");
    expect(setStatus).toBeCalled();
    expect(setListToFirstPage).toBeCalled();
    expect(wrapper.vm.statusName).toBe("Active");
    expect(fetchListCommodities).toBeCalled();
  });
});

describe("Detail commodity page", () => {
  test("if mounted/created, call get detail commodity", () => {
    const wrapper = mount(DetailCommodity);
    expect(getCommodityDetail).toBeCalled();
    expect(wrapper.text()).toContain("Tanggal Dibuat");
  });
});

describe("Update commodity page", () => {
  test("if mounted/created, call get detail commodity", () => {
    const wrapper = mount(EditCommodity);
    expect(getCommodityDetail).toBeCalled();
    expect(wrapper.text()).toContain("Ubah Komoditas");
  });
  test("set minimium price", () => {
    const wrapper = mount(EditCommodity);
    wrapper.vm.setMinimumPrice("1");
    expect(setMinimumPriceView).toBeCalled();
  });
  test("change surchange applicable", () => {
    const wrapper = mount(EditCommodity);
    wrapper.vm.changeSurchangeApplicable();
    expect(setSurchargeApplicable).toBeCalled();
    expect(wrapper.vm.openSurchangeApplicable).toBeFalsy();
  });
  test("change document surcharge", () => {
    const wrapper = mount(EditCommodity);
    wrapper.vm.changeDocumentSurcharge();
    expect(setDocumentSurcharge).toBeCalled();
    expect(wrapper.vm.openDocumentSurcharge).toBeFalsy();
  });
  test("change status commodity", () => {
    const wrapper = mount(EditCommodity);
    wrapper.vm.changeStatusCommodity();
    expect(setStatusCommodity).toBeCalled();
    expect(wrapper.vm.openStatusCommodity).toBeFalsy();
  });
  test("on open surchange applicable", () => {
    const wrapper = mount(EditCommodity);
    wrapper.vm.onOpenSurchangeApplicable();
    expect(wrapper.vm.openSurchangeApplicable).toBe(false);
    expect(setSurchargeApplicable).toBeCalled();
  });
  test("on open document surchange", () => {
    const wrapper = mount(EditCommodity);
    wrapper.vm.onOpenDocumentSurcharge();
    expect(wrapper.vm.openDocumentSurcharge).toBe(false);
    expect(setDocumentSurcharge).toBeCalled();
  });
  test("on open status commodity", () => {
    const wrapper = mount(EditCommodity);
    wrapper.vm.onOpenStatusCommodity();
    expect(wrapper.vm.openStatusCommodity).toBe(false);
    expect(setStatusCommodity).toBeCalled();
  });
  test("handler close", () => {
    const wrapper = mount(EditCommodity);
    wrapper.vm.onOpenClosePage({ path: "/master-data/commodity/537" });
    expect(wrapper.vm.isEditTerminated).toEqual(true);
    wrapper.vm.handlerClose();
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.isEditTerminated).toEqual(false);
  });
  test("modal save", () => {
    const wrapper = mount(EditCommodity);
    wrapper.vm.openModalSave();
    wrapper.vm.closeModalSave();
    expect(setModalSave).toBeCalled();
  });
});
