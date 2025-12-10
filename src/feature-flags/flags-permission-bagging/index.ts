/* eslint-disable @typescript-eslint/camelcase */
import { FcsFlag } from "../unleash";
import { BcsFlag } from "../unleash";

const FcsPermissionBagging = {
  validation_adjust_weight_proof_photo_enable: new FcsFlag.Flag(false)
};

const BcsPermissionBagging = {
  config_dimension_divider: new BcsFlag.NumberFlag(4000)
};

export const FlagsPermissionBagging = {
  ...FcsPermissionBagging,
  ...BcsPermissionBagging
};

export function initFlagsPermissionBagging() {
  // register flags with namespaces for better grouping
  FcsFlag.register("featureBagging", FcsPermissionBagging);
  BcsFlag.register("featureBagging", BcsPermissionBagging);
}
