import { mount, VueWrapper } from "@vue/test-utils";
import CargoDetailDeliverySection from "@/app/ui/views/cargo/booking-cargo/third-step/cargo-detail-delivery-section.vue";
import { CargoController } from "@/app/ui/controllers/CargoController";
import {
  CargoDetailStt,
  CargoProductData,
  CargoProductEntities,
  DimensionData,
} from "@/domain/entities/Cargo";
import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";
import {
  setOnChangeTotalCargoVolumeWeight,
  setOnChangeTotalActualGrossWeight,
  setUpdateFromBookingCargoNumber,
  setOnChangeVehicleNumber,
  setOnChangeDimension,
  setOnChangeTotalColi,
  setOnChangeNog,
  setShowPopupDimensionPieces
} from "../../../../../mocks/controllers/cargo-controller";

describe("Test cargo detail delivery section", () => {
  CargoController.cargoProductList = new CargoProductEntities([
    new CargoProductData(1, "mock", "mock"),
  ]);
  ReadyToCargoController.flowBooking = "rtc-process";
  CargoController.sourceSttFromLocalStorage = [
      new CargoDetailStt({ baggingNumber: "CGK-123", commodityGroupName: "GENERAL" }),
      new CargoDetailStt({ baggingNumber: "CGK-123", commodityGroupName: "GENERAL"   }),
      new CargoDetailStt({commodityGroupName: "Makanan", commodityGroupCode: "001"}),
    ];
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(CargoDetailDeliverySection);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render cargo detail delivery section", () => {
    expect(wrapper).toBeTruthy();
    CargoController.sourceSttFromLocalStorage.push(new CargoDetailStt({commodityGroupName: "Makanan"}))
  });

  it("should format number", () => {
    expect(wrapper.vm.formatNumberOnly("a123")).toBe("123");
  });
  
  it("should select commodity", () => {
    wrapper.vm.onSelectCommodity({
      name: "GENERAL",
      value: "001"
    })
    expect(wrapper.vm.formBooking.cargoCommodityName).toBe("GENERAL");
    wrapper.vm.onSelectCommodity({
      name: "GENERAL",
      value: "001"
    })
  });
  
  it("should calculate folume weight", () => {
    Object.assign(wrapper.vm.formBooking.actualDimension, {
      length: 10,
      width: 10,
      height: 120,
    })
    wrapper.vm.calculationVolumeWeight()
    expect(wrapper.vm.formBooking.actualTotalCargoVolumeWeight).toBe("1")
    Object.assign(wrapper.vm.formBooking.actualDimension, {
      length: 10,
      width: 10,
      height: 10,
    })
    wrapper.vm.calculationVolumeWeight()
    expect(wrapper.vm.formBooking.actualTotalCargoVolumeWeight).toBe("1")
  });

  it("should convert decimal", () => {
    expect(wrapper.vm.convertDecimal("12.12")).toBe("12.12");
  });

  it("should open, close, and select cargo product", () => {
    wrapper.vm.onOpenSelectCargoProduct();
    expect(wrapper.vm.isOpenSelectCargoProduct).toBeTruthy();
    wrapper.vm.onSelectCargoProduct("Truck", "truck");
    expect(wrapper.vm.formBooking.cargoProduct).toBe("Express");
    expect(wrapper.vm.isOpenSelectCargoProduct).toBeFalsy();
  });

  it("should change cargo number", () => {
    wrapper.vm.onChangeCargoNumber("123");
    expect(setUpdateFromBookingCargoNumber).toBeCalledWith("123");
  });

  it("should change vehicle number", () => {
    wrapper.vm.onChangeVehicleNumber("123");
    expect(setOnChangeVehicleNumber).toBeCalledWith("123");
  });

  it("should change NOG number", () => {
    wrapper.vm.onChangeNog("123");
    expect(setOnChangeNog).toBeCalledWith("123");
  });

  it("should change dimension", () => {
    wrapper.vm.onChangeDimension(
      new DimensionData({
        length: 10,
        width: 10,
        height: 10
      })
    );
    expect(setOnChangeDimension).toBeCalledWith(
      new DimensionData({
        length: 10,
        width: 10,
        height: 10
      })
    );
  });

  it("should total cargo volume weight", () => {
    wrapper.vm.onChangeTotalCargoVolumeWeight(10);
    expect(setOnChangeTotalCargoVolumeWeight).toBeCalledWith(10);
  });

  it("should total cargo gross weight", () => {
    wrapper.vm.onChangeTotalCargoGrossWeight(10);
    expect(setOnChangeTotalActualGrossWeight).toBeCalledWith(10);
  });

  it("should total coli", () => {
    wrapper.vm.onChangeTotalColi(10);
    expect(setOnChangeTotalColi).toBeCalledWith(10);
  });
  it("should show Popup Dimension Pieces", () => {
    CargoController.isHaveBeenSubmitDetailPieces = true;
    wrapper.vm.showPopupDimensionPieces(true);
    expect(setShowPopupDimensionPieces).toBeCalled();
  });
  it("should format formatFloat", () => {
    wrapper.vm.formatValue("12", "grossWeight");
    expect(wrapper.vm.formatFloat("1abc2,123243")).toBe("12,12");
  });
});
