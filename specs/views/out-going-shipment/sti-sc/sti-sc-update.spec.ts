import { StiSCController } from "@/app/ui/controllers/StiSCController";
import StiSCUpdate from "@/app/ui/views/out-going-shipment/sti-sc/component/update/index.vue";
import { DetailStt } from "@/domain/entities/STI";
import { STTToBeUpdate } from "@/domain/entities/StiSc";
import { mount } from "@vue/test-utils";
import {
  setSttFailed,
  getDetailSttNumber
} from "../../../mocks/controllers/sti-sc-controller";

jest.useFakeTimers();
const mockRouter = {
  push: jest.fn()
};
describe("Test Sti SC Update", () => {
  const factory = () =>
    mount(StiSCUpdate, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  it("should mounted sti SC update", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain("Update STI-SC");
    expect(wrapper.text()).toContain("Nama Partner");
    expect(wrapper.text()).toContain("Tipe User");
    expect(wrapper.text()).toContain("Tanggal STI-SC");
    expect(wrapper.text()).toContain("No. STT");
  });

  it("should test beforeRouteLeave", async () => {
    const wrapper = factory();
    const next = jest.fn();

    await StiSCUpdate.beforeRouteLeave.call(
      wrapper.vm,
      { name: "login" },
      "from",
      next
    );
    expect(wrapper.vm.openConfirmationLeave).toBeTruthy();
    wrapper.vm.handlerClose();
    expect(wrapper.vm.answer).toBeTruthy();
    await StiSCUpdate.beforeRouteLeave.call(wrapper.vm, {}, "from", next);
    StiSCController.isOpenSuccess = true;
    wrapper.vm.isPartial = true;
    await StiSCUpdate.beforeRouteLeave.call(wrapper.vm, {}, "from", next);
    expect(next).toHaveBeenCalled();
  });

  it("should goBack onClick alertPopup and isOpenSuccess true", async () => {
    const wrapper = factory();
    wrapper.vm.alertPopup.onClick();
    expect(mockRouter.push).toHaveBeenCalledWith("/sti-sc");
  });

  it("should test onClick and onDownload alertPopup", async () => {
    StiSCController.isOpenSuccess = false;
    const wrapper = factory();
    wrapper.vm.alertPopup.onClick();
    wrapper.vm.alertPopup.onDownload();
    expect(wrapper.vm.isFailed).toBeFalsy();
  });

  it("should call onResetIsAlreadyExist onClick alertPopup and isErrorTyping true", async () => {
    const wrapper = factory();
    wrapper.vm.isErrorTyping = true;
    wrapper.vm.alertPopup.onClick();
    expect(wrapper.vm.form.sttNumber).toBe("");
    expect(wrapper.vm.errorSttNumber).toBe("");
    expect(wrapper.vm.isErrorTyping).toBeFalsy();
  });

  it("should test onClick and onDownload alertPopup and isPartial true", async () => {
    const wrapper = factory();
    wrapper.vm.isPartial = true;
    wrapper.vm.alertPopup.onClick();
    wrapper.vm.alertPopup.onDownload();
    expect(wrapper.vm.form.sttNumber).toBe("");
  });

  it("should set failed onSave and no data success", async () => {
    const data = {
      total_stt_failed: 1,
      stt_failed: [],
      total_stt_success: 0
    };
    StiSCController.onGenerateStiSc = jest.fn().mockResolvedValue({
      data
    });

    const detailStt = new DetailStt({
      sttNo: ""
    });
    const wrapper = factory();
    wrapper.vm.dataSttToBeUpdate.push(detailStt);
    await wrapper.vm.onSave();
    expect(setSttFailed).toHaveBeenCalled();
    expect(wrapper.vm.isFailed).toBeTruthy();
    expect(wrapper.vm.countFailed).toBe(data.total_stt_failed);
  });

  it("should set partial failed onSave and there are some data success", async () => {
    const data = {
      total_stt_failed: 1,
      stt_failed: [],
      total_stt_success: 1
    };
    StiSCController.onGenerateStiSc = jest.fn().mockResolvedValue({
      data: {
        total_stt_failed: 1,
        stt_failed: [],
        total_stt_success: 1
      }
    });
    const wrapper = factory();
    await wrapper.vm.onSave();
    expect(setSttFailed).toHaveBeenCalled();
    expect(wrapper.vm.isPartial).toBeTruthy();
    expect(wrapper.vm.countSuccess).toBe(data.total_stt_success);
    expect(wrapper.vm.countFailed).toBe(data.total_stt_failed);
  });

  it("should set answer and openConfirmationLeave to false when handlerCancelClose called", () => {
    localStorage.getItem = jest.fn().mockResolvedValue(`[new DetailStt({
      sttNo: "",
    })]`);
    const wrapper = factory();
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.answer).toBeFalsy();
    expect(wrapper.vm.openConfirmationLeave).toBeFalsy();
  });

  it("should error when addSttPieceToUpdate", () => {
    const wrapper = factory();
    const data = {
      isAllowUpdateStatus: false,
      sttNo: "123456789",
      errorMessage: "message"
    };
    wrapper.vm.addSttPieceToUpdate(data);
    data.isAllowUpdateStatus = true;
    wrapper.vm.addSttPieceToUpdate(data);
    data.errorMessage = "";
    Object.assign(data, {
      message: {
        id: "error"
      }
    });
    wrapper.vm.addSttPieceToUpdate(data);
    expect(wrapper.vm.isErrorTyping).toBeTruthy();
    expect(wrapper.vm.errorSttNumber).toBe("error");
  });

  it("should error when addSttPieceToUpdate and stt no already exist", () => {
    const wrapper = factory();
    const data = new STTToBeUpdate(
      "123456789",
      "",
      [],
      "",
      1,
      1,
      1,
      "CGK",
      "JOG"
    );
    const dataToBeUpdate = {
      isAllowUpdateStatus: true,
      sttNumber: "123456789",
      piece: ["pieces"]
    };
    wrapper.vm.dataSttToBeUpdate.push(data);
    wrapper.vm.addSttPieceToUpdate(dataToBeUpdate);
    expect(wrapper.vm.isErrorTyping).toBeTruthy();
    expect(wrapper.vm.errorSttNumber).toBe("No. STT sudah di input");
  });

  it("should push dataSttToBeUpdate when addSttPieceToUpdate", () => {
    const wrapper = factory();
    const data = new STTToBeUpdate(
      "123456789",
      "",
      [],
      "",
      1,
      1,
      1,
      "CGK",
      "JOG"
    );
    const dataToBeUpdate = {
      isAllowUpdateStatus: true,
      isPaid: true,
      sttNumber: "12345679",
      piece: ["pieces"]
    };
    wrapper.vm.dataSttToBeUpdate.push(data);
    wrapper.vm.addSttPieceToUpdate(dataToBeUpdate);
    expect(wrapper.vm.notification).toBeTruthy();
    jest.runTimersToTime(15000);
    expect(wrapper.vm.notification).toBeFalsy();
    expect(wrapper.vm.dataSttToBeUpdate.length).toBe(3);
  });

  it("should addSttNumber", async () => {
    const wrapper = factory();
    await wrapper.vm.onAddSttNumber();
    await wrapper.vm.onValidateSttNumber("1234");
    expect(getDetailSttNumber).toHaveBeenCalled();
  });

  it("should set isPaid onChangeInputStt", () => {
    const wrapper = factory();
    wrapper.vm.onChangeInputStt();
    expect(wrapper.vm.isPaid).toBeTruthy();
  });

  it("should set showDeleteSttNumber to true onShowDelete", () => {
    const wrapper = factory();
    wrapper.vm.onShowDelete();
    expect(wrapper.vm.showDeleteSttNumber).toBeTruthy();
  });

  it("should set showDeleteSttNumber to false onCloseDelete", () => {
    const wrapper = factory();
    wrapper.vm.onCloseDelete();
    expect(wrapper.vm.showDeleteSttNumber).toBeFalsy();
  });

  it("should delete stt", () => {
    const wrapper = factory();
    const data = new STTToBeUpdate(
      "123456789",
      "",
      [],
      "",
      1,
      1,
      1,
      "CGK",
      "JOG"
    );
    wrapper.vm.dataSttToBeUpdate.push(data);
    wrapper.vm.sttNumberToDelete = "#123456789";
    wrapper.vm.onDeleteSttNumber();
    expect(wrapper.vm.sttNumberListTrash.length).toBe(1);
  });
});
