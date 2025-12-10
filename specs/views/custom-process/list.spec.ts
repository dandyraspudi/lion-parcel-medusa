/* eslint-disable @typescript-eslint/camelcase */
import { mount } from "@vue/test-utils";
import CustomProcess from "@/app/ui/views/custom-process/index.vue";
import { CustomProcessController } from "@/app/ui/controllers/CustomProcessController";
import { CustomProcessData } from "@/domain/entities/CustomProcess";

//mocs
const getCustomProcessList = jest.fn();
const fetchCustomProcessList = jest.fn();
const onUpdate = jest.fn().mockResolvedValue({
  data: {
    totalSttFailed: 1,
    sttFailed: [],
    totalSttSuccess: 0
  }
});
const getDetailCustomProcess = jest.fn();
const getCustomProcessSttDetail = jest.fn().mockResolvedValue(true);
const setEndDate = jest.fn();
const setStartDate = jest.fn();
const setError = jest.fn();
const setErrorCause = jest.fn();
const fetchCustomProcessReasonList = jest.fn();
const setFilter = jest.fn();

jest.mock("@/app/ui/controllers/CustomProcessController", () => ({
  CustomProcessController: {
    isLoading: false,
    isLoadingDetail: false,
    isError: false,
    errorCause: "",
    isErrorDetail: false,
    filter: {
      startDate: "",
      endDate: "",
      search: ""
    },
    customProcessList: { pagination: { page: 1, limit: 10 }, data: [] },
    isConfirm: false,
    isFirstRequest: false,
    dataProfile: {},
    detailCustomProcess: {
      customProcessPartnerName: "",
      customProcessPartnerType: "",
      customProcessCreatedBy: "",
      customProcessCreatedName: "",
      customProcessCreatedAt: "",
      customProcessLatestStatus: "",
      customProcessTotalStt: 0,
      customProcessTotalPiece: 0,
      customProcessTotalGrossWeight: 0,
      customProcessTotalVolumeWeight: 0,
      customProcessTotalChargeableWeight: 0,
      stt: []
    },
    customProcessReasonList: [],
    customProcessReasonListStatus: [],
    getCustomProcessList: () => getCustomProcessList(),
    getDetailCustomProcess: () => getDetailCustomProcess(),
    onUpdate: () => onUpdate(),
    initCustomProcessList: () => jest.fn(),
    fetchCustomProcessList: () => fetchCustomProcessList(),
    getCustomProcessSttDetail: () => getCustomProcessSttDetail(),
    setFirstRequest: () => jest.fn(),
    setCustomProcessSttDetail: () => jest.fn(),
    setCustomProcessDetailData: () => jest.fn(),
    setResetCustomProcessDetailData: () => jest.fn(),
    setCustomProcess: () => jest.fn(),
    setDetailCustomProcess: () => jest.fn(),
    setIsLoadingDetail: () => jest.fn(),
    setConfirm: () => jest.fn(),
    setLoading: () => jest.fn(),
    setStartDate: () => setStartDate(),
    setEndDate: () => setEndDate(),
    setError: () => setError(),
    setStatus: () => jest.fn(),
    setErrorDetail: () => jest.fn(),
    setErrorCause: () => setErrorCause(),
    fetchCustomProcessReasonList: () => fetchCustomProcessReasonList(),
    setFilter: () => setFilter()
  }
}));

jest.mock("@/app/ui/controllers/HandoverController", () => ({
  HandoverController: {
    getPartnerVendor: jest.fn(),
    getListSubconsole: jest.fn(),
    subconsoleList: { data: [] }
  }
}));

jest.mock("@/app/ui/controllers/LocationController", () => ({
  LocationController: {
    districtDetail: {
      id: 0,
      code: "",
      name: "",
      type: "",
      cityCode: "",
      cityId: 0,
      cityName: "",
      ursaCode: "",
      originZipCode: "",
      destinationZipCode: "",
      vendorCode: "",
      status: "",
      isCod: "",
      isPtPos: "",
      createdBy: "",
      updatedBy: "",
      createdAt: "",
      updateAt: "",
      isFtz: ""
    }
  }
}));

jest.mock("@/app/ui/controllers/AccountController", () => ({
  AccountController: {
    accountData: {
      account_type: "partner",
      account_type_detail: {
        company_name: ""
      },
      account_location: { city_code: "", city_name: "" }
    },
    checkAccountLocation: jest.fn()
  }
}));

describe("Test Custom Proces list page", () => {
  const factory = () =>
    mount(CustomProcess, {
      global: {
        mocks: {
          $route: { meta: { title: "Custom Status" } }
        }
      }
    });
  it("should call fetch list custom process on mounted", () => {
    factory();
    expect(fetchCustomProcessList).toBeCalled();
    expect(setFilter).toBeCalled();
  });
  it("should render table if data exist", () => {
    CustomProcessController.customProcessList.data = [new CustomProcessData()];
    const wrapper = factory();
    expect(wrapper.text()).toContain("Custom Status");
    expect(wrapper.text()).toContain("Total STT");
  });
  test("set periode method", () => {
    const wrapper = factory();
    wrapper.vm.setDateRange([new Date(), new Date()]);
    expect(setEndDate).toBeCalled();
    expect(setStartDate).toBeCalled();
  });
  test("go to create method", () => {
    const wrapper = factory();
    wrapper.vm.goToCreate();
    expect(wrapper).toBeTruthy();
  });
  test("onOpenStatusSelect method", () => {
    const wrapper = factory();
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper).toBeTruthy();
  });
  test("onCloseStatusSelect method", () => {
    const wrapper = factory();
    wrapper.vm.onCloseStatusSelect();
    expect(wrapper).toBeTruthy();
  });
  test("onSelectStatus method", () => {
    const wrapper = factory();
    wrapper.vm.onSelectStatus("", "");
    expect(wrapper).toBeTruthy();
  });
});
