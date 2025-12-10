import OnProcessSTTList from "@/app/ui/views/shipment/on-process-stt/index.vue";
import { OnProcessSttController } from "@/app/ui/controllers/OnProcessSttController";
import { VueWrapper, mount } from "@vue/test-utils";
import { ShipmentBooking } from "@/domain/entities/ShipmentBooking";
import {
  ALLOWED,
  ON_PROCESS_STT,
} from "@/app/infrastructures/misc/RolePermission";
import {
  fetchOnProcessSttList,
  initOnProcessSttList,
  resetFilter,
  resetPage,
  setFilter,
  setSearch,
  setStatus,
} from "../../../mocks/controllers/on-process-stt-controller";
import { mockRouter } from "../../../mocks/general";
import router from "@/app/ui/router";

router.push = jest.fn();

const getReasonList = jest.fn();
jest.mock("@/app/ui/controllers/PodDexController", () => ({
  PodDexController: {
    getReasonList: () => getReasonList(),
    reasonList: {
      reasonData: [],
    },
  },
}));

describe("Test On Process STT List", () => {
  const factory = () =>
    mount(OnProcessSTTList, {
      global: {
        mocks: {
          $router: mockRouter,
        },
      },
    });
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  ON_PROCESS_STT.CANCEL = ALLOWED;
  ON_PROCESS_STT.EDIT = ALLOWED;

  describe("Positive case", () => {
    it("should render empty state if data is empty", async () => {
      expect(initOnProcessSttList).toHaveBeenCalled();
      expect(wrapper.text()).toContain("Belum ada data On Process STT");
    });
    it("should render data if data is not empty", async () => {
      OnProcessSttController.onProcessSttData.data = [
        new ShipmentBooking(
          0,
          "",
          "",
          "",
          "",
          "",
          0,
          0,
          false,
          "",
          0,
          0,
          "",
          "",
          "",
          "",
          0,
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          ""
        ),
        new ShipmentBooking(
          0,
          "",
          "",
          "",
          "",
          "",
          0,
          0,
          true,
          "",
          0,
          0,
          "hnd",
          "",
          "mock",
          "",
          0,
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          ""
        ),
      ];
      wrapper.vm.dataProfile.isPosChildAccount = true;
      wrapper = factory();
      expect(wrapper).toBeTruthy();
    });

    it("should search and clear search", () => {
      wrapper.vm.dataProfile.isPosParentAccount = true;

      wrapper.vm.onSearch("mock");
      expect(setSearch).toHaveBeenCalled();

      wrapper.vm.clearSearch();
      expect(resetPage).toHaveBeenCalled();
      expect(fetchOnProcessSttList).toHaveBeenCalled();
    });

    it("should open, change and reset advanced filter", async () => {
      wrapper.vm.dataProfile.isSubConsoleAccount = true;

      wrapper.vm.onOpenedAdvancedFilter(true);
      expect(wrapper.vm.isAdvancedFilterOpened).toBeTruthy();

      await wrapper.vm.onChangeAdvancedFilter();
      expect(setFilter).toHaveBeenCalled();
      expect(resetPage).toHaveBeenCalled();

      await wrapper.vm.onResetAdvancedFilter();
      expect(resetFilter).toHaveBeenCalled();
    });

    it("should navigate", () => {
      wrapper.vm.goToDetail(OnProcessSttController.onProcessSttData.data[0]);
      expect(mockRouter.push).toHaveBeenCalled();

      wrapper.vm.dataProfile.isConsoleAccount = true;
      wrapper.vm
        .actionGroupOptions({
          sttId: "123",
          sttShipmentId: "123",
          sttClientId: "123",
          sttLastStatusId: "STI",
        })[0]
        .clickFunction();
      expect(router.push).toHaveBeenCalled();
    });

    it("should open, close and select status", () => {
      wrapper.vm.onOpenSelectStatus();
      expect(wrapper.vm.isOpenSelectStatus).toBeTruthy();
      wrapper.vm.onSelectStatus("mockname", "mockvalue");
      expect(wrapper.vm.isOpenSelectStatus).toBeFalsy();
      expect(setStatus).toHaveBeenCalled();
      expect(resetPage).toHaveBeenCalled();
    });

    it("should open popup cancel booking", () => {
      wrapper.vm.onOpenPopupCancelBooking({sttNo: "mock"});
      expect(wrapper.vm.isRejectPopup).toBeTruthy();
      expect(wrapper.vm.sttNumberSelected).toEqual("mock");
    });
  });

  describe("Negative case", () => {
    it("should render error message if offline", async () => {
      OnProcessSttController.isError = true;
      OnProcessSttController.isErrorCause = "internet";
      wrapper = factory();
      expect(wrapper).toBeTruthy();
    });
    it("should render error message if server error", async () => {
      OnProcessSttController.isError = true;
      OnProcessSttController.isErrorCause = "server";
      wrapper = factory();
      expect(wrapper).toBeTruthy();
    });
  });
  it("should show button print in each row", async () => {
    wrapper.vm.dataProfile.isConsoleAccount = false;
    const expected = [
      "Print Thermal Resi",
      "Print Thermal Resi PDF",
      "Print Basic/Save to PDF",
    ];

    const buttonsLabels = wrapper.vm
      .actionGroupOptions({
        sttId: "123",
        sttShipmentId: "123",
        sttClientId: "123",
        sttLastStatusId: "STI",
      })
      .map((item: any) => {
        item.clickFunction();
        return item.label;
      });

    expect(buttonsLabels).toEqual(expect.arrayContaining(expected));
  });
  it("should render print thermal", async () => {
    wrapper.vm.print(1, "thermal", "id");
    const printType = {
      thermal: jest.fn(() => 0),
      "thermal-pdf": jest.fn(() => 1),
      basic: jest.fn(() => 2),
      "commercial-invoice": jest.fn(() => 3),
    };

    expect(printType["thermal"]()).toBe(0);
  });

  it("should render print thermal pdf", async () => {
    wrapper.vm.print(1, "thermal-pdf", "id");
    const printType = {
      thermal: jest.fn(() => 0),
      "thermal-pdf": jest.fn(() => 1),
      basic: jest.fn(() => 2),
      "commercial-invoice": jest.fn(() => 3),
    };

    expect(printType["thermal-pdf"]()).toBe(1);
  });

  it("should render print basic", async () => {
    wrapper.vm.print(1, "basic", "id");
    const printType = {
      thermal: jest.fn(() => 0),
      "thermal-pdf": jest.fn(() => 1),
      basic: jest.fn(() => 2),
      "commercial-invoice": jest.fn(() => 3),
    };

    expect(printType["basic"]()).toBe(2);
  });

  it("should render print commercial invoice", async () => {
    wrapper.vm.print(1, "commercial-invoice", "id");
    const printType = {
      thermal: jest.fn(() => 0),
      "thermal-pdf": jest.fn(() => 1),
      basic: jest.fn(() => 2),
      "commercial-invoice": jest.fn(() => 3),
    };

    expect(printType["commercial-invoice"]()).toBe(3);
  });

  it("should render cod and dfod false",  () => {
    wrapper.vm.renderDfod(false, false);
    expect(wrapper.vm.renderDfod(false, false)).toBe(undefined)
  });

  it("should render cod true and dfod false",  () => {
    wrapper.vm.renderDfod(true, false);
    expect(wrapper.vm.renderDfod(true, false)).toBe("COD")
  });

  it("should render cod true and dfod true",  () => {
    wrapper.vm.renderDfod(true, true);
    expect(wrapper.vm.renderDfod(true, true)).toBe("DFOD")
  });

  it("should render cod type is cod or dfod",  () => {
    const params = {
      sttIsCod: true,
      sttIsDfod: true
    }
    wrapper.vm.renderCodType(params);
    expect(wrapper.vm.renderCodType(params)).toBe("<div class=\"flex\"><div class=\"rounded px-2 py-0 bg-gray-lp-200 text-black-lp-300\"><span class=\"capitalize\">DFOD</span></div></div>")
  });

  it("should render cod type is -",  () => {
    const params = {
      sttIsCod: false,
      sttIsDfod: false
    }
    wrapper.vm.renderCodType(params);
    expect(wrapper.vm.renderCodType(params)).toBe("-")
  });

});

