import { shallowMount } from "@vue/test-utils";
import DashboardTabs from "@/app/ui/views/dashboard/component/console/index.vue";
import { setActiveMenuTabs } from "../../../../mocks/controllers/dashboard-controller";

describe('Test Console Component', () => {
  const factory = () => shallowMount(DashboardTabs);

  test('should render console component', () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
    expect(setActiveMenuTabs).toHaveBeenCalled();
  });

  test("should call setActiveMenuTabs when call onChangeConsoleTabs", () => {
    const wrapper = factory();
    wrapper.vm.onChangeConsoleTabs("current-stt");
    expect(setActiveMenuTabs).toHaveBeenCalled();
  });
});
