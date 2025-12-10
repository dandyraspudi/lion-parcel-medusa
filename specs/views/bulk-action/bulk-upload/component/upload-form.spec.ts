/* eslint-disable @typescript-eslint/camelcase */
import { mount } from "@vue/test-utils";
import UploadForm from "@/app/ui/views/bulk-action/bulk-upload/component/upload-form.vue";
import { BaseRateController } from "@/app/ui/controllers/BaseRateController";
import { BulkController } from "@/app/ui/controllers/BulkController";
import dateToDateString from "@/app/infrastructures/misc/common-library/DateToDateString";
import {
  setIsOpenUpload,
  setRetailEnd,
  setRetailStart
} from "../../../../mocks/controllers/bulk-controller";
import { _onGetCLientMappingList } from "../../../../mocks/controllers/client-controller";
import { BaseRatesData } from "@/domain/entities/BaseRates";
import { mockRouter } from "../../../../../specs/mocks/general";

describe("test bulk upload form", () => {
  const factory = () =>
    mount(UploadForm, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  test("it mounted", () => {
    const wrapper = factory();
    wrapper.vm.rateActiveDate = "";
    wrapper.vm.onOpenstatusVersionSelect();
    wrapper.vm.onClosestatusVersionSelect();
    wrapper.vm.onSelectStatusVersion({ name: "Aktif", value: "active" });
    expect(wrapper.vm.rateActiveDate).toBe("");
    expect(wrapper.vm.rateActiveDate).toBeDefined();
  });

  test("it should validate update retail rate", () => {
    const wrapper = factory();
    wrapper.vm.updateRetailRate;

    // isUpdateRetail
    wrapper.vm.versionNameValue = "mock";
    wrapper.vm.versionName = "mock";
    BaseRateController.baseRatesData.data = [
      {
        id: 0,
        rateVersionName: "mock",
        rateVersionStartDate: "mock",
        rateVersionEndDate: 0,
        rateVersionCreatedAt: "mock",
        rateVersionUpdatedAt: "mock",
        rateVersionStatus: "mock",
        totalLegRate: "mock"
      }
    ];

    // isValidate
    wrapper.vm.archiveType = "update-retail-rate";
    wrapper.vm.activityName = "mock";
    wrapper.vm.archiveFile = "mock";

    // withDate
    BulkController.convertRetailStart = new Date();
    BulkController.convertRetailEnd = new Date();
    wrapper.vm.invalidStartDate = true;
    wrapper.vm.invalidEndDate = true;
    dateToDateString((BulkController.convertRetailStart = new Date()));
    dateToDateString((BulkController.convertRetailEnd = new Date()));

    // checkAgreement
    wrapper.vm.agreementDistrictRate = true;
    wrapper.vm.agreementCityRate = true;

    // rateActiveDate
    wrapper.vm.rateActiveDate = "mock";
    expect(wrapper.vm.updateRetailRate).toBe(false);
  });

  test("it should on submit", async () => {
    const wrapper = factory();
    BulkController._onBulkUploadXlsx = jest.fn().mockResolvedValue(true);
    BulkController.message = "abc";
    BulkController.type = "abc";
    wrapper.vm.activityName = "update-mock";
    wrapper.vm.archiveFile = "file-mock";
    wrapper.vm.versionName = "abc";
    wrapper.vm.versionName = "abc";
    wrapper.vm.agreementDistrictRate = true;
    wrapper.vm.agreementCityRate = true;
    BulkController.convertRetailStart = new Date("2023-10-01");
    BulkController.convertRetailEnd = new Date();
    wrapper.vm.invalidStartDate = false;
    wrapper.vm.invalidEndDate = false;
    BaseRateController.baseRatesData.data = [
      new BaseRatesData(11, "aaa", "aaa", 123, "aaa", "aaa", "abc", "11")
    ];
    wrapper.vm.archiveType = "retail-rate";
    await wrapper.vm.onSubmit();
    const _onBulkUploadXlsx = jest.fn(() => true);
    expect(_onBulkUploadXlsx()).toBe(true);
    expect(wrapper.vm.message).toBe("abc");
    expect(wrapper.vm.type).toBe("abc");
  });

  test("it should check agreement", () => {
    const wrapper = factory();
    wrapper.vm.checkAgreement;
    wrapper.vm.agreementDistrictRate = true;
    wrapper.vm.agreementCityRate = true;
    expect(wrapper.vm.checkAgreement).toBe(true);
  });

  test("it should check with date", () => {
    const wrapper = factory();
    wrapper.vm.withDate;
    BulkController.convertRetailStart = new Date();
    BulkController.convertRetailEnd = new Date();
    wrapper.vm.invalidStartDate = true;
    wrapper.vm.invalidEndDate = true;
    expect(wrapper.vm.withDate).toBe(false);
  });

  test("it should promo discount is validate", () => {
    const wrapper = factory();
    expect(wrapper.vm.promoStatusData.length).toEqual(2);
    wrapper.vm.archiveType = "update-promo-discount";
    wrapper.vm.archivePromoStatus = "";
    expect(wrapper.vm.isValidPromoDiscount).toBe(false);
    expect(wrapper.vm.isDisabled).toBe(true);
    wrapper.vm.archivePromoStatus = "active";
    wrapper.vm.activityName = "update-mock";
    wrapper.vm.archiveFile = "file-mock";
    expect(wrapper.vm.isValidPromoDiscount).toBe(true);
    expect(wrapper.vm.isDisabled).toBe(false);
  });

  test("it should pick the date", () => {
    const wrapper = factory();
    wrapper.vm.inputDateStart(new Date());
    expect(setRetailStart).toHaveBeenCalled();
    wrapper.vm.inputDateEnd(new Date());
    expect(setRetailEnd).toHaveBeenCalled();
  });

  test("it should open/close version name", () => {
    const wrapper = factory();
    wrapper.vm.onOpenVersionName();
    expect(wrapper.vm.isVersionName).toBeTruthy();
    wrapper.vm.onCloseVersionName();
    expect(wrapper.vm.isVersionName).toBeFalsy();
  });

  test("it should open/close client name", () => {
    const wrapper = factory();
    wrapper.vm.onOpenClientName();
    expect(wrapper.vm.isClientName).toBeTruthy();
    wrapper.vm.onCloseClientName();
    expect(wrapper.vm.isClientName).toBeFalsy();
  });

  test("it should search client name", () => {
    const wrapper = factory();
    wrapper.vm.onSearchClientName("abc");
    wrapper.vm.clientNameDisplay = "abc";
    expect(_onGetCLientMappingList).toHaveBeenCalled();
    expect(wrapper.vm.isAddClientName).toBeTruthy();
  });

  test("it should select document type", () => {
    let wrapper = factory();
    wrapper.vm.onSelectType("abc", "client-location");
    expect(wrapper.vm.typeName).toBe("abc");
    expect(wrapper.vm.archiveType).toBe("client-location");

    wrapper = factory();
    wrapper.vm.onSelectType("abc", "commodity-surcharge");
    expect(wrapper.vm.typeName).toBe("abc");
    expect(wrapper.vm.archiveType).toBe("commodity-surcharge");

    wrapper = factory();
    wrapper.vm.onSelectType("abc", "client-location-update");
    expect(wrapper.vm.typeName).toBe("abc");
    expect(wrapper.vm.archiveType).toBe("client-location-update");

    wrapper.vm.onOpenTypeSelect();
    expect(wrapper.vm.typeSelect).toBeTruthy();
    wrapper.vm.onCloseTypeSelect();
    expect(wrapper.vm.typeSelect).toBeFalsy();
  });

  test("it should choose/input base rate retail version", () => {
    const wrapper = factory();
    wrapper.vm.archiveType = "retail-rate";
    const eventMock = { target: { value: "abc" } };
    wrapper.vm.getVersionName(eventMock);
    expect(wrapper.vm.versionNameValue).toBeTruthy();
  });

  test("it should open/close notification", () => {
    jest.useFakeTimers();
    const wrapper = factory();
    wrapper.vm.allNotifications = ["abc", "aaa", "aac"];
    wrapper.vm.onOpenNotification();
    jest.runOnlyPendingTimers();
    expect(wrapper.vm.allNotifications).toStrictEqual([4, "abc", "aaa"]);
    wrapper.vm.onCloseNotification(1);
    expect(wrapper.vm.allNotifications).toStrictEqual([4, "aaa"]);

    const data = {
      name: "abc",
      rateVersionStartDate: new Date(),
      rateVersionEndDate: new Date()
    };
    wrapper.vm.onChooseSelectVersionName("abc", "abc", data);
    expect(wrapper.vm.versionNameValue).toBe(data.name);
  });

  test("it should redirect/reset when close upload form", async () => {
    const wrapper = factory();
    wrapper.vm.directTemplate();
    expect(mockRouter.push).toHaveBeenCalledWith("/bulk-action/bulk-download");

    wrapper.vm.onCloseWithReset();
    expect(setIsOpenUpload).toHaveBeenCalled();
  });

  test("it should render update custom status form", () => {
    const wrapper = factory();
    wrapper.vm.onSelectType("Update Custom Status", "update-custom-status");

    expect(wrapper.vm.configUploadFile.maxRows).toBe(200);
    expect(wrapper.vm.configUploadFile.type).toBe("csv");
  });

  test("it should fill and submit custom status", async () => {
    BulkController._onBulkUploadCsv = jest.fn().mockResolvedValue(true);
    const wrapper = factory();
    wrapper.vm.onSelectType("Update Custom Status", "update-custom-status");
    wrapper.vm.activityName = "Update custom status";
    wrapper.vm.archiveFile =
      "stt_no,reason_code,partner_code\n88LP782392983,82828,982929";

    wrapper.vm.onSelectCustomStatusOption({ name: "HALCD", value: "HALCD" });
    expect(wrapper.vm.customStatusOption).toBe("HALCD");

    await wrapper.vm.onSubmit();
    expect(BulkController._onBulkUploadCsv).toHaveBeenCalledWith({
      archiveType: "update-custom-status",
      activityName: "Update custom status",
      commoditySurchargeStatus: "",
      archiveFile:
        "stt_no,reason_code,partner_code\n88LP782392983,82828,982929",
      startDate: "",
      endDate: "",
      isScheduler: false,
      customStatus: "HALCD",
    });
  });

  test("it should get create commodity surcharge", () => {
    BulkController.convertRetailStart = new Date;
    BulkController.convertRetailEnd = new Date;
    const wrapper = factory();
    wrapper.vm.createCommoditySurcharge;
    wrapper.vm.archiveType = "mock";
    wrapper.vm.activityName = "mock";
    wrapper.vm.archiveFile = "mock";
    wrapper.vm.invalidStartDate = false;
    wrapper.vm.invalidEndDate = false

    expect(wrapper.vm.createCommoditySurcharge).toBe(false);
  });

  test("it should get update commodity surcharge", () => {
    BulkController.convertRetailStart = new Date;
    BulkController.convertRetailEnd = new Date;
    const wrapper = factory();
    wrapper.vm.updateCommoditySurcharge;
    wrapper.vm.archiveType = "mock";
    wrapper.vm.activityName = "mock";
    wrapper.vm.archiveFile = "mock";
    wrapper.vm.invalidStartDate = false;
    wrapper.vm.invalidEndDate = false

    expect(wrapper.vm.updateCommoditySurcharge).toBe(false);
  });

  test("it should get disabled update commodity", () => {
    BulkController.convertRetailStart = new Date;
    BulkController.convertRetailEnd = new Date;
    const wrapper = factory();
    wrapper.vm.isDisabled;
    wrapper.vm.archiveType = "update-commodity-surcharge";
    wrapper.vm.activityName = "mock";
    wrapper.vm.archiveFile = "mock";
    wrapper.vm.invalidStartDate = false;
    wrapper.vm.invalidEndDate = false

    expect(wrapper.vm.isDisabled).toBe(true);
  });

  test("it should get periode title", () => {
    const wrapper = factory();
    wrapper.vm.periodTitle;
    wrapper.vm.archiveType = "update-commodity-surcharge";
    
    expect(wrapper.vm.periodTitle).toBe("Update Commodity Surcharge");
  });

  test("it should get able to period", () => {
    const wrapper = factory();
    wrapper.vm.ableToViewPeriode;
    wrapper.vm.archiveType = "update-commodity-surcharge";
    
    expect(wrapper.vm.ableToViewPeriode).toBe(true);
  });

  test("it should get status surcharge", () => {
    const wrapper = factory();
    wrapper.vm.statusSurcharges;
    
    expect(wrapper.vm.statusSurcharges).toEqual([
      { name: "Aktif", value: "active" },
      { name: "Menunggu", value: "pending" }
    ]);
  });
});
