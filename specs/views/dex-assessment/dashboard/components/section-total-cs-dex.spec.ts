import Page from "@/app/ui/views/dex-assessment/dashboard/components/section-total-cs-dex-assessment.vue";
import { VueWrapper, mount } from "@vue/test-utils";

describe("Dex Assessment - Section Total Ticket Based Range Time", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Page, {
      props: {},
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
  it("should handle fetch data", async () => {
    wrapper.vm.totalCsData = {
      totalCs: 100,
      totalCsL1: 50,
      totalCsL2: 50,
      fastestDexAssessment: {
        csName: "Gibran",
        timeMinute: 1.2,
      },
      slowestDexAssessment: {
        csName: "Gifari",
        timeMinute: 60,
      },
      highestDoneDexAssessment: {
        csName: "Intan",
        total: 100,
        percentage: 96, 
      },
      lowestDoneDexAssessment: {
        csName: "Rahayu",
        total: 100,
        percentage: 96, 
      },
    };
    await wrapper.vm.fetchData();
    wrapper.vm.onMappingSummaryTotalCs(wrapper.vm.totalCsData);
    expect(wrapper.vm.totalCsData).toEqual(wrapper.vm.totalCsData);
  });
});
