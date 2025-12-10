import { mount } from "@vue/test-utils";
import ReportModalDownload from "@/app/ui/views/report/component/modal-download.vue";

import { ClientController } from "@/app/ui/controllers/ClientController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { ReportController } from "@/app/ui/controllers/ReportController";

import { CityData } from "@/domain/entities/Location";
import { ClientMappingList } from "@/domain/entities/Client";
import { ReportListDownloadData } from "@/domain/entities/Report";
import { AccountEntities, AccountTypeDetail } from "@/domain/entities/Account";

import { getCityList } from "../../mocks/controllers/location-controller";
import { getDownloadReport } from "../../mocks/controllers/report-controller";
import { fetchPartnerApi } from "../../mocks/controllers/partner-controller";
import { getPosList } from "../../mocks/controllers/pos-controller";
import {
  _onGetCLientMappingList,
  _onGetListPartner,
} from "../../mocks/controllers/client-controller";
import { formatDate } from "@/app/infrastructures/misc/Utils";

describe("Test Modal Download Report", () => {
  const props = {
    modelValue: false,
    data: {},
  };
  const factory = () =>
    mount(ReportModalDownload, {
      props,
    });
  const mockDescriptionData = [
    " ",
    "STT",
    "STT Manual",
    "FPR",
    "Transaksi",
    "Misroute",
    "Shortland",
    "Scrap",
    "Pengiriman",
    "Pengiriman Keluar (Kota Asal)",
    "Pengiriman Masuk (Kota Tujuan)",
    "Pembatalan STT",
    "Top Up",
    "Komisi Pengiriman",
    "DTPOL Tier X",
    "STT Client",
    "Referral POS",
    "Bonus Komisi",
    "Komisi Affiliate",
    "Komisi POS Induk",
  ];
  AccountController.accountData = new AccountEntities({
    account_id: 1,
    username: "mock",
    name: "mock",
    role_type: "mock",
    account_type: "client",
    account_type_detail: new AccountTypeDetail({
      type: "client",
      parentId: 1,
    }),
    email: "mock",
    phone_number: "mock",
    account_location: {
      city_code: "cgk",
      city_name: "Jakarta",
    },
  });
  test("Modal Download for client branch", () => {
    const wrapper = factory();
    expect(wrapper).toBeTruthy();
  });
  test("Modal Download for client parent", () => {
    const wrapper = factory();
    expect(wrapper).toBeTruthy();
  });
  test("Modal Download for pos", () => {
    AccountController.accountData.account_type = "partner";
    AccountController.accountData.account_type_detail.type = "pos";
    const wrapper = factory();
    expect(wrapper).toBeTruthy();
  });
  test("should show pos parent default", () => {
    AccountController.accountData.account_type_detail.posParentId = 0;
    const wrapper = factory();
    expect(wrapper.vm.isShowPosParentDefault).toBeTruthy();
  });
  test("Modal Download for console", () => {
    AccountController.accountData.account_type = "partner";
    AccountController.accountData.account_type_detail.type = "console";
    const wrapper = factory();
    expect(wrapper).toBeTruthy();
  });
  test("should cancel range pick", () => {
    props.data = { description: "Shortland" };
    props.modelValue = true;
    const wrapper = factory();
    wrapper.vm.isStartDate = false;
    wrapper.vm.cancelRangePick();
    expect(wrapper.vm.minDate).toBeNull();
    expect(wrapper.vm.maxDate).toBeNull();
  });
  test("should validate select per month", () => {
    props.data = { description: "Bonus Komisi" };
    const wrapper = factory();
    wrapper.vm.startDate = new Date().toString();
    wrapper.vm.endDate = new Date().toString();
    wrapper.vm.validateSelectPerMonth();
    expect(wrapper.vm.isErrorDateSelectedPerMonth).toBeTruthy();
    wrapper.vm.startDate = new Date(2023, 1, 1).toString();
    wrapper.vm.endDate = new Date(new Date(2023, 2, 0)).toString();
    wrapper.vm.validateSelectPerMonth();
    expect(wrapper.vm.isErrorDateSelectedPerMonth).toBeFalsy();
  });
  test("should show origin city", () => {
    AccountController.accountData.account_type = "internal";
    props.data = { description: "Misroute" };
    const wrapper = factory();
    expect(wrapper.vm.isShowOriginCity).toBeTruthy();
  });

  test("should set client name display on booked for", () => {
    const wrapper = factory();
    wrapper.vm.onBookedFor();
    wrapper.vm.onSearchPartnerName("mock");
    expect(wrapper.vm.clientNameDisplay).toBe("");
  });

  test("should call _onGetListPartner on search partner name", () => {
    const wrapper = factory();
    wrapper.vm.onSearchPartnerName("mock");
    expect(_onGetListPartner).toHaveBeenCalled();
  });

  test("should call _onGetListPartner on search client name", () => {
    const wrapper = factory();
    wrapper.vm.onSearchClientName("mock");
    expect(_onGetListPartner).toHaveBeenCalled();
  });

  test("should call _onGetCLientMappingList on search partner name and isClientPartner", () => {
    AccountController.accountData.account_type = "client";
    AccountController.accountData.account_type_detail.parentId = 0;
    const wrapper = factory();
    wrapper.vm.onSearchPartnerName("mock");
    expect(_onGetCLientMappingList).toHaveBeenCalled();
  });

  test("should call _onGetCLientMappingList on search client name and isClientPartner", () => {
    AccountController.accountData.account_type = "client";
    AccountController.accountData.account_type_detail.parentId = 0;
    const wrapper = factory();
    wrapper.vm.onSearchClientName("mock");
    expect(_onGetCLientMappingList).toHaveBeenCalled();
  });

  test("should set bookedForList by data description", () => {
    props.data = { description: "STT Manual" };
    const wrapper = factory();
    expect(wrapper.vm.bookedForList[0].name).toBe("Client Cabang");
  });

  test("should set partnerNameList by client data", () => {
    ClientController.clientMappingData = [new ClientMappingList()];
    const wrapper = factory();
    expect(wrapper.vm.partnerNameList.length).toBe(2);
  });

  test("should return reportTypeList", () => {
    const wrapper = factory();
    expect(wrapper.vm.reportTypeList[0].value).toBe("outbound");
  });

  test("should call getCityList on search city", () => {
    const wrapper = factory();
    wrapper.vm.onSearchCity("jog");
    expect(getCityList).toHaveBeenCalled();
  });

  test("should set isLoadingPartner", () => {
    ClientController.isLoading = true;
    const wrapper = factory();
    expect(wrapper.vm.isLoadingPartner).toBeTruthy();
  });

  test("should mapping cityList", () => {
    LocationController.cityData.cityData = [
      new CityData({
        code: "jog",
        name: "jog",
      }),
    ];
    const wrapper = factory();
    expect(wrapper.vm.cityList.length).toBe(2);
  });

  test("should convert date", () => {
    const wrapper = factory();
    wrapper.vm.startDate = new Date(2023, 1, 4).toDateString();
    expect(wrapper.vm.converDate).toBe("04 Feb 2023");
  });

  test("should mapping range limit by data description", () => {
    const wrapper = factory();
    expect(wrapper.vm.rangeLimit).toBe(6);
    wrapper.vm.data.description = "STT";
    expect(wrapper.vm.rangeLimit).toBe(30);
    wrapper.vm.data.description = "Pengiriman Keluar (Kota Asal)";
    expect(wrapper.vm.rangeLimit).toBe(2);
  });

  test("should set day", () => {
    const wrapper = factory();
    wrapper.vm.setDay({ id: new Date() });
    expect(wrapper.vm.isStartDate).toBeFalsy();
    wrapper.vm.endDate = new Date().toDateString();
    wrapper.vm.setDay({ id: new Date() });
    expect(wrapper.vm.isStartDate).toBeTruthy();
  });

  test("should mapping isProcessing", () => {
    ReportController.listDownloadReport.data = [new ReportListDownloadData()];
    const wrapper = factory();
    expect(wrapper.vm.isProcessing).toBeFalsy();
  });

  test("should download csv", () => {
    const wrapper = factory();
    mockDescriptionData.forEach((desc) => {
      wrapper.vm.data.description = desc;
      wrapper.vm.onDownloadCsv(true);
    });
    expect(getDownloadReport).toHaveBeenCalled();
  });

  test("should open, close, and select cancel", () => {
    const wrapper = factory();
    wrapper.vm.onOpenCancelSelect();
    expect(wrapper.vm.cancelSelect).toBeTruthy();
    wrapper.vm.onSelectCancel("mock", "mock");
    expect(wrapper.vm.cancelName).toBe("mock");
    expect(wrapper.vm.cancelValue).toBe("mock");
    expect(wrapper.vm.cancelSelect).toBeFalsy();
  });

  test("should open, close, and select shortland", () => {
    const wrapper = factory();
    wrapper.vm.onOpenshortlandSelect();
    expect(wrapper.vm.shortlandSelect).toBeTruthy();
    wrapper.vm.onSelectshortland("mock", "mock");
    expect(wrapper.vm.shortlandName).toBe("mock");
    expect(wrapper.vm.shortlandValue).toBe("mock");
    expect(wrapper.vm.shortlandSelect).toBeFalsy();
  });

  test("should open, close, and select Misroute", () => {
    const wrapper = factory();
    wrapper.vm.onOpenMisrouteSelect();
    expect(wrapper.vm.misrouteSelect).toBeTruthy();
    wrapper.vm.onSelectMisroute("mock", "mock");
    expect(wrapper.vm.misrouteValue).toBe("mock");
    expect(wrapper.vm.misrouteName).toBe("mock");
    expect(wrapper.vm.misrouteSelect).toBeFalsy();
  });

  test("should open, close, and select Scrap", () => {
    const wrapper = factory();
    wrapper.vm.onOpenScrapSelect();
    expect(wrapper.vm.scrapSelect).toBeTruthy();
    wrapper.vm.onSelectScrap("mock", "mock");
    expect(wrapper.vm.scrapValue).toBe("mock");
    expect(wrapper.vm.scrapName).toBe("mock");
    expect(wrapper.vm.scrapSelect).toBeFalsy();
  });

  test("should open, close, and select TopupType", () => {
    const wrapper = factory();
    wrapper.vm.onOpenTopupTypeSelect();
    expect(wrapper.vm.topupTypeSelect).toBeTruthy();
    wrapper.vm.onSelectTopupType("mock", "mock");
    expect(wrapper.vm.topupTypeValue).toBe("mock");
    expect(wrapper.vm.topupTypeName).toBe("mock");
    expect(wrapper.vm.topupTypeSelect).toBeFalsy();
  });

  test("should open, close, and select SttStatus", () => {
    const wrapper = factory();
    wrapper.vm.onOpenSttStatusSelect();
    expect(wrapper.vm.sttStatusSelect).toBeTruthy();
    wrapper.vm.onSelectSttStatus("mock", "mock");
    expect(wrapper.vm.sttStatusValue).toBe("mock");
    expect(wrapper.vm.sttStatusName).toBe("mock");
    expect(wrapper.vm.sttStatusSelect).toBeFalsy();
  });

  test("should mapping deliveryByNameSelected", () => {
    const wrapper = factory();
    expect(wrapper.vm.deliveryByNameSelected).toBe("Console");
  });

  test("should fetch partner on filterFetchPartner", () => {
    const wrapper = factory();
    wrapper.vm.filterFetchPartner("");
    expect(fetchPartnerApi).toHaveBeenCalled();
  });

  test("should fetchPartnerOptions", () => {
    const wrapper = factory();
    wrapper.vm.listPartner.push([]);
    expect(wrapper.vm.fetchPartnerOptions.length).toBe(2);
  });

  test("should format lastSyncSttManual and set laoding SyncSttManual", () => {
    const lastUpdatedAt = new Date(
      2023,
      1,
      4
    ).toDateString();
    ReportController.lastSync.lastUpdatedAt = lastUpdatedAt
    ReportController.isLoading = true;
    const wrapper = factory();
    expect(wrapper.vm.lastSyncSttManual).toBe(formatDate(lastUpdatedAt));
    expect(wrapper.vm.loadingSyncSttManual).toBeTruthy();
  });

  test("should getPosList onSearchPosBranch and onSearchPosParent", () => {
    const wrapper = factory();
    wrapper.vm.onSearchPosBranch("");
    expect(getPosList).toHaveBeenCalled();
    wrapper.vm.onSearchPosParent("");
    expect(getPosList).toHaveBeenCalled();
  });
});
