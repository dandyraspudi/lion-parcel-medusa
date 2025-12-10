import { mount } from "@vue/test-utils";
import DeliveryPerformanceSummaryCard from "@/app/ui/views/dashboard/component/client/section-delivery-performance/delivery-performance-summary-card.vue";

describe('Test Delivery Performance Summary Card', () => {
  const factory = () => mount(DeliveryPerformanceSummaryCard);

  test('should set styleLatePerformance if section is late when call onHover', () => {
    const wrapper = factory();
    wrapper.vm.onHover("late");
    expect(wrapper.vm.styleLatePerformance).toBe("");
  });

  test('should set styleLatePerformance if section is onTime when call onHover', () => {
    const wrapper = factory();
    wrapper.vm.onHover("onTime");
    expect(wrapper.vm.styleOnTimePerformance).toBe("");
  });
  
  test('should clear styleLatePerformance and styleLatePerformance when call onLeaveHover', () => {
    const wrapper = factory();
    wrapper.vm.onLeaveHover();
    expect(wrapper.vm.styleOnTimePerformance).toBe("");
    expect(wrapper.vm.styleLatePerformance).toBe("");
  });
});
