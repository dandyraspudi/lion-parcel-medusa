import { mount } from "@vue/test-utils";
import CurrentStt from "@/app/ui/views/dashboard/component/console/current-stt/index.vue";
import LayoutCard from "@/app/ui/views/dashboard/component/console/current-stt/cycle-component/layout-card.vue";
import { getCutOffConsoleOutgoingStt, getListPosFollowUpDashboard, initTable, setActiveMenuTabs } from "../../../../../mocks/controllers/dashboard-controller";

describe('Test Current Stt Component', () => {
  const factory = () => mount(CurrentStt);

  test('should render current stt component', () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
    expect(setActiveMenuTabs).toHaveBeenCalled();
    expect(initTable).toHaveBeenCalled();
    expect(getCutOffConsoleOutgoingStt).toHaveBeenCalled();
    expect(getListPosFollowUpDashboard).toHaveBeenCalled();
  });

  test('should call setActiveMenuTabs when call onChangeConsoleTabs', () => {
    const wrapper = factory();
    wrapper.vm.onChangeConsoleTabs("current-stt");
    expect(setActiveMenuTabs).toHaveBeenCalled();
  });
});

describe('Test Layout Card Component', () => {
  const factory = () => mount(LayoutCard);

  test('should render layout card component', () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  test('should return correct styles value', () => {
    const styles = {backgroundColor: 'bg-', iconColor: 'text-white'};
    const wrapper = factory();
    expect(JSON.stringify(wrapper.vm.styles)).toBe(JSON.stringify(styles));
  });
});
