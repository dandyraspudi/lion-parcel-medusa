import { mount } from "@vue/test-utils";
import DeliveryDetailCard from "@/app/ui/views/dashboard/component/client/section-delivery/delivery-detail-card.vue";
import DeliveryDistributionPerProductCard from "@/app/ui/views/dashboard/component/client/section-delivery/delivery-distribution-per-product-card.vue";
import DeliveryStatusCard from "@/app/ui/views/dashboard/component/client/section-delivery/delivery-status-card.vue";
import { getCorporateDashboardDeliveryData, getCorporateDashboardDetailAreaBarChart } from "../../../../../mocks/controllers/dashboard-controller";
import { DataCorporateDashboard } from "@/domain/entities/Dashboard";
import { BookingController } from "@/app/ui/controllers/BookingController";

jest.mock("@/app/infrastructures/misc/Utils");

describe('Test Delivery Detail Card', () => {
  const factory = () => mount(DeliveryDetailCard);

  test("should call getCorporateDashboardDetailAreaBarChart when call fetchData", () => {
    const wrapper = factory();
    wrapper.vm.fetchData();
    expect(getCorporateDashboardDetailAreaBarChart).toHaveBeenCalled();
  });
});

describe('Test Delivery Distribution Per Product Card', () => {
  const factory = () => mount(DeliveryDistributionPerProductCard);

  test("should return correct formattedNumber value", () => {
    const value = 10000;
    const wrapper = factory();
    expect(wrapper.vm.formattedNumber(value)).toBe("10.000");
  });

  test("should call getCorporateDashboardDeliveryData when call getDeliveryDistributionProduct", () => {
    const wrapper = factory();
    wrapper.vm.getDeliveryDistributionProduct();
    expect(getCorporateDashboardDeliveryData).toHaveBeenCalled();
  });

  test("should filter product", () => {
    const wrapper = factory();
    const productDistribution = new DataCorporateDashboard({
      distributionProduct: {
        "BIGPACK": 1,
        "INTERPACK": 1,
        "JAGOPACK": 2,
        "ONEPACK": 2,
        "OTOPACK150": 1,
        "REGPACK": 4
      }
    })
    wrapper.vm.productFiltered(productDistribution);
    expect(wrapper.vm.chartProductMapping).toBeDefined();
  });

  test("should filter chart product mapping", () => {
    const wrapper = factory();
    const productDistributionFiltered = [{
      name:  "BIGPACK",
      value: 1,
    }]
    BookingController.productsDelivery.data = [{
      id: 1,
      name: "BIGPACK",
      status: "ACTIVE"
    }]
    wrapper.vm.chartProductMapping(productDistributionFiltered);
    const color = "#000000";
    expect(wrapper.vm.chartData).toEqual([1])
  });

  test("should filter chart product mapping", () => {
    const wrapper = factory();
    BookingController.productsDelivery.data = [{
      id: 1,
      name: "BIGPACK",
      status: "ACTIVE"
    }]
    wrapper.vm.productData;
    expect(wrapper.vm.productData).toEqual([{
      id: 1,
      name: "BIGPACK",
      status: "ACTIVE"
    }])
  })
});

describe('Test Delivery Status Card', () => {
  const factory = () => mount(DeliveryStatusCard);

  test('should return correct valueProgressBar value', () => {
    const val = 50;
    const maxValue = 100;
    const valueProgressBar = (50 / 100) * 100;
    const wrapper = factory();
    expect(wrapper.vm.valueProgressBar(val, maxValue)).toBe(valueProgressBar);
  });
});