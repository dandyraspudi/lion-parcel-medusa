/* eslint-disable @typescript-eslint/camelcase */
import { mount } from "@vue/test-utils";
import SectionFilterDashboard from "@/app/ui/views/dashboard/component/client/section-filter-dashboard.vue";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import { _onGetCLientMappingList } from "../../../../mocks/controllers/client-controller";
import { ProductController } from "@/app/ui/controllers/ProductController";
import { OptionsClass } from "@/domain/entities/MainApp";
import { ProductSender } from "@/domain/entities/Product";
import { setProductSenderList } from "../../../../mocks/controllers/product-controller";

describe("Test Section Filter Dashboard Component", () => {
  const factory = () => mount(SectionFilterDashboard);

  test("should set filterClientDashboard product when call selectProduct", () => {
    const item = {
      name: "BIGPACK",
      value: "BIGPACK"
    };
    const wrapper = factory();
    wrapper.vm.selectProduct(item);
    expect(
      JSON.stringify(DashboardController.filterCorporateDashboard.product)
    ).toBe(JSON.stringify(item));
  });

  test("should set filterClientDashboard deliveryType when call selectDeliveryType", () => {
    const item = {
      name: "COD",
      value: "cod"
    };
    const wrapper = factory();
    wrapper.vm.selectDeliveryType(item);
    expect(
      JSON.stringify(DashboardController.filterCorporateDashboard.deliveryType)
    ).toBe(JSON.stringify(item));
  });

  test("should call _onGetCLientMappingList when call fetchClientBranch", () => {
    const wrapper = factory();
    wrapper.vm.fetchClientBranch("");
    expect(_onGetCLientMappingList).toHaveBeenCalled();
  });

  test("should return correct mappedDataClient value", () => {
    const dataMap = [{ id: 0, name: "Semua Cabang", value: "all" }];
    const wrapper = factory();
    expect(JSON.stringify(wrapper.vm.mappedDataClient)).toBe(
      JSON.stringify(dataMap)
    );
  });

  test("should set filterClientDashboard branch value when call selectBranch", () => {
    const item = {
      id: 0,
      name: "Semua Cabang",
      value: "all"
    };
    const wrapper = factory();
    wrapper.vm.selectBranch(item);
    expect(
      JSON.stringify(DashboardController.filterCorporateDashboard.branch)
    ).toBe(JSON.stringify(item));
  });

  test("it should filter product", async () => {
    Object.assign(process.env, {
      VUE_APP_IS_SENDER: "true"
    });
    const mockData = [
      new ProductSender({
        productTypeCode: "BIGPACK"
      }),
      new ProductSender({
        productTypeCode: "BOSSPACK"
      }),
      new ProductSender({
        productTypeCode: "INTERPACK"
      }),
      new ProductSender({
        productTypeCode: "JAGOPACK"
      }),
      new ProductSender({
        productTypeCode: "ONEPACK"
      }),
      new ProductSender({
        productTypeCode: "OTOPACK150"
      }),
      new ProductSender({
        productTypeCode: "OTOPACK250"
      }),
      new ProductSender({
        productTypeCode: "REGPACK"
      })
    ];
    ProductController.getProductSenderList = jest.fn().mockResolvedValue({
      meta: {
        page: 1,
        limit: 100
      },
      data: mockData
    });
    const wrapper = factory();
    await wrapper.vm.getProductSenderList();
    const result = mockData.map(
      (item: ProductSender) =>
        new OptionsClass({
          name: item.productTypeCode,
          value: item.productTypeCode
        })
    );
    expect(wrapper.vm.productOptions).toStrictEqual(result);
    expect(setProductSenderList).toHaveBeenCalled();
    Object.assign(process.env, {
      VUE_APP_IS_SENDER: "false"
    });
  });
});
