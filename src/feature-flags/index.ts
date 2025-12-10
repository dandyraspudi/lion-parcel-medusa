/* eslint-disable @typescript-eslint/camelcase */
import * as Rox from "rox-browser";
import { AccountController } from "@/app/ui/controllers/AccountController";

import { initFlagsPermissionSaldo } from "@/feature-flags/flags-permission-saldo";
import { initFlagsPermissionTopUpAndCashback } from "./flags-permission-topup-and-cashback";
import { initFlagsDashboardCod } from "@/feature-flags/dashboard/cod";
import { initFlagsDashboardDeliveryCOD } from "./flags-dashboard-delivery-cod";
import { initFlagsPermissionCodBalance } from "@/feature-flags/flags-permission-cod-balance";
import { initFlagsPromoDiscount } from "@/feature-flags/flags-promo-discount";
import { initConfigBucketStorage } from "@/feature-flags/flags-config-bucket-storage";
import { initFlagsPermissionCodReconcile } from "@/feature-flags/cod-reconcile";
import { initFlagsPermissionTopUpManual } from "@/feature-flags/flags-permission-topup-manual";
import { initFlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { initFlagsPermissionBulkUpload } from "@/feature-flags/bulk-upload";
import { initFlagsPermissionTopUpApproval } from "@/feature-flags/flags-permission-topup-approval";
import { initFlagsPermissionTopUpVerification } from "@/feature-flags/flags-permission-topup-verification";
import {
  FlagsPermissionBooking,
  initFlagsPermissionBooking
} from "@/feature-flags/flag-booking";
import { initFlagsPermissionReport } from "@/feature-flags/flag-report";
import { initFlagsFeatureShipmentC1 } from "@/feature-flags/flags-shipment-c1";
import { initFlagsPermissionMiddleware } from "@/feature-flags/flags-middleware";
import { initFlagsPermissionFlagsPermissionConfigFakeDexIndication } from "@/feature-flags/flags-permission-config-fake-dex-indication";
import { initFlagsPermissionFlagsPermissionConfigQuotaTicket } from "./flags-permission-config-quota-ticket";
import { initFlagsPermissionDexAssessment } from "./flags-permission-dex-assessment";
import { initFlagsPermissionOutgoingShipmentClearance } from "./flags-outgoing-shipment-clearance";
import { initFlagsPermissionOutgoingShipmentRelease } from "./flags-out-going-shipment-release";
import { initFlagsPermissionShipmentRates } from "./flags-permission-check-tariff";
import { initFlagsPermissionOnProcessstt } from "./flags-permission-on-process-stt";
import { initFlagsPermissionPaidUnpaid } from "./flags-paid-unpaid";
import {
  FlagsPermissionShortland,
  initFlagsPermissionShortland
} from "./flags-permission-shortland";
import { initFlagsPermissionHandover } from "./flags-permission-handover";
import { initFlagsPermissionDelivery } from "./flags-permission-delivery";
import { initFlagsPermissionPodDex } from "./flags-pod-dex";
import { initFlagsPermissionDashboard } from "./flags-dashboard";
import { initFlagsPermissionSTTTracking } from "@/feature-flags/flags-stt-tracking";
import { initFlagsPermissionCargoTracking } from "@/feature-flags/flags-cargo-tracking";
import { initFlagsPermissionBalanceTransaction } from "./flags-permission-balance-transaction";
import { initFlagsPermissionShopify } from "./flags-shopify";
import { initFlagsPermissionPickup } from "./flag-pickup";
import { initFlagsUtilsCargo } from "./flags-utils-cargo";
import { initFlagPermissionUrgentDeliveryManagement } from "./flag-permission-urgent-management";
import { initFlagsPermissionCbp } from "./flags-cbp";
import { getHubData } from "@/app/infrastructures/misc/Cookies";
import { initFlagsPermissionIncomingProcessSTIDest } from "./flags-incoming-process-sti-dest";
import { initFlagsPermissionCourierManagement } from "./flags-permission-courier-management";
import { initFlagPermissionUrgentDeliveryRequests } from "./flag-permission-urgent-delivery-requests";
import { initFlagsPermissionOutgoingShipmentSTI } from "./flags-out-going-shipment-sti";
import { initFlagsPermissionClient } from "./flags-permission-client";
import { initFlagsPermissionDocInter } from "@/feature-flags/flags-permission-doc-inter";
import { initFlagsPermissionManagementCustomer } from "@/feature-flags/flags-permission-management-customer";
import { initFlagsSnKGamification } from "./flag-SnK-Gamification";
import { initFlagsPermissionPrintReceipt } from "@/feature-flags/flags-permission-print-receipt";
import { initFlagsPermissionOutgoingShipmentSTISC } from "./flags-out-going-shipment-sti-sc";
import { initFlagsPermissionCargo } from "./flags-permission-cargo";
import { initFlagsPermissionKulioner } from "./flags-kulioner";
import { Router } from "vue-router";
import { initFlagsPermissionBulkBookingV2 } from "./flags-bulk-booking-v2";
import { initFlagsPermissionDispatch } from "./flags-dispatch";
import { initFlagsPermissionPusatResolusiV2 } from "./flags-pusat-resolusi-v2";
import { initFlagsPermissionPusatResolusi } from "./flags-pusat-resolusi";
import { initFlagsPermissionBookingV3 } from "./flag-booking-v3";
import { initFlagsPermissionPartnerManagement } from "./flags-permission-partner-management";
import { initFlagsUserManagement } from "./flags-user-management";
import { initFlagsOtp } from "./flags-otp";
import { initFlagsPermissionHubToHub } from "./flags-permission-hub-to-hub";
import { initFlagsSidebar } from "./flags-sidebar";
import { initFlagsPermissionBagging } from "./flags-permission-bagging";
import { initFlagsPermissionCariSTT } from "./flags-permission-cari-stt"
import { initFlagsPermissionSttHanging } from "./flags-permission-stt-hanging";

/* please do not add more flags in here, if you want to add more flags, please create a new folder with new namespace
in the feature-flags folder or add to the flags-misc-medusa folder
*/
export const flags = {
  feature_ppob_enabled: new Rox.Flag(false),
  flag_max_photo_for_weight_adjustment: new Rox.RoxNumber(0),
  feature_rtc_bagging_enabled: new Rox.Flag(false),
  feature_pdc_list_shipment: new Rox.RoxString(""),
  feature_show_hide_hub_list: new Rox.Flag(false),
  feature_api_version_dashboard_delivery_detail_courier_cod: new Rox.RoxString(
    "v2"
  ),
  feature_api_version_dashboard_delivery_summary_courier_cod: new Rox.RoxString(
    "v2"
  ),
  feature_show_product_onepack: new Rox.Flag(false),
  feature_dimension_plane_only: new Rox.Flag(false),
  feature_hide_dimension_koli: new Rox.Flag(false),
  cargo_config_flight_treshold_default_value: new Rox.RoxNumber(0),
  feature_is_booking_cargo_v4: new Rox.Flag(false),
  show_jumbopack_on_booking_page: new Rox.Flag(false),
  flag_default_path_genesis: new Rox.RoxString("/dashboard"),
  flag_console_select_hub: new Rox.Flag(true),
  permission_single_menu_cargo_enable: new Rox.Flag(false),
  flag_minimum_top_up_fee: new Rox.RoxNumber(0),
  cargo_config_flight_treshold_max: new Rox.RoxNumber(1440)
};
export const configurationFetchedHandler = (fetcherResults: any) => {
  // configuration fetcher handler
};

function setCustomStringPropertyOne() {
  Rox.setCustomStringProperty("email", function() {
    return AccountController.accountData.email;
  });
  Rox.setCustomStringProperty("role type", function() {
    return AccountController.accountData.role_type;
  });
  Rox.setCustomStringProperty("account type", function() {
    return AccountController.accountData.account_type;
  });
  Rox.setCustomStringProperty("account type detail", function() {
    return AccountController.accountData.account_type_detail.type;
  });
  Rox.setCustomStringProperty("account code", function() {
    return AccountController.accountData.account_type_detail.code;
  });
  Rox.setCustomBooleanProperty("is account parent", function() {
    if (AccountController.accountData.isPosAccount) {
      return !AccountController.accountData.account_type_detail.posParentId;
    }
    return !AccountController.accountData.account_type_detail.parentId;
  });
}

function setCustomStringPropertyTwo(router: Router) {
  Rox.setCustomStringProperty("account location", function() {
    return AccountController.accountData.account_location?.city_code;
  });
  Rox.setCustomBooleanProperty("is cod delivery", function() {
    return AccountController.accountData.account_type_detail.isCodDelivery;
  });
  Rox.setCustomStringProperty("randomize property", function() {
    return new Date().toLocaleString();
  });
  Rox.setCustomStringProperty("account country", function() {
    return AccountController.accountData.account_type_detail?.countryCode;
  });
  Rox.setCustomStringProperty("hub name", function() {
    return getHubData()?.hubName || "";
  });
  Rox.setCustomStringProperty("hour accessed", function() {
    return new Date().getHours().toString();
  });
  Rox.setCustomStringProperty("current feature accessed", function() {
    return router.currentRoute.value.name?.toString() ?? "";
  });
  Rox.setCustomStringProperty("username", function() {
    return AccountController.accountData.username;
  });
}

export async function initRollout() {
  const options: any = {
    configurationFetchedHandler: configurationFetchedHandler
  };
  const router = (await import("@/app/ui/router")).default;
  if (process.env.VUE_APP_ROLLOUT_PROXY) {
    options.proxy = {
      protocol: "https",
      host: process.env.VUE_APP_ROLLOUT_PROXY
    };
  }

  initFlagsPromoDiscount();
  initFlagsPermissionSaldo();
  initFlagsPermissionTopUpAndCashback();
  initFlagsDashboardCod();
  initFlagsDashboardDeliveryCOD();
  initFlagsPermissionCodBalance();
  initFlagsPermissionBalanceTransaction();
  initConfigBucketStorage();
  initFlagsPermissionCodReconcile();
  initFlagsPermissionTopUpManual();
  initFlagsPermissionTopUpApproval();
  initFlagsMedusa();
  initFlagsPermissionBulkUpload();
  initFlagsPermissionTopUpVerification();
  initFlagsPermissionBooking();
  initFlagsPermissionReport();
  initFlagsFeatureShipmentC1();
  initFlagsPermissionMiddleware();
  initFlagsPermissionFlagsPermissionConfigFakeDexIndication();
  initFlagsPermissionFlagsPermissionConfigQuotaTicket();
  initFlagsPermissionDexAssessment();
  initFlagsPermissionOutgoingShipmentClearance();
  initFlagsPermissionOutgoingShipmentRelease();
  initFlagsPermissionShipmentRates();
  initFlagsPermissionOnProcessstt();
  initFlagsPermissionPaidUnpaid();
  initFlagsPermissionShortland();
  initFlagsPermissionHandover();
  initFlagsPermissionDelivery();
  initFlagsPermissionPodDex();
  initFlagsPermissionDashboard();
  initFlagsPermissionSTTTracking();
  initFlagsPermissionIncomingProcessSTIDest();
  initFlagsPermissionCargoTracking();
  initFlagsPermissionShopify();
  initFlagsPermissionPickup();
  initFlagsUtilsCargo();
  initFlagPermissionUrgentDeliveryManagement();
  initFlagsPermissionCbp();
  initFlagsPermissionCourierManagement();
  initFlagPermissionUrgentDeliveryRequests();
  initFlagsPermissionOutgoingShipmentSTI();
  initFlagsPermissionDocInter();
  initFlagsPermissionClient();
  initFlagsPermissionManagementCustomer();
  initFlagsSnKGamification();
  initFlagsPermissionPrintReceipt();
  initFlagsPermissionOutgoingShipmentSTISC();
  initFlagsPermissionCargo();
  initFlagsPermissionKulioner();
  initFlagsPermissionBulkBookingV2();
  initFlagsPermissionDispatch();
  initFlagsPermissionPusatResolusiV2();
  initFlagsPermissionPusatResolusi();
  initFlagsPermissionBookingV3();
  initFlagsPermissionPartnerManagement();
  initFlagsUserManagement();
  initFlagsOtp();
  initFlagsPermissionHubToHub();
  initFlagsSidebar();
  initFlagsPermissionBagging();
  initFlagsPermissionCariSTT();
  initFlagsPermissionSttHanging();
  Rox.register("", flags);
  await Rox.setup(process.env.VUE_APP_ROLLOUT_KEY || "", options);
  setCustomStringPropertyOne();
  setCustomStringPropertyTwo(router);
}
