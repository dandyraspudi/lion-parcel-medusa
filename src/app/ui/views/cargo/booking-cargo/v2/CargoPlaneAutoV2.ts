import { CargoController } from "@/app/ui/controllers/CargoController";
import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";
import { CargoDetailStt, DimensionPerKoliData } from "@/domain/entities/Cargo";
import { Vue } from "vue-class-component";

export default class CargoPlaneAutoV2 extends Vue {
  get isFeatureFlightV2Enable(): boolean {
    return !!(this.progress === 0 && this.listStt?.length);
  }

  get selectedCargoType(): boolean {
    return !!(this.isFeatureFlightV2Enable && this.isPlaneAuto);
  }

  get selectedCargoTypeV2BookingManual(): boolean {
    return !!(this.selectedCargoType && this.bookingManual);
  }

  get progress(): number {
    return CargoController.progressValue;
  }

  get bookingManual() {
    return ReadyToCargoController.flowBooking === "manual";
  }

  get form() {
    return CargoController.form;
  }

  get isPlaneAuto() {
    return (
      this.form.cargoType === "plane" && this.form.cargoTypeStatus === "auto"
    );
  }

  get listStt(): CargoDetailStt[] {
    return CargoController.sttResultFinal;
  }

  get disabledV2(): boolean {
    return (
      (this.selectedCargoTypeV2BookingManual &&
        (CargoController.isErrorMaxGrossWeight ||
          CargoController.isErrorMaxVolumeWeight ||
          CargoController.isErrorMaxPieces)) ||
      this.disabledFormV2
    );
  }

  get disabledFormV2(): boolean {
    const {
      cargoProduct,
      actualTotalCargoGrossWeight,
      actualTotalCargoVolumeWeight,
      actualTotalSTTPieces
    } = this.form;

    return (
      !cargoProduct ||
      !actualTotalCargoGrossWeight ||
      !actualTotalCargoVolumeWeight ||
      !Number(actualTotalSTTPieces) ||
      this.disabledDimensionV2
    );
  }

  get disabledDimensionV2(): boolean {
    const { actualDimension } = this.form;

    return (
      !actualDimension?.width ||
      !actualDimension?.height ||
      !actualDimension?.length
    );
  }

  selectScheduleV2() {
    if (this.selectedCargoTypeV2BookingManual) {
      CargoController.setShowSelectAirport(true);
      CargoController.setShowSelectAirportToLocalStorage(true);
      return true;
    }
    return false;
  }

  validationBackV2() {
    if (this.selectedCargoTypeV2BookingManual) {
      CargoController.setDimensionPerKoliData(new DimensionPerKoliData());
      CargoController.setIsDimensionSaved(false);
      CargoController.setIsSttUpdated(false);
      CargoController.setCargoType({
        type: "",
        status: ""
      });
      CargoController.setShowSelectAirportToLocalStorage(false);
      CargoController.setShowModalCargoType(false);
      CargoController.setDimensionHeight({
        totalSttPieces: this.form.actualTotalSTTPieces,
        totalVolumeWeights: Number(this.form.actualTotalCargoVolumeWeight)
      })
      return true;
    }

    return false;
  }
}
