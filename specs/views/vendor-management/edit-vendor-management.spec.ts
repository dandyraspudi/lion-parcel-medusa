import { mount } from "@vue/test-utils";
import EditVendorManagement from "@/app/ui/views/route/vendor/component/edit.vue";
import {
  editVendor,
  getVendorDetail,
  setContractEnd,
  setContractStart,
  setModalOpenSave,
  setRoute
} from "../../mocks/controllers/vendor-controller";
import { VendorController } from "@/app/ui/controllers/VendorController";

describe("Test Vendor Management Detail page", () => {
  const factory = () => mount(EditVendorManagement);
  test("successfully mounted/created", () => {
    factory();
    expect(getVendorDetail).toBeCalled();
  });
  test("successfully routed", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(wrapper).toBeTruthy();
  });
  test("successfully handle modal route", () => {
    const wrapper = factory();
    wrapper.vm.onOpenRoute();
    VendorController.isRoute = true;
    expect(wrapper.vm.openRoute).toBe(false);
    wrapper.vm.changeRoute();
    expect(setRoute).toBeCalled();
    wrapper.vm.onOpenRoute();
    VendorController.isRoute = false;
    expect(wrapper.vm.openRoute).toBe(true);
    wrapper.vm.onCloseRoute();
    expect(wrapper.vm.openRoute).toBe(false);
  });
  test("successfully handle modal save", () => {
    const wrapper = factory();
    wrapper.vm.openModalSave();
    wrapper.vm.closeModalSave();
    expect(setModalOpenSave).toBeCalled();
  });
  test("successfully handle close", () => {
    const wrapper = factory();
    wrapper.vm.handlerClose();
    wrapper.vm.handlerCancelClose();
    wrapper.vm.onOpenClosePage("mock");
    expect(wrapper).toBeTruthy();
  });
  test("successfully handle edit & validation", () => {
    const wrapper = factory();
    wrapper.vm.validateEmail();
    wrapper.vm.validatePhoneNumber();
    expect(wrapper.vm.validEmail).toBe(true);
    wrapper.vm.inputDateStart(new Date());
    wrapper.vm.inputDateEnd(new Date());
    expect(setContractStart).toBeCalled();
    expect(setContractEnd).toBeCalled();
    wrapper.vm.formatted();
    wrapper.vm.removePrefix();
    wrapper.vm._onEdit();
    expect(editVendor).toBeCalled();
    wrapper.vm.onCloseSuccess();
  });
});
