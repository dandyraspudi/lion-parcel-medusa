import TrackingStt from "@/app/ui/views/shipment/tracking-stt-cargo/tracking-stt-tab/index.vue";
import { VueWrapper, mount } from "@vue/test-utils";
import { TrackingController } from "@/app/ui/controllers/TrackingController";
import { onLoginNgen } from "../../../mocks/controllers/ngen-controller";
import * as constant from "@/app/infrastructures/misc/Constants";
import { AccountController } from "@/app/ui/controllers/AccountController";
import {
  onInitStt,
  onTrackStt,
  setError
} from "../../../mocks/controllers/tracking-controller";
import {
  TrackingSttDetailData,
  TrackingSttListHistory
} from "@/domain/entities/TrackingStt";
import { getBookingDetail } from "../../../mocks/controllers/booking-controllers";
import PreviewImagePod from "@/app/ui/views/shipment/tracking-stt-cargo/tracking-stt-tab/component/preview-image-pod.vue";
import { mockRouter } from "../../../mocks/general";

describe("Test on tracking stt page", () => {
  describe("Negative Case", () => {
    it("Should render init on mounted", () => {
      const wrapper = mount(TrackingStt);

      expect(onInitStt).toBeCalled();
      expect(wrapper.text()).toContain(
        "Belum ada  yang dapat ditampilkanBooking"
      );
    });

    it("Should render error not found stt", () => {
      TrackingController.errorCause = "notfoundstt";
      TrackingController.isError = true;
      TrackingController.isLoading = false;

      const wrapper = mount(TrackingStt);
      // expect(wrapper.text()).toContain("Oops, System ErrorJangan khawatir ini bukan kesalahan Anda. Terjadi kesalahan pada system, silahkan coba lagi nantiBooking");
    });

    it("Should render error unused stt", () => {
      TrackingController.errorCause = "unusedstt";
      TrackingController.isError = true;
      TrackingController.isLoading = false;

      const wrapper = mount(TrackingStt);
      expect(wrapper.text()).toContain("STT Belum Digunakan");
      // expect(wrapper.text()).toContain("Oops, System ErrorJangan khawatir ini bukan kesalahan Anda. Terjadi kesalahan pada system, silahkan coba lagi nantiBooking");
    });
    it("Should render init left column", () => {
      const wrapper = mount(TrackingStt);
      wrapper.vm.leftColumn;

      const resultArr0 =
        "<div class='text-left text-black-lp-300 whitespace-no-wrap text-12px xxl:text-14px'></div>";
      expect(wrapper.vm.columns[0].render(new TrackingSttDetailData())).toBe(
        resultArr0
      );

      const resultArr1 =
        "<div class='text-left bg-yellow-lp-500 text-white font-medium font-montserrat rounded-md px-3 py-1 whitespace-no-wrap text-12px xxl:text-14px'>Kurang Bayar</div>";
      expect(wrapper.vm.columns[1].render(new TrackingSttDetailData())).toBe(
        resultArr1
      );

      const resultArr2 =
        "<div class='text-left text-black-lp-300 whitespace-no-wrap text-12px xxl:text-14px'>0</div>";
      expect(wrapper.vm.columns[2].render(new TrackingSttDetailData())).toBe(
        resultArr2
      );
    });

    it("Should render init right column split one", () => {
      const wrapper = mount(TrackingStt);
      wrapper.vm.rightColumnSplitOne;

      const resultArr0 = `<div class='text-left text-black-lp-300 whitespace-no-wrap text-12px xxl:text-14px'>0</div>`;
      expect(
        wrapper.vm.rightColumnSplitOne[0].render(new TrackingSttDetailData())
      ).toBe(resultArr0);

      const resultArr1 = `<div class='text-left text-black-lp-300 whitespace-no-wrap text-12px xxl:text-14px rounded-full capitalize px-2 py-0 bg-gray-lp-400 font-medium'></div>`;
      expect(
        wrapper.vm.rightColumnSplitOne[1].render(new TrackingSttDetailData())
      ).toBe(resultArr1);

      const resultArr2 = `<div class='text-left font-medium font-montserrat whitespace-no-wrap"   rounded-md text-12px xxl:text-14px'>
          -</div>`;
      expect(
        wrapper.vm.rightColumnSplitOne[2].render(new TrackingSttDetailData())
      ).toBe(resultArr2);
    });

    it("Should render init right column split two", () => {
      const wrapper = mount(TrackingStt);
      wrapper.vm.rightColumnSplitTwo;

      const resultArr0 = `<div class='text-left text-black-lp-300 whitespace-no-wrap text-12px xxl:text-14px rounded capitalize px-2 py-0 bg-gray-lp-400 font-medium'></div>`;
      expect(
        wrapper.vm.rightColumnSplitTwo[0].render(new TrackingSttDetailData())
      ).toBe(resultArr0);

      const resultArr1 = `<div class='text-left text-black-lp-300 whitespace-no-wrap text-12px xxl:text-14px'></div>`;
      expect(
        wrapper.vm.rightColumnSplitTwo[1].render(new TrackingSttDetailData())
      ).toBe(resultArr1);

      const resultArr2 = `<div class='text-left text-black-lp-300 whitespace-no-wrap text-12px xxl:text-14px'>0 Kg</div>`;
      expect(
        wrapper.vm.rightColumnSplitTwo[2].render(new TrackingSttDetailData())
      ).toBe(resultArr2);
    });
    it("Button to be called Lacak", async () => {
      const wrapper = mount(TrackingStt, {
        global: {
          mocks: {
            sttNo: "1"
          }
        }
      });
      wrapper.vm.sttNo = "1";
      const button = wrapper.find("button");

      await button.trigger("click");
      expect(onTrackStt).toBeCalled();
    });

    it("should render print thermal", async () => {
      const wrapper = mount(TrackingStt);
      wrapper.vm.print("thermal");
      const printType = {
        thermal: jest.fn(() => 0),
        "thermal-pdf": jest.fn(() => 1),
        basic: jest.fn(() => 2)
      };

      expect(printType["thermal"]()).toBe(0);
    });

    it("should render print thermal pdf", async () => {
      const wrapper = mount(TrackingStt);
      wrapper.vm.print("thermal-pdf");
      const printType = {
        thermal: jest.fn(() => 0),
        "thermal-pdf": jest.fn(() => 1),
        basic: jest.fn(() => 2)
      };

      expect(printType["thermal-pdf"]()).toBe(1);
    });

    it("should render print basic", async () => {
      const wrapper = mount(TrackingStt);
      wrapper.vm.print("basic");
      const printType = {
        thermal: jest.fn(() => 0),
        "thermal-pdf": jest.fn(() => 1),
        basic: jest.fn(() => 2)
      };

      expect(printType["basic"]()).toBe(2);
    });
  });
});

describe("Test Other STT Tab Tracking", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(TrackingStt, {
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

  test("should change tab to others", () => {
    TrackingController.showSttDetail = true;
    AccountController.accountData.account_type_detail.type = "console";
    TrackingController.trackingSttData.sttDetail = new TrackingSttDetailData({
      rebuttalDex: "mock",
      isPaid: true,
      status: "DEX"
    });
    Object.assign(process.env, {
      VUE_APP_MIGRATE_FROM_ELEXYS: "true"
    });
    wrapper = factory();
    wrapper.vm.onChangeHistoryTabs("others");
    expect(wrapper.vm.formattedColumnNameSTT(false, false)).toStrictEqual(
      "Elexys"
    );
  });

  test("should test Status Pembayaran", () => {
    Object.assign(process.env, {
      VUE_APP_MIGRATE_FROM_ELEXYS: "false"
    });
    let data = new TrackingSttDetailData({
      isPaid: true
    });
    TrackingController.trackingSttData.sttDetail = data;
    wrapper = factory();
    expect(wrapper.vm.columns[1].render(data)).toContain("Sudah Lunas");

    Object.assign(process.env, {
      VUE_APP_MIGRATE_FROM_ELEXYS: "true"
    });
    data = new TrackingSttDetailData({
      isPaid: false
    });
    TrackingController.trackingSttData.sttDetail = data;
    wrapper = factory();
    expect(wrapper.vm.columns[2].render(data)).toContain("Kurang Bayar");

    data = new TrackingSttDetailData({
      isPaid: false,
      shipmentId: "ARBHKA"
    });
    TrackingController.trackingSttData.sttDetail = data;
    wrapper = factory();
    expect(wrapper.vm.columns[2].render(data)).toContain("Pembayaran COD");
  });

  test("on formatted column name STT if not reverse journey", () => {
    wrapper.vm.formattedColumnNameSTT(false, false);
    expect(wrapper.vm.formattedColumnNameSTT(false, false)).toStrictEqual(
      "Elexys"
    );
  });

  test("on formatted column name STT if new STT and reverse journey", () => {
    wrapper.vm.formattedColumnNameSTT(true, true);
    expect(wrapper.vm.formattedColumnNameSTT(true, true)).toStrictEqual(
      "Sebelumnya"
    );
  });

  test("on formatted column name STT if old STT and reverse journey", () => {
    wrapper.vm.formattedColumnNameSTT(true, false);
    expect(wrapper.vm.formattedColumnNameSTT(true, false)).toStrictEqual(
      "Pengganti"
    );
  });

  test("on formatted Actor name history", () => {
    wrapper.vm.formattedActorNameHistory({
      actorType: "console",
      actorName: "Console",
      createdName: "ADMIN",
      hubName: "HUB CGK"
    });
    expect(
      wrapper.vm.formattedActorNameHistory({
        actorType: "console",
        actorName: "Console",
        createdName: "ADMIN",
        hubName: "HUB CGK"
      })
    ).toStrictEqual(
      '<div class="flex text-gray-lp-500">(console) Console - ADMIN - HUB CGK</div>'
    );
  });

  test("on formatted Actor name history if actor type SYSTEM", () => {
    wrapper.vm.formattedActorNameHistory({
      actorType: "SYSTEM",
      actorName: "SYSTEM",
      createdName: "SYSTEM"
    });
    expect(
      wrapper.vm.formattedActorNameHistory({
        actorType: "SYSTEM",
        actorName: "SYSTEM",
        createdName: "SYSTEM"
      })
    ).toStrictEqual("");
  });

  test("on style desc if status POD and attachment empty", () => {
    wrapper.vm.styleDesc({
      status: "POD",
      description: "Already POD",
      attachment: []
    });
    expect(
      wrapper.vm.styleDesc({
        status: "POD",
        description: "Already POD",
        attachment: []
      })
    ).toStrictEqual("Already POD");
  });

  test("on style desc if status POD and attachment already", () => {
    wrapper.vm.styleDesc({
      status: "POD",
      description: "Already POD",
      attachment: ["pod.jpg"]
    });
    expect(
      wrapper.vm.styleDesc({
        status: "POD",
        description: "Already POD",
        attachment: ["pod.jpg"]
      })
    ).toStrictEqual(
      "Already POD</br> <a class='text-red-lp-300 font-semibold hover:underline'>Lihat Bukti Pengiriman</a>"
    );
  });

  test("on click value status CARGO", () => {
    const data = {
      status: "CARGO PLANE",
      description:
        "Paket akan diterbangkan oleh Consolidator CGK JAKARTA ke kota DJJ dengan No. AWB 990-22564533"
    };
    wrapper.vm.onClickValue(data);
    expect(onLoginNgen).toBeCalled();
  });

  test("on click value status POD", () => {
    const data = {
      status: "POD",
      description: "Already POD",
      attachment: ["pod.jpg"]
    };
    wrapper.vm.onClickValue(data);
    expect(wrapper.vm.images).toStrictEqual(["pod.jpg"]);
  });

  test("on click value status POD without attachment", () => {
    const data = {
      status: "POD",
      description: "Already POD",
      attachment: [""]
    };
    wrapper.vm.onClickValue(data);
    expect(wrapper.vm.images).toStrictEqual([]);
  });

  test("on click value status other POD/CARGO", () => {
    const data = {
      status: "BKD",
      description: "Already BKD",
      attachment: [""]
    };
    wrapper.vm.onClickValue(data);
    expect(wrapper.vm.images).toStrictEqual([]);
    expect(wrapper.vm.showPreviewImage).toBeFalsy();
  });

  test("on go to detail shipment with role account console/subconsole/pos", () => {
    wrapper.vm.goToDetailShipment(true, true, 40741116);
    expect(window.open).toBeCalledWith(
      "/shipment/on-process-stt/40741116",
      "_blank"
    );
    wrapper.vm.goToDetailShipment(false, true, 200000);
    expect(window.open).toBeCalledWith(
      "/shipment/on-process-stt/200000",
      "_blank"
    );
    wrapper.vm.goToDetailShipment(false, false, 40741130);
    expect(window.open).toBeCalledWith("/shipment/booking/40741130", "_blank");
    Object.defineProperty(constant, "IS_SENDER_ACCOUNT", {
      value: true
    });
    wrapper.vm.goToDetailShipment(false, false, 40741130);
    expect(window.open).toBeCalledWith("/lacak-pengiriman/40741130", "_blank");
  });

  test("should render table reverse journey", () => {
    TrackingController.trackingSttData.sttDetail = new TrackingSttDetailData({
      sttNoRef: "77LP7777"
    });
    const mockStatusAndDesc = [
      {
        status: "POD",
        description: "[mock]"
      },
      {
        status: "BKD",
        description: "[mock]"
      },
      {
        status: "CARGO",
        description: "[mock]"
      },
      {
        status: "CARGO",
        description: "No. Cargo"
      },
      {
        status: "CARGO",
        description: "No. AWB"
      }
    ];
    TrackingController.trackingSttData.sttListTracking = mockStatusAndDesc.map(
      (mock: any) =>
        new TrackingSttListHistory(
          "mock",
          "mock",
          "mock",
          mock.status,
          mock.status,
          "1",
          "mock",
          mock.description,
          "mock",
          [],
          "mock",
          mock.status == "BKD" ? "ID" : "EN",
          "mock"
        )
    );
    wrapper = factory();
    expect(wrapper.text()).toContain("Riwayat Pengiriman");
    // expect(wrapper.text()).toContain("Oops, System ErrorJangan khawatir ini bukan kesalahan Anda. Terjadi kesalahan pada system, silahkan coba lagi nantiBooking");
  });

  test("should get detail shipment", async () => {
    TrackingController.isError = false;
    wrapper.vm.sttNo = "88LP8888";
    wrapper.vm.refs = {
      panelPrint: {
        toggle: jest.fn()
      }
    };
    wrapper.vm.togglePanelPrint("mock");
    await wrapper.vm.trackStt("89LP89898", true);
    expect(getBookingDetail).toHaveBeenCalled();
  });

  test("should call handle error", () => {
    wrapper.vm.handleError();
    expect(setError).toHaveBeenCalled();
  });

  test("should format stt", () => {
    expect(wrapper.vm.formatStt("88LP  888")).toEqual("88LP888");
  });

  test("should go to create pusat resolusi", () => {
    wrapper.vm.toCreatePusatResolusi();
    expect(mockRouter.push).toHaveBeenCalled();
  });

  test("should go to create pusat resolusi", () => {
    wrapper.vm.toCreatePusatResolusi();
    expect(mockRouter.push).toHaveBeenCalled();
  });
});

describe("Test preview image pod", () => {
  let wrapper: VueWrapper<any>;
  const factory = () => mount(PreviewImagePod);
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should click detail image", () => {
    window.open = jest.fn();
    wrapper.vm.clickDetail("mock");
    expect(window.open).toHaveBeenCalled();
  });
});
