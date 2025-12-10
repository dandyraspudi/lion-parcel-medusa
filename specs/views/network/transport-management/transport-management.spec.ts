import ListTransportManagement from "@/app/ui/views/route/transport-management/index.vue";
import DetailTransportManagement from "@/app/ui/views/route/transport-management/component/detail.vue";
import EditTransportManagement from "@/app/ui/views/route/transport-management/component/edit.vue";
import { mount } from "@vue/test-utils";
import {
  setSearch,
  fetchTransportVendorList,
  setType,
  setStatus,
  searchAction,
  clear,
  setFirstPage,
  setNextPage,
  setPrevPage,
  getTransportDetail,
  setErrorEdit,
  setErrorVendorStatus,
  getVendorDetail,
  editTransport,
  setOpenModal
} from "../../../mocks/controllers/transport-controller";

describe("Test Transport Management list page", () => {
  test("If mounted / created, call list transport management", () => {
    const wrapper = mount(ListTransportManagement);
    expect(fetchTransportVendorList).toBeCalled();
    expect(setSearch).toBeCalled();
    expect(setType).toBeCalled();
    expect(setStatus).toBeCalled();
    expect(wrapper.vm.isFirstRequest).toBeFalsy();
    expect(wrapper.text()).toContain("ID Transportasi");
  });

  test("on search list transport management", () => {
    const wrapper = mount(ListTransportManagement);
    // on search
    wrapper.vm.onSearch("MOCK");
    expect(setSearch).toBeCalled();
    expect(searchAction).toBeCalled();
    // clear search
    wrapper.vm.clearSearch();
    expect(clear).toBeCalled();
    expect(wrapper.vm.search).toEqual("");
    expect(setFirstPage).toBeCalled();
  });

  test("select tipe transport list management", () => {
    const wrapper = mount(ListTransportManagement);
    wrapper.vm.onSelectType(
      wrapper.vm.typeData[2].name,
      wrapper.vm.typeData[2].value
    );
    expect(wrapper.vm.typeName).toEqual("Truck");
    expect(setFirstPage).toBeCalled();
    expect(wrapper.vm.onCloseTypeSelect).toBeDefined();
  });
  test("select status transport list management", () => {
    const wrapper = mount(ListTransportManagement);
    wrapper.vm.onSelectStatus(
      wrapper.vm.statusData[1].name,
      wrapper.vm.statusData[1].value
    );
    expect(wrapper.vm.statusName).toEqual("Active");
    expect(setFirstPage).toBeCalled();
    expect(wrapper.vm.onCloseStatusSelect).toBeDefined();
  });
  test("next or prev page transport list management", () => {
    const wrapper = mount(ListTransportManagement);
    wrapper.vm.nextPage();
    wrapper.vm.prevPage();
    expect(setNextPage).toBeCalled();
    expect(setPrevPage).toBeCalled();
  });
});

describe("Test Transport Management detail page", () => {
  test("If mounted / created, call detail transport management", () => {
    const wrapper = mount(DetailTransportManagement);
    expect(getTransportDetail).toBeCalled();
    expect(wrapper.text()).toContain("Nama Vendor");
  });
});

describe("Test Transport Management EDIT page", () => {
  test("If mounted / created, call detail transport management on edit page", () => {
    const wrapper = mount(EditTransportManagement);
    expect(getTransportDetail).toBeCalled();
    expect(wrapper.text()).toContain("Nama Vendor");
    expect(wrapper.text()).toContain("Status Transportasi");
  });
  test("handle error close", () => {
    const wrapper = mount(EditTransportManagement);
    wrapper.vm.handleErrorClose();
    expect(setErrorEdit).toBeCalled();
    expect(wrapper.vm.isErrorEdit).toBeFalsy();
  });
  test("handle Status", () => {
    const wrapper = mount(EditTransportManagement);
    // open status
    wrapper.vm.onOpenStatus();
    expect(wrapper.vm.openStatus).toBe(true);

    // close status
    wrapper.vm.onCloseStatus();
    expect(wrapper.vm.openStatus).toBe(false);

    // closes status activate failed
    wrapper.vm.onCloseActivateFailed();
    expect(setErrorVendorStatus).toBeCalled();

    // change status
    wrapper.vm.changeStatus();
    expect(wrapper.vm.openStatus).toBe(false);
    expect(wrapper.vm.dataDetail.status).toEqual("inactive");
  });
  test("check status vendor", () => {
    const wrapper = mount(EditTransportManagement);
    wrapper.vm.checkStatusVendor();
    expect(getVendorDetail).toBeCalled();
  });
  test("edit transport", () => {
    const wrapper = mount(EditTransportManagement);
    // open modal save
    wrapper.vm.onOpenSave();
    expect(setOpenModal).toBeCalled();
    // edit transport
    wrapper.vm._onEdit();
    expect(editTransport).toBeCalled();
  });

  test("Close when changed", () => {
    const wrapper = mount(EditTransportManagement);
    // onOpenClosePage
    wrapper.vm.onOpenClosePage({ path: "/network/transport-management/2" });
    expect(wrapper.vm.isEditTerminated).toBe(true);
    expect(wrapper.vm.newPath).toEqual("/network/transport-management/2");
    // handlerClose
    wrapper.vm.handlerClose();
    expect(wrapper.vm.isEditTerminated).toBe(false);
    expect(wrapper.vm.answer).toBe(true);

    // handlerCancelClose
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.isEditTerminated).toBe(false);
    expect(wrapper.vm.answer).toBe(false);
  });
});
