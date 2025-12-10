/* eslint-disable @typescript-eslint/camelcase */
import { flushPromises, mount, VueWrapper } from "@vue/test-utils";
import RtsView from "@/app/ui/views/custom-process/component/update/index.vue";
import UpdateV2 from "@/app/ui/views/custom-process/component/update/update-v2.vue";
import {
  CustomProcessEditAddressForm,
  CustomProcessPieceDetail,
  CustomProcessSttData,
  CustomProcessSttDetail
} from "@/domain/entities/CustomProcess";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { AccountEntities, AccountTypeDetail } from "@/domain/entities/Account";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { DistrictData } from "@/domain/entities/Location";
import { getBookingDetail } from "../../mocks/controllers/booking-controllers";
import { getDistrictList } from "../../mocks/controllers/location-controller";
import {
  onUpdate,
  setFailed
} from "../../mocks/controllers/custom-process-controller";
import { CustomProcessController } from "@/app/ui/controllers/CustomProcessController";
import { getConsolidatorsByCity } from "../../mocks/controllers/partner-controller";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import * as Rox from "rox-browser";
import { getReasonList } from "../../mocks/controllers/pod-dex-controller";

FlagsMedusa.custom_status_halcd = new Rox.Flag(true);
AccountController.accountData = new AccountEntities({
  account_type: "partner",
  account_type_detail: new AccountTypeDetail({
    id: 1,
    type: "console",
    partnerIdSttReturn: 1
  }),
  account_location: {
    city_free_trade_zone: "yes"
  }
});
LocationController.districtDetail = new DistrictData();
const scanSttData = (sttNo: string) =>
  new CustomProcessSttData({
    isAllowUpdateStatus: true,
    stt: [
      new CustomProcessSttDetail({
        sttNo
      })
    ],
    isPaid: true
  });

describe("Custom Status - Edit", () => {
  let updateWrapper: VueWrapper<any>;
  let rtsWrapper: VueWrapper<any>;

  const mountUpdateWrapper = () => mount(UpdateV2);

  beforeEach(() => {
    updateWrapper = mountUpdateWrapper();
    rtsWrapper = mount(RtsView);
    updateWrapper.vm.form = {
      status: "RTS",
      statusName: "MOCK",
      sttNumber: "66LP",
      remarks: "",
      partnerName: "MOCK",
      partnerType: "MOCK",
      partnerId: "MOCK"
    };
  });
  afterEach(() => {
    updateWrapper.unmount();
    rtsWrapper.unmount();
  });

  test("Should confirm before route leave", () => {
    updateWrapper.vm.setOpenSuccess(false);
    updateWrapper.vm.isPartial = false;
    updateWrapper.vm.answer = true;

    const to = jest.fn().mockReturnValue({ name: "login" });
    const from = jest.fn();
    const next = jest.fn();

    const beforeRouteLeave = updateWrapper.vm.$options.beforeRouteLeave;
    beforeRouteLeave.call(updateWrapper.vm, to, from, next);

    updateWrapper.vm.answer = false;
    beforeRouteLeave.call(updateWrapper.vm, to, from, next);

    updateWrapper.vm.setOpenSuccess(true);
    CustomProcessController.isOpenSuccess = true;
    updateWrapper = mount(UpdateV2);
    updateWrapper.vm.sttReturn = {
      customProcessId: 0,
      totalSttSuccess: 1,
      totalSttFailed: 1,
      sttFailed: [{ sttNo: "88LP", error: "not-validate" }],
      newSttNo: "78LP",
      sttId: 0
    };
    beforeRouteLeave.call(updateWrapper.vm, to, from, next);
    expect(updateWrapper.vm.alertPopup.customStyleButton.title).toStrictEqual(
      "Print Resi"
    );
    CustomProcessController.isOpenSuccess = false;
    updateWrapper = mount(UpdateV2);
  });

  it("should render update Custom Proces page", async () => {
    expect(updateWrapper.text()).toContain("Update Status");
    // expect(updateWrapper.text()).toContain("Nama Partner");
    // expect(updateWrapper.text()).toContain("Tipe Partner");
    // expect(updateWrapper.text()).toContain("Status Terbaru");
    // expect(updateWrapper.text()).toContain("No. STT");
    expect(updateWrapper.vm.parentId).toBeDefined();
    expect(updateWrapper.vm.detailDistrict).toBeDefined();
    expect(updateWrapper.vm.getReasonList).toBeDefined();
    expect(updateWrapper.vm.isHalCd).toBeDefined();
    expect(updateWrapper.vm.reasonList).toBeDefined();
    expect(updateWrapper.vm.reasonSelect).toBeDefined();
    expect(updateWrapper.vm.onOpenReasonSelect).toBeDefined();
    expect(updateWrapper.vm.onSelectReasonType).toBeDefined();
    expect(updateWrapper.vm.validateHalCd).toBeDefined();

    AccountController.accountData = new AccountEntities({
      account_type: "partner",
      account_type_detail: new AccountTypeDetail({
        id: 1,
        type: "console",
        partnerIdSttReturn: 1
      }),
      account_location: {
        city_free_trade_zone: "yes"
      }
    });
  });

  test("select partner type", () => {
    updateWrapper.vm.onOpenSelectPartnerType();
    expect(updateWrapper.vm.isOpenPartnerType).toBeTruthy();
    updateWrapper.vm.onSelectPartnerType("", "MOCK");
    updateWrapper.vm.onChangePartner({ id: 1, name: "MOCK" });
    expect(updateWrapper.vm.isOpenPartnerType).toBeFalsy();
    expect(getConsolidatorsByCity).toHaveBeenCalled();
  });

  test("it should get custom process reason list return", () => {
    updateWrapper.vm.customProcessReasonList;
    expect(updateWrapper.vm.customProcessReasonList).toEqual([]);
  });

  test("it should get return halcd", () => {
    updateWrapper.vm.isHalCd;
    expect(updateWrapper.vm.isHalCd).toBe(false);
  });

  test("it should fetch reason list", () => {
    updateWrapper.vm.getReasonList();
    expect(getReasonList).toBeCalled();
  });

  test("it should get return reason list", () => {
    updateWrapper.vm.reasonList;
    expect(updateWrapper.vm.reasonList).toEqual([
      {
        name: "Pilih alasan",
        value: ""
      }
    ]);
  });

  test("it should open select reason", () => {
    updateWrapper.vm.onOpenReasonSelect(true);
    expect(updateWrapper.vm.reasonSelect).toBe(true);
  });

  test("it should open select reason", () => {
    updateWrapper.vm.onOpenReasonSelect(true);
    expect(updateWrapper.vm.reasonSelect).toBe(true);
  });

  test("it should on select reason", () => {
    updateWrapper.vm.onSelectReasonType("mock-name", "mock-code");
    expect(updateWrapper.vm.form.reasonCode).toBe("mock-code");
    expect(updateWrapper.vm.reasonSelect).toBe(false);
  });

  test("it should validate halcd return", () => {
    updateWrapper.vm.validateHalCd;
    expect(updateWrapper.vm.validateHalCd).toBe(false);
  });

  test("should fill data", () => {
    expect(updateWrapper.vm.isDisableAddSttNumber).toBeFalsy();
  });

  test("add stt method by type", async () => {
    updateWrapper.vm.dataSttToBeUpdate = [
      new CustomProcessSttDetail({
        sttId: 1,
        sttNo: "77LP",
        sttProductType: "MOCK",
        sttTotalPiece: 1,
        sttDestinationCityId: "MOCK",
        sttDestinationCityName: "MOCK",
        sttOriginCityId: "MOCK",
        sttOriginCityName: "MOCK",
        sttWoodPacking: "MOCK",
        sttCommodityCode: "MOCK",
        sttCommodityName: "MOCK",
        sttGrossWeight: 1,
        sttVolumeWeight: 1,
        sttChargeableWeight: 1,
        sttCodAmount: 1,
        sttLastStatusId: "MOCK",
        posName: "MOCK",
        bookedAt: "MOCK",
        piece: [
          new CustomProcessPieceDetail({
            sttPieceId: 1,
            sttPieceGrossWeight: 1,
            sttPieceVolumeWeight: 1,
            sttPieceNo: 1,
            sttPieceLastStatusId: "MOCK"
          })
        ],
        sttElexysNo: "MOCK"
      })
    ];
    updateWrapper.vm.addSttNumber();
    updateWrapper.vm.addSttNumberToUpdate(scanSttData("STT-DUMMY"));
    if (updateWrapper.vm.isPaid) {
      expect(JSON.stringify(updateWrapper.vm.dataSttToBeUpdate)).toContain(
        "STT-DUMMY"
      );
    } else {
      expect(JSON.stringify(updateWrapper.vm.dataSttToBeUpdate)).toContain([]);
    }
    expect(updateWrapper.vm.calculatedStt).toBeDefined();
    updateWrapper.vm.getDetailStt(updateWrapper.vm.dataSttToBeUpdate);
    await flushPromises();
    expect(getBookingDetail).toBeCalled();
    expect(getDistrictList).toBeCalled();
  });

  test("add stt method by scan", async () => {
    updateWrapper.vm.onValidateSttNumber("99LP#");
    updateWrapper.vm.addSttNumberToUpdate(scanSttData("STT-DUMMY"));
    if (updateWrapper.vm.isPaid) {
      expect(JSON.stringify(updateWrapper.vm.dataSttToBeUpdate)).toContain(
        "STT-DUMMY"
      );
    } else {
      expect(JSON.stringify(updateWrapper.vm.dataSttToBeUpdate)).toContain([]);
    }
    expect(updateWrapper.vm.calculatedStt).toBeDefined();
    updateWrapper.vm.getDetailStt(updateWrapper.vm.dataSttToBeUpdate);
    await flushPromises();
    expect(getBookingDetail).toBeCalled();
    expect(getDistrictList).toBeCalled();
  });

  test("assign form edit address", () => {
    updateWrapper.vm.showEditAddress();
    updateWrapper.vm.assignDataEditAddress(new CustomProcessEditAddressForm());
    expect(updateWrapper).toBeTruthy();
    updateWrapper.vm.closeEditAddress(false);
  });

  test("reset form method", () => {
    updateWrapper.vm.onResetForm();
    expect(updateWrapper).toBeTruthy();
  });

  test("delete stt method", () => {
    updateWrapper.vm.addSttNumberToUpdate(scanSttData("STT-DUMMY"));
    updateWrapper.vm.onShowDelete();
    updateWrapper.vm.onValidateDeleteSttNumber("STT-DUMMY");
    updateWrapper.vm.sttNumberToDelete = "STT-DUMMY";
    updateWrapper.vm.onDeleteSttNumber();
    updateWrapper.vm.sttNumberListTrash.push(
      updateWrapper.vm.sttNumberToDelete
    );
    expect(updateWrapper.vm.sttNumberListTrash).toContain("STT-DUMMY");
    expect(updateWrapper.vm.dataSttToBeUpdate.length).toEqual(0);
    updateWrapper.vm.onCloseDelete();
  });

  test("submit method", async () => {
    updateWrapper.vm.addSttNumberToUpdate(scanSttData("STT-DUMMY"));
    updateWrapper.vm.togglePanel("");
    updateWrapper.vm.createAndPrint(true);
    await updateWrapper.vm.onSave();
    expect(updateWrapper).toBeTruthy();
    // expect(updateWrapper.text()).toContain(
    //   "Pastikan kembali, seluruh detail STT sudah benar dan sesuai."
    // );
    expect(onUpdate).toHaveBeenCalled();
    expect(updateWrapper.vm.sttReturn).toEqual({
      customProcessId: 0,
      totalSttSuccess: 1,
      totalSttFailed: 1,
      sttFailed: [{ sttNo: "88LP", error: "not-validate" }],
      newSttNo: "88LP",
      sttId: 0
    });
    expect(updateWrapper.vm.countFailed).toStrictEqual(1);
    expect(updateWrapper.vm.countSuccess).toStrictEqual(1);
    expect(updateWrapper.vm.isPartial).toBeTruthy();
  });

  test("route navigation guard beforeRouteLeave", () => {
    updateWrapper.vm.handlerClose();
    updateWrapper.vm.onOpenClosePage("");
    updateWrapper.vm.handlerCancelClose();
    updateWrapper.vm.onCloseSuccess();
    expect(updateWrapper).toBeTruthy();
  });

  test("onStatusSelect method", () => {
    updateWrapper.vm.onStatusSelect(true);
    expect(updateWrapper).toBeTruthy();
  });

  test("onSelectStatus method", () => {
    updateWrapper.vm.onSelectStatus("", "");
    expect(updateWrapper).toBeTruthy();
  });

  test("setPartial method", () => {
    updateWrapper.vm.setPartial(true);
    expect(updateWrapper).toBeTruthy();
  });

  test("set close notification", () => {
    updateWrapper.vm.onCloseNotification();
    expect(updateWrapper.vm.isUnpaidNotification).toBeFalsy();
    expect(updateWrapper.vm.notification).toBeFalsy();
  });

  test("download csv failed", () => {
    updateWrapper.vm.onDownloadCsvFailed();
  });

  test("toggle print success", () => {
    updateWrapper.vm.togglePanelPrintSuccess({ active: false });
    updateWrapper.vm.print("thermal");
  });

  test("data error typing", () => {
    updateWrapper.vm.isErrorTyping = true;
    expect(updateWrapper.vm.alertPopup.image).toContain("image-modal-failed");
  });

  test("data error scan validate", () => {
    updateWrapper.vm.isErrorValidationScan = true;
    expect(updateWrapper.vm.alertPopup.image).toContain("image-modal-failed");
  });

  test("data error is failed", () => {
    expect(updateWrapper.vm.isFailed).toBeDefined();
    updateWrapper.vm.setFailed(true);
    expect(setFailed).toHaveBeenCalled();
    expect(updateWrapper.vm.alertPopup.image).toContain("image-modal-failed");
  });

  test("should get detail data with reroute", async () => {
    const mockStt = new CustomProcessSttData({
      isAllowUpdateStatus: true,
      isPaid: true,
      stt: [
        new CustomProcessSttDetail({
          sttNo: "77LP89213412",
          sttReturnLastStatus: "REROUTE",
          sttReturnReceiptName: "mockkk",
          sttReturnReceiptPhone: "893243489",
          isReturnToOriginAddress: true
        })
      ]
    });
    CustomProcessController.getCustomProcessSttDetail = jest
      .fn(
        (params: {
          sttNo: string;
          customProcessStatus: string;
          callback: any;
          partnerId?: number;
        }) => {
          params.callback(mockStt);
          return Promise.resolve(mockStt);
        }
      )
      .mockResolvedValue(mockStt);

    updateWrapper = mountUpdateWrapper();

    updateWrapper.vm.form.sttNumber = mockStt.stt[0].sttNo;
    updateWrapper.vm.form.status = "RTS";
    updateWrapper.vm.form.remarks = "mock";

    updateWrapper.vm.getDetailStt(mockStt.stt[0]);
    await flushPromises();

    expect(updateWrapper.vm.formEditAddress.consigneeName).toBe(
      mockStt.stt[0].sttReturnReceiptName
    );
  });

  test("should get detail data with reroute", () => {
    updateWrapper = mount(UpdateV2);
    updateWrapper.vm.form.status = "CNXCD";
    expect(updateWrapper.vm.IS_CNXCD).toBeTruthy();
  });

  test("role account", () => {
    // customer service
    CustomProcessController.dataProfile.account_type = "customer-service";
    updateWrapper = mount(UpdateV2);
    expect(updateWrapper.vm.roleAccount).toBe("internal");
    expect(updateWrapper.vm.isInternal).toBeTruthy();

    // internal
    CustomProcessController.dataProfile.account_type = "customer-service";
    updateWrapper = mount(UpdateV2);
    expect(updateWrapper.vm.roleAccount).toBe("internal");
    expect(updateWrapper.vm.isInternal).toBeTruthy();

    // partner
    CustomProcessController.dataProfile.account_type = "partner";
    CustomProcessController.dataProfile.account_type_detail.type = "console";
    updateWrapper = mount(UpdateV2);
    expect(updateWrapper.vm.roleAccount).toBe("console");
    expect(updateWrapper.vm.isInternal).toBeFalsy();

    // else
    CustomProcessController.dataProfile.account_type = "vendor";
    updateWrapper = mount(UpdateV2);
    expect(updateWrapper.vm.roleAccount).toBe("vendor");

    // empty
    CustomProcessController.dataProfile.account_type = "";
    updateWrapper = mount(UpdateV2);
    expect(updateWrapper.vm.roleAccount).toBe("");
  });
});
