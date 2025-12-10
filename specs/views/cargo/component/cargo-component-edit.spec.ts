import { mount, shallowMount, VueWrapper } from "@vue/test-utils";
import Edit from "@/app/ui/views/cargo/component/edit.vue";
import { CargoController } from "@/app/ui/controllers/CargoController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import {
  CargoData,
  CargoDetailStt,
  CargoEditResponse,
} from "@/domain/entities/Cargo";
import {
  appendBagOrSttNumber,
  setFailed,
  setOpenSuccess,
  setSttFailed,
} from "../../../mocks/controllers/cargo-controller";
import { ResponseBagSttDetail } from "@/domain/entities/ResponsePayload";
import { TrackingController } from "@/app/ui/controllers/TrackingController";

const mockRouter = {
  push: jest.fn(),
};

describe("Test Component Edit Cargo", () => {
  let wrapper: VueWrapper<any>;
  const shallowMountFactory = () =>
    shallowMount(Edit, {
      global: {
        mocks: {
          $router: mockRouter,
        },
      },
    });
  const mountFactory = () =>
    mount(Edit, {
      global: {
        mocks: {
          $router: mockRouter,
        },
      },
    });
  beforeEach(() => {
    wrapper = shallowMountFactory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render component edit cargo successfully", async () => {
    wrapper.vm.sttNumberToDelete = "11LP1677588717006";
    CargoController.cargoDetailData = new CargoData({
      id: 0,
      cargoNumber: "mock",
      cargoType: "mock",
      vehiclePoliceNumber: "mock",
      originCityCode: "mock",
      originCityName: "mock",
      destinationCityCode: "mock",
      destinationCityName: "mock",
      airportOriginCityCode: "mock",
      airportOriginCityName: "mock",
      airportDestinationCityCode: "mock",
      airportDestinationCityName: "mock",
      originDistrictCode: "mock",
      destinationDistrictCode: "mock",
      totalStt: 0,
      totalPieces: 0,
      totalGrossWeight: 0,
      totalVolumeWeight: 0,
      totalEstCargoGrossWeight: 0,
      totalEstCargoVolumeWeight: 0,
      totalActualCargoGrossWeight: 0,
      totalActualCargoVolumeWeight: 0,
      cargoActualPiece: 0,
      partnerName: "mock",
      partnerType: "mock",
      cargoCommodity: "mock",
      cargoCommodityCode: "mock",
      cargoProduct: "mock",
      cargoProductCode: "mock",
      estimationDepartureData: "mock",
      departureDate: "mock",
      arrivalDate: "mock",
      createdAt: "mock",
      nGenCreatedAt: "mock",
      createdBy: "mock",
      updatedAt: "mock",
      updatedBy: "mock",
      detailStt: [
        {
          baggingNumber: "CGK-1677590445668",
          baggingVendorNumber: "mock",
          baggingVendorNo: "mock",
          sttNumber: "mock",
          totalPieces: 1,
          grossWeigth: 1,
          volumeWeight: 1,
          productType: "mock",
          commodity: "mock",
          action: "mock",
          origin: "mock",
          destination: "mock",
          destinationCityCode: "mock",
          destinationCityName: "mock",
          regionId: "mock",
          regionName: "mock",
          commodityGroupCode: "mock",
          commodityGroupName: "mock",
          commodityGroup: "mock",
          sttElexysNumber: "mock",
        },
      ],
      totalPiecesBagStt: 0,
      actualDimension: {
        length: 0,
        width: 0,
        height: 0,
      },
      estDimension: {
        length: 0,
        width: 0,
        height: 0,
      },
      nog: "mock",
      partnerId: 0,
      cargoStatus: "mock",
      flightNumbers: ["mock"],
    });
    expect(wrapper).toBeTruthy();
  });

  test("should return correct getter value", () => {
    const sttResult = [
      {
        baggingNumber: "CGK-1677590445668",
        baggingVendorNumber: "mock",
        baggingVendorNo: "mock",
        sttNumber: "mock",
        totalPieces: 1,
        grossWeigth: 1,
        volumeWeight: 1,
        productType: "mock",
        commodity: "mock",
        action: "mock",
        origin: "mock",
        destination: "mock",
        destinationCityCode: "mock",
        destinationCityName: "mock",
        regionId: "mock",
        regionName: "mock",
        commodityGroupCode: "mock",
        commodityGroupName: "mock",
        commodityGroup: "mock",
        sttElexysNumber: "mock",
      },
    ];

    const sttResultFinal = [
      {
        baggingNumber: "CGK-1677590445668",
        baggingVendorNumber: "mock",
        baggingVendorNo: "mock",
        sttNumber: "mock",
        totalPieces: 1,
        grossWeigth: 1,
        volumeWeight: 1,
        productType: "mock",
        commodity: "mock",
        action: "mock",
        origin: "mock",
        destination: "mock",
        destinationCityCode: "mock",
        destinationCityName: "mock",
        regionId: "mock",
        regionName: "mock",
        commodityGroupCode: "mock",
        commodityGroupName: "mock",
        commodityGroup: "mock",
        sttElexysNumber: "mock",
        sttDetails: sttResult,
      },
    ];

    expect(wrapper.vm.originAirport).toBe("mock - mock");
    expect(wrapper.vm.destinationAirport).toBe("mock - mock");
    expect(JSON.stringify(wrapper.vm.departureDate)).toBe(
      JSON.stringify(new Date(CargoController.cargoDetailData.departureDate))
    );
    expect(JSON.stringify(wrapper.vm.arrivalDate)).toBe(
      JSON.stringify(new Date(CargoController.cargoDetailData.arrivalDate))
    );
    wrapper.vm.onDownloadCsvFailedStt();
    expect(wrapper.vm.isSttEmpty).toBeFalsy();
    expect(wrapper.vm.isFormValid).toBeFalsy();
    wrapper.vm.togglePanel();
    expect(wrapper.vm.detailData).toBe(CargoController.cargoDetailData);
    expect(JSON.stringify(wrapper.vm.cargoType)).toBe(
      JSON.stringify({ label: "", icon: "" })
    );
    expect(JSON.stringify(wrapper.vm.sttResult)).toBe(
      JSON.stringify(sttResult)
    );
    expect(JSON.stringify(wrapper.vm.sttResultTable)).toBe(
      JSON.stringify(sttResult)
    );
    expect(JSON.stringify(wrapper.vm.sttResultFinal)).toBe(
      JSON.stringify(sttResultFinal)
    );
    expect(wrapper.vm.isSttNo).toBeFalsy();
    expect(wrapper.vm.indexSttNumber).toBe(-1);
    expect(JSON.stringify(wrapper.vm.indexBagNumber)).toBe(JSON.stringify([]));
    expect(JSON.stringify(wrapper.vm.detailDistrict)).toBe(
      JSON.stringify(LocationController.districtDetail)
    );
    wrapper.vm.onPrint();
    wrapper.vm.stringDecimalToDecimal();
    expect(wrapper.vm.typeUser).toBe("Subconsolidator");
    expect(wrapper.vm.maxBagOrSttNumber).toBe(15);
    expect(wrapper.vm.isMaxTotalBagOrSttForPlane).toBeFalsy();
    expect(wrapper.vm.totalStt).toBe(1);
    expect(wrapper.vm.totalPieces).toBe(0);
    expect(wrapper.vm.totalGrossWeight).toBe(1);
    expect(wrapper.vm.totalVolumeWeight).toBe(1);
    wrapper.vm.formatDate("mock");
    wrapper.vm.formatTimeNumber("mock");
    wrapper.vm.numberOnly("mock123");
    wrapper.vm.formatFloat("12,33332")
    wrapper.vm.formatValue("12,33332")
    wrapper.vm.handleConfirmationLeave(false);
    wrapper.vm.handleConfirmationSave(false);
    wrapper.vm.onOpenClosePage("/");
    wrapper.vm.handlerClose();
    wrapper.vm.handlerCancelClose();
    wrapper.vm.onCloseSuccess();
    wrapper.vm.createAndPrint(false);
    expect(wrapper.vm.sttFailedUpdate).toBe(CargoController.sttFailed);
    expect(wrapper.vm.isDisableAddSttNumber).toBeTruthy();
    expect(wrapper.vm.countPcs).toBe(1);
    expect(wrapper.vm.isInternal).toBeFalsy();
    wrapper.vm.actionModalDelete(false);
    wrapper.vm.setSuccessModalDelete(false);
    wrapper.vm.goBack();
  });

  test("should set sttNumberToDelete value when call onValidateDeleteSttNumber", async () => {
    await wrapper.vm.onValidateDeleteSttNumber("11LP1677588717006");
    expect(wrapper.vm.sttNumberToDelete).toBe("11LP1677588717006");
  });

  test("should set errorSttNumberDelete, sttNumberSuccessDelete, sttNumberToDelete value when call onDeleteSttNumber", () => {
    wrapper.vm.sttNumberToDelete = "11LP1677588717006";
    wrapper.vm.onDeleteSttNumber();
    // expect(wrapper.vm.errorSttNumberDelete).toBe(
    //   "No. STT/No. Bag tidak ditemukan atau sudah terhapus"
    // );
    expect(wrapper.vm.sttNumberSuccessDelete).toBe("");
    expect(wrapper.vm.sttNumberToDelete).toBe("11LP1677588717006");
  });

  test("should set sttNumber, isErrorValidationScan, errorSttNumber, isErrorTyping value when call onResetForm", () => {
    wrapper.vm.onResetForm();
    expect(wrapper.vm.form.sttNumber).toBe("");
    expect(wrapper.vm.isErrorValidationScan).toBeFalsy();
    expect(wrapper.vm.errorSttNumber).toBe("");
    expect(wrapper.vm.isErrorTyping).toBeFalsy();
  });

  test("should set sttNumber, isScan value when call addScanSttNumber", () => {
    TrackingController.trackStt = jest.fn().mockResolvedValue(true);
    CargoController.appendBagOrSttNumber = jest.fn().mockResolvedValue(true);
    wrapper = mountFactory();
    wrapper.vm.scanNumber = "mock";
    wrapper.vm.form.sttNumber = "mock";
    wrapper.vm.addScanSttNumber("mock");
    expect(wrapper.vm.form.sttNumber).toBe("mock");
    expect(wrapper.vm.isScan).toBeTruthy();
  });

  test("should set sttNumber, isScan value when call addSttNumber", () => {
    wrapper.vm.form.sttNumber = "mock";
    wrapper.vm.addSttNumber();
    expect(wrapper.vm.form.sttNumber).toBe("mock");
    expect(wrapper.vm.isScan).toBeFalsy();
  });

  test("should set isMaxTotalBagOrSttForPlane value when call addStt", () => {
    CargoController.bagSttDetail = {
      bagOrStt: [
        {
          bag_no: "CGK-1677590445668",
        },
      ],
      isAllowUpdateStatus: true,
      errorMessage: "",
    };
    wrapper.vm.addStt("stt");
    expect(wrapper.vm.isMaxTotalBagOrSttForPlane).toBeFalsy();
  });

  test("should set sttResult value when call pushDataStt", () => {
    const detail = {
      bag_no: "CGK-1677590445668",
      bag_vendor_no: "mock",
      stt_no: "mock",
      stt_total_piece: 1,
      gross_weight: 1,
      volume_weight: 1,
      product_type: "mock",
      commodity_name: "mock",
      commodity_group_code: "mock",
      commodity_group_name: "mock",
    };
    const sttResult = [
      {
        baggingNumber: "CGK-1677590445668",
        baggingVendorNumber: "mock",
        baggingVendorNo: "mock",
        sttNumber: "mock",
        totalPieces: 1,
        grossWeigth: 1,
        volumeWeight: 1,
        productType: "mock",
        commodity: "mock",
        action: "mock",
        origin: "mock",
        destination: "mock",
        destinationCityCode: "mock",
        destinationCityName: "mock",
        regionId: "mock",
        regionName: "mock",
        commodityGroupCode: "mock",
        commodityGroupName: "mock",
        commodityGroup: "mock",
        sttElexysNumber: "mock",
      },
      {
        baggingNumber: "CGK-1677590445668",
        baggingVendorNumber: "mock",
        baggingVendorNo: "",
        sttNumber: "mock",
        totalPieces: 1,
        grossWeigth: 1,
        volumeWeight: 1,
        productType: "mock",
        commodity: "mock",
        action: "add",
        origin: "",
        destination: "",
        destinationCityCode: "",
        destinationCityName: "",
        regionId: "",
        regionName: "",
        commodityGroupCode: "mock",
        commodityGroupName: "mock",
        commodityGroup: "",
        shcCode: "",
        shcName: "",
        sttElexysNumber: "",
        bagCustomGrossWeight: 0,
        isFromRebooking: false,
        sttNoRefExternal: ""
      },
    ];

    wrapper.vm.pushDataStt(detail);
    expect(JSON.stringify(wrapper.vm.sttResult)).toBe(
      JSON.stringify(sttResult)
    );
  });

  test("should set isUnpaid, isErrorNotification, isDiffDestination, errorSttNumber, notification when call onCloseNotification", () => {
    wrapper.vm.onCloseNotification();
    expect(wrapper.vm.isUnpaid).toBeFalsy();
    expect(wrapper.vm.isErrorNotification).toBeFalsy();
    expect(wrapper.vm.isDiffDestination).toBeFalsy();
    expect(wrapper.vm.notification).toBeFalsy();
    expect(wrapper.vm.errorSttNumber).toBe("");
  });

  test("should set totalActualCargoVolumeWeight value when call calculationVolumeWeight", () => {
    wrapper.vm.calculationVolumeWeight(0);
    expect(wrapper.vm.detailData.totalActualCargoVolumeWeight).toBe("0");
  });

  test("should return correct convertDecimal value", () => {
    expect(wrapper.vm.convertDecimal(2000000)).toBe(2000000);
  });

  test("should render table", () => {
    CargoController.cargoDetailData = new CargoData({
      detailStt: [
        new CargoDetailStt({
          baggingNumber: "CGK-123",
          sttNumber: "88LP123",
        }),
        new CargoDetailStt({
          baggingNumber: "CGK-123",
        }),
        new CargoDetailStt(),
      ],
    });
    wrapper = mountFactory();
    expect(wrapper.text()).toContain("CGK-123");
  });

  test("should test click custom button", () => {
    wrapper = mountFactory();
    wrapper.vm.customButton.clickFunction(
      new CargoDetailStt({
        baggingNumber: "CGK-123",
      })
    );
    expect(wrapper.vm.wordingDelete).toEqual(
      "Semua STT dari No. Bag yang sama akan terhapus dari daftar pengiriman"
    );
    wrapper.vm.customButton.clickFunction(new CargoDetailStt());
    expect(wrapper.vm.wordingDelete).toEqual(
      "STT yang Anda hapus akan hilang dari daftar pengiriman"
    );
  });

  test("should test popup delete", () => {
    wrapper = mountFactory();
    wrapper.vm.popUpDelete.success.action();
    expect(wrapper.vm.successModalDelete).toBeFalsy();

    wrapper.vm.isShowModalDeleteConfirmation = true;
    wrapper.vm.popUpDelete.cancel.action();
    expect(wrapper.vm.isShowModalDeleteConfirmation).toBeFalsy();
    wrapper.vm.isShowModalDeleteConfirmation = true;
    wrapper.vm.itemToDelete = wrapper.vm.sttResultFinal[0];
    wrapper.vm.popUpDelete.success.action();
    expect(wrapper.vm.isShowModalDeleteConfirmation).toBeFalsy();

    wrapper.vm.popUpDelete.success.action();
    expect(wrapper.vm.successModalDelete).toBeFalsy();
  });

  test("should save", async () => {
    wrapper = mountFactory();
    await wrapper.vm.onSave();

    CargoController.onEditCargo = jest
      .fn()
      .mockResolvedValue(new CargoEditResponse(1, "CGK-1234", 1, 0, [], 1, 0));
    wrapper = mountFactory();
    await wrapper.vm.onSave();
    expect(setOpenSuccess).toHaveBeenCalled();

    CargoController.onEditCargo = jest
      .fn()
      .mockResolvedValue(
        new CargoEditResponse(1, "CGK-1234", 1, 1, ["88LP123"], 1, 0)
      );
    wrapper = mountFactory();
    await wrapper.vm.onSave();
    expect(wrapper.vm.isPartial).toBeTruthy();
    expect(setSttFailed).toHaveBeenCalled();

    CargoController.onEditCargo = jest
      .fn()
      .mockResolvedValue(
        new CargoEditResponse(1, "CGK-1234", 0, 1, ["88LP123"], 1, 0)
      );
    wrapper = mountFactory();
    await wrapper.vm.onSave();
    expect(wrapper.vm.countFailed).toEqual(1);
    expect(setSttFailed).toHaveBeenCalled();
  });

  test("should test alert popup", () => {
    wrapper = mountFactory();
    wrapper.vm.alertPopup.onDownload();
    wrapper.vm.alertPopup.onClick();
    expect(setFailed).toHaveBeenCalled();

    wrapper.vm.setPartial(true);
    wrapper.vm.alertPopup.onDownload();
    wrapper.vm.alertPopup.onClick();
    expect(wrapper.vm.answer).toBeTruthy();

    CargoController.isOpenSuccess = true;
    wrapper = mountFactory();
    wrapper.vm.alertPopup.onClick();
    expect(wrapper.vm.answer).toBeTruthy();
  });

  test("should add stt", () => {
    CargoController.cargoDetailData = new CargoData({
      detailStt: [
        new CargoDetailStt({
          baggingNumber: "CGK-123",
          sttNumber: "88LP123",
        }),
        new CargoDetailStt({
          baggingNumber: "CGK-123",
        }),
        new CargoDetailStt(),
      ],
    });
    CargoController.bagSttDetail = new ResponseBagSttDetail(false, "", [
      {
        is_paid: true,
        stt_no: "88LP123",
        bag_no: "CGK-123",
      },
    ]);
    wrapper = mountFactory();
    wrapper.vm.addStt();
    wrapper.vm.addStt("stt");

    CargoController.bagSttDetail.isAllowUpdateStatus = true;
    CargoController.bagSttDetail.bagOrStt[0].stt_no = "19LP123"
    wrapper = mountFactory();
    wrapper.vm.addStt("stt");
    wrapper.vm.addStt("stt");

    expect(wrapper.vm.sttResult.length).toBeGreaterThan(3)
  });
});

