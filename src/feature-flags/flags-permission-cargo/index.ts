/* eslint-disable @typescript-eslint/camelcase */

import * as Rox from "rox-browser";
import { BcsFlag, FcsFlag } from "../unleash";

const RoxPermissionCargo = {
  feature_is_gamification: new Rox.Flag(false),
  feature_gamification_message: new Rox.RoxString(""),
  permission_cargo_enable: new Rox.Flag(false),
  permission_cargo_detail_view: new Rox.Flag(false),
  permission_cargo_create: new Rox.Flag(false),
  permission_cargo_detail_edit: new Rox.Flag(false),
  dimension_divider: new Rox.RoxNumber(0),
  config_time_cancel_cargo: new Rox.RoxNumber(2),
  config_interval_auto_refresh_cargo: new Rox.RoxNumber(60),
  config_version_cancel_cargo: new Rox.RoxString("v2"),
  feature_flight_v2_enable: new Rox.Flag(true)
};

const FcsPermissionCargo = {
  validation_adjust_weight_proof_photo_enable: new FcsFlag.Flag(false),
  permission_ngen_search_flight_v3: new FcsFlag.Flag(false)
};

const BcsPermissionCargo = {
  validation_3lc_cargo_minimum_weight: new BcsFlag.NumberFlag(0),
  config_ngen_search_flight_path: new BcsFlag.StringFlag("/api/Booking/FlightSearchV3"),
  config_dimension_divider: new BcsFlag.JSONFlag({
    plane: 5000,
    ship: 4000,
    default: 6000
  })
};

export const FlagsPermissionCargo = {
  ...RoxPermissionCargo,
  ...FcsPermissionCargo,
  ...BcsPermissionCargo
};

export function initFlagsPermissionCargo() {
  // register flags with namespaces for better grouping
  Rox.register("featureCargo", RoxPermissionCargo);
  FcsFlag.register("featureCargo", FcsPermissionCargo);
  BcsFlag.register("featureCargo", BcsPermissionCargo);
}
