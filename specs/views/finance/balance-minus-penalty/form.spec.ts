import { VueWrapper, mount } from "@vue/test-utils";
import Form from "@/app/ui/views/finance/balance-minus-penalty/form.vue";
import { mockRouter } from "../../../mocks/general";
import { getDetail } from "../../../mocks/controllers/balance-minus-penalty-controller";
import { BALANCE_MINUS_PENALTY } from "@/app/infrastructures/misc/RolePermission";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { BalanceMinusPenaltyController } from "@/app/ui/controllers/BalanceMinusPenaltyController";
import {
  BalanceMinusPenaltyDetail,
  BalanceMinusPenaltyDetailError,
  EMBARGO_COD_TYPE_LIST
} from "@/domain/entities/BalanceMinusPenalty";
import { formatDecimal } from "@/app/infrastructures/misc/Utils";
import formatNumber from "@/app/infrastructures/misc/common-library/FormatNumber";
import { CONFIRM_LIST_DATA, SubData } from "@/domain/entities/MainApp";
import {
  closeErrorMessage,
  closeMessageModal,
  // showErrorMessage,
  showLoading,
  showMessageModal
} from "../../../mocks/controllers/main-app-controller";
import { MainAppController } from "@/app/ui/controllers/MainAppController";

BALANCE_MINUS_PENALTY.DETAIL = "allowed";
BALANCE_MINUS_PENALTY.EDIT = "allowed";

const mockRoute = {
  name: "",
  params: {
    id: 1
  }
};

describe("Test Balance Minus Penalty Detail", () => {
  const factory = () =>
    mount(Form, {
      global: {
        mocks: {
          $router: mockRouter,
          $route: mockRoute
        }
      }
    });

  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should define static data", () => {
    mockRoute.name = "detail-balance-minus-penalty";
    wrapper = factory();
    expect(wrapper.vm.isEditable).toBeTruthy();
    expect(wrapper.vm.id).toEqual(1);
    expect(wrapper.vm.isDetail).toBeTruthy();
    expect(wrapper.vm.isEdit).toBeFalsy();
    expect(wrapper.vm.detailEntities).toBeDefined();
    expect(wrapper.vm.detailData).toBeDefined();
  });

  it("should be trigger beforeRouteLeave when leave router", async () => {
    // to other than login
    wrapper.vm.onLeavePage();
    const to: any = {};
    const from = {};
    const next = jest.fn();
    await Form.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
  });

  it("should fetch detail success", () => {
    const detailData = new ResponsePayloadV2({
      data: new BalanceMinusPenaltyDetail({
        id: 1,
        name: "Denda untuk POS COD Delivery",
        description:
          "Denda Saldo minus akan dikenakan biaya 0.05% dari saldo minus atau minimal 2.000 IDR per hari",
        appliedTo: "POS",
        partnerType: "COD Delivery Partner",
        percentagePenalty: formatDecimal(String(5)),
        percentageAfterPenalty: formatDecimal(String(2.5)),
        cutOffTime: new Date(Date.UTC(2023, 6, 11, 22, 30, 0)),
        maxMinusBalance: formatNumber(1000000),
        includeDayOff: false,
        includeDayOffData: CONFIRM_LIST_DATA[1],
        embargoCodType: "origin,destination",
        embargoCodTypeData: EMBARGO_COD_TYPE_LIST,
        statusData: false,
        status: "active",
        createdAt: new Date("2023-07-10 22:30:00").toUTCString(),
        createdBy: "admin",
        updatedAt: new Date("2023-07-10 22:30:00").toUTCString(),
        updatedBy: "admin"
      })
    });
    BalanceMinusPenaltyController.getDetail = jest
      .fn()
      .mockResolvedValue(detailData);

    wrapper = factory();
    wrapper.vm.detailEntities = detailData;
    wrapper.vm.detailData = detailData.data;

    expect(getDetail).toHaveBeenCalled();
    expect(wrapper.vm.detailEntities).toMatchObject(detailData);
    expect(wrapper.vm.detailData).toMatchObject(detailData.data);
  });

  it("should fetch detail error", async () => {
    BalanceMinusPenaltyController.getDetail = jest
      .fn()
      .mockRejectedValue(new Error("error"));

    wrapper = factory();
    await wrapper.vm.fetchDetail();
    wrapper.vm.detailEntities = new ResponsePayloadV2();
    expect(getDetail).toHaveBeenCalled();
  });

  it("should go router", () => {
    wrapper.vm.goBack();
    wrapper.vm.goEdit();
  });
});

describe("Test Balance Minus Penalty Edit", () => {
  const factory = () =>
    mount(Form, {
      global: {
        mocks: {
          $router: mockRouter,
          $route: mockRoute
        }
      }
    });

  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should define static data", () => {
    mockRoute.name = "edit-balance-minus-penalty";
    wrapper = factory();
    expect(wrapper.vm.isDetail).toBeFalsy();
    expect(wrapper.vm.isEdit).toBeTruthy();
    expect(wrapper.vm.detailEntities).toBeDefined();
    expect(wrapper.vm.detailData).toBeDefined();
  });

  it("should be trigger beforeRouteLeave when leave router", async () => {
    // to other than login
    wrapper.vm.onLeavePage();
    const to: any = {};
    const from = {};
    const next = jest.fn();
    await Form.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    // to route without process
    MainAppController.setOpenMessageModal(true);
    wrapper = factory();
    await Form.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    // to login
    to.name = "login";
    await Form.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
    MainAppController.setOpenMessageModal(false);
  });

  it("should fetch detail success", () => {
    const detailData = new ResponsePayloadV2({
      data: new BalanceMinusPenaltyDetail({
        id: 1,
        name: "Denda untuk POS COD Delivery",
        description:
          "Denda Saldo minus akan dikenakan biaya 0.05% dari saldo minus atau minimal 2.000 IDR per hari",
        appliedTo: "POS",
        partnerType: "COD Delivery Partner",
        percentagePenalty: formatDecimal(String(5)),
        percentageAfterPenalty: formatDecimal(String(2.5)),
        cutOffTime: new Date(Date.UTC(2023, 6, 11, 22, 30, 0)),
        maxMinusBalance: formatNumber(1000000),
        includeDayOff: false,
        includeDayOffData: CONFIRM_LIST_DATA[1],
        embargoCodType: "origin,destination",
        embargoCodTypeData: EMBARGO_COD_TYPE_LIST,
        statusData: false,
        status: "active",
        createdAt: new Date("2023-07-10 22:30:00").toUTCString(),
        createdBy: "admin",
        updatedAt: new Date("2023-07-10 22:30:00").toUTCString(),
        updatedBy: "admin"
      })
    });
    BalanceMinusPenaltyController.getDetail = jest
      .fn()
      .mockResolvedValue(detailData);

    wrapper = factory();
    wrapper.vm.detailEntities = detailData;
    wrapper.vm.detailData = detailData.data;

    expect(getDetail).toHaveBeenCalled();
    expect(wrapper.vm.detailEntities).toMatchObject(detailData);
    expect(wrapper.vm.detailData).toMatchObject(detailData.data);
  });

  it("should error validate", async () => {
    wrapper.vm.errors = new BalanceMinusPenaltyDetailError();

    wrapper.vm.onChangePercentage("", "percentagePenalty");
    wrapper.vm.onChangePercentage("101", "percentagePenalty");
    expect(wrapper.vm.errors.percentagePenalty).toBeTruthy();

    wrapper.vm.onChangePercentage("", "percentageAfterPenalty");
    wrapper.vm.onChangePercentage("101", "percentageAfterPenalty");
    expect(wrapper.vm.errors.percentageAfterPenalty).toBeTruthy();
    expect(wrapper.vm.errorData).toMatchObject({
      errorIcon: false,
      errorCaption: "Min. harus lebih dari 0 dan Maks. 100",
      format: expect.any(Function),
      suffix: "%"
    });

    wrapper.vm.onChangeValue("", "maxMinusBalance");
    expect(wrapper.vm.errors.maxMinusBalance).toBeTruthy();

    wrapper.vm.onChangeValue([], "embargoCodType");
    expect(wrapper.vm.errors.embargoCodType).toBeTruthy();

    expect(wrapper.vm.isDisabled).toBeTruthy();

    expect(wrapper.vm.formatDecimal("1.000.000 IDR")).toBe("1,000000");
    expect(wrapper.vm.formatInputMoneyWithDecimal(1000000)).toBe("1.000.000");
    expect(wrapper.vm.cutOffTimeFormat).toBeDefined();
    expect(wrapper.vm.maxMinusBalanceFormat).toBe("1.000.000 IDR");
    expect(wrapper.vm.embargoCodTypeFormat).toBe("origin, destination");
    expect(wrapper.vm.title).toBe("Ubah Denda untuk POS COD Delivery");
    expect(wrapper.vm.subData).toMatchObject(
      new SubData({
        status: "",
        isEditable: false,
        createdAt: "",
        createdBy: "",
        updatedAt: "",
        updatedBy: "",
        goEdit: expect.any(Function)
      })
    );

    expect(wrapper.vm.includeDayOffFormat).toBe("Tidak");
    wrapper.vm.detailData.includeDayOff = true;
    expect(wrapper.vm.includeDayOffFormat).toBe("Ya");

    expect(wrapper.vm.includeDayOffListData.length).toEqual(2);

    expect(wrapper.vm.embargoCodTypeFormat).toBe("origin, destination");

    expect(wrapper.vm.embargoCodTypeData.length).toEqual(2);

    wrapper.vm.onClickToggleStatus(true);
    expect(wrapper.vm.detailData.status).toBe("active");

    wrapper.vm.onClickToggleStatus(false);
    expect(wrapper.vm.detailData.status).toBe("inactive");
  });

  it("should valid data", async () => {
    wrapper.vm.errors = new BalanceMinusPenaltyDetailError();

    wrapper.vm.onChangePercentage("2,45", "percentagePenalty");
    expect(wrapper.vm.errors.percentagePenalty).toBeFalsy();

    wrapper.vm.onChangePercentage("1,65", "percentageAfterPenalty");
    expect(wrapper.vm.errors.percentageAfterPenalty).toBeFalsy();

    wrapper.vm.onChangeValue("2.000.000", "maxMinusBalance");
    expect(wrapper.vm.errors.maxMinusBalance).toBeFalsy();

    wrapper.vm.onChangeValue([EMBARGO_COD_TYPE_LIST[0]], "embargoCodType");
    expect(wrapper.vm.errors.embargoCodType).toBeFalsy();

    expect(wrapper.vm.isDisabled).toBeFalsy();

    expect(wrapper.vm.formatDecimal("1.000.000 IDR")).toBe("1,000000");
    expect(wrapper.vm.formatInputMoneyWithDecimal(1000000)).toBe("1.000.000");
    expect(wrapper.vm.cutOffTimeFormat).toBeDefined();
    expect(wrapper.vm.maxMinusBalanceFormat).toBe("1.000.000 IDR");
    expect(wrapper.vm.embargoCodTypeFormat).toBe("origin, destination");
    expect(wrapper.vm.title).toBe("Ubah Denda untuk POS COD Delivery");
    expect(wrapper.vm.subData).toMatchObject(
      new SubData({
        status: "",
        isEditable: false,
        createdAt: "",
        createdBy: "",
        updatedAt: "",
        updatedBy: "",
        goEdit: expect.any(Function)
      })
    );

    wrapper.vm.detailData.includeDayOff = false;
    expect(wrapper.vm.includeDayOffFormat).toBe("Tidak");
    wrapper.vm.detailData.includeDayOff = true;
    expect(wrapper.vm.includeDayOffFormat).toBe("Ya");

    expect(wrapper.vm.includeDayOffListData.length).toEqual(2);

    expect(wrapper.vm.embargoCodTypeFormat).toBe("origin, destination");

    expect(wrapper.vm.embargoCodTypeData.length).toEqual(2);

    wrapper.vm.onClickToggleStatus(true);
    expect(wrapper.vm.detailData.status).toBe("active");

    wrapper.vm.onClickToggleStatus(false);
    expect(wrapper.vm.detailData.status).toBe("inactive");
  });

  it("should fetch detail error", async () => {
    BalanceMinusPenaltyController.getDetail = jest
      .fn()
      .mockRejectedValue(new Error("error"));

    wrapper = factory();
    await wrapper.vm.fetchDetail();
    wrapper.vm.detailEntities = new ResponsePayloadV2();
    expect(getDetail).toHaveBeenCalled();
  });

  it("should edit", async () => {
    BalanceMinusPenaltyController.edit = jest.fn().mockResolvedValue(true);
    wrapper = factory();

    wrapper.vm.onConfirm();
    expect(showMessageModal).toHaveBeenCalled();

    wrapper.vm.onEdit();
    expect(closeMessageModal).toHaveBeenCalled();
    expect(closeErrorMessage).toHaveBeenCalled();
    expect(showLoading).toHaveBeenCalled();
    expect(showMessageModal).toHaveBeenCalled();

    BalanceMinusPenaltyController.edit = jest
      .fn()
      .mockRejectedValue(new Error("error"));
    wrapper = factory();

    wrapper.vm.onEdit();
  });

  it("should go router", () => {
    wrapper.vm.goBack();
    wrapper.vm.goEdit();
  });
});
