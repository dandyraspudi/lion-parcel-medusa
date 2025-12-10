import { mount } from "@vue/test-utils";
import ListVendorManagement from "@/app/ui/views/route/vendor/index.vue";
import {
  clear,
  initRequest,
  searchAction,
  selectStatusAction,
  setNextPage,
  setPrevPage
} from "../../mocks/controllers/vendor-controller";

describe("Test Vendor Management list page", () => {
  const factory = () => mount(ListVendorManagement);
  test("successfully mounted/created", () => {
    factory();
    expect(initRequest).toBeCalled();
  });
  test("successfully pagination", () => {
    const wrapper = factory();
    wrapper.vm.nextPage();
    expect(setNextPage).toBeCalled();
    wrapper.vm.prevPage();
    expect(setPrevPage).toBeCalled();
    wrapper.vm.toPage(3);
  });
  test("successfuly filtered status & search", () => {
    const wrapper = factory();
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.statusSelect).toBe(true);
    wrapper.vm.onSelectStatus("mock", "mock");
    expect(selectStatusAction).toBeCalled();
    wrapper.vm.onCloseStatusSelect();
    expect(wrapper.vm.statusSelect).toBe(false);

    wrapper.vm.onSearch("mock");
    expect(searchAction).toBeCalled();
    wrapper.vm.clearSearch();
    expect(clear).toBeCalled();
  });
  test("successfully go to detail", () => {
    const wrapper = factory();
    wrapper.vm.onClickRow({
      id: 1
    });
    expect(wrapper).toBeTruthy();
  });
});
