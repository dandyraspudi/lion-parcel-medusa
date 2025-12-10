/* eslint-disable @typescript-eslint/camelcase */
import { VueWrapper, mount } from "@vue/test-utils";
import ReportCourier from "@/app/ui/views/cod-delivery/cod-report-reconcile/tabs/report-courier.vue";
import {
  getSummaryDownload,
  setFilterDateCodDashboard
} from "../../mocks/controllers/dashboard-controller";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { AccountEntities, AccountTypeDetail } from "@/domain/entities/Account";

const data = new AccountEntities({
  account_type_detail: new AccountTypeDetail({
    type: "pos"
  }),
  account_location_list: [
    {
      city_code: "AA"
    },
    {
      city_code: "BB"
    }
  ]
});
AccountController.accountData = data;

describe("test cod report courier", () => {
  const factory = () => mount(ReportCourier);

  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("it should filter date", () => {
    expect(setFilterDateCodDashboard).toHaveBeenCalled();
    DashboardController.filterDateCodDashboard = new Date("2021-08-01");
    const wrapper = factory();
    wrapper.vm.filterDate = new Date("2021-08-01");
    expect(new Date(wrapper.vm.filterDate).toUTCString()).toBe(
      "Sun, 01 Aug 2021 00:00:00 GMT"
    );

    wrapper.vm.onSelectDatePicker();
    expect(wrapper.vm.reRenderComponent).toBeFalsy();
  });

  test("it should download summary", () => {
    wrapper.vm.downloadSummary();
    expect(getSummaryDownload).toHaveBeenCalled();
  });

  test("it should get profile data", () => {
    expect(wrapper.vm.dataProfile).toMatchObject(data);
    expect(wrapper.vm.accountType).toBe("pos");
    expect(wrapper.vm.cityCodes).toBe("AA,BB");
  });
});
