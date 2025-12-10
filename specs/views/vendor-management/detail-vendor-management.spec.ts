import { mount } from "@vue/test-utils";
import DetailVendorManagement from "@/app/ui/views/route/vendor/component/detail.vue";
import {
  getVendorDetail,
  handleError
} from "../../mocks/controllers/vendor-controller";

describe("Test Vendor Management Detail page", () => {
  const factory = () => mount(DetailVendorManagement);
  test("successfully mounted/created", () => {
    factory();
    expect(getVendorDetail).toBeCalled();
  });
  test("successfully routed", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    wrapper.vm.goEdit("1");
    expect(wrapper).toBeTruthy();
  });
  test("successfully handle modal error", () => {
    const wrapper = factory();
    wrapper.vm.closeModalError();
    expect(handleError).toBeTruthy();
  });
});
