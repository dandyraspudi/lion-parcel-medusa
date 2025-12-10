import { mount } from "@vue/test-utils";
import DeliveryPerRouteCard from "@/app/ui/views/dashboard/component/client/section-delivery/delivery-per-route-card.vue";
import { getCorporateDashboardDeliveryData } from "../../../../../mocks/controllers/dashboard-controller";
import { formatPriceWithoutCurrency } from "@/app/infrastructures/misc/Utils";

jest.mock("@/app/infrastructures/misc/Utils");

describe('Test Delivery Per Route Card', () => {
  const factory = () => mount(DeliveryPerRouteCard);

  test('should render delivery per route card component', () => {
    factory();
    expect(getCorporateDashboardDeliveryData).toHaveBeenCalled();
  });

  test('should show data if data is not empty', () => {
    const wrapper = factory();
    wrapper.vm.getDashboardDeliveryPerRouteData();
    expect(getCorporateDashboardDeliveryData).toHaveBeenCalled();
    expect(wrapper.text()).toContain("Rute");
  });

  test('should return correct formattedNumber value', () => {
    const value = 10000;
    const wrapper = factory();
    expect(wrapper.vm.formattedNumber(value)).toBe(formatPriceWithoutCurrency(value));
  });
  
  test('should return correct isDescending value', () => {
    const wrapper = factory();
    wrapper.vm.sortingPerRouteTotalResi = { sortBy: "desc", orderBy: "route" };
    expect(wrapper.vm.isDescending).toBeTruthy();
  });

  test('should return correct iconSorting value', () => {
    const key = "route";
    const iconSorting = "descending";
    const wrapper = factory();
    expect(wrapper.vm.iconSorting(key)).toBe(iconSorting);
  });

  test('should return correct disableIconHeader value', () => {
    const key = "route";
    const wrapper = factory();
    expect(wrapper.vm.disableIconHeader(key)).toBeFalsy();
  });

  test('should return correct sortDataPerRouteByRoute value', () => {
    const wrapper = factory();
    wrapper.vm.dataPerRouteTotalResi = [];
    expect(wrapper.vm.sortDataPerRouteByRoute(wrapper.vm.dataPerRouteTotalResi, wrapper.vm.dataPerRouteTotalResi)).toBe(0);
  });

  test('should return correct sortDataPerRouteByRoute value if sortingPerRouteTotalResi sortBy is asc', () => {
    const wrapper = factory();
    wrapper.vm.dataPerRouteTotalResi = [];
    wrapper.vm.sortingPerRouteTotalResi = { sortBy: "asc", orderBy: "route" };
    expect(wrapper.vm.sortDataPerRouteByRoute(wrapper.vm.dataPerRouteTotalResi, wrapper.vm.dataPerRouteTotalResi)).toBe(0);
  });

  test('should return correct sortDataPerRouteByTotalResi value', () => {
    const wrapper = factory();
    expect(wrapper.vm.sortDataPerRouteByTotalResi(wrapper.vm.dataPerRouteTotalResi, wrapper.vm.dataPerRouteTotalResi)).toBeNaN();
  });

  test('should return correct sortDataPerRouteByTotalResi value if sortingPerRouteTotalResi sortBy is asc', () => {
    const wrapper = factory();
    wrapper.vm.sortingPerRouteTotalResi = { sortBy: "asc", orderBy: "route" };
    expect(wrapper.vm.sortDataPerRouteByTotalResi(wrapper.vm.dataPerRouteTotalResi, wrapper.vm.dataPerRouteTotalResi)).toBeNaN();
  });

  test('should return correct sortedDataPerRouteTotalResi value', () => {
    const sortedDataPerRouteTotalResi = [
      {
        routeName: "",
        totalStt: 10,
        sttByProductType: [
          {
            productType: "",
            totalStt: 5
          }
        ]
      }
    ]
    const wrapper = factory();
    wrapper.vm.dataPerRouteTotalResi = sortedDataPerRouteTotalResi;
    expect(JSON.stringify(wrapper.vm.sortedDataPerRouteTotalResi)).toBe(JSON.stringify(sortedDataPerRouteTotalResi));
  });

  test('should return correct perRouteDetail value', () => {
    const item = [
      {
        routeName: "",
        totalStt: 0,
        sttByProductType: [
          {
            productType: "",
            totalStt: 0
          }
        ]
      }
    ];
    const perRouteDetail = '<div class="w-40 text-10px"><div class="text-center"><strong>undefined</strong></div><hr class="my-2" /><div class="grid gap-y-1 grid-cols-2 mb-1"></div></div>';
    const wrapper = factory();
    expect(wrapper.vm.perRouteDetail(item)).toBe(perRouteDetail);
  });
  
});
