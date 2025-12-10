import { mount } from "@vue/test-utils";
import ClaimDetailCard from "@/app/ui/views/dashboard/component/client/section-claim/claim-detail-card.vue";
import ClaimRejectedReasonCard from "@/app/ui/views/dashboard/component/client/section-claim/claim-rejected-reason-card.vue"
import { getCorporateDashboardDeliveryData } from "../../../../../mocks/controllers/dashboard-controller";

describe('Test Claim Detail Card', () => {
  const factory = () => mount(ClaimDetailCard);

  test("should call getCorporateDashboardDeliveryData when call fetchClaimDataCorporateDashboard", () => {
    const wrapper = factory();
    wrapper.vm.fetchClaimDataCorporateDashboard();
    expect(getCorporateDashboardDeliveryData).toHaveBeenCalled();
  });

  test("should return correct formattedClaimMbg value", () => {
    const formattedClaim = "Rp0";
    const wrapper = factory();
    wrapper.vm.claimMbg = 0;
    expect(wrapper.vm.formattedClaimMbg).toBe(formattedClaim);
  });

  test("should return correct chartData value", () => {
    const chartData = [0, 0, 0, 0];
    const wrapper = factory();
    expect(JSON.stringify(wrapper.vm.chartData)).toBe(JSON.stringify(chartData));
  });

  test("should return correct chartColor value", () => {
    const chartColor = [ '#FFCB01', '#7ACB90', '#F05C72', '#8E78DB' ];
    const wrapper = factory();
    expect(JSON.stringify(wrapper.vm.chartColor)).toBe(JSON.stringify(chartColor));
  });

  test("should return correct valueProgressBar value", () => {
    const val = 50;
    const maxValue = 100;
    const valueProgressBar = (val / maxValue) * 100;
    const wrapper = factory();
    expect(wrapper.vm.valueProgressBar(val, maxValue)).toBe(valueProgressBar);
  });
});

describe('Test Claim Rejected Reason Card', () => {
  const factory = () => mount(ClaimRejectedReasonCard);

  test("should render claim rejected reason card component", () => {
    const wrapper = factory();
    expect(getCorporateDashboardDeliveryData).toHaveBeenCalled();
  });

  test("should return correct maxValueClaimReasons value", () => {
    const wrapper = factory();
    wrapper.vm.claimReasons = [];
    expect(wrapper.vm.maxValueClaimReasons).toBe(0);
  });

  test("should return correct valueProgressBar value", () => {
    const val = 50;
    const maxValue = 100;
    const valueProgressBar = (val / maxValue) * 100;
    const wrapper = factory();
    expect(wrapper.vm.valueProgressBar(val, maxValue)).toBe(valueProgressBar);
  });
});
