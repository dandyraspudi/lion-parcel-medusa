/* eslint-disable @typescript-eslint/camelcase */

import * as Rox from "rox-browser";

export const FlagsPermissionReport = {
  report_enable: new Rox.Flag(false),
  report_bonus_komisi: new Rox.Flag(false),
  permission_report_view_stt: new Rox.Flag(false),
  permission_report_view_stt_client: new Rox.Flag(false),
  config_maximum_range_day_stt_report: new Rox.RoxNumber(0),
};

export function initFlagsPermissionReport() {
  // register flags with namespaces for better grouping
  Rox.register("featureReport", FlagsPermissionReport);
}
