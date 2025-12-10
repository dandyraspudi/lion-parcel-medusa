import { VueWrapper, mount } from "@vue/test-utils";
import Page from "@/app/ui/views/dex-assessment/dashboard/components/section-total-ticket-dispute.vue";
import { SectionTotalTicketData } from "@/domain/entities/DexAssessment";

describe("Dex Assessment - Section Total Ticket Dispute L2", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Page, {
      props: {
        progress: [
          new SectionTotalTicketData({
            key: "ticketTotal",
            value: 100
          })
        ],
        duration: [
          new SectionTotalTicketData(),
          new SectionTotalTicketData(),
          new SectionTotalTicketData(),
          new SectionTotalTicketData()
        ]
      },
      slots: {
        default: "Default Slots"
      }
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("mounted", () => {
    expect(wrapper).toBeTruthy();

    expect(wrapper.vm.endValue).toBe(100);
    expect(wrapper.vm.durationData.length).toBe(2);
  });
});
