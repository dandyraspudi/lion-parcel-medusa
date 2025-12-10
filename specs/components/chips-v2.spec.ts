import { mount } from "@vue/test-utils";
import ChipsV2 from "@/app/ui/components/chips-v2/index.vue";

describe('Test Chips V2 Component', () => {
  const status = ['active', 'waiting', 'inactive', ''];

  test("should render chips v2 component", () => {
    status.forEach(element => {
      const factory = () => mount(ChipsV2, {
        props: {
          label: element
        }
      });
      const wrapper = factory();
      expect(wrapper).toBeTruthy();
    });
  });
});
