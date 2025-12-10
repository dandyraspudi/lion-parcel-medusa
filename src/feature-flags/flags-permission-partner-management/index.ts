/* eslint-disable @typescript-eslint/camelcase */

import * as Rox from "rox-browser";

export const FlagsPermissionPartnerManagement = {
    show_hide_bank_section: new Rox.Flag(false),
  };
  
  export function initFlagsPermissionPartnerManagement() {
    // register flags with namespaces for better grouping
    Rox.register("featurePartnerManagement", FlagsPermissionPartnerManagement);
  }