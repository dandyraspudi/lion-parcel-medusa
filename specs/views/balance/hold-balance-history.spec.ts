/* eslint-disable @typescript-eslint/camelcase */
import { VueWrapper, mount } from "@vue/test-utils";
import List from "@/app/ui/views/balance/hold-balance-history/index.vue";
import { getList } from "../../mocks/controllers/hold-balance-history-controller";
import { ApiRequestList } from "@/domain/entities/MainApp";
import { mockRouter } from "../../mocks/general";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { HoldBalanceHistoryController } from "@/app/ui/controllers/HoldBalanceHistoryController";
import {
  HoldBalanceEntity,
  HoldBalanceHistoryDetail,
  STATUS_LIST_DATA
} from "@/domain/entities/HoldBalanceHistory";

const detailData = new HoldBalanceHistoryDetail({
  hbhId: 1,
  hbhSttId: 123,
  hbhSttNo: "88LP1690252082839",
  hbhBookingAt: "2023-08-18 10:07",
  hbhBookingShipment: 150000,
  hbhBookingReturn: 150000,
  hbhBookingCod: 150000,
  hbhTotalCodFee: 150000,
  hbhShipperName: "John Doe",
  hbhShipperPhone: "0811341242141",
  hbhStatus: "hold_balance"
});

const listEntities = new ResponsePayloadV2({
  data: new HoldBalanceEntity({
    totalHoldBalanceHistory: 250000,
    dataHoldBalanceHistory: [
      detailData,
      new HoldBalanceHistoryDetail({
        hbhId: 1,
        hbhSttId: 123,
        hbhSttNo: "88LP1690252082839",
        hbhBookingAt: "2023-08-18 10:07",
        hbhBookingShipment: 150000,
        hbhBookingReturn: 150000,
        hbhBookingCod: 150000,
        hbhTotalCodFee: 150000,
        hbhShipperName: "John Doe",
        hbhShipperPhone: "0811341242141",
        hbhStatus: "return_balance"
      }),
      new HoldBalanceHistoryDetail({
        hbhId: 1,
        hbhSttId: 123,
        hbhSttNo: "88LP1690252082839",
        hbhBookingAt: "2023-08-18 10:07",
        hbhBookingShipment: 150000,
        hbhBookingReturn: 150000,
        hbhBookingCod: 150000,
        hbhTotalCodFee: 150000,
        hbhShipperName: "John Doe",
        hbhShipperPhone: "0811341242141",
        hbhStatus: "mock"
      })
    ]
  })
});

describe("Test Courier Management List", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(List, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should define static data", () => {
    wrapper.vm.listEntities = new ResponsePayloadV2();
    wrapper.vm.params = new ApiRequestList();
    expect(wrapper.vm.listEntities).toMatchObject(new ResponsePayloadV2());
    expect(wrapper.vm.params).toMatchObject(new ApiRequestList());
    expect(wrapper.vm.listData).toMatchObject(new HoldBalanceEntity());
    expect(wrapper.vm.minDate).toBeNull();
    expect(wrapper.vm.maxDate).toBeNull();
    expect(wrapper.vm.tempStartDate).toBeNull();
    expect(wrapper.vm.tempEndDate).toBeNull();
    expect(wrapper.vm.isStartDate).toBeTruthy();
    expect(wrapper.vm.statusData.length).toBe(3);
    expect(wrapper.vm.isDownload).toBeFalsy();
    expect(wrapper.vm.isEmptyList).toBeTruthy();
  });

  it("should be render columns", () => {
    for (const item of wrapper.vm.columns) {
      if (item.render) {
        item.render(detailData);
      }
      if (item.styleButton) {
        item.styleButton(detailData).clickFunction();
        for (const group of item.styleButton(detailData).groupOptions) {
          group.clickFunction();
        }
      }
      if (item.showButton) {
        item.showButton(detailData);
      }
      if (item.onClickValue) {
        item.onClickValue(detailData);
      }
      expect(wrapper.vm.isDownload).toBeFalsy();
    }
  });

  it("should render on mounted", () => {
    expect(getList).toHaveBeenCalled();
  });

  it("should get list", async () => {
    // error
    wrapper.vm.listEntities = new ResponsePayloadV2();
    HoldBalanceHistoryController.getList = jest
      .fn()
      .mockRejectedValue(new Error());
    await wrapper.vm.fetchList();
    expect(getList).toHaveBeenCalled();
    expect(wrapper.vm.listEntities).toMatchObject(
      new ResponsePayloadV2({
        message: "internet",
        data: []
      })
    );
    expect(wrapper.vm.listEntities.data.length).toEqual(0);

    // success
    wrapper.vm.listEntities = new ResponsePayloadV2();
    HoldBalanceHistoryController.getList = jest
      .fn()
      .mockResolvedValue(listEntities);
    await wrapper.vm.fetchList();
    expect(getList).toHaveBeenCalled();
    expect(wrapper.vm.listEntities).toMatchObject(listEntities);
    expect(wrapper.vm.listData.totalHoldBalanceHistory).toEqual(250000);
    expect(wrapper.vm.totalHoldBalanceHistory).toEqual("Rp250.000");
    expect(wrapper.vm.listData.dataHoldBalanceHistory.length).toEqual(3);

    wrapper.vm.params = new ApiRequestList();
    expect(wrapper.vm.params.startDate).toBe("");
    expect(wrapper.vm.params.endDate).toBe("");
    await wrapper.vm.fetchList();
  });

  it("should search", () => {
    wrapper.vm.onSearch("test");
    expect(wrapper.vm.params.search).toBe("test");
    expect(wrapper.vm.listEntities.pagination.page).toBe(1);
    expect(getList).toHaveBeenCalled();
    expect(wrapper.vm.isEmptyList).toBeFalsy();

    wrapper.vm.onSearch("");
    expect(wrapper.vm.params.search).toBe("");
    expect(wrapper.vm.listEntities.pagination.page).toBe(1);
    expect(getList).toHaveBeenCalled();
  });

  it("should date range", () => {
    const day = {
      id: "2023-08-18"
    };
    wrapper.vm.isStartDate = true;
    wrapper.vm.setDay(day);
    expect(new Date(wrapper.vm.minDate).toUTCString()).toBe(
      "Sun, 21 May 2023 00:00:00 GMT"
    );
    expect(new Date(wrapper.vm.maxDate).toUTCString()).toBe(
      "Wed, 15 Nov 2023 00:00:00 GMT"
    );
    expect(wrapper.vm.isStartDate).toBeFalsy();

    wrapper.vm.params.endDate = "2023-08-18";
    wrapper.vm.setDay(day);
    expect(wrapper.vm.isStartDate).toBeTruthy();

    wrapper.vm.resetDateRange();
    expect(wrapper.vm.minDate).toBeNull();
    expect(wrapper.vm.maxDate).toBeNull();

    wrapper.vm.isStartDate = false;
    wrapper.vm.cancelRangePick();
    expect(wrapper.vm.isStartDate).toBeTruthy();
    expect(wrapper.vm.tempStartDate).toBeNull();
    expect(wrapper.vm.tempEndDate).toBeNull();

    wrapper.vm.setDateRange(["2023-08-18", "2023-08-25"]);
    expect(wrapper.vm.params.startDate).toBe("2023-08-18");
    expect(wrapper.vm.params.endDate).toBe("2023-08-25");
    expect(getList).toHaveBeenCalled();
  });

  it("should status", () => {
    wrapper.vm.onSelectStatus(STATUS_LIST_DATA[1]);
    expect(wrapper.vm.params.statusData).toMatchObject(STATUS_LIST_DATA[1]);
    expect(wrapper.vm.listEntities.pagination.page).toBe(1);
    expect(getList).toHaveBeenCalled();
  });

  it("should download", () => {
    wrapper.vm.isDownload = false;
    wrapper.vm.onDownload(true);
    expect(wrapper.vm.isDownload).toBeTruthy();
  });

  it("should select cod type", () => {
    wrapper.vm.onSelectCodType(wrapper.vm.codTypeData[0]);
    expect(wrapper.vm.params.codType).toBe(wrapper.vm.codTypeData[0].value);
  });
});
