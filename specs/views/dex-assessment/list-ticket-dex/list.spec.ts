/* eslint-disable @typescript-eslint/camelcase */
import { VueWrapper, mount } from "@vue/test-utils";
import List from "@/app/ui/views/dex-assessment/list-ticket-dex/index.vue";
import { mockRouter } from "../../../mocks/general";
import { OptionsClass } from "@/domain/entities/MainApp";
import Rox from "rox-browser";
import { debounce } from "lodash";
import { FlagsPermissionDexAssessment } from "@/feature-flags/flags-permission-dex-assessment";
import {
  DexAssessmentData,
  DexAssessmentList
} from "@/domain/entities/DexAssessment";
import { getDexAssessmentList } from "../../../mocks/controllers/dex-assesment-controller";
import { PodDexController } from "@/app/ui/controllers/PodDexController";
import { ReasonData } from "@/domain/entities/PodDex";
import { getUserList } from "../../../mocks/controllers/user-controller";
import { UserController } from "@/app/ui/controllers/UserController";
import { UserData, UserEntities } from "@/domain/entities/User";
import { Pagination, PaginationV2 } from "@/domain/entities/Pagination";
import { getConsolidatorsByCity } from "../../../mocks/controllers/partner-controller";
import { PartnerController } from "@/app/ui/controllers/PartnerController";
import { ConsolidatorByCityData } from "@/domain/entities/Partner";
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import {
  onGetListDownloadReport,
  setOpenDownloadRequest
} from "../../../mocks/controllers/report-controller";
import {
  closeLoading,
  showErrorMessage,
  showLoading
} from "../../../mocks/controllers/main-app-controller";
import { formatDateNumber } from "@/app/infrastructures/misc/Utils";

FlagsPermissionDexAssessment.permission_dex_assessment_admin_enable = new Rox.Flag(
  true
);
const detailData = new DexAssessmentData({
  daTicketNo: "DEX123456",
  daSttNo: "STT987654",
  daDeliveryReasonTitle: "Delayed Delivery",
  daAssignedL1Name: "L1 Assignee",
  daAssignedL1Date: "2023-12-15",
  daFinishedL1Date: "2023-12-16",
  daAssignedL2Name: "L2 Assignee",
  daAssignedL2Date: "2023-12-17",
  daFinishedL2Date: "2023-12-18",
  daAssignedPartnerName: "Partner Company",
  daAssignedPartnerDate: "2023-12-19",
  daFinishedPartnerDate: "2023-12-20",
  daAssignedL2DisputeName: "L2 Dispute Assignee",
  daAssignedL2DisputeDate: "2023-12-21",
  daFinishedL2DisputeDate: "2023-12-22",
  daStatusDisputePartner: "approved",
  daStatus: "valid",
  daCreatedAt: "2023-12-10",
  daDeliveryDexDateLocal: "2024-01-15T10:19:05+08:00"
});

describe("Test List Ticket DEX", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(List, {
      global: {
        mocks: {
          $router: mockRouter
        },
        stubs: {
          WidgetDownload: true,
          CustomDropdown: true,
          DataWrapper: true,
          AdvancedFilter: true
        }
      }
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("render on mounted", () => {
    expect(wrapper).toBeTruthy();
    expect(getDexAssessmentList).toBeCalled();
  });

  it("define static data", () => {
    expect(wrapper.vm.title).toEqual("MOCK");
    expect(wrapper.vm.filter).toMatchObject({
      search: "",
      reason: [],
      statusDexAssesment: new OptionsClass(),
      statusDisputeConsole: new OptionsClass(),
      customerService: "",
      console: ""
    });
    expect(wrapper.vm.columns.length).toEqual(18);

    for (const item of wrapper.vm.columns) {
      item.render(detailData);

      if (item.name === "Tanggal DEX") {
        expect(item.render(detailData)).toBe(
          "<span class='text-left text-black-lp-300 flex'>15 January 2024, 10:19 WITA</span>"
        );
      }
    }
    expect(wrapper.vm.isEmpty).toBeFalsy();
  });

  it("search", () => {
    wrapper.vm.onSearch("MOCK");
    expect(wrapper.vm.filter.search).toBe("MOCK");
    expect(getDexAssessmentList).toBeCalled();
    wrapper.vm.onSearch("");
  });

  it("date picker", () => {
    wrapper.vm.setDateRange([null, null]);
    expect(wrapper.vm.filter.startDate).toBe(null);
    expect(wrapper.vm.filter.endDate).toBe(null);

    wrapper.vm.setDateRange(["2023-08-18", "2023-08-25"]);
    expect(wrapper.vm.filter.startDate).toBe("2023-08-18");
    expect(wrapper.vm.filter.endDate).toBe("2023-08-25");
    expect(getDexAssessmentList).toBeCalled();
  });

  test("advanced filter", async () => {
    PodDexController.reasonList = [
      new ReasonData({
        reasonDescription: "mock-description",
        reasonCode: "mock-code"
      })
    ];
    UserController.getUserList = jest.fn().mockResolvedValue(
      new UserEntities(new Pagination(1, 20, 100), [
        new UserData({
          username: "mock-username"
        })
      ])
    );
    PartnerController.consolidatorsByCity.consolidatorByCityData = [
      new ConsolidatorByCityData(
        1,
        "mock-name",
        "mock",
        1,
        "mock",
        1,
        1,
        "mock",
        "",
        "",
        1,
        "",
        "",
        "",
        "",
        false,
        false
      )
    ];
    wrapper = factory();

    // open
    wrapper.vm.onOpenedAdvancedFilter(true);
    expect(wrapper.vm.isAdvancedFilterOpened).toBe(true);

    // reason
    await wrapper.vm.getReasonList();
    expect(wrapper.vm.reasonData.length).toBe(1);
    expect(wrapper.vm.totalReasonValue).toBe("");

    wrapper.vm.filter.reason.push(wrapper.vm.reasonData[0]);
    expect(wrapper.vm.filter.reason.length).toBe(1);
    expect(wrapper.vm.totalReasonValue).toBe("1 Alasan DEX");
    expect(wrapper.vm.sumFilter).toBe(1);

    // status dex
    expect(wrapper.vm.statusDexAssesmentData.length).toBe(3);
    wrapper.vm.selectStatusDexAssesment(wrapper.vm.statusDexAssesmentData[1]);
    expect(wrapper.vm.filter.statusDexAssesment).toMatchObject(
      wrapper.vm.statusDexAssesmentData[1]
    );
    expect(getDexAssessmentList).toBeCalled();
    expect(wrapper.vm.sumFilter).toBe(2);

    // status dispute
    expect(wrapper.vm.statusDisputeConsoleData.length).toBe(4);
    wrapper.vm.selectStatusDisputeConsole(
      wrapper.vm.statusDisputeConsoleData[1]
    );
    expect(wrapper.vm.filter.statusDisputeConsole).toMatchObject(
      wrapper.vm.statusDisputeConsoleData[1]
    );
    expect(getDexAssessmentList).toBeCalled();
    expect(wrapper.vm.sumFilter).toBe(3);

    // customer service
    expect(wrapper.vm.filter.customerService).toEqual("");
    expect(wrapper.vm.customerServicesData.length).toBe(0);

    await wrapper.vm.fetchCustomerService("", "focus");
    debounce(getUserList, 250);
    expect(wrapper.vm.customerServicesData.length).toBe(1);

    wrapper.vm.onChangeCustomerService(wrapper.vm.customerServicesData[0]);
    expect(wrapper.vm.isLoadingCustomerService).toBeFalsy();
    expect(wrapper.vm.filter.customerService).toMatchObject(
      wrapper.vm.customerServicesData[0]
    );
    expect(getDexAssessmentList).toBeCalled();
    expect(wrapper.vm.sumFilter).toBe(4);
    // get user list not call api
    await wrapper.vm.fetchCustomerService("", "focus");
    await wrapper.vm.fetchCustomerService("");

    // console
    expect(wrapper.vm.filter.console).toEqual("");

    await wrapper.vm.fetchConsole("", "focus");
    debounce(getConsolidatorsByCity, 250);
    expect(wrapper.vm.consoleData.length).toBe(1);

    wrapper.vm.onChangeConsole(wrapper.vm.consoleData[0]);
    expect(wrapper.vm.isLoadingConsole).toBeFalsy();
    expect(wrapper.vm.filter.console).toMatchObject(wrapper.vm.consoleData[0]);
    expect(getDexAssessmentList).toBeCalled();
    expect(wrapper.vm.sumFilter).toBe(5);
    // console not call api
    await wrapper.vm.fetchConsole("", "focus");
    await wrapper.vm.fetchConsole("");

    wrapper.vm.onResetAdvancedFilter();
    expect(wrapper.vm.sumFilter).toBe(0);
    expect(getDexAssessmentList).toBeCalled();
  });

  it("should select status", async () => {
    // error
    DexAssessmentController.getDexAssessmentList = jest
      .fn()
      .mockRejectedValue(new Error(""));
    wrapper = factory();
    await wrapper.vm.fetchList();
    expect(getDexAssessmentList).toBeCalled();
    expect(wrapper.vm.listData).toMatchObject(
      new ResponsePayloadV2({
        message: "internet-error"
      })
    );

    // success
    const listData = [
      detailData,
      new DexAssessmentData({
        daStatusDisputePartner: "requested",
        daStatus: "invalid"
      }),
      new DexAssessmentData({
        daStatusDisputePartner: "rejected",
        daStatus: ""
      }),
      new DexAssessmentData({
        daStatusDisputePartner: "accepted",
        daStatus: "valid"
      }),
      new DexAssessmentData({
        daStatusDisputePartner: "",
        daStatus: "invalid"
      })
    ];
    DexAssessmentController.getDexAssessmentList = jest.fn().mockResolvedValue(
      new DexAssessmentList({
        pagination: new Pagination(1, 20, 100),
        data: listData
      })
    );
    wrapper = factory();

    await wrapper.vm.fetchList();
    expect(getDexAssessmentList).toBeCalled();
    expect(wrapper.vm.listData).toMatchObject(
      new ResponsePayloadV2({
        pagination: new PaginationV2({ page: 1, limit: 20, totalData: 100 }),
        data: listData
      })
    );
    expect(wrapper.vm.listData.data.length).toBe(5);
    expect(wrapper.vm.isEmpty).toBeFalsy();
  });

  it("download data", async () => {
    expect(wrapper.vm.isDownload).toBeFalsy();
    wrapper.vm.openDownload(true);
    expect(wrapper.vm.isDownload).toBeTruthy();
  });

  it("to router", () => {
    wrapper.vm.onClickRow(detailData);
  });
});
