import { mount } from "@vue/test-utils";
import DetailStatusCardDashboardClient from "@/app/ui/views/dashboard/component/client/component/detail-status-card-dashboard-client.vue";
import { formatPriceWithoutCurrency } from "@/app/infrastructures/misc/Utils";

jest.mock("@/app/infrastructures/misc/Utils");

describe('Test Detail Status Card Dashboard Client', () => {
  const factory = () => mount(DetailStatusCardDashboardClient, {
    props: {
      ableToClick: true,
      subValue: 0
    }
  });

  test('should render detail status card dashboard client', () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  test('should return correct formattedSubValue value', () => {
    const wrapper = factory();
    expect(wrapper.vm.formattedSubValue).toBe(formatPriceWithoutCurrency(0));
  });

  test('should set styleText and styleCard value when call onHover', () => {
    const styleText = {
      color: ""
    };
    const styleCard = {
      backgroundColor: "#F5F5F5",
      paddingLeft: "1rem",
      paddingRight: "1rem"
    };
    const wrapper = factory();
    wrapper.vm.onHover();
    expect(JSON.stringify(wrapper.vm.styleText)).toBe(JSON.stringify(styleText));
    expect(JSON.stringify(wrapper.vm.styleCard)).toBe(JSON.stringify(styleCard));
  });

  test('should clear styleText and styleCard value when call onLeaveHover', () => {
    const wrapper = factory();
    wrapper.vm.onLeaveHover();
    expect(wrapper.vm.styleText).toBe("");
    expect(wrapper.vm.styleCard).toBe("");
  });
});
