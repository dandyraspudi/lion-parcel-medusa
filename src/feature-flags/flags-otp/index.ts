/* eslint-disable @typescript-eslint/camelcase */

import * as Rox from "rox-browser";

export const FlagsOtp = {
  otp_enable_change_password: new Rox.Flag(false),
  otp_adjust_manual_saldo: new Rox.Flag(false),
  otp_enable_wd_saldo: new Rox.Flag(false),
  otp_enable_wd_cod: new Rox.Flag(false)
};

export function initFlagsOtp() {
  // register flags with namespaces for better grouping
  Rox.register("otp", FlagsOtp);
}
