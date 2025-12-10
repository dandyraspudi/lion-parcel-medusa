import { mount } from "@vue/test-utils";
import ClaimDetail from "@/app/ui/views/claim/detail/card-status-claim.vue";
import { detailData } from "./props";

describe("test claim detail section card status", () => {
  const factory = () =>
    mount(ClaimDetail, {
      propsData: {
        detailData: detailData
      }
    });

  test("it should mounted", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain("Status Klaim");
    expect(wrapper.vm.sortingArray).toBeDefined();
  });

  test("it return icon timeline", () => {
    const wrapper = factory();

    const paramPaid = "Paid";
    wrapper.vm.iconTimeline(paramPaid);
    expect(wrapper.vm.iconTimeline(paramPaid)).toBe("check-white");

    const paramReject = "Reject";
    wrapper.vm.iconTimeline(paramReject);
    expect(wrapper.vm.iconTimeline(paramReject)).toBe("x-white");

    const paramApprove = "Approve";
    wrapper.vm.iconTimeline(paramApprove);
    expect(wrapper.vm.iconTimeline(paramApprove)).toBe("task-white");

    const paramPending = "Pending";
    wrapper.vm.iconTimeline(paramPending);
    expect(wrapper.vm.iconTimeline(paramPending)).toBe("exclamation-white");

    const paramWorking = "Working";
    wrapper.vm.iconTimeline(paramWorking);
    expect(wrapper.vm.iconTimeline(paramWorking)).toBe("time-white");

    const paramNew = "New";
    wrapper.vm.iconTimeline(paramNew);
    expect(wrapper.vm.iconTimeline(paramNew)).toBe("shield-white");

    const paramDefault = "Default";
    wrapper.vm.iconTimeline(paramDefault);
    expect(wrapper.vm.iconTimeline(paramDefault)).toBe("check-white");
  });

  test("it return icon background", () => {
    const wrapper = factory();

    const paramPaid = "Paid";
    wrapper.vm.iconBackgroundColor(paramPaid);
    expect(wrapper.vm.iconBackgroundColor(paramPaid)).toBe("#B82025");

    const paramReject = "Reject";
    wrapper.vm.iconBackgroundColor(paramReject);
    expect(wrapper.vm.iconBackgroundColor(paramReject)).toBe("#B82025");

    const paramApprove = "Approve";
    wrapper.vm.iconBackgroundColor(paramApprove);
    expect(wrapper.vm.iconBackgroundColor(paramApprove)).toBe("#D4D5D8");

    const paramPending = "Pending";
    wrapper.vm.iconBackgroundColor(paramPending);
    expect(wrapper.vm.iconBackgroundColor(paramPending)).toBe("#D4D5D8");

    const paramWorking = "Working";
    wrapper.vm.iconBackgroundColor(paramWorking);
    expect(wrapper.vm.iconBackgroundColor(paramWorking)).toBe("#D4D5D8");

    const paramNew = "New";
    wrapper.vm.iconBackgroundColor(paramNew);
    expect(wrapper.vm.iconBackgroundColor(paramNew)).toBe("#D4D5D8");

    const paramDefault = "Default";
    wrapper.vm.iconBackgroundColor(paramDefault);
    expect(wrapper.vm.iconBackgroundColor(paramDefault)).toBe("#B82025");
  });

  test("it should formated date", () => {
    const date = "2022-09-24T12:39:50+07:00";
    const wrapper = factory();
    const formattedDate = wrapper.vm.formatDate(date);
    expect(formattedDate).toBeDefined();
  });
});
