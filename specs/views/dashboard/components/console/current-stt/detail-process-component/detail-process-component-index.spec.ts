import { mount } from "@vue/test-utils";
import DetailProcess from "@/app/ui/views/dashboard/component/console/current-stt/detail-process-component/index.vue";

describe('Test Detail Process Component', () => {
  const factory = () => mount(DetailProcess);

  test('should set model value when call toggleAccordion', () => {
    const wrapper = factory();
    wrapper.vm.toggleAccordion();
    expect(wrapper.vm.model).toBeFalsy();
  });
});
