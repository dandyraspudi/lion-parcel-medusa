import Page from "@/app/ui/views/dex-assessment/dashboard/components/section-table-agent-list.vue";
import { VueWrapper, mount } from "@vue/test-utils";

describe("Dex Assessment - Section Table Agent list", () => {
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
    wrapper.vm.listDataCsL1 = [
      {
        name: "Gibran",
        status: "active",
        ticketQuota: 10,
        ticketAssigned: 100,
        ticketDone: 70,
        percentageDone: 80.52,
        averageDoneMinute: 20.2,
        totalActiveMinute: 480,
      },
      {
        name: "Gibran",
        status: "inactive",
        ticketQuota: 10,
        ticketAssigned: 100,
        ticketDone: 70,
        percentageDone: 80.52,
        averageDoneMinute: 20.2,
        totalActiveMinute: 480,
      },
    ];
    await wrapper.vm.fetchListCsL1();
    wrapper.vm.onMappingListCsL1(wrapper.vm.listDataCsL1)
    expect(wrapper.vm.listDataCsL1.length).toBe(2)

    wrapper.vm.listDataCsL2 = [
        {
          name: "Gibran",
          status: "active",
          ticketQuota: 10,
          ticketAssigned: 100,
          ticketDone: 70,
          percentageDone: 80.52,
          averageDoneMinute: 20.2,
          totalActiveMinute: 480,
        },
        {
          name: "Gibran",
          status: "inactive",
          ticketQuota: 10,
          ticketAssigned: 100,
          ticketDone: 70,
          percentageDone: 80.52,
          averageDoneMinute: 20.2,
          totalActiveMinute: 480,
        },
      ];
      await wrapper.vm.fetchListCsL2();
      wrapper.vm.onMappingListCsL2(wrapper.vm.listDataCsL1)
      expect(wrapper.vm.listDataCsL2.length).toBe(2)
  });
  it("should handle filter table", () => {
    wrapper.vm.selectSortListCsL1({name: "mock", value: "mock"})
    wrapper.vm.selectSortListCsL2({name: "mock", value: "mock"})
    wrapper.vm.onSearch("mock", "l1")
    expect(wrapper.vm.filter.searchCsL1).toBe("mock")

    wrapper.vm.onSearch("mock", "l2")
    expect(wrapper.vm.filter.searchCsL2).toBe("mock")
  })
});
