import { BookingController } from "@/app/ui/controllers/BookingController";
import { PickupManifestController } from "@/app/ui/controllers/PickupManifestController";
import CreateFormPickupManifest from "@/app/ui/views/out-going-shipment/pickup-manifest/component/create-form/index.vue";
import { Pagination } from "@/domain/entities/Pagination";
import {
  DetailSTT,
  PrintDataList,
  SttListChecklistData,
  SttListChecklistEntities,
  STTToBePickup,
} from "@/domain/entities/PickupManifest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { config, mount, VueWrapper } from "@vue/test-utils";
import {
  getDrivers,
  setSttListBkd,
  setErrorCause,
  getDetailStt,
  getSttListChecklist,
  setSttFailedUpdate,
} from "../../../mocks/controllers/pickup-manifest-controller";

const createNewVehicle = jest.fn();
const getVehicles = jest.fn();
jest.useFakeTimers();

jest.mock(
  "@/app/ui/views/out-going-shipment/pickup-manifest/modules/manifest-pdf-v2",
  () => jest.fn()
);

jest.mock("@/app/ui/controllers/VehicleController", () => ({
  VehicleController: {
    createNewVehicle: () => createNewVehicle(),
    getVehicles: () => getVehicles(),
    vehicles: {
      data: [
        {
          vehicleId: 1,
          vehicleLicensePlate: "mock",
          vehiclePosId: 1,
        },
      ],
    },
  },
}));

describe("Test Form Pickup Manifest", () => {
  const mockRouter = {
    push: jest.fn(),
  };
  let wrapper: VueWrapper<any>;
  const elem = document.createElement("div");
  if (document.body) {
    document.body.appendChild(elem);
  }
  beforeEach(() => {
    wrapper = mount(CreateFormPickupManifest, {
      global: {
        mocks: {
          ...config.global.mocks,
          $route: { meta: { title: "Buat" } },
          $router: mockRouter,
        },
      },
      attachTo: elem,
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should create drivers", () => {
    wrapper.vm.onCreatedDriver();

    expect(getDrivers).toBeCalled();
  });

  it("should create license plate", () => {
    wrapper.vm.onCreatedLicensePlate("");

    expect(createNewVehicle).toBeCalled();
  });

  it("should search columm has inputed", () => {
    const value = "11LP001";
    wrapper.vm.onSearch(value);

    expect(wrapper.vm.searchValue).toEqual(value);
  });

  it("should clear value after clear search column", () => {
    wrapper.vm.clearSearch();

    expect(wrapper.vm.searchValue).toBe("");
  });

  it("should choose scan or list bkd", () => {
    wrapper.vm.onChangeRadio("");

    expect(setSttListBkd).toBeCalled();
    expect(wrapper.vm.searchValue).toBe("");
    expect(wrapper.vm.selectedProduct).toEqual([]);
    expect(wrapper.vm.sortSelected).toStrictEqual({ name: "", value: "" });
    expect(setErrorCause).toBeCalled();
    wrapper.vm.onChangeRadio("scan");
  });

  it("should reset form if any fail scan stt", () => {
    wrapper.vm.onResetForm();

    expect(wrapper.vm.form.sttNumber).toBe("");
    expect(wrapper.vm.isErrorTyping).toBeFalsy();
    expect(wrapper.vm.isErrorValidationScan).toBeFalsy();
    expect(wrapper.vm.isValidateScan).toBeFalsy();
  });

  it("should go back page", () => {
    wrapper.vm.goBack();

    expect(mockRouter.push).toHaveBeenCalledWith("/pickup-manifest");
  });

  it("should show confirmation leave", () => {
    wrapper.vm.handleConfirmationLeave(true);

    expect(wrapper.vm.openConfirmationLeave).toBe(true);
  });

  it("should leave when agree for leave", () => {
    wrapper.vm.handlerClose();

    expect(wrapper.vm.answer).toBe(true);
    expect(mockRouter.push).toHaveBeenCalledWith("/pickup-manifest");
  });

  it("should keep when dis-agree for leave", () => {
    wrapper.vm.handlerCancelClose();

    expect(wrapper.vm.answer).toBe(false);
  });

  it("Should test before route leave", () => {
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

    wrapper.vm.form.driverName = "mock";
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
  });

  it("should show and close delete stt number", () => {
    wrapper.vm.onShowDelete();
    expect(wrapper.vm.showDeleteSttNumber).toBeTruthy();

    wrapper.vm.onCloseDelete();
    expect(wrapper.vm.showDeleteSttNumber).toBeFalsy();
  });

  it("should scan stt number to delete", async () => {
    wrapper.vm.onShowDelete();
    await wrapper.vm.$nextTick();
    wrapper.vm.onScanSttNumberToDelete("88LP888");
    expect(wrapper.vm.errorSttNumberDelete).toBe(
      "No. STT tidak ditemukan/sudah terhapus"
    );

    wrapper.vm.dataSttToBePickup.push({
      sttNumber: "88LP888",
      sttNumberElexys: "88LP888",
      sttPieces: [{ pieces: 2 }, { pieces: 1 }],
    });
    wrapper.vm.sortingSttNumber(0);
    wrapper.vm.onScanSttNumberToDelete("88LP888");
    expect(wrapper.vm.sttNumberSuccessDelete).toBe("88LP888");
  });

  it("should add stt number", async () => {
    await wrapper.vm.addSttNumber();
    wrapper.vm.form.driverName = "mock";
    wrapper.vm.form.licensePlate = "mock";
    wrapper.vm.form.pickupDate = "mock";
    wrapper.vm.form.sttNumber = "mock";

    await wrapper.vm.addSttNumber();
    expect(getDetailStt).toHaveBeenCalled();
  });

  it("should get list bkd", () => {
    wrapper.vm.onGetListBkd();

    wrapper.vm.form.driverName = "mock";
    wrapper.vm.form.licensePlate = "mock";
    wrapper.vm.form.pickupDate = "mock";
    wrapper.vm.onGetListBkd();
    expect(getSttListChecklist).toHaveBeenCalled();
  });

  it("should validate stt number", async () => {
    await wrapper.vm.onValidateSttNumber("88LP888");
    wrapper.vm.form.driverName = "mock";
    wrapper.vm.form.licensePlate = "mock";
    wrapper.vm.form.pickupDate = "mock";
    wrapper.vm.form.sttNumber = "mock";

    await wrapper.vm.onValidateSttNumber("88LP888");
    expect(getDetailStt).toHaveBeenCalled();
  });

  it("should set isPaid onChangeInputStt", () => {
    wrapper.vm.onChangeInputStt();
    expect(wrapper.vm.isPaid).toBeTruthy();
  });

  it("should go back on close success", () => {
    wrapper.vm.onCloseSuccess();
    expect(mockRouter.push).toHaveBeenCalledWith("/pickup-manifest");
  });

  it("should handle confirmation save", () => {
    wrapper.vm.handleConfirmationSave(true);
    expect(wrapper.vm.openConfirmationSave).toBeTruthy();
  });

  it("should close modal error pickup", () => {
    wrapper.vm.closeModalErrorPickup();
    expect(wrapper.vm.openConfirmationSave).toBeFalsy();
  });

  it("should convert decimal", () => {
    expect(wrapper.vm.isValueDecimal(wrapper.vm.convertTotalKg(0.123))).toBe(
      "0,1"
    );
  });

  it("should render columns", () => {
    wrapper.vm.columns.forEach((col: any) => {
      col.render(new STTToBePickup("", [], "", "1", 1, 1, "", "", ""));
    });

    wrapper.vm.inputSttRadioValue = "list";
    wrapper.vm.columns.forEach((col: any) => {
      col.render(new STTToBePickup("", [], "", "1", 1, 1, "", "", ""));
    });
    expect(wrapper.vm.columns).toBeTruthy();
  });

  it("should trigger click and download alert popup", () => {
    PickupManifestController.sttFailedUpdate = ["88LP888"];
    wrapper.vm.alertPopup.onClick();
    wrapper.vm.alertPopup.onDownload();
    wrapper.vm.openSuccess = true;
    wrapper.vm.alertPopup.onClick();
    wrapper.vm.openSuccess = false;
    wrapper.vm.isPartial = true;
    wrapper.vm.alertPopup.onDownload();
    wrapper.vm.alertPopup.onClick();
    expect(mockRouter.push).toHaveBeenCalledWith("/pickup-manifest");

    wrapper.vm.isPartial = false;
    wrapper.vm.isErrorTyping = true;
    wrapper.vm.alertPopup.onClick();
    wrapper.vm.isErrorTyping = false;
    wrapper.vm.isErrorValidationScan = true;
    wrapper.vm.alertPopup.onClick();
    expect(wrapper.vm.form.sttNumber).toBe("");
  });

  it("should return manifest id", () => {
    PickupManifestController.pickupManifestId = 1;
    expect(wrapper.vm.pickupManifestId).toBe(1);
  });

  it("should return print data list", () => {
    PickupManifestController.printDataList = new PrintDataList(
      0,
      0,
      "",
      "",
      "",
      "",
      "",
      "",
      0,
      "",
      0,
      0,
      0,
      0,
      0,
      "",
      "",
      "",
      "",
      "",
      0,
      "",
      "",
      [],
      ""
    );
    expect(JSON.stringify(wrapper.vm.printDataList)).toBe(
      JSON.stringify(PickupManifestController.printDataList)
    );
  });

  it("should return filtered list bkd", () => {
    PickupManifestController.sttListBkd = new SttListChecklistEntities(
      new Pagination(0, 0),
      [new SttListChecklistData("", "", "", 1, 1, 1, 1, "")]
    );
    expect(wrapper.vm.filteredListBkd.length).toBe(1);
  });

  it("should return error list bkd", () => {
    PickupManifestController.errorCause = "internet";
    expect(wrapper.vm.errorCauseListBkd).toBe("internet");
  });

  it("should return error cause pickup", () => {
    PickupManifestController.isErrorCauseUpdate = "internet";
    expect(wrapper.vm.errorCausePickup).toBe("internet");
  });

  it("should return product options", () => {
    BookingController.productsDelivery.data.push({
      id: 1,
      name: "mock",
      status: "mock",
    });
    expect(wrapper.vm.productOptions[0].id).toBe(1);
  });

  it("should add stt to pickup", () => {
    wrapper.vm.dataSttToBePickup.push({
      sttNumber: "88LP888",
      sttNumberElexys: "88LP888",
      sttPieces: [{ pieces: 2 }, { pieces: 1 }],
    });
    wrapper.vm.addSttPieceToPickup(
      new DetailSTT("", true, "", [], "", 1, 1, 1, "", "", "")
    );
    jest.runAllTimers();
    expect(wrapper.vm.dataSttToBePickup.length).toBe(2);
    wrapper.vm.addSttPieceToPickup(
      new DetailSTT("88LP888", true, "", [], "", 1, 1, 1, "", "", "")
    );
    wrapper.vm.addSttPieceToPickup(
      new DetailSTT("88LP888", false, "", [], "", 1, 1, 1, "", "", "")
    );
    expect(wrapper.vm.isErrorTyping).toBeTruthy();
    wrapper.vm.isValidateScan = true;
    wrapper.vm.addSttPieceToPickup(
      new DetailSTT("88LP888", true, "", [], "", 1, 1, 1, "", "", "")
    );
    expect(wrapper.vm.errorSttNumber).toBe("No. STT sudah di input");
    wrapper.vm.addSttPieceToPickup(
      new DetailSTT("88LP888", false, "", [], "", 1, 1, 1, "", "", "")
    );
    expect(wrapper.vm.isErrorValidationScan).toBeTruthy();
  });

  it("should failed onSave", async () => {
    PickupManifestController.updatePickup = jest.fn().mockResolvedValue(
      new ResponsePayload({
        data: {
          delivery_manifest_id: 1,
          total_stt_success: 0,
          total_stt_failed: 1,
          stt_failed: [],
        },
      })
    );
    wrapper.vm.isValidateScan = true;
    wrapper.vm.inputSttRadioValue = "list";
    wrapper.vm.dataSttToBePickup.push({
      sttNumber: "88LP888",
      sttNumberElexys: "88LP888",
      sttPieces: [{ pieces: 2 }, { pieces: 1 }],
    });
    await wrapper.vm.onSave();
    expect(setSttFailedUpdate).toHaveBeenCalled();
    expect(wrapper.vm.isFailed).toBeTruthy();
  });

  it("should partially failed onSave", async () => {
    PickupManifestController.updatePickup = jest.fn().mockResolvedValue(
      new ResponsePayload({
        data: {
          delivery_manifest_id: 1,
          total_stt_success: 1,
          total_stt_failed: 1,
          stt_failed: [],
        },
      })
    );
    await wrapper.vm.onSave();
    expect(setSttFailedUpdate).toHaveBeenCalled();
    expect(wrapper.vm.isPartial).toBeTruthy();
  });

  it("should success onSave", async () => {
    PickupManifestController.updatePickup = jest.fn().mockResolvedValue(
      new ResponsePayload({
        data: {
          delivery_manifest_id: 1,
          total_stt_success: 1,
          total_stt_failed: 0,
          stt_failed: [],
        },
      })
    );
    PickupManifestController.printDataList.pickupManifestCode = "mock";
    wrapper.vm.withPrint = true;
    await wrapper.vm.onSave();
    expect(wrapper.vm.openSuccess).toBeTruthy();
  });
});
