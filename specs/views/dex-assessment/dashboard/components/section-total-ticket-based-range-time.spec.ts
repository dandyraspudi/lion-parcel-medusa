import Page from "@/app/ui/views/dex-assessment/dashboard/components/section-total-ticket-based-range-time.vue";
import { VueWrapper, mount } from "@vue/test-utils";


describe("Dex Assessment - Section Total Ticket Based Range Time", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Page, {
      props: {}
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("mounted", () => {
    expect(wrapper).toBeTruthy();
  });
});
