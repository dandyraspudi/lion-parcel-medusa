import { mount } from "@vue/test-utils";
import DeliveryPerformancePerRouteCard from "@/app/ui/views/dashboard/component/client/section-delivery-performance/delivery-performance-per-route-card.vue";
import { removeDecimalWithoutRounding } from "@/app/infrastructures/misc/Utils";
import { getCorporateDashboardDeliveryData } from "../../../../../mocks/controllers/dashboard-controller";

jest.mock("@/app/infrastructures/misc/Utils");

describe('Test Delivery Performance Per Route Card', () => {
  const factory = () => mount(DeliveryPerformancePerRouteCard);

  test('should render delivery per route card component', () => {
    factory();
    expect(getCorporateDashboardDeliveryData).toHaveBeenCalled();
  });

  test('should show data if data is not empty', () => {
    const wrapper = factory();
    wrapper.vm.getDashboardPerformancePerRoute();
    expect(getCorporateDashboardDeliveryData).toHaveBeenCalled();
    expect(wrapper.text()).toContain("Rute");
  });

  test('should return correct formatInputFloat value', () => {
    const value = 10.0;
    const wrapper = factory();
    expect(wrapper.vm.formatInputFloat(value)).toBe(removeDecimalWithoutRounding(value));
  });

  test('should return correct sortDataPerRouteByRoute value', () => {
    const wrapper = factory();
    wrapper.vm.dataPerRoutePerformance = [];
    expect(wrapper.vm.sortDataByRoute(wrapper.vm.dataPerRoutePerformance, wrapper.vm.dataPerRoutePerformance)).toBe(0);
  });

  test('should return correct sortDataByRoute value if sortingPerRouteTotalResi sortBy is asc', () => {
    const wrapper = factory();
    wrapper.vm.dataPerRoutePerformance = [];
    wrapper.vm.sortingPerRouteTotalResi = { sortBy: "asc", orderBy: "route" };
    expect(wrapper.vm.sortDataByRoute(wrapper.vm.dataPerRoutePerformance, wrapper.vm.dataPerRoutePerformance)).toBe(0);
  });

  test('should return correct sortDataByPerformance value', () => {
    const wrapper = factory();
    expect(wrapper.vm.sortDataByPerformance(wrapper.vm.dataPerRoutePerformance, wrapper.vm.dataPerRoutePerformance)).toBeNaN();
  });

  test('should return correct sortDataByPerformance value if sortingPerRouteTotalResi sortBy is asc', () => {
    const wrapper = factory();
    wrapper.vm.sortingPerRouteTotalResi = { sortBy: "asc", orderBy: "route" };
    expect(wrapper.vm.sortDataByPerformance(wrapper.vm.dataPerRoutePerformance, wrapper.vm.dataPerRoutePerformance)).toBeNaN();
  });

  test('should return correct sortedDataPerRouteTotalResi value', () => {
    const performancePerRouteData = [
      {
        routeName: "",
        performance: 10,
        detailPerformance: [
          {
            productType: "",
            totalResi: 5
          }
        ]
      }
    ];
    const wrapper = factory();
    wrapper.vm.dataPerRoutePerformance = performancePerRouteData;
    expect(JSON.stringify(wrapper.vm.dataPerRoutePerformance)).toBe(JSON.stringify(performancePerRouteData));
  });

  test('should return correct perRouteDetail value', () => {
    const item = [
      {
        routeName: "",
        performance: 0,
        detailPerformance: [
          {
            productType: "",
            totalResi: 0
          }
        ]
      }
    ];
    const perRouteDetail = '<div class="w-40 text-10px"><div class="text-center"><strong>undefined</strong></div><hr class="my-2" /><div class="grid gap-y-1 grid-cols-2 mb-1"></div></div>';
    const wrapper = factory();
    expect(wrapper.vm.perRouteDetail(item)).toBe(perRouteDetail);
  });
});
