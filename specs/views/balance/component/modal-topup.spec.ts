import { mount } from "@vue/test-utils";
import ModalTopup from "@/app/ui/views/balance/component/modal-topup.vue";
import { checkRolePermission } from "@/app/infrastructures/misc/Utils";

describe('Test Modal Topup', () => {
  const factory = () => mount(ModalTopup);

  test("should render modal topup component", () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  test("should return correct filteredTabs value", () => {
    const wrapper = factory();
    const filteredTabs = wrapper.vm.tabs.filter((tab: any) => {
      return checkRolePermission(tab.permission);
    });
    expect(JSON.stringify(wrapper.vm.filteredTabs)).toBe(JSON.stringify(filteredTabs));
  });

  test("should set activeTab value when call changeTabs", () => {
    const value = "va";
    const wrapper = factory();
    wrapper.vm.changeTabs(value);
    expect(wrapper.vm.activeTab).toBe(value);
  });
});
