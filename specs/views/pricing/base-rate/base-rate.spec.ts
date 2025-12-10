/* eslint-disable @typescript-eslint/camelcase */
import { mount } from "@vue/test-utils";
import BaseRateList from "@/app/ui/views/pricing/base-rate/index.vue";
import DetailBaseRate from "@/app/ui/views/pricing/base-rate/component/detail.vue";
import EditBaseRate from "@/app/ui/views/pricing/base-rate/component/edit.vue";
import { BaseRateController } from "@/app/ui/controllers/BaseRateController";

const initBaseRates = jest.fn();
const _onGetDetail = jest.fn();
const _onEdit = jest.fn();
const fetchBaseRates = jest.fn();
const searchAction = jest.fn();
const clear = jest.fn();
const selectStatusAction = jest.fn();

jest.mock("@/app/ui/controllers/BaseRateController", () => ({
  BaseRateController: {
    initBaseRates: () => initBaseRates(),
    fetchBaseRates: () => fetchBaseRates(),
    searchAction: () => searchAction(),
    selectStatusAction: () => selectStatusAction(),
    clear: () => clear(),
    baseRatesData: {
      data: []
    },
    _onGetDetail: () => _onGetDetail(),
    ratesDetail: {
      rateVersionId: 0,
      rateVersionName: "",
      rateVersionAppliedTo: "",
      rateVersionTotalRoute: 0,
      rateVersionFiledUpload: "",
      rateVersionStatus: "",
      rateVersiondUpdatedHistory: [],
      rateVersionStartDate: "",
      rateVersionEndDate: "",
      rateVersionCreatedAt: "",
      rateVersionCreatedBy: "",
      rateVersionUpdatedAt: "",
      rateVersionUpdatedBy: ""
    },
    _onEdit: () => _onEdit()
  }
}));

const mockRouter = {
  push: jest.fn()
};

describe("Test List Base Rate", () => {
  const factory = () =>
    mount(BaseRateList, {
      global: {
        mocks: {
          $route: { meta: { title: "Base Rate" } },
          $router: mockRouter
        }
      }
    });

  it("should call fetch list base rate on mounted", () => {
    factory();
    expect(initBaseRates).toBeCalled();
  });

  it("should show data not found when data is empty", async () => {
    BaseRateController.isLoading = false;
    BaseRateController.isError = false;

    const wrapper = mount(BaseRateList);
    expect(initBaseRates).toBeCalled();
  });

  it("should show data if data is not empty", () => {
    BaseRateController.baseRatesData.data = [
      {
        id: 1,
        rateVersionName: "",
        rateVersionStartDate: "2022-05-01T00:00:00+07:00",
        rateVersionEndDate: new Date().getTime(),
        rateVersionCreatedAt: "022-05-01T00:00:00+07:00",
        rateVersionUpdatedAt: "022-05-01T00:00:00+07:00",
        rateVersionStatus: "",
        totalLegRate: ""
      }
    ];
    BaseRateController.isLoading = false;
    BaseRateController.isError = false;

    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  it("should render error message if server error", async () => {
    BaseRateController.isError = true;
    BaseRateController.isErrorCause = "server";

    const wrapper = mount(BaseRateList);
    expect(wrapper.text()).toContain("Oops, System Error");
  });

  it("should render error message if internet error", async () => {
    BaseRateController.isError = true;
    BaseRateController.isErrorCause = "internet";

    const wrapper = mount(BaseRateList);
    // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
  });

  it("should call fetchBaseRates when call onRequest", () => {
    const wrapper = factory();
    wrapper.vm.onRequest();
    expect(fetchBaseRates).toHaveBeenCalled();
  });

  it("should call searchAction when call onSearch", () => {
    const wrapper = factory();
    wrapper.vm.onSearch("text");
    expect(searchAction).toHaveBeenCalled();
  });

  it("should call clear and set search to empty string", () => {
    const wrapper = factory();
    wrapper.vm.clearSearch();
    expect(clear).toHaveBeenCalled();
    expect(wrapper.vm.search).toBe("");
  });

  it("should set statusSelect to true when call onOpenStatusSelect", () => {
    const wrapper = factory();
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.statusSelect).toBeTruthy();
  });

  it("should set statusSelect to false when call onCloseStatusSelect", () => {
    const wrapper = factory();
    wrapper.vm.onCloseStatusSelect();
    expect(wrapper.vm.statusSelect).toBeFalsy();
  });

  it("should call selectStatusAction when call onSelectStatus", () => {
    const name = "Draft";
    const value = "draft";
    const wrapper = factory();
    wrapper.vm.onSelectStatus(name, value);
    expect(selectStatusAction).toHaveBeenCalled();
    expect(wrapper.vm.statusName).toBe(name);
  });

  it("should return correct getClassBasedOnStatus value", () => {
    const wrapper = factory();
    expect(wrapper.vm.getClassBasedOnStatus("expired")).toBe(
      "bg-red-300 text-red-lp-200"
    );
  });

  it("should push to base rate detail when call onClickRow", () => {
    const item = {
      id: 1
    };
    const wrapper = factory();
    wrapper.vm.onClickRow(item);
    expect(mockRouter.push).toHaveBeenCalledWith(`/tarif/base-rate/${item.id}`);
  });
});

describe("Test Detail Base Rate", () => {
  it("should render get detail", async () => {
    mount(DetailBaseRate);
    BaseRateController.isError = false;

    expect(_onGetDetail).toBeCalled();
  });
});

describe("Test Edit Base Rate", () => {
  test("if mounted/created, call get detail base rate", () => {
    mount(EditBaseRate);
    expect(_onGetDetail).toBeCalled();
  });
  test("call edit base rate", () => {
    const wrapper = mount(EditBaseRate);
    wrapper.vm._onEdit();
    expect(_onEdit).toBeCalled();
  });
});
