/* eslint-disable @typescript-eslint/camelcase */
import StiUpdate from "@/app/ui/views/out-going-shipment/sti/component/update/index.vue";
import { mount } from "@vue/test-utils";
import { STIController } from "@/app/ui/controllers/STIController";
import { DetailStt, DetailSttPiecesSTI } from "@/domain/entities/STI";
import {
  setSttFailed,
  setOpenSuccess,
  getDetailSttNumber
} from "../../../mocks/controllers/sti-controller";
import debounce from "lodash/debounce";

const mockRouter = {
  push: jest.fn()
};

jest.mock("lodash/debounce", () => jest.fn(fn => fn));
let onValidateSttNumber: any = jest.fn();

describe("test sti update", () => {
  const factory = () =>
    mount(StiUpdate, {
      global: {
        mocks: {
          $router: mockRouter
        },
        stubs: {
          Spinner: true
        }
      }
    });

  it("should mounted sti update", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain("Update STI");
    expect(wrapper.text()).toContain("Perlu di STI");
    expect(wrapper.text()).toContain("Nama Partner");
    expect(wrapper.text()).toContain("Tipe User");
    expect(wrapper.text()).toContain("Tanggal STI");
    expect(wrapper.text()).toContain("No. STT/ID Manifest");
    expect(wrapper.text()).toContain(
      "Contoh : No. STT : 99LP1234567890123/88-22-12345678 atau ID Manifest : PUM00000"
    );
  });

  it("should go back", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith("/station-transit-in");
  });

  it("should toggle panel", () => {
    const wrapper = factory();
    wrapper.vm.togglePanel();
    expect(wrapper.vm.isIdManifest).toBeFalsy();
  });

  it("should set isPaid true when on change input stt", () => {
    const wrapper = factory();
    wrapper.vm.onChangeInputStt();
    expect(wrapper.vm.isPaid).toBeTruthy();
  });

  it("should set showDeleteSttNumber true when onShowDelete called", () => {
    const wrapper = factory();
    wrapper.vm.onShowDelete();
    expect(wrapper.vm.showDeleteSttNumber).toBeTruthy();
  });

  it("should set showDeleteSttNumber false when onCloseDelete called", () => {
    const wrapper = factory();
    wrapper.vm.onCloseDelete();
    expect(wrapper.vm.showDeleteSttNumber).toBeFalsy();
  });

  it("should reset form", () => {
    const wrapper = factory();
    wrapper.vm.onResetForm();
    expect(wrapper.vm.form.sttNumber).toBe("");
    expect(wrapper.vm.errorSttNumber).toBe("");
    expect(wrapper.vm.isErrorTyping).toBeFalsy();
    expect(wrapper.vm.isErrorValidationScan).toBeFalsy();
  });

  it("should set answer and openConfirmationLeave to false when handlerCancelClose called", () => {
    const wrapper = factory();
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.answer).toBeFalsy();
    expect(wrapper.vm.openConfirmationLeave).toBeFalsy();
  });

  it("should set isPartial to false and go back when onCloseSuccess called", () => {
    const wrapper = factory();
    wrapper.vm.onCloseSuccess();
    expect(wrapper.vm.isPartial).toBeFalsy();
    expect(mockRouter.push).toHaveBeenCalledWith("/station-transit-in");
  });

  it("should test beforeRouteLeave", async () => {
    const wrapper = factory();
    const next = jest.fn();

    await StiUpdate.beforeRouteLeave.call(
      wrapper.vm,
      { name: "login" },
      "from",
      next
    );
    expect(wrapper.vm.openConfirmationLeave).toBeTruthy();
    wrapper.vm.handlerClose();
    expect(wrapper.vm.answer).toBeTruthy();
    await StiUpdate.beforeRouteLeave.call(wrapper.vm, {}, "from", next);
    STIController.isOpenSucess = true;
    wrapper.vm.isPartial = true;
    await StiUpdate.beforeRouteLeave.call(wrapper.vm, {}, "from", next);
    expect(next).toHaveBeenCalled();
  });
  it("should set failed when onSave and no data success", async () => {
    const data = {
      total_stt_failed: 1,
      stt_failed: [],
      total_stt_success: 0
    };
    STIController.onGenerateSti = jest.fn().mockResolvedValue({
      data
    });
    const wrapper = factory();
    await wrapper.vm.onSave();
    expect(setSttFailed).toHaveBeenCalled();
    expect(wrapper.vm.countFailed).toBe(data.total_stt_failed);
  });

  it("should set partial failed when onSave and there are some data success", async () => {
    const data = {
      total_stt_failed: 1,
      stt_failed: [],
      total_stt_success: 1
    };
    STIController.onGenerateSti = jest.fn().mockResolvedValue({
      data: {
        total_stt_failed: 1,
        stt_failed: [],
        total_stt_success: 1
      }
    });
    const wrapper = factory();
    await wrapper.vm.onSave();
    expect(wrapper.vm.isPartial).toBeTruthy();
    expect(wrapper.vm.countSuccess).toBe(data.total_stt_success);
    expect(wrapper.vm.countFailed).toBe(data.total_stt_failed);
  });

  it("should set open success when onSave and there are no data failed", async () => {
    const data = {
      total_stt_failed: 0,
      stt_failed: [],
      total_stt_success: 1
    };
    STIController.onGenerateSti = jest.fn().mockResolvedValue({
      data
    });
    const wrapper = factory();
    wrapper.vm.pickupAndPrint(true);
    await wrapper.vm.onSave();
    expect(setOpenSuccess).toHaveBeenCalled();
  });

  it("should validate and delete stt number", () => {
    const wrapper = factory();
    const data = [
      new DetailStt({
        sttNo: "123456789"
      })
    ];
    wrapper.vm.sourceSttFromLocalStorage = data;
    wrapper.vm.isDestinationEqualOrigin("");
    wrapper.vm.onValidateDeleteSttNumber("123456789");
    expect(wrapper.vm.sttNumberSuccessDelete).toBe("123456789");
    wrapper.vm.onValidateDeleteSttNumber("1456789");
    expect(wrapper.vm.errorSttNumberDelete).toBe(
      "No. STT tidak ditemukan/sudah terhapus"
    );
  });

  it("should validate and add stt number", async () => {
    const wrapper = factory();
    onValidateSttNumber = wrapper.vm.onValidateSttNumber("123456789");
    debounce(onValidateSttNumber, 500);
    expect(wrapper.vm.isScan).toBeTruthy();
    
    wrapper.vm.form.sttNumber = "PUM123";
    await wrapper.vm.addSttNumber();
    expect(wrapper.vm.isIdManifest).toBeTruthy();
  });

  it("should addSttNumberToGenerate", async () => {
    const wrapper = factory();
    const data = [
      new DetailStt({
        sttNo: "123456789"
      })
    ];
    wrapper.vm.form.sttNumber = "PUM123";
    wrapper.vm.sourceSttFromLocalStorage = data;
    await wrapper.vm.addSttNumberToGenerate(
      new DetailSttPiecesSTI({
        totalSuccess: 1,
        stts: [
          new DetailStt({
            sttNo: "123456789",
            isAllowUpdateStatus: true
          })
        ]
      })
    );
    expect(wrapper.vm.errorSttNumber).toBe("ID Manifest sudah di input");
  });

  it("should pushDataToBeUpdate", async () => {
    const wrapper = factory();
    const data = [
      new DetailStt({
        sttNo: "123456789"
      })
    ];
    wrapper.vm.sourceSttFromLocalStorage = data;
    wrapper.vm.pushDataToBeUpdate(new DetailStt());
    wrapper.vm.isIdManifestAlreadyExist = false;
    wrapper.vm.pushDataToBeUpdate(data[0]);
    expect(wrapper.vm.isIdManifestAlreadyExist).toBeTruthy();
  });

  it("should return title sttNumberTypeStatus STI", () => {
    const wrapper = factory();
    wrapper.vm.region = "JAWA 1";
    wrapper.vm.onShowMessageBadge("STI");
    wrapper.vm.region = "";
    wrapper.vm.onShowMessageBadge("STI");
    expect(wrapper.vm.sttNumberTypeStatus.title).toContain("STI")
  });
  it("should return title sttNumberTypeStatus STI-DEST", () => {
    const wrapper = factory();
    wrapper.vm.region = "JAWA 1";
    wrapper.vm.onShowMessageBadge("STI-DEST");
    wrapper.vm.region = "";
    wrapper.vm.onShowMessageBadge("STI-DEST");
    expect(wrapper.vm.sttNumberTypeStatus.title).toContain("STI-DEST")
  });

  it("should return title sttNumberTypeStatus STI-DEST", () => {
    const wrapper = factory();
    wrapper.vm.region = "JAWA 1";
    wrapper.vm.onShowMessageBadge("STI_STI-DEST");
    wrapper.vm.region = "";
    wrapper.vm.onShowMessageBadge("STI_STI-DEST");
    expect(wrapper.vm.sttNumberTypeStatus.title).toContain("STI & STI-DEST")
  });

  test("onStiResultScanBySTT if stiResult empty", () => {
    const wrapper = factory();
    wrapper.vm.isSti = true;
    wrapper.vm.isStiDest = true;
    wrapper.vm.onStiResultScanBySTT("", { stts: [{ isSti: true, isStiDest: true }] });
    expect(wrapper.vm.sttNumberTypeStatus.title).toContain("STI-DEST")
  });

  test("onStiResultScanBySTT if stiResult not empty", () => {
    const wrapper = factory();
    wrapper.vm.onStiResultScanBySTT("STI", { stts: [{ isSti: true, isStiDest: false }] });
    expect(wrapper.vm.sttNumberTypeStatus.title).toContain("STI")
  });
});
