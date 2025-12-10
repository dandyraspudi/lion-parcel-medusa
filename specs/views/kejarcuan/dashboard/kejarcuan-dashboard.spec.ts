import { mount } from "@vue/test-utils";
import Kejarcuan from "@/app/ui/views/kejarcuan/dashboard/index.vue";

describe('Test Kejarcuan Dashboard', () => {
  const factory = () => mount(Kejarcuan);

  test("should render kejarcuan dashboard component", () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });
});
