/* eslint-disable @typescript-eslint/camelcase */
import { AccountController } from "@/app/ui/controllers/AccountController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import StiSCUpdate from "@/app/ui/views/out-going-shipment/sti-sc/component/update-v2/index.vue";
import { StiScProcessData } from "@/domain/entities/StiSc";
import { mount, VueWrapper } from "@vue/test-utils";
import {
  closeLoading,
  setErrorMessageEntities,
  showLoading,
  showResponseModal
} from "../../../mocks/controllers/main-app-controller";

jest.useFakeTimers();
const mockRouter = {
  push: jest.fn()
};

const handleScanOthers = jest.fn();
AccountController.accountData.account_type_detail = {
  ...AccountController.accountData.account_type_detail,
  company_name: "MOCK",
  type: "Sub-Console"
};

describe("Test Sti SC Update", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(StiSCUpdate, {
      global: {
        mocks: {
          $router: mockRouter,
          handleScanOthers,
        }
      }
    });
  });

  it("should test beforeRouteLeave", async () => {
    const next = jest.fn();
    wrapper.vm.onOpenClosePage("login");
    wrapper.vm.handlerCancelClose();

    wrapper.vm.onOpenClosePage("login");
    await StiSCUpdate.beforeRouteLeave.call(
      wrapper.vm,
      { name: "login" },
      "from",
      next
    );
    expect(wrapper.vm.openConfirmationLeave).toBeTruthy();

    wrapper.vm.conditionState.isSuccess = false;
    wrapper.vm.onOpenClosePage({ path: "sti-sc" });
    expect(wrapper.vm.openConfirmationLeave).toBeTruthy();
    await StiSCUpdate.beforeRouteLeave.call(wrapper.vm, {}, "from", next);
    wrapper.vm.handlerClose();
    expect(wrapper.vm.openConfirmationLeave).toBeFalsy();
    expect(wrapper.vm.answer).toBeTruthy();

    wrapper.vm.isSuccessProcess = false;
    wrapper.vm.onOpenClosePage({ path: "sti-sc" });
    expect(wrapper.vm.openConfirmationLeave).toBeTruthy();
    await StiSCUpdate.beforeRouteLeave.call(wrapper.vm, {}, "from", next);
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.openConfirmationLeave).toBeFalsy();
    expect(wrapper.vm.answer).toBeFalsy();

    wrapper.vm.isSuccessProcess = true;
    wrapper.vm.onOpenClosePage({ path: "sti-sc" });
    expect(wrapper.vm.openConfirmationLeave).toBeTruthy();
    await StiSCUpdate.beforeRouteLeave.call(wrapper.vm, {}, "from", next);
    wrapper.vm.handlerClose();
    expect(wrapper.vm.openConfirmationLeave).toBeFalsy();
    expect(wrapper.vm.answer).toBeTruthy();
    expect(wrapper.vm.isSuccessProcess).toBeFalsy();
    wrapper.vm.handlerCancelClose();
  });

  it("should goBack onClick alertPopup", () => {
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith("/sti-sc");
  });

  it("should be define data", () => {
    expect(wrapper.vm.dataProfile.account_type_detail.company_name).toEqual(
      "MOCK"
    );
    expect(wrapper.vm.typeUser).toEqual("Sub-console");
    expect(new Date(wrapper.vm.stiScDate).getDay()).toEqual(
      new Date().getDay()
    );
    expect(wrapper.vm.form).toMatchObject({
      sttNumber: "",
      sttNumberCache: ""
    });
    expect(wrapper.vm.conditionState).toMatchObject({});
    expect(wrapper.vm.stiScData.pagination).toMatchObject({
      page: 1,
      limit: 20
    });
    expect(wrapper.vm.columns.length).toEqual(9);
    expect(wrapper.vm.withPrint).toBeFalsy();

    expect(wrapper.vm.openConfirmationLeave).toBeFalsy();
    expect(wrapper.vm.answer).toBeFalsy();
    expect(wrapper.vm.newPath).toBeDefined();
    expect(wrapper.vm.isSuccessProcess).toBeDefined();
  });


  it("should be update status", () => {
    //success update
    wrapper.vm.form.sttNumberCache = "11LP1231231";
    wrapper.vm.onUpdateStatus(new StiScProcessData({
      sttNumber: "11LP1231231",
      totalPieces: 1,
      product: "REGPACK",
      destination: "CGK",
      grossWeight: 1,
      volumeWeight: 1,
      status: "STI-SC"
    }), []);
    expect(wrapper.vm.stiScData.data.stiSCList.length).toBe(1);
    expect(wrapper.vm.conditionState.isSuccess).toBeTruthy();
    expect(wrapper.vm.form.sttNumber).toStrictEqual("");
    expect(wrapper.vm.badgeProcess).toMatchObject({
      message: "11LP1231231 berhasil <br /> diperbarui Status ke STI-SC",
      icon: "badge-success",
      style: "text-green-lp-400 bg-green-lp-500"
    });
  });

  it("should is error true on update status", () => {
    wrapper.vm.form.sttNumberCache = "11LP1231231";
    const errMessage = {
      response : {
        status: 405,
        data: {
          message:{
            id: "tidak bisa di proses"
          }
        }
      }
    }
    wrapper.vm.handleErrorCase(errMessage, wrapper.vm.form.sttNumberCache);
    expect(wrapper.vm.conditionState.isFailed).toBeTruthy();
    expect(wrapper.vm.badgeProcess).toMatchObject({
      message: "11LP1231231 gagal <br /> diperbarui Status ke STI-SC",
      icon: "badge-failed",
      style: "text-red-lp-100 bg-red-lp-1300"
    });
  })

  it("should is not found true on update status", () => {
    wrapper.vm.form.sttNumberCache = "11LP1231231";
    const errMessage = {
      response : {
        status: 405,
        data: {
          message:{
            id: "tidak ditemukan"
          }
        }
      }
    }
    wrapper.vm.handleErrorCase(errMessage, wrapper.vm.form.sttNumberCache);
    expect(wrapper.vm.conditionState.isNotFound).toBeTruthy();
    expect(wrapper.vm.badgeProcess).toMatchObject({
      message: "STT 11LP1231231 tidak <br /> ditemukan. Cek & coba lagi",
      icon: "badge-failed",
      style: "text-red-lp-100 bg-red-lp-1300"
    });
  })

  it("should is internet/server error on update status", () => {
    wrapper.vm.form.sttNumberCache = "11LP1231231";
    const errMessage = {
      response : {
        status: 500
      }
    }
    wrapper.vm.handleErrorCase(errMessage, wrapper.vm.form.sttNumberCache);
    expect(wrapper.vm.conditionState.isNotFound).toBeFalsy();
    expect(wrapper.vm.conditionState.isFailed).toBeFalsy();
  })

  it("should be process manifest", () => {
    wrapper.vm.togglePanel("");
    wrapper.vm.onProcessManifest(false);
    expect(showLoading).toHaveBeenCalled();
    jest.runTimersToTime(500);
    expect(closeLoading).toHaveBeenCalled();
    expect(showResponseModal).toHaveBeenCalled();
    expect(setErrorMessageEntities).toHaveBeenCalled();
    expect(MainAppController.errorMessageEntities).toMatchObject({
      isFailed: false,
      message:
        "Jangan khawatir ini bukan kesalahan Anda. Terjadi kesalahan pada system, silahkan coba lagi nanti"
    });

    wrapper.vm.stiScData.data.stiSCList = Array(2).fill(
      new StiScProcessData({
        sttNumber: "88LP123123",
        totalPieces: 5,
        grossWeight: 23.412
      })
    );
    wrapper.vm.onProcessManifest(false);
    expect(showLoading).toHaveBeenCalled();
    jest.runTimersToTime(500);
    expect(closeLoading).toHaveBeenCalled();
    expect(showResponseModal).toHaveBeenCalled();
    expect(setErrorMessageEntities).toHaveBeenCalled();
    expect(MainAppController.errorMessageEntities).toMatchObject({
      isFailed: false,
      message:
        "Jangan khawatir ini bukan kesalahan Anda. Terjadi kesalahan pada system, silahkan coba lagi nanti"
    });

    wrapper.vm.onProcessManifest(true);
    expect(showLoading).toHaveBeenCalled();
    jest.runTimersToTime(500);
    expect(closeLoading).toHaveBeenCalled();
    expect(showResponseModal).toHaveBeenCalled();
    expect(setErrorMessageEntities).toHaveBeenCalled();
  });

  test("on process data", ()=>{
    wrapper.vm.processData("88LP123123");
    expect(wrapper.vm.form.sttNumber).toBe("88LP123123");
    expect(wrapper.vm.form.sttNumberCache).toBe("88LP123123");
    //no stt
    wrapper.vm.form.sttNumber = "";
    wrapper.vm.form.sttNumberCache = "";
    wrapper.vm.processData("");
    expect(wrapper.vm.form.sttNumber).toBe("");
    expect(wrapper.vm.form.sttNumberCache).toBe("");
  });

  test("on handleValidationSTT", ()=>{
    wrapper.vm.form.sttNumber = "TKP01-MOKH001";
    wrapper.vm.form.sttNumberCache = "TKP01-MOKH001";
    wrapper.vm.handleValidationSTT(false);
    expect(wrapper.vm.arrSttRefExternal.length).toBe(0);
  })
});
