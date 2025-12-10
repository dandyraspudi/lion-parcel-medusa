/* eslint-disable @typescript-eslint/camelcase */

import * as Rox from "rox-browser";

export const FlagsPermissionBulkBookingV2 = {
  feature_bulk_booking_v2: new Rox.Flag(true),
  config_bulk_booking_v2_max_stt: new Rox.RoxNumber(500),
  config_bulk_booking_v2_max_file_MB: new Rox.RoxNumber(5)
};

export function initFlagsPermissionBulkBookingV2() {
  // register flags with namespaces for better grouping
  Rox.register("featureBulkBooking", FlagsPermissionBulkBookingV2);
}
