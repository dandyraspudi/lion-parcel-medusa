import { VueWrapper, config, mount } from "@vue/test-utils";
import CodDashboardDetail from "@/app/ui/views/cod-delivery/components/detail.vue";
import {
  setPhoneNumberCourier,
  getDetailCourierPartnerCodDashboard,
  setSttDataCourierData,
  getCourierDetailDownload,
  getDetailCourierPerStatusCodDashboardData
} from "../../mocks/controllers/dashboard-controller";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import { DetailCourierPerStatusCodDashboardData } from "@/domain/entities/Dashboard";

const mockRouter = {
  push: jest.fn()
};

describe("test cod dashboard detail", () => {
  DashboardController.sttDataCourier = [
    new DetailCourierPerStatusCodDashboardData({
      sttStatus: "POD"
    })
  ];
  const factory = () =>
    mount(CodDashboardDetail, {
      global: {
        mocks: {
          $router: mockRouter,
          $route: {
            ...config.global.mocks.$route,
            meta: {
              before: "/cod-delivery/cod-reconcile/cod-courier"
            }
          }
        }
      }
    });

  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("it should mounted", () => {
    wrapper.vm.secondRowHeaderColumns.forEach((header: any) => {
      if (header.tooltipHeader) header.tooltipHeader();
      if (header.render) header.render();
    });
    expect(setPhoneNumberCourier).toBeCalled(),
      expect(getDetailCourierPartnerCodDashboard).toBeCalled(),
      expect(setSttDataCourierData).toBeCalled();
    expect(wrapper.vm.fetchSummaryCodDashboard).toBeDefined();
    expect(wrapper.vm.detailCourier).toBeDefined();
    expect(wrapper.vm.successfulDelivery).toBeDefined();
    expect(wrapper.vm.failedDelivery).toBeDefined();
    expect(wrapper.vm.onDelivery).toBeDefined();
    expect(wrapper.vm.columnSuccessful).toBeDefined();
    expect(wrapper.vm.columnFailed).toBeDefined();
    expect(wrapper.vm.columnOnDelivery).toBeDefined();
    expect(wrapper.vm.firstRowHeaderColumns).toBeDefined();
    expect(wrapper.vm.secondRowHeaderColumns).toBeDefined();
    expect(wrapper.vm.columns).toBeDefined();
    expect(wrapper.vm.dataCourierPartner).toBeDefined();
  });

  test("should go back", () => {
    DashboardController.sttDataCourier = [
      new DetailCourierPerStatusCodDashboardData({
        sttStatus: "DEX"
      })
    ];
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(
      "/cod-delivery/cod-reconcile/cod-courier"
    );
  });

  test("should download deposit", () => {
    DashboardController.sttDataCourier = [
      new DetailCourierPerStatusCodDashboardData({
        sttRecipientName: "mock",
        sttRecipientPhone: "08929292929",
        sttStatus: "DEL"
      })
    ];
    wrapper.vm.goBack();
    expect(wrapper.vm.popUpSetorHarian).toBeDefined();
  });

  test("should download detail", () => {
    wrapper.vm.downloadDetail();
    expect(getCourierDetailDownload).toBeCalled();
  });

  test("should pop up setor harian", () => {
    const detailCourirer = {
      courierPhone: "08787989",
      courierName: "Faridho",
      courierId: 0,
      courierPartnerName: "Bian",
      courierPartnerPhone: "088798798",
      courierPartnerContactPhone: "89879798",
      totalStt: 0,
      totalSttPod: 0,
      totalCollected: 0,
      totalOutstanding: 0,
      totalSttDexCollected: 0,
      totalSttDexOutstanding: 0,
      totalSttCodrejCollected: 0,
      totalSttCodrejOutstanding: 0,
      totalSttDel: 0,
      performanceSameDay: "80",
      percentageSameDay: "80",
      performanceDifferentDay: "80",
      percentageDifferentDay: "80"
    };

    wrapper.vm.popUpSetorHarian(true, detailCourirer);
    expect(wrapper.vm.popupSetorHarianModelValue).toBe(true);
    expect(wrapper.vm.detailDataCourier.courierName).toBe("Faridho");
    expect(wrapper.vm.detailDataCourier.phoneNumber).toBe("08787989");
    expect(wrapper.vm.detailDataCourier.depositMoney).toBe(0);
    expect(wrapper.vm.detailDataCourier.sttCodrej).toBe(0);
    expect(wrapper.vm.detailDataCourier.sttDex).toBe(0);
  });

  test("should download deposit", () => {
    wrapper.vm.downloadDeposit();
    expect(wrapper.vm.popupSetorHarianModelValue).toBeTruthy();
  });

  test("should open whatsapp", () => {
    const openWindow = jest.fn();
    window.open = openWindow;
    wrapper.vm.onClickWhatsapp();
    expect(openWindow).toHaveBeenCalled();
  });

  test("should fetch summary cod dashboard", async () => {
    jest.useFakeTimers();
    await wrapper.vm.fetchSummaryCodDashboard();
    jest.runOnlyPendingTimers();
    await wrapper.vm.$nextTick();
    expect(getDetailCourierPerStatusCodDashboardData).toHaveBeenCalled();
  });
});
