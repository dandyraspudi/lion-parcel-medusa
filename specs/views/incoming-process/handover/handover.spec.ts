/* eslint-disable @typescript-eslint/camelcase */
import { VueWrapper, mount } from "@vue/test-utils";
import HandoverList from "@/app/ui/views/incoming-process/handover/index.vue";
import HandoverUpdate from "@/app/ui/views/incoming-process/handover/component/update-handover.vue";
import { HandoverController } from "@/app/ui/controllers/HandoverController";
import {
  Handover,
  PartnerVendorList,
  SttDetailData,
} from "@/domain/entities/Handover";
import { ResponseSttDetail } from "@/domain/entities/ResponsePayload";
import {
  getSttDetail,
  fetchHandoverList,
  setFilter,
  getPartnerVendor,
} from "../../../mocks/controllers/handover-controller";
import { BaggingController } from "@/app/ui/controllers/BaggingController";
import { mockRouter } from "../../../mocks/general";
import {
  setFailed,
  setOpenSuccess,
} from "../../../mocks/controllers/bagging-controller";

const scanSttData = (
  sttNo: string,
  isAllowUpdateStatus = true,
  isPaid = false
) =>
  new ResponseSttDetail(
    isAllowUpdateStatus,
    "",
    new SttDetailData(
      0,
      sttNo,
      "",
      0,
      "",
      "",
      "",
      "",
      "",
      "",
      0,
      0,
      0,
      0,
      "",
      "",
      []
    ),
    isPaid
  );

describe("Test Handover list page", () => {
  const factory = () =>
    mount(HandoverList, {
      global: {
        mocks: {
          $route: { meta: { title: "Handover" } },
        },
      },
    });
  it("should call fetch list handover on mounted", () => {
    factory();
    expect(fetchHandoverList).toBeCalled();
  });
  it("should render table if data exist", () => {
    HandoverController.handoverList.data = [
      new Handover(0, "", "", 0, 0, 0, 0, "", ""),
    ];
    const wrapper = factory();
    expect(wrapper.text()).toContain("Handover");
    expect(wrapper.text()).toContain("Diserahkan ke");
    expect(wrapper.text()).toContain("Total STT");
  });
  test("set periode method", () => {
    const wrapper = factory();
    wrapper.vm.setDateRange([new Date(), new Date()]);
    expect(setFilter).toBeCalled();
  });
  test("onOpenSelectSubConsole method", () => {
    const wrapper = factory();
    wrapper.vm.onOpenSelectSubConsole();
    expect(wrapper).toBeTruthy();
  });
  test("onCloseSelectSubConsole method", () => {
    const wrapper = factory();
    wrapper.vm.onCloseSelectSubConsole();
    expect(wrapper).toBeTruthy();
  });
  test("onSelectSubConsole method", () => {
    const wrapper = factory();
    wrapper.vm.onSelectSubConsole("", "");
    expect(wrapper).toBeTruthy();
  });
  test("go to update method", () => {
    const wrapper = factory();
    wrapper.vm.goToUpdate();
    expect(wrapper).toBeTruthy();
  });
});

describe("Test Update Handover page", () => {
  jest.useFakeTimers();
  const factory = () =>
    mount(HandoverUpdate, {
      global: {
        mocks: {
          $router: mockRouter,
        },
      },
    });
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });
  test("should render update Handover page", () => {
    HandoverController.partnerVendorList.push(
      new PartnerVendorList("mock", 1, "", "mock", "mock", "mock")
    );
    expect(wrapper.text()).toContain("Update Handover");
    expect(wrapper.text()).toContain("Nama Consolidator");
    expect(wrapper.text()).toContain("Diserahkan ke");
    expect(wrapper.text()).toContain("Tanggal Handover");
    expect(wrapper.text()).toContain("No. STT");
  });

  test("should fetch partner vendor", async () => {
    await wrapper.vm.fetchPartnerVendor("mock");
    expect(getPartnerVendor).toHaveBeenCalled();
  });

  test("add stt method", async () => {
    await wrapper.vm.onValidateSttNumber("STT-DUMMY");
    wrapper.vm.form.handoverName = {
      name: "Vendor Internal",
      value: "vendorinternal",
      code: "vendorinternal",
      id: 10048,
      type: "vendor",
      cityCode: "",
    };
    wrapper.vm.form.remarks = "DUMMY";
    wrapper.vm.form.sttNumber = "STT-DUMMY";
    await wrapper.vm.onValidateSttNumber("STT-DUMMY");
    wrapper.vm.addSttNumberToUpdate(scanSttData("STT-DUMMY"), "");
    expect(getSttDetail).toBeCalled();
    expect(JSON.stringify(wrapper.vm.dataSttToBeUpdate)).toContain([]);

    wrapper.vm.isPaid = true;
    wrapper.vm.addSttNumberToUpdate(scanSttData("STT-DUMMY2", true, true), "");
    jest.runOnlyPendingTimers();
    expect(wrapper.vm.notification).toBeFalsy();
    wrapper.vm.addSttNumberToUpdate(scanSttData("STT-DUMMY2", true, true), "");

    wrapper.vm.isValidateScan = true;
    wrapper.vm.addSttNumberToUpdate({
      ...scanSttData("STT-DUMMY2", false, true),
      message: { id: "error" },
    });
    expect(wrapper.vm.isErrorValidationScan).toBeTruthy();

    wrapper.vm.isValidateScan = false;
    wrapper.vm.addSttNumberToUpdate({
      ...scanSttData("STT-DUMMY2", false, true),
      message: { id: "error" },
    });
    expect(wrapper.vm.isErrorTyping).toBeTruthy();
    expect(wrapper.vm.errorSttNumber).toEqual("error");
    wrapper.vm.onCloseNotification();

    wrapper.vm.dataSttToBeUpdate.pop();
  });

  test("reset form method", () => {
    wrapper.vm.onResetForm();
    expect(wrapper).toBeTruthy();
  });

  test("delete stt method", () => {
    wrapper.vm.onShowDelete();
    wrapper.vm.onValidateDeleteSttNumber("STT-DUMMY");
    wrapper.vm.sttNumberToDelete = "STT-DUMMY";
    wrapper.vm.sttNumberListTrash.push(wrapper.vm.sttNumberToDelete);
    wrapper.vm.onDeleteSttNumber();
    expect(wrapper.vm.sttNumberListTrash).toContain("STT-DUMMY");
    expect(wrapper.vm.errorSttNumberDelete).toEqual(
      "No. STT tidak ditemukan/sudah terhapus"
    );
    wrapper.vm.dataSttToBeUpdate.push(scanSttData("STT-DUMMY").data);
    wrapper.vm.sttNumberToDelete = "STT-DUMMY";
    wrapper.vm.onDeleteSttNumber();
    expect(wrapper.vm.dataSttToBeUpdate.length).toEqual(0);
    wrapper.vm.onCloseDelete();
  });

  test("route navigation guard beforeRouteLeave", () => {
    wrapper.vm.handlerClose();
    wrapper.vm.onOpenClosePage("");
    wrapper.vm.handlerCancelClose();
    wrapper.vm.onCloseSuccess();
    expect(wrapper).toBeTruthy();
  });

  test("select methods", () => {
    wrapper.vm.onChangePartnerVendor("dummy");
    expect(wrapper).toBeTruthy();
  });

  test("setPartial methods", () => {
    wrapper.vm.setPartial(true);
    expect(wrapper).toBeTruthy();
  });

  test("setFailed methods", () => {
    wrapper.vm.setFailed(true);
    expect(wrapper).toBeTruthy();
  });

  test("Should test before route leave", () => {
    wrapper.vm.sourceSttFromLocalStorage = [
      {
        sttNumber: "88LP822342",
        product: "mock",
        commodity: "general",
      },
    ];
    const to = { name: "login" };
    const from = jest.fn();
    const next = jest.fn();
    const beforeRouteLeave: any = wrapper.vm.$options.beforeRouteLeave;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    to.name = "";
    wrapper.vm.answer = true;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
    expect(wrapper.vm.answer).toBeFalsy();

    BaggingController.isOpenSuccess = true;
    wrapper = factory();
    wrapper.vm.isPartial = true;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
    expect(wrapper.vm.isPartial).toBeFalsy();
  });

  test("should test alert poopup", () => {
    wrapper.vm.alertPopup.onClick();
    expect(mockRouter.push).toHaveBeenCalled();

    BaggingController.isOpenSuccess = false;
    wrapper = factory();
    wrapper.vm.alertPopup.onClick();
    expect(setFailed).toHaveBeenCalled();
    wrapper.vm.alertPopup.onDownload();
    expect(wrapper.vm.alertPopup.title).toEqual("Perubahan Status Gagal !");

    wrapper.vm.isErrorValidationScan = true;
    expect(wrapper.vm.alertPopup.title).toEqual("Scan No. STT Gagal");
    wrapper.vm.alertPopup.onClick();

    wrapper.vm.isErrorTyping = true;
    expect(wrapper.vm.alertPopup.title).toEqual("Tambah No. STT Gagal");
    wrapper.vm.alertPopup.onClick();

    wrapper.vm.isPartial = true;
    expect(wrapper.vm.alertPopup.title).toEqual("Perubahan Status Berhasil !");
    wrapper.vm.alertPopup.onClick();
    wrapper.vm.alertPopup.onDownload();
  });

  test("should replace some chars", () => {
    expect(wrapper.vm.onlyAcceptedSomeChar("test-12.3")).toEqual("test123");
  });

  test("should test on save", async () => {
    wrapper.vm.togglePanel("");
    wrapper.vm.createAndPrint(true);
    wrapper.vm.partnerVendorList.push(
      new PartnerVendorList("mock", 1, "", "mock", "mock", "mock")
    );
    wrapper.vm.onChangePartnerVendor({
      code: "mock",
      value: "vendor",
    });
    await wrapper.vm.onSave();
    expect(setOpenSuccess).toHaveBeenCalled();

    HandoverController.onUpdate = jest.fn().mockResolvedValue({
      totalSttFailed: 1,
      sttFailed: [],
      totalSttSuccess: 0,
    });
    await wrapper.vm.onSave();
    expect(wrapper.vm.countFailed).toEqual(1);

    HandoverController.onUpdate = jest.fn().mockResolvedValue({
      totalSttFailed: 1,
      sttFailed: ["88LP29382"],
      totalSttSuccess: 1,
    });
    await wrapper.vm.onSave();
    expect(wrapper.vm.countFailed).toEqual(1);
    expect(wrapper.vm.countSuccess).toEqual(1);
    const scanBag = { isPaid: true, data: [{ "sttId": 40820474, "sttNumber": "11LP1700034467473", "product": "INTERPACK", "totalPieces": 1, "originCityId": "", "destinationCityId": "KUL", "destinationCity": "KUL - KUALA LUMPUR", "woodPacking": "Tidak", "commodityCode": "AKP", "commodity": "AKSESORIS PAKAIAN", "totalGrossWeight": 1, "totalVolumeWeight": 0.2, "chargeableWeight": 1, "sttLastStatusId": "BAGGING", "piece": [{ "sttPieceId": 41915065, "grossWeight": 1, "volumeWeight": 0.2, "sttPieceNumber": "11LP1700034467473-1", "lastStatus": "BAGGING", "pieceNo": "1/1" }] }, { "sttId": 40820475, "sttNumber": "11LP1700034502503", "product": "INTERPACK", "totalPieces": 1, "originCityId": "", "destinationCityId": "KUL", "destinationCity": "KUL - KUALA LUMPUR", "woodPacking": "Tidak", "commodityCode": "AKP", "commodity": "AKSESORIS PAKAIAN", "totalGrossWeight": 1, "totalVolumeWeight": 0.2, "chargeableWeight": 1, "sttLastStatusId": "BAGGING", "piece": [{ "sttPieceId": 41915066, "grossWeight": 1, "volumeWeight": 0.2, "sttPieceNumber": "11LP1700034502503-1", "lastStatus": "BAGGING", "pieceNo": "1/1" }] }] }
    wrapper.vm.addSttNumberToUpdate(scanBag, "");
    wrapper.vm.onValidateSttResult({isPaid : scanBag.isPaid, data: {...scanBag, sttNoRefExternal: ""}}, "");
  });
});

