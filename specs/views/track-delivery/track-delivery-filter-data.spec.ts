/* eslint-disable @typescript-eslint/camelcase */
import { mount } from "@vue/test-utils";
import AdvanceFilter from "@/app/ui/views/track-delivery/delivery-tab/components/advance-filter.vue";
import { TrackDeliveryController } from "@/app/ui/controllers/TrackDeliveryController";

import {
  setDefaultAdvanceFilter,
  initDataTrackingList
} from "../../mocks/controllers/track-delivery-controller";
import { ProductController } from "@/app/ui/controllers/ProductController";
import { ProductSender } from "@/domain/entities/Product";

const filter = {
  product: [],
  status: [],
  codType: "",
  statusPerformance: ""
};
describe("test adavance filter", () => {
  const factory = () =>
    mount(AdvanceFilter, {
      props: {
        routerName: "performa-pengiriman"
      }
    });

  test("it show filter data", () => {
    TrackDeliveryController.advanceFilterData = filter;
    const wrapper = factory();
    expect(wrapper.vm.filterData).toStrictEqual(filter);
  });

  test("it should reset filter", () => {
    TrackDeliveryController.advanceFilterData.codType = ["mock"];
    TrackDeliveryController.advanceFilterData.statusPerformance = ["mock"];
    const wrapper = factory();
    wrapper.vm.resetFilter();
    expect(setDefaultAdvanceFilter).toBeCalled();
    expect(initDataTrackingList).toBeCalled();
  });

  test("it should emit on change", () => {
    const wrapper = factory();
    wrapper.vm.onChange();
    expect(wrapper.emitted("change")).toStrictEqual([[filter]]);
    expect(wrapper.emitted("update:modelValue")).toStrictEqual([[filter]]);
  });

  test("it should filter product", async () => {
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
    const result = mockData.map((item: ProductSender) => item.productTypeCode);
    expect(wrapper.vm.productOptions).toStrictEqual(result);
  });
});
