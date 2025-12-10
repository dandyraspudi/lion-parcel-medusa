import ManualSttList from "@/app/ui/views/shipment/manual-stt/index.vue";
import { VueWrapper, mount } from "@vue/test-utils";
import { ManualSTTController } from "@/app/ui/controllers/ManualSTTController";
import { ManualSTTData } from "@/domain/entities/ManualSTT";
import { SHIPMENT_STT_MANUAL } from "@/app/infrastructures/misc/RolePermission";
import {
  clear,
  fetchManualSTTList,
  initManualSTT,
  searchAction,
  selectClientPartnerAction,
  selectStatusAction,
  setIsOpenManualSTT
} from "../../../mocks/controllers/manual-stt-controller";
import {
  closeLoading,
  showLoading
} from "../../../mocks/controllers/main-app-controller";
import { ClientController } from "@/app/ui/controllers/ClientController";
import { ClientPartnerData } from "@/domain/entities/Client";
import {
  _onGetCLientMappingList,
  _onGetListPartner
} from "../../../mocks/controllers/client-controller";
import { AccountController } from "@/app/ui/controllers/AccountController";

SHIPMENT_STT_MANUAL.CREATE = "allowed";
SHIPMENT_STT_MANUAL.DOWNLAOD = "allowed";
const $route = {
  meta: {
    name: ""
  }
};

FlagsPermissionShipmentSTTManual.shipment_stt_manual_create = new Rox.Flag(
  true
);
FlagsPermissionShipmentSTTManual.shipment_stt_manual_download = new Rox.Flag(
  true
);
describe("Test Manual STT List", () => {
  jest.useFakeTimers();
  const factory = (options: any) =>
    mount(ManualSttList, {
      ...options,
      global: {
        mocks: {
          $route
        }
      }
    });
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = factory({});
  });
  afterEach(() => {
    wrapper.unmount();
  });
  describe("Positive Case", () => {
    it("should call api when mounted", async () => {
      expect(initManualSTT).toHaveBeenCalled();
    });
    it("should show empty state if data is empty", async () => {
      expect(wrapper.text()).toContain(
        "Belum ada data Manual STT yang dapat ditampilkan"
      );
    });
    it("should render data if data is not empty", async () => {
      ManualSTTController.ManualSTTData.data = [new ManualSTTData({})];
      wrapper = factory({});
      expect(wrapper.text()).toContain("No. STT");
    });
    it("should open Generate Manual STT form if Generate STT Button is clicked", async () => {
      const buttonGenerate = wrapper.findAll("button")[0];
      await buttonGenerate.trigger("click");
      expect(setIsOpenManualSTT).toHaveBeenCalledWith(true);
    });
  });

  describe("Negative Case", () => {
    it("should show error message if offline", async () => {
      ManualSTTController.isError = true;
      ManualSTTController.isErrorCause = "internet";
      wrapper = factory({});
      // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
    });
    it("should show error message if server error", async () => {
      ManualSTTController.isError = true;
      ManualSTTController.isErrorCause = "server";
      wrapper = factory({});
      expect(wrapper.text()).toContain("Oops, System Error");
    });
  });

  it("should test before route leave", () => {
    const to = { name: "login" };
    const from = jest.fn();
    const next = jest.fn();

    const beforeRouteLeave = wrapper.vm.$options.beforeRouteLeave;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    to.name = "";
    wrapper.vm.checkedData = ["mock"];
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    wrapper.vm.handlerCancelClose();
    wrapper.vm.handlerClose();
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
    expect(wrapper.vm.answer).toBeFalsy();
  });

  it("should fetch manual stt list", () => {
    wrapper.vm.onRequest();
    expect(fetchManualSTTList).toHaveBeenCalled();
  });

  it("should search and clear search", () => {
    wrapper.vm.onSearch("mock");
    expect(searchAction).toHaveBeenCalled();

    wrapper.vm.clearSearch();
    expect(clear).toHaveBeenCalled();
  });

  it("should open, close and select status renewal", () => {
    wrapper.vm.onOpenStatusSelectRenewal();
    expect(wrapper.vm.statusSelectRenewal).toBeTruthy();

    wrapper.vm.onSelectStatusRenewal("mock", "mock");
    expect(selectStatusAction).toHaveBeenCalled();
    expect(wrapper.vm.statusSelectRenewal).toBeFalsy();
  });

  it("should close manual stt", () => {
    wrapper.vm.onCloseManualSTT();
    expect(setIsOpenManualSTT).toHaveBeenCalled();
  });

  it("should download checkbox", async () => {
    await wrapper.vm.downloadCheckbox([new ManualSTTData()], "form");
    jest.runOnlyPendingTimers();
    await wrapper.vm.downloadCheckbox([new ManualSTTData()], "other");
    jest.runOnlyPendingTimers();
    expect(showLoading).toHaveBeenCalled();
    expect(closeLoading).toHaveBeenCalled();
  });

  it("should select search client partner", async () => {
    ClientController.clientPartnerData = [
      new ClientPartnerData(1, "mock", "mock", "mock")
    ];
    wrapper = factory({});

    wrapper.vm.onOpenSelectSearchClientPartner();
    expect(_onGetListPartner).toHaveBeenCalled();

    await wrapper.vm.onSelectSearchClientPartner();
    expect(selectClientPartnerAction).toHaveBeenCalled();
    await wrapper.vm.onSelectSearchClientPartner("mock");
    expect(_onGetListPartner).toHaveBeenCalled();

    AccountController.accountData.account_type = "partner";
    AccountController.accountData.account_type_detail.type = "client";
    AccountController.accountData.account_type_detail.parentId = 0;

    wrapper = factory({});

    wrapper.vm.onOpenSelectSearchClientPartner();
    expect(_onGetCLientMappingList).toHaveBeenCalled();

    await wrapper.vm.onSelectSearchClientPartner("mock");
    expect(_onGetCLientMappingList).toHaveBeenCalled();
  });

  it("should choose and close SelectSearchClientPartner", () => {
    wrapper.vm.onChooseSelectSearchClientPartner("mock", "mock");
    expect(selectClientPartnerAction).toHaveBeenCalled();

    wrapper.vm.onCloseSelectSearchClientPartner();
    expect(wrapper.vm.statusSelectSearchClientPartner).toBeFalsy();
  });
});
