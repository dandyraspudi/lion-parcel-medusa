/* eslint-disable @typescript-eslint/camelcase */

import * as Rox from "rox-browser";
import { BcsFlag } from "../unleash";

const RoxPermissonBookingV3 = {
  permission_booking_v3_create_manual: new Rox.Flag(false),
  permission_booking_v3_create_client: new Rox.Flag(false),
  permission_booking_v3_create_markeplace: new Rox.Flag(false)
};

const BcsPermissionPermissionBookingV3 = {
  config_upselling_product_list: new BcsFlag.JSONFlag({
    legacy: [
      "onepack",
      "regpack",
      "jagopack",
      "bigpack",
      "bigpackfast",
      "interpack",
      "interpackmaxi",
      "otopack150",
      "otopack250",
      "vippack"
    ],
    retail: [
      "BOSSPACK",
      "REGPACK",
      "JAGOPACK",
      "BIGPACK",
      "BIGPACKFAST",
      "INTERPACK",
      "INTERPACKMAXI",
      "OTOPACK150",
      "OTOPACK250",
      "VIPPACK"
  ],
    client: [
      "BOSSPACK",
      "REGPACK",
      "JAGOPACK",
      "BIGPACK",
      "BIGPACKFAST",
      "INTERPACK",
      "OTOPACK150",
      "OTOPACK250",
      "ONEPACK"
    ],
    shipment: [
      "BOSSPACK",
      "REGPACK",
      "JAGOPACK",
      "BIGPACK",
      "BIGPACKFAST",
      "JUMBOPACK",
      "INTERPACK",
      "OTOPACK150",
      "OTOPACK250",
      "VIPPACK",
      "SAMEDAY",
      "ONEPACK"
    ],
    edit_client: [
      "BOSSPACK",
      "REGPACK",
      "JAGOPACK",
      "BIGPACK",
      "BIGPACKFAST",
      "INTERPACK",
      "INTERPACKMAXI",
      "OTOPACK150",
      "OTOPACK250",
      "ONEPACK"
      ],
    edit_retail: [
      "BOSSPACK",
      "REGPACK",
      "JAGOPACK",
      "BIGPACK",
      "BIGPACKFAST",
      "INTERPACK",
      "INTERPACKMAXI",
      "OTOPACK150",
      "OTOPACK250",
      "VIPPACK"
    ],
    reverseJourney: [
      "BOSSPACK",
      "REGPACK",
      "JAGOPACK",
      "BIGPACK",
      "BIGPACKFAST",
      "INTERPACK",
      "OTOPACK150",
      "OTOPACK250",
      "VIPPACK"
    ]
  })
};

export const FlagsPermissionBookingV3 = {
  ...RoxPermissonBookingV3,
  ...BcsPermissionPermissionBookingV3
};

export function initFlagsPermissionBookingV3() {
  // register flags with namespaces for better grouping
  Rox.register("featureBookingV3", RoxPermissonBookingV3);
  BcsFlag.register("featureBookingV3", BcsPermissionPermissionBookingV3)
}
