import { AccountController } from "@/app/ui/controllers/AccountController";
import { CargoController } from "@/app/ui/controllers/CargoController";
import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";
import { FlagsPermissionCargo } from "@/feature-flags/flags-permission-cargo";

export const cargoRect = (product: string) => {
  const locale = AccountController.accountData.countryCode === "my";
  let rect = 0;
  switch (product) {
    case "ship":
      rect = locale ? 21 : 25;
      break;
    case "truck":
      rect = 25;
      break;
    case "train":
      rect = locale ? 24 : 27;
      break;
    case "plane":
      rect = 29;
      break;
    default:
      break;
  }
  return rect;
};

export const productRect = (product: string) => {
  let rect = 0;
  switch (product) {
    case "REGULAR":
      rect = 18;
      break;
    case "EXPRESS":
      rect = 18;
      break;
    default:
      break;
  }
  return rect;
};

export const cargoTypeData = (type: string) => {
  let styles = {
    label: "",
    icon: ""
  };

  switch (type) {
    case "truck":
      styles = {
        label: "Truk",
        icon: "cargo-truck"
      };
      break;
    case "train":
      styles = {
        label: "Kereta",
        icon: "cargo-train"
      };
      break;
    case "plane":
      styles = {
        label: "Pesawat",
        icon: "cargo-plane"
      };
      break;
    case "ship":
      styles = {
        label: "Kapal",
        icon: "ship"
      };
      break;

    default:
      break;
  }
  return styles;
};

export const layoutTransitPlaneLabel = (transitLength: number) => {
  const topLineHeight: any = {
    0: 78,
    1: 78,
    2: 76,
    3: 73,
    4: 70
  }

  const topTransitHeight: any = {
    0: 82,
    1: 82,
    2: 79,
    3: 76,
    4: 73
  }

  const fontTransitList: any = {
    0: 12,
    1: 12,
    2: 10,
    3: 10,
    4: 8
  }

  const topCargoNumber: any = {
    0: 75,
    1: 75,
    2: 73,
    3: 72,
    4: 68.5
  }

  const fontCargoNumber: any = {
    0: 32,
    1: 32,
    2: 32,
    3: 32,
    4: 20
  }
  
  return {
    topLineHeight: topLineHeight[transitLength],
    fontTransitList: fontTransitList[transitLength],
    topTransitHeight: topTransitHeight[transitLength],
    topCargoNumber: topCargoNumber[transitLength],
    fontCargoNumber: fontCargoNumber[transitLength]
  }
}

const checkIsUseSabre = (cargoType: any, cargoTypeStatus: any) => {
  return (
    FlagsPermissionCargo.feature_flight_v2_enable.isEnabled() &&
    cargoType === "plane" &&
    cargoTypeStatus !== "manual"
  );
};

const checkIsRtcPlaneAuto = (
  cargoType: any,
  cargoTypeStatus: any,
  flowBooking: any
) => {
  return (
    cargoType === "plane" &&
    cargoTypeStatus === "auto" &&
    flowBooking.includes("rtc")
  );
};

const getReturnPath = (conditionRedirect: boolean) => {
  let returnPath = "/cargo";
  if (conditionRedirect) {
    returnPath = "/cargo/booking-canceled";
  }
  return returnPath;
}

const resetCargoData = (
  conditionRedirect: boolean,
  router: any,
  returnPath: string
) => {
  CargoController.resetFormDataFlight();
  CargoController._resetCargoDataAfterFailedBookingCargo();

  if (!CargoController.readyToCargoList.data.length || conditionRedirect) {
    CargoController.setIsFromCutOff(true);
    router.push(returnPath);
  }
}

export const handleFailedBookingNavigation = (params: {
  router: any;
  rcId: any;
  cargoType: any;
  cargoTypeStatus: any;
  flowBooking: any;
}) => {
  const isRebooking = !!params.rcId;
  const isUseSabre = checkIsUseSabre(params.cargoType, params.cargoTypeStatus);

  const isRtcPlaneAuto = checkIsRtcPlaneAuto(
    params.cargoType,
    params.cargoTypeStatus,
    params.flowBooking
  );

  const conditionRedirect = isRebooking || isRtcPlaneAuto || isUseSabre;

  const returnPath = getReturnPath(conditionRedirect);

  resetCargoData(conditionRedirect, params.router, returnPath);
  CargoController.setProgressValue(-1);
};

export const getConfigDimensionDivider = (cargoType = ""): number => {
  const dividerConfig = FlagsPermissionCargo.config_dimension_divider.getValue();

  return dividerConfig?.[cargoType] ?? dividerConfig?.default ?? 6000;
};
