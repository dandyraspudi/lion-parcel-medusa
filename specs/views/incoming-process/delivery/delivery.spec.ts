/* eslint-disable @typescript-eslint/camelcase */
import { mount, config, VueWrapper } from "@vue/test-utils";
import PODDEXIndex from "@/app/ui/views/incoming-process/delivery/index.vue";
import DELDEX from "@/app/ui/views/incoming-process/delivery/del-dex/index.vue";
import DELDEXUpdate from "@/app/ui/views/incoming-process/delivery/del-dex/component/update/update.vue";
import CODREJ from "@/app/ui/views/incoming-process/delivery/codrej/index.vue";
import POD from "@/app/ui/views/incoming-process/delivery/pod/index.vue";
import { PodDexController } from "@/app/ui/controllers/PodDexController";
import { PodDexData } from "@/domain/entities/PodDex";
import {
  setType,
  initDataTable,
  setStartDate,
  setEndDate,
  setSearch,
  fetchPodDexList,
  getReasonList
} from "../../../mocks/controllers/pod-dex-controller";

config.global.config.warnHandler = () => "";
const componentConfig = {
  global: {
    mocks: {
      $route: { meta: { name: "POD/DEX" } }
    }
  }
};

describe("Test POD/DEX index page", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(PODDEXIndex, componentConfig);
  });
  afterEach(() => {
    wrapper.unmount();
  });
  PodDexController.podDexList.data = [
    {
      sttNo: "MOCKSSSS",
      totalPiece: 1,
      chargeableWeight: 1,
      productName: "MOCK",
      lastStatus: "MOCK",
      commodityName: "MOCK",
      codAmount: 1000,
      deliveryDate: "2023-02-26T21:02:22+07:00",
      courierName: "MOCK",
      courierPhoneNumber: "MOCK",
      deliveredBy: "MOCK",
      deliveredByType: "MOCK",
      sttDeliveryAttempt: "MOCK",
      proofFile: ""
    },
    {
      sttNo: "MOCKSSSS",
      totalPiece: 1,
      chargeableWeight: 1,
      productName: "MOCK",
      lastStatus: "MOCK",
      commodityName: "MOCK",
      codAmount: 1000,
      deliveryDate: "2023-02-26T21:02:22+07:00",
      courierName: "MOCK",
      courierPhoneNumber: "MOCK",
      deliveredBy: "MOCKMOCKMOCKMOCKMOCKMOCKMOCKMOCKMOCKMOCK",
      deliveredByType: "MOCK",
      sttDeliveryAttempt: "MOCK",
      proofFile: ""
    }
  ];
  it("should render POD/DEX tabs", () => {
    expect(wrapper.text()).toContain("DEL/DEX");
    expect(wrapper.text()).toContain("CODREJ");
    expect(wrapper.text()).toContain("POD");
  });
  it("shold call initDataTable when mounted", () => {
    expect(initDataTable).toBeCalled();
  });
  test("changeTabs method", () => {
    wrapper.vm.changeTabs("codrej");
    wrapper.vm.changeTabs("del/dex");
    expect(wrapper).toBeTruthy();
    expect(setType).toBeCalled();
    expect(initDataTable).toBeCalled();
  });
  test("isTabActive method", () => {
    wrapper.vm.isTabActive();
    expect(wrapper).toBeTruthy();
  });
});

describe("Test DEL/DEX page", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(DELDEX);
  });
  afterEach(() => {
    wrapper.unmount();
  });
  it("should render DEL/DEX", () => {
    // expect(wrapper.text()).toContain("Pilih Range Tanggal");
    expect(wrapper.text()).toContain("Latest Status");
    wrapper.unmount();
  });
  test("setDateRange method", () => {
    wrapper.vm.setDateRange([new Date(), new Date()]);
    expect(setStartDate).toBeCalled();
    expect(setEndDate).toBeCalled();
    expect(wrapper).toBeTruthy();
  });
  test("search method", () => {
    wrapper.vm.onSearch("");
    wrapper.vm.clearSearch();
    expect(setSearch).toBeCalled();
    expect(fetchPodDexList).toBeCalled();
    expect(wrapper).toBeTruthy();
  });
  test("setUpdate method", () => {
    wrapper.vm.setUpdate("mock", false);
    expect(wrapper).toBeTruthy();
  });
  test("onOpenDeliveredBySelect method", () => {
    wrapper.vm.onOpenDeliveredBySelect(true);
    expect(wrapper).toBeTruthy();
  });
  test("onOpenStatusSelect method", () => {
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper).toBeTruthy();
  });
  test("onCloseStatusSelect method", () => {
    wrapper.vm.onCloseStatusSelect();
    expect(wrapper).toBeTruthy();
  });
  test("onSelectStatus method", () => {
    wrapper.vm.onSelectStatus("mock", "mock");
    expect(wrapper).toBeTruthy();
  });
});

describe("Test POD/DEX Update", () => {
  const factory = () => mount(DELDEXUpdate, { props: { modelValue: true } });
  it("should render POD/DEX Update", () => {
    PodDexController.podDexDetailData = new PodDexData({ sttNo: "STT-DUMMY" });
    const wrapper = factory();
    expect(wrapper.text()).toContain("Update POD/DEX");
    expect(wrapper.text()).toContain("No. STT");
    expect(wrapper.text()).toContain("STT-DUMMY");
    expect(wrapper.text()).toContain("Total Koli");
    expect(wrapper.text()).toContain("Berat Dikenakan Biaya");
  });
  it("shold call getReasonList and initDataTable when mounted", () => {
    factory();
    expect(getReasonList).toBeCalled();
  });
  test("formatPrice method", () => {
    const wrapper = factory();
    wrapper.vm.formatPrice(1000);
    expect(wrapper).toBeTruthy();
  });
  test("onConfirm method", () => {
    const wrapper = factory();
    wrapper.vm.onConfirm();
    expect(wrapper).toBeTruthy();
  });
  test("onBack method", () => {
    const wrapper = factory();
    wrapper.vm.onBack();
    expect(wrapper).toBeTruthy();
  });
  test("onCloseUpdate method", () => {
    const wrapper = factory();
    wrapper.vm.onCloseUpdate();
    expect(wrapper).toBeTruthy();
  });
  test("onOpenSentSelect method", () => {
    const wrapper = factory();
    wrapper.vm.onOpenSentSelect(true);
    expect(wrapper).toBeTruthy();
  });
  test("onSelectSentType method", () => {
    const wrapper = factory();
    wrapper.vm.onSelectSentType("", "");
    expect(wrapper).toBeTruthy();
  });
  test("onOpenReasonSelect method", () => {
    const wrapper = factory();
    wrapper.vm.onOpenReasonSelect(true);
    expect(wrapper).toBeTruthy();
  });
  test("onSelectReasonType method", () => {
    const wrapper = factory();
    wrapper.vm.onSelectReasonType("mock", "mock");
    expect(wrapper).toBeTruthy();
  });
  test("convertDecimalWithComma method", () => {
    const wrapper = factory();
    wrapper.vm.convertDecimalWithComma(0);
    expect(wrapper).toBeTruthy();
  });
});

describe("Test CODREJ page", () => {
  const factory = () => mount(CODREJ);
  PodDexController.isFirstRequest = true;
  it("should render CODREJ", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain("Pilih Range Tanggal");
    expect(wrapper.vm.isFirstRequest).toBeTruthy();
    wrapper.unmount();
  });
  test("setDateRange method", () => {
    const wrapper = factory();
    wrapper.vm.setDateRange([new Date(), new Date()]);
    expect(setStartDate).toBeCalled();
    expect(setEndDate).toBeCalled();
    expect(wrapper).toBeTruthy();
  });
  test("search method", () => {
    const wrapper = factory();
    wrapper.vm.onSearch("");
    wrapper.vm.clearSearch();
    expect(setSearch).toBeCalled();
    expect(fetchPodDexList).toBeCalled();
    expect(wrapper).toBeTruthy();
  });
});

describe("Test POD page", () => {
  const factory = () => mount(POD);
  it("should render POD", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain("Pilih Range Tanggal");
    expect(wrapper.vm.isDownload).toBeFalsy();
    wrapper.unmount();
  });
  test("setDateRange method", () => {
    const wrapper = factory();
    wrapper.vm.setDateRange([new Date(), new Date()]);
    expect(setStartDate).toBeCalled();
    expect(setEndDate).toBeCalled();
    expect(wrapper).toBeTruthy();
  });
  test("search method", () => {
    const wrapper = factory();
    wrapper.vm.onSearch("");
    wrapper.vm.clearSearch();
    expect(setSearch).toBeCalled();
    expect(fetchPodDexList).toBeCalled();
    expect(wrapper).toBeTruthy();
  });
  test("downloadImage method", () => {
    const wrapper = factory();
    wrapper.vm.downloadImage([""]);
    expect(wrapper).toBeTruthy();
  });

  test("advance filter", () => {
    PodDexController.podDexList.data = [
      new PodDexData({
        sttIsCod: true
      })
    ];
    const wrapper = factory();
    wrapper.vm.onChangeAdvancedFilter({
      sttType: "cod",
      paymentMethod: "qris"
    });
  });

  test("cod", () => {
    PodDexController.podDexList.data = [
      new PodDexData({
        sttIsCod: true
      })
    ];
    const wrapper = factory();
    for (const item of wrapper.vm.columns) {
      if (item.render) {
        item.render(PodDexController.podDexList.data[0], 0);
      }
    }
  });

  test("dfod", () => {
    PodDexController.podDexList.data = [
      new PodDexData({
        sttIsDfod: true,
        sttIsCod: true
      })
    ];
    const wrapper = factory();
    for (const item of wrapper.vm.columns) {
      if (item.render) {
        item.render(PodDexController.podDexList.data[0], 0);
      }
    }
  });
});
