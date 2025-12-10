<template>
  <div class="pt-8 space-y-6">
    <ShortcutBooking v-if="isShortcutEnable" />
    <DashboardOthers :column="3" />
    <DashboardPPOB v-if="isPPOBVisible" />
    <DashboardReferral :referral-code="referralCode" v-if="isReferralCode" />
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { checkRolePermission } from "@/app/infrastructures/misc/Utils";
import {
  REFERRAL,
  SHIPMENT_STT_BOOKING
} from "@/app/infrastructures/misc/RolePermission";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { defineAsyncComponent } from "@vue/runtime-core";
import { flags } from "@/feature-flags";
import { FlagsPermissionBooking } from "@/feature-flags/flag-booking";
const DashboardOthers = defineAsyncComponent(() =>
  import("@/app/ui/views/dashboard/component/others/index.vue")
);
const DashboardPPOB = defineAsyncComponent(() =>
  import("@/app/ui/views/dashboard/component/ppob/index.vue")
);
const DashboardReferral = defineAsyncComponent(() =>
  import("@/app/ui/views/dashboard/component/referral/index.vue")
);
const ShortcutBooking = defineAsyncComponent(() =>
  import("@/app/ui/views/dashboard/component/shortcut-booking/index.vue")
);

@Options({
  components: {
    DashboardPPOB,
    DashboardOthers,
    DashboardReferral,
    ShortcutBooking
  }
})
export default class MainDashboard extends Vue {
  // account type
  get dataProfile() {
    return AccountController.accountData;
  }
  get accountType() {
    return this.dataProfile.account_type;
  }
  get accountTypeDetail() {
    return this.dataProfile.account_type_detail.type;
  }

  // ppob
  get isPPOBVisible() {
    return flags.feature_ppob_enabled.isEnabled();
  }

  // referral
  get referralCode() {
    return this.dataProfile.account_type_detail.partnerReferralCode;
  }
  get isReferralCode() {
    return checkRolePermission(REFERRAL.ENABLE);
  }

  get isCreateManualAble() {
    return FlagsPermissionBooking.permission_booking_create_manual.isEnabled();
  }
  get isCreateForCorporateAble() {
    return FlagsPermissionBooking.permission_booking_create_for_corporate.isEnabled();
  }
  get isAbleToCreateShipmentId() {
    return FlagsPermissionBooking.permission_booking_create_shipment_id.isEnabled();
  }
  get isAbleToCreateInstantBooking() {
    return FlagsPermissionBooking.permission_instant_booking_create.isEnabled();
  }
  get isShortcutEnable() {
    return (
      this.isCreateManualAble ||
      this.isCreateForCorporateAble ||
      this.isAbleToCreateShipmentId ||
      this.isAbleToCreateInstantBooking
    );
  }
}
</script>
