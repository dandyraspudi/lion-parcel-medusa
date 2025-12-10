import { VueWrapper, mount } from "@vue/test-utils";
import Download from "@/app/ui/views/balance/hold-balance-history/components/modal-download.vue";
import { mockRouter } from "../../../mocks/general";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { ApiRequestList } from "@/domain/entities/MainApp";
import { ReportController } from "@/app/ui/controllers/ReportController";
import { getDownloadReport } from "../../../mocks/controllers/report-controller";
import { STATUS_LIST_DATA } from "@/domain/entities/HoldBalanceHistory";

describe("Hold Balance History Download", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Download, {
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
    wrapper.vm.apiEntities = new ResponsePayloadV2();
    wrapper.vm.params = new ApiRequestList();
    expect(wrapper.vm.apiEntities).toMatchObject(new ResponsePayloadV2());
    expect(wrapper.vm.params).toMatchObject(new ApiRequestList());
    expect(wrapper.vm.minDate).toBeNull();
    expect(wrapper.vm.maxDate).toBeNull();
    expect(wrapper.vm.tempStartDate).toBeNull();
    expect(wrapper.vm.tempEndDate).toBeNull();
    expect(wrapper.vm.isStartDate).toBeTruthy();
    expect(wrapper.vm.statusData.length).toBe(3);
    expect(wrapper.vm.isDisabled).toBeTruthy();
  });

  it("should get download", async () => {
    await wrapper.vm.onDownloadCsv();
    expect(getDownloadReport).toHaveBeenCalled();
  });

  it("should date range", () => {
    wrapper.vm.params = new ApiRequestList();
    expect(wrapper.vm.params.startDate).toBe("");
    expect(wrapper.vm.params.endDate).toBe("");
    expect(wrapper.vm.isDisabled).toBeTruthy();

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
  });

  it("should status", () => {
    wrapper.vm.onSelectStatus(STATUS_LIST_DATA[1]);
    expect(wrapper.vm.params.statusData).toMatchObject(STATUS_LIST_DATA[1]);
    expect(wrapper.vm.apiEntities.pagination.page).toBe(1);
  });

  it("should select cod type", () => {
    wrapper.vm.onSelectCodType(wrapper.vm.codTypeData[0]);
    expect(wrapper.vm.params.codType).toBe(wrapper.vm.codTypeData[0].value);
  });

  it("should enable button Cari", () => {
    wrapper.vm.params.startDate = "2023-08-18";
    wrapper.vm.params.endDate = "2023-10-13";
    wrapper.vm.onSelectStatus(STATUS_LIST_DATA[1]);
    wrapper.vm.onSelectCodType(wrapper.vm.codTypeData[0]);
    expect(wrapper.vm.isDisabled).toBeFalsy();
  });
});
