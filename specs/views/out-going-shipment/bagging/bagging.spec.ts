/* eslint-disable @typescript-eslint/camelcase */
import { config, mount } from "@vue/test-utils";
import Bagging from "@/app/ui/views/out-going-shipment/bagging/index.vue";
import BaggingCreate from "@/app/ui/views/out-going-shipment/bagging/component/create/index.vue";
import BaggingDetail from "@/app/ui/views/out-going-shipment/bagging/component/detail.vue";
import BaggingUpdate from "@/app/ui/views/out-going-shipment/bagging/component/update/index.vue";
import UpdateNotification from "@/app/ui/views/out-going-shipment/bagging/component/update-notification.vue";
import { BaggingController } from "@/app/ui/controllers/BaggingController";
import {
  fetchBaggingList,
  getDetailBagging,
  getDetailSttNumber,
  onGenerate,
  setResetCreateBagging,
  setSearch,
  setPeriodeStart,
  setPeriodeEnd,
  setNotification,
  updateToRTCBagging
} from "../../../mocks/controllers/bagging-controller";
import { checkAccountLocation } from "../../../mocks/controllers/account-controller";
import {
  SttNumberBaggingDetail,
  SttNumberDetail,
  SttResult
} from "@/domain/entities/Bagging";
import { showLoading, showMessageModal } from "../../../mocks/controllers/main-app-controller";
import debounce from "lodash/debounce";
jest.mock("lodash/debounce", () => jest.fn(fn => fn));
const $route = {
  ...config.global.mocks?.$route,
  params: {
    id: 1
  },
  meta: {
    title: "Bagging",
    "parent-path": "Bagging List"
  }
};

const $router = {
  push: jest.fn()
}

const scanSttData = (sttNo: string) => [
  new SttNumberBaggingDetail({
    isAllowUpdateStatus: true,
    errorMessage: "",
    regionBaggingGrouping: {
      baggingRegionOriginId: "",
      baggingRegionOriginName: "",
      baggingRegionDestinationId: "",
      baggingRegionDestinationName: ""
    },
    stt: new SttNumberDetail({
      sttId: 0,
      sttNo: sttNo,
      sttProductType: "",
      sttTotalPiece: 1,
      sttDestinationCityId: "",
      sttDestinationCityName: "",
      sttWoodPacking: "",
      sttCommodityCode: "",
      sttCommodityName: "",
      sttGrossWeight: 0,
      sttVolumeWeight: 0,
      sttChargeableWeight: 0,
      sttCodAmount: 0,
      sttLastStatusId: "",
      bookedAt: "",
      piece: []
    }),
    isPaid: true
  })
];

describe("Test Bagging list page", () => {
  const factory = () =>
    mount(Bagging, {
      global: {
        mocks: {
          $route
        }
      }
    });

  it("should render table if data exist", () => {
    BaggingController.baggingList.data = [
      {
        bagId: 0,
        bagCode: "",
        bagPartnerId: 0,
        bagPartnerCode: "",
        bagPartnerName: "",
        bagOriginCityCode: "",
        bagOriginCityName: "",
        bagOriginTransitCityCode: "",
        bagOriginTransitCityName: "",
        bagDestinationCityCode: "",
        bagDestinationCityName: "",
        bagTotalStt: 0,
        bagTotalGrossWeight: 0,
        bagTotalVolumeWeight: 0,
        bagTotalChargeableWeight: 0,
        bagTotalPiece: 0,
        bagCreatedAt: "",
        bagCreatedBy: 0,
        bagCreatedName: "",
        bagCustomGrossWeight: 0,
        bagCustomVolumeWeight: 0,
        userType: "",
        isAbleRTC: false,
        isCheckboxAlreadyRTC: false,
        isAlreadyRTC: false,
        isCargo: false
      },
      {
        bagId: 0,
        bagCode: "BAG-MOCK123",
        bagPartnerId: 1,
        bagPartnerCode: "MOCK",
        bagPartnerName: "MOCKMOCKMOCKMOCKMOCKMOCKMOCKMOCKMOCKMOCKMOCKMOCKMOCKMOCKMOCKMOCKMOCKMOCKMOCKMOCKMOCKMOCK",
        bagOriginCityCode: "MOCK",
        bagOriginCityName: "MOCK",
        bagOriginTransitCityCode: "MOCK",
        bagOriginTransitCityName: "MOCK",
        bagDestinationCityCode: "MOCK",
        bagDestinationCityName: "MOCK",
        bagTotalStt: 1,
        bagTotalGrossWeight: 1,
        bagTotalVolumeWeight: 1,
        bagTotalChargeableWeight: 10,
        bagTotalPiece: 10,
        bagCreatedAt: "MOCK",
        bagCreatedBy: 10,
        bagCreatedName: "",
        bagCustomGrossWeight: 5,
        bagCustomVolumeWeight: 10,
        userType: "",
        isAbleRTC: false,
        isCheckboxAlreadyRTC: true,
        isAlreadyRTC: true,
        isCargo: false
      }
    ];
    const wrapper = factory();
    // expect(wrapper.text()).toContain("Bagging");
    // expect(wrapper.text()).toContain("No. Bag");
    // expect(wrapper.text()).toContain("Nama Partner");
  });
  test("fetch bagging list method", () => {
    const wrapper = factory();
    wrapper.vm.fetchBaggingList();
    expect(fetchBaggingList).toBeCalled();
  });
  test("set periode method", () => {
    const wrapper = factory();
    wrapper.vm.setDay({
      id: new Date()
    });
    wrapper.vm.setDateRange(["", ""]);
    wrapper.vm.cancelRangePick();
    expect(setPeriodeStart).toBeCalled();
    expect(setPeriodeEnd).toBeCalled();
  });
  test("search method", () => {
    const wrapper = factory();
    wrapper.vm.onSearch("");
    wrapper.vm.clearSearch();
    expect(wrapper).toBeTruthy();
    expect(setSearch).toBeCalled();
    expect(fetchBaggingList).toBeCalled();
  });
  test("go to create method", () => {
    const wrapper = factory();
    wrapper.vm.goToCreate();
    expect(wrapper).toBeTruthy();
  });
  test("on reset ready To cargo", () => {
    const wrapper = factory();
    wrapper.vm.resetReadyToCargo();
    expect(fetchBaggingList).toBeCalled();
    expect(wrapper.vm.readyToDelete).toStrictEqual([]);
    expect(wrapper.vm.readyToProcess).toStrictEqual([]);
  });
  test("on show popup update to ready to cargo if data any", () => {
    const wrapper = factory();
    wrapper.vm.readyToProcess = [
      { "bagId": 22158, "bagCode": "CGK-1678415370037", "bagPartnerId": 41, "bagPartnerCode": "CONS41", "bagPartnerName": "PT. Lion Express", "bagOriginCityCode": "CGK", "bagOriginCityName": "JAKARTA", "bagOriginTransitCityCode": "BTJ", "bagOriginTransitCityName": "BANDA ACEH", "bagDestinationCityCode": "CGK", "bagDestinationCityName": "JAKARTA", "bagTotalStt": 1, "bagTotalGrossWeight": 10, "bagTotalVolumeWeight": 0.166667, "bagTotalChargeableWeight": 10, "bagTotalPiece": 1, "bagCreatedAt": "2023-03-10T09:29:30+07:00", "bagCreatedBy": 32319, "bagCreatedName": "conscgksu", "bagCustomGrossWeight": 1, "bagCustomVolumeWeight": 2, "userType": "console", "isAbleRTC": true }
    ];
    wrapper.vm.readyToDelete = [{ "bagId": 22158, "bagCode": "CGK-321321321321", "bagPartnerId": 41, "bagPartnerCode": "CONS41", "bagPartnerName": "PT. Lion Express", "bagOriginCityCode": "CGK", "bagOriginCityName": "JAKARTA", "bagOriginTransitCityCode": "BTJ", "bagOriginTransitCityName": "BANDA ACEH", "bagDestinationCityCode": "CGK", "bagDestinationCityName": "JAKARTA", "bagTotalStt": 1, "bagTotalGrossWeight": 10, "bagTotalVolumeWeight": 0.166667, "bagTotalChargeableWeight": 10, "bagTotalPiece": 1, "bagCreatedAt": "2023-03-10T09:29:30+07:00", "bagCreatedBy": 32319, "bagCreatedName": "conscgksu", "bagCustomGrossWeight": 1, "bagCustomVolumeWeight": 2, "userType": "console", "isAbleRTC": false }];
    wrapper.vm.showPopupUpdateToReadyToCargo();
    expect(showMessageModal).toBeCalled();
  });
  test("on show popup update to ready to cargo", () => {
    const wrapper = factory();
    wrapper.vm.showPopupUpdateToReadyToCargo();
    expect(showMessageModal).toBeCalled();
  });
  test("on show success ready to cargo", () => {
    const wrapper = factory();
    wrapper.vm.showSuccessReadyToCargo();
    expect(showMessageModal).toBeCalled();
  });

  test("on show error stt unpaid ready to cargo", () => {
    const wrapper = factory();
    wrapper.vm.showPopupSTTUnpaid();
    expect(showMessageModal).toBeCalled();
  });

  test("on show success ready to cargo if only ready to delete", () => {
    const wrapper = factory();
    wrapper.vm.readyToProcess = [];
    wrapper.vm.readyToDelete = [{ "bagId": 22158, "bagCode": "CGK-321321321321", "bagPartnerId": 41, "bagPartnerCode": "CONS41", "bagPartnerName": "PT. Lion Express", "bagOriginCityCode": "CGK", "bagOriginCityName": "JAKARTA", "bagOriginTransitCityCode": "BTJ", "bagOriginTransitCityName": "BANDA ACEH", "bagDestinationCityCode": "CGK", "bagDestinationCityName": "JAKARTA", "bagTotalStt": 1, "bagTotalGrossWeight": 10, "bagTotalVolumeWeight": 0.166667, "bagTotalChargeableWeight": 10, "bagTotalPiece": 1, "bagCreatedAt": "2023-03-10T09:29:30+07:00", "bagCreatedBy": 32319, "bagCreatedName": "conscgksu", "bagCustomGrossWeight": 1, "bagCustomVolumeWeight": 2, "userType": "console", "isAbleRTC": false }];
    wrapper.vm.showSuccessReadyToCargo();
    expect(showMessageModal).toBeCalled();
  });
  test("on show cancel ready to cargo if data any", () => {
    const wrapper = factory();
    wrapper.vm.readyToProcess = [
      { "bagId": 22158, "bagCode": "CGK-1678415370037", "bagPartnerId": 41, "bagPartnerCode": "CONS41", "bagPartnerName": "PT. Lion Express", "bagOriginCityCode": "CGK", "bagOriginCityName": "JAKARTA", "bagOriginTransitCityCode": "BTJ", "bagOriginTransitCityName": "BANDA ACEH", "bagDestinationCityCode": "CGK", "bagDestinationCityName": "JAKARTA", "bagTotalStt": 1, "bagTotalGrossWeight": 10, "bagTotalVolumeWeight": 0.166667, "bagTotalChargeableWeight": 10, "bagTotalPiece": 1, "bagCreatedAt": "2023-03-10T09:29:30+07:00", "bagCreatedBy": 32319, "bagCreatedName": "conscgksu", "bagCustomGrossWeight": 1, "bagCustomVolumeWeight": 2, "userType": "console", "isAbleRTC": true }
    ];
    wrapper.vm.readyToDelete = [{ "bagId": 22158, "bagCode": "CGK-321321321321", "bagPartnerId": 41, "bagPartnerCode": "CONS41", "bagPartnerName": "PT. Lion Express", "bagOriginCityCode": "CGK", "bagOriginCityName": "JAKARTA", "bagOriginTransitCityCode": "BTJ", "bagOriginTransitCityName": "BANDA ACEH", "bagDestinationCityCode": "CGK", "bagDestinationCityName": "JAKARTA", "bagTotalStt": 1, "bagTotalGrossWeight": 10, "bagTotalVolumeWeight": 0.166667, "bagTotalChargeableWeight": 10, "bagTotalPiece": 1, "bagCreatedAt": "2023-03-10T09:29:30+07:00", "bagCreatedBy": 32319, "bagCreatedName": "conscgksu", "bagCustomGrossWeight": 1, "bagCustomVolumeWeight": 2, "userType": "console", "isAbleRTC": false }];
    wrapper.vm.showCancelReadyToCargo();
    expect(showMessageModal).toBeCalled();
  });  
   test("on show cancel ready to cargo if data empty", () => {
    const wrapper = factory();
    wrapper.vm.showCancelReadyToCargo();
    expect(showMessageModal).toBeCalled();
  });
  test("on update bagging to RTC", async () => {
    const wrapper = factory();
    wrapper.vm.readyToProcess = [
      { "bagId": 22158, "bagCode": "CGK-1678415370037", "bagPartnerId": 41, "bagPartnerCode": "CONS41", "bagPartnerName": "PT. Lion Express", "bagOriginCityCode": "CGK", "bagOriginCityName": "JAKARTA", "bagOriginTransitCityCode": "BTJ", "bagOriginTransitCityName": "BANDA ACEH", "bagDestinationCityCode": "CGK", "bagDestinationCityName": "JAKARTA", "bagTotalStt": 1, "bagTotalGrossWeight": 10, "bagTotalVolumeWeight": 0.166667, "bagTotalChargeableWeight": 10, "bagTotalPiece": 1, "bagCreatedAt": "2023-03-10T09:29:30+07:00", "bagCreatedBy": 32319, "bagCreatedName": "conscgksu", "bagCustomGrossWeight": 1, "bagCustomVolumeWeight": 2, "userType": "console", "isAbleRTC": true }
    ];
    wrapper.vm.readyToDelete = [{ "bagId": 22158, "bagCode": "CGK-321321321321", "bagPartnerId": 41, "bagPartnerCode": "CONS41", "bagPartnerName": "PT. Lion Express", "bagOriginCityCode": "CGK", "bagOriginCityName": "JAKARTA", "bagOriginTransitCityCode": "BTJ", "bagOriginTransitCityName": "BANDA ACEH", "bagDestinationCityCode": "CGK", "bagDestinationCityName": "JAKARTA", "bagTotalStt": 1, "bagTotalGrossWeight": 10, "bagTotalVolumeWeight": 0.166667, "bagTotalChargeableWeight": 10, "bagTotalPiece": 1, "bagCreatedAt": "2023-03-10T09:29:30+07:00", "bagCreatedBy": 32319, "bagCreatedName": "conscgksu", "bagCustomGrossWeight": 1, "bagCustomVolumeWeight": 2, "userType": "console", "isAbleRTC": false }];

    await wrapper.vm.updateBaggingToRTC();
    expect(updateToRTCBagging).toBeCalled();
  });
  test("on popup wording rtc", () => {
    const wrapper = factory();
    wrapper.vm.readyToProcess = [
      { "bagId": 22158, "bagCode": "CGK-1678415370037", "bagPartnerId": 41, "bagPartnerCode": "CONS41", "bagPartnerName": "PT. Lion Express", "bagOriginCityCode": "CGK", "bagOriginCityName": "JAKARTA", "bagOriginTransitCityCode": "BTJ", "bagOriginTransitCityName": "BANDA ACEH", "bagDestinationCityCode": "CGK", "bagDestinationCityName": "JAKARTA", "bagTotalStt": 1, "bagTotalGrossWeight": 10, "bagTotalVolumeWeight": 0.166667, "bagTotalChargeableWeight": 10, "bagTotalPiece": 1, "bagCreatedAt": "2023-03-10T09:29:30+07:00", "bagCreatedBy": 32319, "bagCreatedName": "conscgksu", "bagCustomGrossWeight": 1, "bagCustomVolumeWeight": 2, "userType": "console", "isAbleRTC": true }
    ];
    expect(wrapper.vm.titlePopupWording).toStrictEqual("Lanjutkan Proses ke")
    expect(wrapper.vm.subtitlePopupWording).toStrictEqual("No. Bagging akan otomatis terupdate dan masuk ke daftar")
    expect(wrapper.vm.titlePopupErrorWording).toStrictEqual("No. Bagging Gagal Diupdate")
    expect(wrapper.vm.subtitlePopupErrorWording).toStrictEqual("No. Bagging telah gagal ditambahkan ke daftar")

  });
  test("on show is rtc", () => {
    const wrapper = factory();
    wrapper.vm.isShowRTC;
  });

  test("on DelaySave", () => {
    const wrapper = factory();
    debounce(wrapper.vm.onDelaySave,250)
    expect(updateToRTCBagging).toBeCalled();
  });
  test("on ShowLoadingSave", () => {
    const wrapper = factory();
    wrapper.vm.onShowLoadingSave()
    expect(updateToRTCBagging).toBeCalled();
    expect(showLoading).toBeCalled();
  }); 
  test("on formatValueNumber", () => {
    const wrapper = factory();
    expect(wrapper.vm.formatValueNumber(22.3)).toBe("22,30");
    expect(wrapper.vm.formatValueNumber(44.00)).toBe("44");
    expect(wrapper.vm.formatValueNumber(12.456)).toBe("12,46");
  });

  test("on totalBagChargeableWeight", () => {
    const wrapper = factory();
    expect(wrapper.vm.totalBagChargeableWeight({bagCustomVolumeWeight: 2, bagCustomGrossWeight: 1} as any)).toBe(2);
    expect(wrapper.vm.totalBagChargeableWeight({bagCustomVolumeWeight: 1, bagCustomGrossWeight: 2} as any)).toBe(2);
  });
});

describe("Test bagging detail page", () => {
  const factory = () =>
    mount(BaggingDetail, {
      global: {
        mocks: {
          $route,
          $router
        }
      }
    });
  it("should fetch detail bagging when mounted", () => {
    factory();
    expect(getDetailBagging).toBeCalled();
  });
  it("should render detail bagging", () => {
    BaggingController.baggingDetail = {
      bagNumber: "BAG-DUMMY",
      partnerName: "PARTNER-DUMMY",
      originCity: "CITY-DUMMY",
      destinationCity: "DESTINATION-DUMMY",
      partnerType: "console",
      baggingDate: new Date(),
      baggingCreatedBy: "",
      totalStt: 0,
      totalGrossWeight: 0,
      totalBagGrossWeight: 0,
      totalBagChargeableWeight: 0,
      totalPiece: 0,
      totalVolumeWeight: 0,
      totalBagVolumeWeight: 0,
      sttResult: [new SttResult(
        "451639",
        "11LP1673497894515",
        "REGPACK",
        "1",
        "SUB",
        "CGK",
        "SURABAYA",
        "",
        "GEN",
        "GENERAL OTHERS - GENERAL LAINNYA",
        1,
        0.166667,
        1,
        0,
        "BAGGING",
        "2023-01-12T11:31:34+07:00",
        [],
        "",
        ""
      ),
      new SttResult(
        "451639",
        "11LP673497894515",
        "REGPACK",
        "1",
        "SUB",
        "CGK",
        "SURABAYA",
        "",
        "GEN",
        "GENERAL OTHERS - GENERAL LAINNYA",
        1,
        0.166667,
        1,
        0,
        "BAGGING",
        "2023-01-12T11:31:34+07:00",
        [],
        "unpaid",
        ""
      )]
    };
    const wrapper = factory();
    expect(wrapper.text()).toContain("BAG-DUMMY");
    expect(wrapper.text()).toContain("Detail Pengiriman");
    expect(wrapper.text()).toContain("Nama Partner");
    expect(wrapper.text()).toContain("Tipe User");
    expect(wrapper.text()).toContain("Kota Asal");
    expect(wrapper.text()).toContain("Kota Tujuan");
    expect(wrapper.text()).toContain("Detail Bagging");
    expect(wrapper.text()).toContain("Total STT");
    expect(wrapper.text()).toContain("Total Koli");
    expect(wrapper.text()).toContain("Total Gross Weight");
    expect(wrapper.text()).toContain("Total Volume Weight");
    expect(wrapper.text()).toContain("Total Bag Gross Weight");
    expect(wrapper.text()).toContain("Total Bag Volume Weight");
    expect(wrapper.text()).toContain("Total Bag Chargeable Weight");
    expect(wrapper.text()).toContain("Tanggal Bagging");
    expect(wrapper.text()).toContain("Print Bagging");
  });

  it("should go back", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect($router.push).toHaveBeenCalledWith("Bagging List")
  })

  it("should go to edit", () => {
    const wrapper = factory();
    wrapper.vm.goToEdit();
    expect($router.push).toHaveBeenCalledWith("Bagging List")
    expect($router.push).toHaveBeenCalledWith("//edit")
  })

  it("should print manifest", () => {
    const wrapper = factory();
    const printManifest = jest.fn();
    wrapper.vm.refs.printManifest.printManifest = printManifest;
    wrapper.vm.printManifest();
    expect(printManifest).toHaveBeenCalled()
  })

  it("should print pdf", () => {
    const wrapper = factory();
    const printLabel = jest.fn();
    wrapper.vm.refs.printManifest.printLabel = printLabel;
    wrapper.vm.printPdf();
    expect(printLabel).toHaveBeenCalled()
  })
});

describe("Test create Bagging page", () => {
  const factory = () =>
    mount(BaggingCreate, {
      global: {
        mocks: {
          $route
        }
      }
    });
  it("should render create Bagging page", () => {
    const wrapper = factory();
    // expect(wrapper.text()).toContain("Buat Bagging");
    // expect(wrapper.text()).toContain("Nama Partner");
    // expect(wrapper.text()).toContain("Tipe User");
    // expect(wrapper.text()).toContain("Tanggal Bagging");
    // expect(wrapper.text()).toContain("Kota Asal");
    // expect(wrapper.text()).toContain("Kota Tujuan");
    // expect(wrapper.text()).toContain("No. STT");
  });
  test("mounted methods", () => {
    factory();
    expect(checkAccountLocation).toBeCalled();
    expect(setResetCreateBagging).toBeCalled();
  });
  test("add stt method", () => {
    const wrapper = factory();
    wrapper.vm.addScanSttNumber();
    wrapper.vm.form.sttNumber = "dummy";
    wrapper.vm.addSttNumber();
    wrapper.vm.addSttToCreate();
    wrapper.vm.addStt(scanSttData("STT-DUMMY"), "");
    expect(JSON.stringify(wrapper.vm.dataSttToBeCreate)).toContain("STT-DUMMY");
  });
  test("delete stt method", () => {
    const wrapper = factory();
    wrapper.vm.onShowDelete();
    wrapper.vm.sttNumberToDelete = "STT-DUMMY";
    wrapper.vm.onDeleteSttNumber();
    expect(wrapper.vm.sttNumberListTrash).toContain("STT-DUMMY");
    expect(wrapper.vm.dataSttToBeCreate.length).toEqual(0);
    wrapper.vm.onCloseDelete();
  });
  test("submit method", async () => {
    const wrapper = factory();
    wrapper.vm.addStt(scanSttData("STT-DUMMY") , "");
    wrapper.vm.togglePanel("");
    wrapper.vm.form.isRTC = false;
    wrapper.vm.createAndPrint(true);
    await wrapper.vm.onSave();
    expect(onGenerate).toBeCalled();
    expect(wrapper).toBeTruthy();
    // expect(wrapper.text()).toContain(
    //   "Pastikan kembali, seluruh detail STT sudah benardan sesuai."
    // );
  });
  test("route navigation guard beforeRouteLeave", () => {
    const wrapper = factory();
    wrapper.vm.handlerClose();
    wrapper.vm.onOpenClosePage("");
    wrapper.vm.handlerCancelClose();
    wrapper.vm.onCloseSuccess();
    expect(wrapper).toBeTruthy();
  });
  test("on count popularity items", () => {
    const wrapper = factory();
    wrapper.vm.countPopularityItems([]);
    expect(wrapper.vm.form.isRTC).toBeFalsy()
    expect(wrapper.vm.countPopularityItems([])).toStrictEqual([])
  });
  test("on find max items commodity group", () => {
    const wrapper = factory();
    wrapper.vm.form.isRTC = true;
    wrapper.vm.countPopularityItems(['00001', '00001', '00002']);
    wrapper.vm.findMaxItems([
      { name: '00001', total: 2 }, { name: '00002', total: 1 }]);
    expect(wrapper.vm.findMaxItems([{ name: '00001', total: 2 }, { name: '00002', total: 1 }])).toStrictEqual('00001')
  });
  test("should render toggle rtc", () => {
    const wrapper = factory();
    expect(wrapper.vm.labelToggleRTC.text).toBe("Belum Siap Dikargo")
    wrapper.vm.form.isRTC = true;
    expect(wrapper.vm.labelToggleRTC.text).toBe("Siap Dikargo")
  });
  test("on show is rtc", () => {
    const wrapper = factory();
    wrapper.vm.isShowRTC;
  });
  test("on checkIsSTTOrBag", () => {
    const wrapper = factory();
    wrapper.vm.checkIsSTTOrBag('11LPDSAD21312');
    expect(wrapper.vm.checkIsSTTOrBag('11LPDSAD21312')).toBeTruthy();
    wrapper.vm.checkIsSTTOrBag('BAG-12321');
    expect(wrapper.vm.checkIsSTTOrBag('BAG-12321')).toBeTruthy();
  });

  test("on DelaySave", () => {
    const wrapper = factory();
    debounce(wrapper.vm.onDelaySave,250)
    expect(wrapper.vm.openConfirmationSave).toBeFalsy();
  });
  test("on ShowLoadingSave", () => {
    const wrapper = factory();
    wrapper.vm.onShowLoadingSave()
    expect(wrapper.vm.openConfirmationSave).toBeFalsy();
    expect(showLoading).toBeCalled();
  });
  test("should format number only", () => {
    const wrapper = factory();
    expect(wrapper.vm.numberOnly("abc123")).toBe("123");
  });

  test("should format round up decimal after commma", () => {
    const wrapper = factory();
    wrapper.vm.onBlurWeight("12,02")
    expect(wrapper.vm.form.weight).toBe("12,10");

    wrapper.vm.onBlurWeight("0")
    expect(wrapper.vm.form.weight).toBe("0");
  });
  test("should format number only", () => {
    const wrapper = factory();
    expect(wrapper.vm.numberOnly("abc123")).toBe("123");
  });

  test("should format round up decimal after commma", () => {
    const wrapper = factory();
    wrapper.vm.onBlurWeight("12,02")
    expect(wrapper.vm.form.weight).toBe("12,10");

    wrapper.vm.onBlurWeight("0")
    expect(wrapper.vm.form.weight).toBe("0");
  });
});

describe("Test edit Bagging page", () => {
  const factory = () =>
    mount(BaggingUpdate, {
      global: {
        mocks: {
          $route
        }
      }
    });
  it("should render edit Bagging page", () => {
    const wrapper = factory();
    // expect(wrapper.text()).toContain("Ubah Bagging");
    // expect(wrapper.text()).toContain("Nama Partner");
    // expect(wrapper.text()).toContain("Tipe User");
    // expect(wrapper.text()).toContain("Tanggal Bagging");
    // expect(wrapper.text()).toContain("Kota Asal");
    // expect(wrapper.text()).toContain("Kota Tujuan");
    // expect(wrapper.text()).toContain("No. STT");
    expect(wrapper.vm.checkTrackingSttFirst).toBeDefined();
    expect(wrapper).toBeTruthy();
  });
  test("mounted methods", () => {
    factory();
    expect(checkAccountLocation).toBeCalled();
    expect(setResetCreateBagging).toBeCalled();
  });
  test("add stt method", () => {
    BaggingController.baggingDetail.sttResult = []
    const wrapper = factory();
    wrapper.vm.addScanSttNumber();
    wrapper.vm.form.sttNumber = "dummy";
    wrapper.vm.addSttNumber();
    wrapper.vm.addSttToUpdate();
    wrapper.vm.addStt(scanSttData("STT-DUMMY"));
    expect(JSON.stringify(wrapper.vm.detailData.sttResult)).toContain(
      "STT-DUMMY"
    );
  });
  test("delete stt method", () => {
    const wrapper = factory();
    wrapper.vm.addStt(scanSttData("STT-DUMMY"));
    wrapper.vm.onShowDelete();
    wrapper.vm.sttNumberToDelete = "STT-DUMMY";
    // stt in bagging cannot be empty
    wrapper.vm.onDeleteSttNumber();
    // expect(wrapper.vm.errorSttNumberDelete).toContain(
    //   "No. STT tidak dapat dihapus. Minimal barang pengiriman bagging adalah 1 STT."
    // );
    // can delete stt in bagging if length > 1
    wrapper.vm.addStt(scanSttData("STT-DUMMY2"));
    wrapper.vm.onDeleteSttNumber();
    expect(JSON.stringify(wrapper.vm.sttNumberListTrash)).toContain(
      "STT-DUMMY"
    );
    expect(wrapper.vm.detailData.sttResult.length).toEqual(1);
    wrapper.vm.onCloseDelete();
  });
  test("submit method", async () => {
    const wrapper = factory();
    wrapper.vm.addStt(scanSttData("STT-DUMMY"));
    wrapper.vm.togglePanel("");
    wrapper.vm.createAndPrint(true);
    await wrapper.vm.onSave(1);
    expect(onGenerate).toBeCalled();
    expect(wrapper).toBeTruthy();
    // expect(wrapper.text()).toContain(
    //   "Anda yakin ingin menyimpan perubahan detail Bagging dengan No. "
    // );
  });
  test("change dimension method", () => {
    const wrapper = factory();
    wrapper.vm.onChangeDimension();
    expect(wrapper).toBeTruthy();
  });
  test("onClosePartial method", () => {
    const wrapper = factory();
    wrapper.vm.onClosePartial();
    expect(wrapper).toBeTruthy();
  });
  test("onResetIsAlreadyExist method", () => {
    const wrapper = factory();
    wrapper.vm.onResetIsAlreadyExist();
    expect(wrapper).toBeTruthy();
  });
  test("route navigation guard beforeRouteLeave", () => {
    const wrapper = factory();
    wrapper.vm.handlerClose();
    wrapper.vm.onOpenClosePage("");
    wrapper.vm.handlerCancelClose();
    wrapper.vm.onCloseSuccess();
    expect(wrapper).toBeTruthy();
    wrapper.unmount();
  });
  test("validate form", () => {
    BaggingController.baggingDetail.totalBagGrossWeight = 2;
    const wrapper = factory();
    wrapper.vm.totalBagGrossWeight = 4;
    wrapper.vm.form.weight = "1";
    wrapper.vm.form.height = 1;
    wrapper.vm.form.length = 1;
    wrapper.vm.form.width = 1;
    expect(wrapper.vm.isFormValid).toBeTruthy()
  });

  test("on DelaySave", () => {
    const wrapper = factory();
    debounce(()=> wrapper.vm.onDelaySave(1),250)
    expect(wrapper.vm.openConfirmationSave).toBeFalsy();
  });
  test("on ShowLoadingSave", () => {
    const wrapper = factory();
    wrapper.vm.onShowLoadingSave()
    expect(wrapper.vm.openConfirmationSave).toBeFalsy();
    expect(showLoading).toBeCalled();
  });
  test("should format number only", () => {
    const wrapper = factory();
    expect(wrapper.vm.numberOnly("abc123")).toBe("123");
  });

  test("should format round up decimal after commma", () => {
    const wrapper = factory();
    wrapper.vm.onBlurWeight("12,02")
    expect(wrapper.vm.form.weight).toBe("12,10");

    wrapper.vm.onBlurWeight("0")
    expect(wrapper.vm.form.weight).toBe("0");
  });
});

describe('Update Notification Components', () => {
  it("should render and close Update Notification", () => {
    const wrapper = mount(UpdateNotification, {
      props: {
        data: {
          totalPieceSuccess: "1",
          totalPieceFailed: "2"
        }
      }
    })
    wrapper.vm.closeNotification();
    expect(setNotification).toHaveBeenCalled();
    expect(wrapper.text()).toContain("Buat Bagging Sukses");
    expect(wrapper.text()).toContain("1");
    expect(wrapper.text()).toContain("Bagging Gagal");
    expect(wrapper.text()).toContain("2");
  })
})
