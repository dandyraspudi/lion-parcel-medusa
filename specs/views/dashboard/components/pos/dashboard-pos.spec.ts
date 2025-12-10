import DashboardPos from "@/app/ui/views/dashboard/component/pos/index.vue";
import { mount, shallowMount } from "@vue/test-utils";
import { setActiveMenuTabs } from "../../../../mocks/controllers/dashboard-controller";
import MainDashboardV2 from "@/app/ui/views/dashboard/component/pos/main-dashboard-v2.vue";
import MainDashboard from "@/app/ui/views/dashboard/component/pos/main-dashboard.vue";
import PerformanceDashboard from "@/app/ui/views/dashboard/component/pos/performance-dashboard.vue";
import BannerDashboard from "@/app/ui/views/dashboard/component/pos/banner-dashboard.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import SectionDeliveryDashboard from "@/app/ui/views/dashboard/component/client/section-delivery/index.vue";
import SectionDeliveryPerformanceDashboard from "@/app/ui/views/dashboard/component/client/section-delivery-performance/index.vue";
import QRCode from "qrcode";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";

(FlagsMedusa as any) = {
  config_loan_ocbc: {
    isEnabled: () => true
  },
  banner_bni_kur_enable: {
    isEnabled: () => true
  },
  config_pos_affiliate_banner: {
    isEnabled: () => true
  },
  config_pos_performance_dashboard: {
    getValue: () => 'delivery,performance'
  }
}

describe("Test dashboard Pos components", () => {
  test("should render posDashboard component", () => {
    const wrapper = mount(DashboardPos);
    expect(setActiveMenuTabs).toHaveBeenCalled();
    expect(wrapper).toBeDefined();
  });
  test("should set menu active while tabs on change", async () => {
    AccountController.accountData.account_type_detail.isCodDelivery = true;
    const wrapper = mount(DashboardPos);
    await wrapper.findAll("button")[0].trigger("click");
    expect(setActiveMenuTabs).toHaveBeenCalled();
    expect(wrapper.vm.activeMenu === "main-dashboard");
  });

  test("should change tabs", () => {
    const tab = "main-dashboard"
    const wrapper = mount(DashboardPos);
    wrapper.vm.onChangeTabs("main-dashboard")
    expect(DashboardController.setActiveMenuTabs({
      main: tab
    }))
    expect(GTMCommonEvent("pos_dashboard_utama")).toBe(true)
  })
});

describe("Test BannerDashboard", () => {
  const dataBanner = [
    {
      action: {},
      image:
        "https://cdn.pixabay.com/photo/2015/04/23/22/00/tree-736885__480.jpg",
      permision: true
    },
    {
      action: {},
      image: "bca.png",
      permision: true
    }
  ];
  const triggerKeydown = async (element: any, key: string) => {
    await element.trigger("keydown", {
      key: key
    });
  };
  const elem = document.createElement("div");
  if (document.body) {
    document.body.appendChild(elem);
  }

  test("should render BannerDashboard", () => {
    const bannerDashboard = mount(BannerDashboard);
    expect(bannerDashboard).toBeDefined();
  });
  test("should render BannerDashboard content from props", () => {
    const bannerDashboard = mount(BannerDashboard, {
      props: {
        data: dataBanner,
        isCustom: true
      }
    });
    expect(bannerDashboard.vm.data.toString()).toBe(dataBanner.toString());
    expect(bannerDashboard).toBeDefined();
  });
  test("should trigger keydown when component mounted", async () => {
    const bannerDashboard = mount(BannerDashboard, {
      attachTo: elem
    });
    await triggerKeydown(bannerDashboard, "Escape");
    const modalValue: any = bannerDashboard.emitted()["update:modelValue"][0];
    expect(modalValue[0]).toBeFalsy();
    expect(bannerDashboard.emitted()["close"][0]).toBeDefined();
    bannerDashboard.unmount();
  });
});

describe("Test PerformanceDashboard", () => {
  test("should render PerformanceDashboard", () => {
    const performanceDashboard = mount(PerformanceDashboard);
    expect(performanceDashboard).toBeDefined();
  });
  test("should render SectionDeliveryDashboard and SectionDeliveryPerformanceDashboard", () => {
    const performanceDashboard = mount(PerformanceDashboard);

    expect(
      performanceDashboard.vm.checkActiveSectionDashboard("delivery")
    ).toBeTruthy();
    expect(
      performanceDashboard.vm.checkActiveSectionDashboard("performance")
    ).toBeTruthy();
    expect(SectionDeliveryDashboard).toBeDefined();
    expect(SectionDeliveryPerformanceDashboard).toBeDefined();
  });
});

describe("Test MainDashboard", () => {
  test("should render MainDashboardV2", () => {
    AccountController.accountData.account_type_detail.type = "pos";
    // eslint-disable-next-line @typescript-eslint/camelcase
    AccountController.accountData.account_type = "mock";
    QRCode.toDataURL = jest.fn().mockResolvedValue("linkqrcode");

    const mainDashboard = shallowMount(MainDashboardV2);
    mainDashboard.vm.BANNER_DATA.forEach((data: any) => {
      data.action();
    });
    expect(mainDashboard).toBeDefined();
  });

  test("should call method when action trigerred", async () => {
    DashboardController.getReferralAffiliate = jest
      .fn()
      .mockRejectedValue({ error: "error" });
    const mainDashboard = shallowMount(MainDashboardV2);
    mainDashboard.vm.BANNER_DATA.forEach((data: any) => {
      data.action();
    });
    expect(mainDashboard).toBeDefined();
  });

  test("should render MainDashboard", () => {
    AccountController.accountData.account_type_detail.type = "pos";
    const mainDashboard = mount(MainDashboard);
    expect(mainDashboard).toBeDefined();
  });

  test("it should get permision bni banner", () => {
    const mainDashboard = mount(MainDashboardV2);
    mainDashboard.vm.permissionBNIBanner;
    const accountCityCode = "CGK";
    const cityCodes = ["CGK", "BOO", "BOG", "BGR", "DEP", "TNG", "BKA", "CIK"];
    cityCodes.includes(accountCityCode);
    expect(mainDashboard.vm.permissionBNIBanner).toBe(true);
  })

  test("it should toogle bni dialog", () => {
    const mainDashboard = mount(MainDashboardV2);
    mainDashboard.vm.toggleBNIDialog(true);
    expect(mainDashboard.vm.BNIDialog).toBe(true);
  })
});
