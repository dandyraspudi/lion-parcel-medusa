/* eslint-disable @typescript-eslint/camelcase */
import { StiDestScController } from "@/app/ui/controllers/StiDestScController";
import Update from "@/app/ui/views/incoming-process/sti-dest-sc/component/update/index.vue";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { mount, VueWrapper } from "@vue/test-utils";
import { debounce } from "lodash";
import { checkAccountLocation } from "../../../mocks/controllers/account-controller";
import {
  getDetailSttStiDestSc,
  onGenerateStiDestSc
} from "../../../mocks/controllers/sti-dest-sc-controller";

jest.mock("lodash/debounce", () => jest.fn(fn => fn));

const mockRouter = {
  push: jest.fn()
};

const response: any = [
  {
    isAllowUpdateStatus: true,
    errorMessage: "MOCK",
    isPaid: true,
    sttNumber: "MOCK",
    bagNumber: "MOCK",
    cargoNumber: "MOCK",
    status: "MOCK",
    piece: [
      {
        sttNumber: "MOCK",
        sttPieceNumber: "MOCK",
        pieceNumber: 1,
        destinationCity: "MOCK",
        product: "MOCK",
        woodPacking: "MOCK",
        commodity: "MOCK",
        codAmount: "MOCK",
        grossWeight: 1,
        volumeWeight: 1
      }
    ],
    product: "MOCK",
    commodity: "MOCK",
    totalPieces: 1,
    grossWeight: 1.24,
    volumeWeight: 1,
    origin: "MOCK",
    destination: "MOCK",
    sttElexysNumber: "MOCK"
  }
];

const storageData = [{ ...response }];

describe("Test STI DEST SC Update", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(Update, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("will be render", async () => {
    expect(wrapper).toBeDefined();
  });

  it("should be trigger beforeRouteLeave when leave router", async () => {
    // to other than login
    const to: any = {};
    const from = {};
    const next = jest.fn();
    await Update.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalledWith(false);

    // to route without process
    wrapper.vm.answer = true;
    await Update.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalledWith(false);

    // to route after success
    wrapper.vm.isSuccess = true;
    await Update.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalledWith(false);

    // to login
    to.name = "login";
    await Update.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalledWith(false);
  });

  it("should be defined variable", () => {
    expect(wrapper.vm.sttNumberListTrash).toBeDefined();
    expect(wrapper.vm.showDeleteSttNumber).toBeDefined();
    expect(wrapper.vm.sttNumberToDelete).toBeDefined();
    expect(wrapper.vm.sttNumberSuccessDelete).toBeDefined();
    expect(wrapper.vm.errorSttNumberDelete).toBeDefined();
    expect(wrapper.vm.isMisRoute).toBeDefined();
    expect(wrapper.vm.isTransit).toBeDefined();
    expect(wrapper.vm.isStiDest).toBeDefined();
    expect(wrapper.vm.isPaid).toBeDefined();
    expect(wrapper.vm.isUnpaidNotification).toBeDefined();
    expect(wrapper.vm.errorSttNumber).toBeDefined();
    expect(wrapper.vm.isValidateScan).toBeDefined();
    expect(wrapper.vm.isErrorTyping).toBeDefined();
    expect(wrapper.vm.isErrorValidationScan).toBeDefined();
    expect(wrapper.vm.isPartial).toBeDefined();
    expect(wrapper.vm.notification).toBeDefined();
    expect(wrapper.vm.detailSttNotification).toBeDefined();
    expect(wrapper.vm.pagination).toBeDefined();
    expect(wrapper.vm.withPrint).toBeDefined();
    expect(wrapper.vm.countSuccess).toBeDefined();
    expect(wrapper.vm.countFailed).toBeDefined();
    expect(wrapper.vm.openConfirmationLeave).toBeDefined();
    expect(wrapper.vm.openConfirmationSave).toBeDefined();
    expect(wrapper.vm.answer).toBeDefined();
    expect(wrapper.vm.newPath).toBeDefined();
    expect(wrapper.vm.dataProfile.account_type_detail.type).toEqual("pos");
    expect(wrapper.vm.typeUser).toEqual("Pos");
    expect(wrapper.vm.detailDistrict.name).toEqual("");
    expect(wrapper.vm.sttFailedUpdate).toBeFalsy();
  });

  it("should be styling status type", () => {
    // misroute
    wrapper.vm.isMisRoute = true;
    expect(wrapper.vm.sttNumberTypeStatus).toEqual({
      icon: "warning",
      title: "MIS-ROUTE",
      color: "bg-red-lp-100"
    });
    wrapper.vm.isMisRoute = false;

    // transit
    wrapper.vm.isTransit = true;
    expect(wrapper.vm.sttNumberTypeStatus).toEqual({
      icon: "warning-yellow",
      title: "Transit",
      color: "bg-yellow-lp-300"
    });
    wrapper.vm.isTransit = false;

    // sti-dest
    wrapper.vm.isStiDest = true;
    expect(wrapper.vm.sttNumberTypeStatus).toEqual({
      icon: "image-modal-success",
      title: "STI DEST-SC",
      color: "bg-green-lp-100"
    });
    wrapper.vm.isStiDest = false;
  });

  it("should be render account location on mounted", () => {
    expect(checkAccountLocation).toHaveBeenCalled();
  });

  it("should be scan stt", () => {
    // scan is success
    wrapper.vm.form.sttNumber = "STT-1234#MOCK#12#MOCK";
    wrapper.vm.onValidateSttNumber("STT-1234#MOCK#12#MOCK");
    expect(wrapper.vm.form.sttNumber).toBe("STT-1234");
    expect(wrapper.vm.notification).toBeFalsy();
    wrapper.vm.isSttNumber(wrapper.vm.form.sttNumber);
    wrapper.vm.isLiloBag(wrapper.vm.form.sttNumber);

    // other than status will be STI DEST
    wrapper.vm.addStt(response);

    // is transit
    response[0].status = "Transit";
    wrapper.vm.addStt(response);

    // is mis-route
    response[0].status = "Mis-route";
    wrapper.vm.addStt(response);

    // scan is error
    // not allowed to update
    // error typing
    response[0].isAllowUpdateStatus = false;
    response[0].piece = null;
    wrapper.vm.addStt(response);
    // error scan qrcode
    wrapper.vm.isValidateScan = true;
    wrapper.vm.addStt(response);
    // is unpaid
    response[0].isPaid = false;
    wrapper.vm.addStt(response);

    // already input
    localStorage.getItem = jest
      .fn()
      .mockResolvedValue(JSON.stringify(storageData));
    wrapper.vm.addStt(response);
  });

  it("should be get total volume weight", () => {
    wrapper.vm.form.width = 10;
    wrapper.vm.form.length = 20;
    wrapper.vm.form.height = 30;
    expect(wrapper.vm.totalBagVolumeWeight).toBe(1);

    // with comma
    wrapper.vm.form.width = 20;
    wrapper.vm.form.length = 25;
    wrapper.vm.form.height = 35;
    expect(wrapper.vm.totalBagVolumeWeight).toBe("2.9");
  });

  it("should be reset already exist", () => {
    wrapper.vm.onResetIsAlreadyExist();
    expect(wrapper.vm.form.sttNumber).toBe("");
    expect(wrapper.vm.errorSttNumber).toBe("");
    expect(wrapper.vm.isErrorTyping).toBeFalsy();
  });

  it("should be delete stt", () => {
    wrapper.vm.onShowDelete();
    wrapper.vm.onValidateDeleteSttNumber("STT-1234#MOCK#12#MOCK");
    expect(wrapper.vm.sttNumberToDelete).toBe("STT-1234");
    // wrapper.vm.onDeleteSttNumber();
    wrapper.vm.onCloseDelete();
  });

  it("should be get alert popup", () => {
    // error typing
    wrapper.vm.isErrorTyping = true;
    expect(wrapper.vm.alertPopup).toMatchObject({
      title: "Tambah No. STT Gagal",
      message: "",
      image: "image-modal-failed"
    });
    wrapper.vm.isErrorTyping = false;

    // error validation scan
    wrapper.vm.isErrorValidationScan = true;
    expect(wrapper.vm.alertPopup).toMatchObject({
      title: "Scan No. STT Gagal",
      message: "",
      image: "image-modal-failed"
    });
    wrapper.vm.isErrorValidationScan = false;

    // error partial
    wrapper.vm.setPartial(true);
    expect(wrapper.vm.isPartial).toBeTruthy();
    expect(wrapper.vm.alertPopup).toMatchObject({
      title: "Perubahan Status Berhasil !",
      message:
        "Beberapa status STT berhasil diupdate menjadi STI DEST-SC, namun terdapat kegagalan pada beberapa STT. Silahkan download untuk mengetahui kesalahan.",
      image: "image-modal-warning"
    });
    wrapper.vm.setPartial(false);

    // else
    expect(wrapper.vm.alertPopup).toMatchObject({
      title: "Perubahan Status Gagal !",
      message: "Perubahan status STI DEST-SC gagal dibuat.",
      image: "image-modal-failed"
    });
  });

  it("should be save", () => {
    wrapper.vm.togglePanel("");
    wrapper.vm.onSave();
    wrapper.vm.setOpenSuccess(true);
    expect(onGenerateStiDestSc).toHaveBeenCalled();

    // confirm close
    wrapper.vm.handlerClose();
    expect(wrapper.vm.answer).toBeTruthy();
    wrapper.vm.onCloseSuccess();
    expect(mockRouter.push).toHaveBeenCalled();
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.answer).toBeFalsy();
    wrapper.vm.createAndPrint(true);
  });

  it("should be download csv", () => {
    wrapper.vm.setFailed(true);
    StiDestScController.errorCause = "system";
    wrapper.vm.onDownloadCsvFailedStt([{ sttNo: "MOCK" }]);
  });

  it("should be reset form", () => {
    wrapper.vm.onResetForm();
    expect(wrapper.vm.isMisRoute).toBeFalsy();
    expect(wrapper.vm.isTransit).toBeFalsy();
    expect(wrapper.vm.isStiDest).toBeFalsy();
    expect(wrapper.vm.form.sttNumber).toBeFalsy();
    expect(wrapper.vm.isErrorValidationScan).toBeFalsy();
    expect(wrapper.vm.errorSttNumber).toBeFalsy();
    expect(wrapper.vm.isErrorTyping).toBeFalsy();
    wrapper.vm.handleCloseError();
  });
});
