import ProgressiveCommissionDashboard from "@/app/ui/views/progressive-commission-dashboard/index.vue";
import { mount } from "@vue/test-utils";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import { getBonusKomisiDetail } from "../../mocks/controllers/progressive-commission-dashboard-controller";
import { getProgressiveCommissionList } from "../../mocks/controllers/progressive-commission-configuration-controller";

describe("Test Progressive Commission Dashboard", () => {
  const factory = () => mount(ProgressiveCommissionDashboard);

  test("should render progressive commission dashboard", () => {
    const wrapper = factory();
    expect(getBonusKomisiDetail).toBeCalled();
    expect(getProgressiveCommissionList).toBeCalled();
    expect(wrapper).toBeDefined();
  });

  test("should go back", () => {
    history.back = jest.fn();
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(history.back).toHaveBeenCalled();
  });

  test("should set tabActive value when call changeTabs", () => {
    const wrapper = factory();
    wrapper.vm.changeTabs("bonus-komisi");
    expect(wrapper.vm.tabActive).toBe("bonus-komisi");
  });
});