import { VueWrapper, mount } from "@vue/test-utils";
import STIDestUpdate from "@/app/ui/views/incoming-process/sti-dest/component/update/index.vue";
import {
  StiDestSttDetail,
  StiDestSttValidaton,
  StiDestPieceDetail,
  ResponseUpdate,
} from "@/domain/entities/StiDest";
import {
  getStiDestSttList,
  setFailed,
  setOpenSuccess,
} from "../../../../mocks/controllers/sti-dest-controller";
import { debounce } from "lodash";
import { StiDestController } from "@/app/ui/controllers/StiDestController";
import { mockRouter } from "../../../../mocks/general";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

const scanSttData = (
  sttNo: string,
  isAllowUpdateStatus: boolean = true,
  isPaid: boolean = false
) =>
  new StiDestSttValidaton({
    isAllowUpdateStatus,
    errorMessage: "",
    isPaid,
    lastStatus: "",
    stt: new StiDestSttDetail({
      sttId: 1,
      sttNo,
      sttGrossWeight: 1,
      sttVolumeWeight: 1,
      sttChargeableWeight: 1,
      sttCodAmount: 1,
      piece: [new StiDestPieceDetail(1, 1, 1, 1, "")],
    }),
  });

describe("Test Update STI Dest page", () => {
  jest.useFakeTimers();
  const factory = () =>
    mount(STIDestUpdate, {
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
  it("should render update STI Dest page", () => {
    expect(wrapper.text()).toContain("Update STI-DEST");
    expect(wrapper.text()).toContain("Nama Consolidator");
    expect(wrapper.text()).toContain("Kota Kedatangan");
    expect(wrapper.text()).toContain("Tanggal STI-DEST");
    expect(wrapper.text()).toContain("No. STT");
  });
  it("add stt method", () => {
    const getStiDestSttListLiloMock = jest
      .fn()
      .mockResolvedValue([scanSttData("77LP123213233", false, false)]);
    StiDestController.getStiDestSttListLilo = getStiDestSttListLiloMock;
    wrapper = factory();
    wrapper.vm.addSttNumber();
    jest.runOnlyPendingTimers();
    wrapper.vm.addScanSttNumber();
    debounce(getStiDestSttList, 500);
    wrapper.vm.form.sttNumber = "88LP123213233";
    wrapper.vm.addSttNumber();
    wrapper.vm.onChangeStt();
    wrapper.vm.form.sttNumber = "TKP01-123213233";
    wrapper.vm.addScanSttNumber();
    wrapper.vm.addStt([scanSttData("77LP123213233", true, true)], "");
    jest.runOnlyPendingTimers();
    wrapper.vm.addStt([scanSttData("77LP123213233", true, true)], "");
    jest.runOnlyPendingTimers();
  });
  it("reset form method", () => {
    wrapper.vm.onResetForm();
    expect(wrapper).toBeTruthy();
  });
  it("delete stt method", () => {
    wrapper.vm.onShowDelete();
    wrapper.vm.onValidateDeleteSttNumber("77LP123213233");
    wrapper.vm.sttNumberToDelete = "77LP123213233";
    wrapper.vm.onDeleteSttNumber();
    wrapper.vm.sttNumberListTrash.push(wrapper.vm.sttNumberToDelete);
    expect(wrapper.vm.sttNumberListTrash).toContain("77LP123213233");
    expect(wrapper.vm.dataSttToBeUpdate.length).toEqual(0);
    wrapper.vm.onCloseDelete();
  });
  it("submit method", async () => {
    wrapper.vm.addStt([scanSttData("STT-DUMMY")], "");
    wrapper.vm.togglePanel("");
    wrapper.vm.createAndPrint(true);
    await wrapper.vm.onSave();
    expect(wrapper).toBeTruthy();
    expect(wrapper.text()).toContain(
      "Pastikan kembali, seluruh detail STT sudah benar dan sesuai."
    );

    StiDestController.onGenerateStiDest = jest.fn().mockResolvedValue(
      new ResponsePayload({
        data: new ResponseUpdate(1, 1, 1, ["88LP123123"]),
      })
    );
    wrapper = factory();
    await wrapper.vm.onSave();
    expect(wrapper.vm.countSuccess).toEqual(1);
    expect(wrapper.vm.countFailed).toEqual(1);
    expect(wrapper.vm.isPartial).toBeTruthy();

    StiDestController.onGenerateStiDest = jest.fn().mockResolvedValue(
      new ResponsePayload({
        data: new ResponseUpdate(1, 1, 0, []),
      })
    );
    wrapper = factory();
    wrapper.vm.withPrint = true;
    await wrapper.vm.onSave();
    expect(setOpenSuccess).toHaveBeenCalled()
  });
  it("route navigation guard beforeRouteLeave", () => {
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.answer).toBeFalsy();
    expect(wrapper.vm.openConfirmationLeave).toBeFalsy();
  });
  it("should test before route leave", () => {
    const to = { name: "login" };
    const from = jest.fn();
    const next = jest.fn();

    const beforeRouteLeave = wrapper.vm.$options.beforeRouteLeave;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    to.name = "";
    wrapper.vm.handlerClose();
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
    expect(wrapper.vm.answer).toBeFalsy();

    StiDestController.isOpenSuccess = true;
    wrapper = factory();
    wrapper.vm.setPartial(true);
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(setOpenSuccess).toHaveBeenCalled();
  });

  it("should test sttNumberTypeStatus value", () => {
    wrapper.vm.isStiDest = true;
    expect(wrapper.vm.sttNumberTypeStatus.title).toEqual("STI-DEST");
    wrapper.vm.isTransit = true;
    expect(wrapper.vm.sttNumberTypeStatus.title).toEqual("Transit");
    wrapper.vm.isMisRoute = true;
    expect(wrapper.vm.sttNumberTypeStatus.title).toEqual("MIS-ROUTE");
  });

  it("should test errorCaption & messageNotification value", () => {
    wrapper.vm.isPickupTrucking = true;
    expect(wrapper.vm.errorCaption).toEqual(
      "Driver truck belum mengupdate status ke drop off sehingga tidak dapat di update ke STI Dest"
    );
    expect(wrapper.vm.messageNotification).toEqual(
      "Tunggu sampai driver selesai mengupdate status ke drop off trucking"
    );

    wrapper.vm.isPaid = false;
    expect(wrapper.vm.errorCaption).toEqual(
      "Driver truck belum mengupdate status drop off & paket mengalami kelebihan berat sehingga tidak dapat di update ke STI Dest"
    );
    expect(wrapper.vm.messageNotification).toEqual(
      "Mohon menunggu driver untuk update status drop off trucking & customer melunasi kurang bayar"
    );
  });

  it("should test alert popup", () => {
    wrapper.vm.alertPopup.onClick();
    expect(mockRouter.push).toHaveBeenCalled();

    StiDestController.isOpenSuccess = false;
    wrapper = factory();
    wrapper.vm.alertPopup.onClick();
    wrapper.vm.alertPopup.onDownload();
    expect(setFailed).toHaveBeenCalled();

    wrapper.vm.isPartial = true;
    wrapper.vm.alertPopup.onClick();
    wrapper.vm.alertPopup.onDownload();
    expect(mockRouter.push).toHaveBeenCalled();

    wrapper.vm.isErrorValidationScan = true;
    wrapper.vm.alertPopup.onClick();
    expect(wrapper.vm.form.sttNumber).toEqual("");
  });
  test("on checkIsSTTOrBag", () => {
    wrapper.vm.checkIsSTTOrBag('11LPDSAD21312');
    expect(wrapper.vm.checkIsSTTOrBag('11LPDSAD21312')).toBeTruthy();
    wrapper.vm.checkIsSTTOrBag('BAG-12321');
    expect(wrapper.vm.checkIsSTTOrBag('BAG-12321')).toBeTruthy();
  });
});
