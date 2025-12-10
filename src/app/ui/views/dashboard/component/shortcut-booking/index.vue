<template>
  <div>
    <p class="text-16px text-gray-lp-300 font-semibold font-montserrat">
      Menu Utama
    </p>
  </div>
  <div class="py-2 flex flex-row">
    <div class="w-full flex flex-row mt-4">
      <div class="w-3/20" v-if="isCreateManualAble">
        <div
          :class="
            `py-2 ${
              !validationAccount
                ? 'cursor-not-allowed text-black-lp-100'
                : 'cursor-pointer text-red-lp-300'
            } flex flex-col cursor-pointer items-center justify-center`
          "
          @click="goToCreate"
        >
          <Icons name="shortcut-booking-manual" />
          <span class="pt-2">
            {{ accountType === "client" ? "Booking Klien" : "Booking Retail" }}
          </span>
        </div>
      </div>
      <div class="w-3/20" v-if="isCreateManualAbleV3">
        <div
          :class="
            `py-2 ${
              !validationAccount
                ? 'cursor-not-allowed text-black-lp-100'
                : 'cursor-pointer text-red-lp-300'
            } flex flex-col cursor-pointer items-center justify-center`
          "
          @click="goToCreateV3"
        >
          <Icons name="shortcut-booking-manual" />
          <div class="flex flex-col items-center justify-center">
            <span class="pt-2">
              Booking Retail
            </span>
            <Pill
              text="New"
            />
          </div>
        </div>
      </div>
      <div class="w-3/20" v-if="isCreateForCorporateAble">
        <div
          :class="
            `py-2 px-2 ${
              !validationAccount
                ? 'cursor-not-allowed text-black-lp-100'
                : 'cursor-pointer text-red-lp-300'
            } flex flex-col cursor-pointer items-center justify-center`
          "
          @click="goToCreateClientBook"
        >
          <Icons name="shortcut-booking-client" />
          <span class="pt-2">
            Booking Klien
          </span>
        </div>
      </div>
      <div class="w-3/20" v-if="isCreateClientAbleV3">
        <div
          :class="
            `py-2 ${
              !validationAccount
                ? 'cursor-not-allowed text-black-lp-100'
                : 'cursor-pointer text-red-lp-300'
            } flex flex-col cursor-pointer items-center justify-center`
          "
          @click="goToCreateClientV3"
        >
          <Icons name="shortcut-booking-client" />
          <div class="flex flex-col items-center justify-center">
            <span class="pt-2">
              Booking Klien
            </span>
            <Pill text="New" />
          </div>
        </div>
      </div>
      <div class="w-3/20" v-if="isAbleToCreateShipmentId">
        <div
          :class="
            `py-2 px-2 ${
              !validationAccount
                ? 'cursor-not-allowed text-black-lp-100'
                : 'cursor-pointer text-red-lp-300'
            } flex flex-col cursor-pointer items-center justify-center`
          "
          @click="goToCreateShipmentBook"
        >
          <Icons name="shortcut-booking-shipment" />
          <span class="pt-2 text-center">
            Booking Aplikasi & Marketplace
          </span>
        </div>
      </div>

      <div class="w-3/20" v-if="isAbleToCreateShipmentV3">
        <div
          :class="
            `py-2 px-2 ${
              !validationAccount
                ? 'cursor-not-allowed text-black-lp-100'
                : 'cursor-pointer text-red-lp-300'
            } flex flex-col cursor-pointer items-center justify-center`
          "
          @click="goToCreateShipmentBookV3"
        >
          <Icons name="shortcut-booking-shipment" />
          <span class="pt-2 text-center">
            Booking Aplikasi & Marketplace
          </span>
          <Pill text="New" />
        </div>
      </div>

      <div class="w-3/20" v-if="isAbleToCreateInstantBooking">
        <div
          :class="
            `py-2 px-2 ${
              !validationAccount
                ? 'cursor-not-allowed  text-black-lp-100'
                : 'cursor-pointer  text-red-lp-300'
            } flex flex-col cursor-pointer items-center justify-center`
          "
          @click="() => (tncModal = true)"
        >
          <Icons name="shortcut-booking-instant" />
          <span class="pt-2">
            Booking Instant
          </span>
        </div>
      </div>
      <div class="w-1/12" v-if="isPPOBVisible">
        <div
          :class="
            `py-2 ${
              !validationAccount
                ? 'cursor-not-allowed  text-black-lp-100'
                : 'cursor-pointer  text-red-lp-300'
            }
             flex flex-col items-center justify-center`
          "
          @click="togglePPOBDialog(true)"
        >
          <Icons name="shortcut-booking-ppob" />
          <span class="pt-2">
            PPOB
          </span>
        </div>
      </div>
    </div>
  </div>
  <ModalErrorBalance v-model="balanceUnderLimit" />
  <PPOBPopupModal v-if="ppobDialogModelValue" v-model="ppobDialogModelValue" />
  <ModalInstantBoookingConfirmation
    :isOpen="tncModal"
    :onClose="onCloseTncModal"
    @action="goToInstantBooking"
  />
</template>

<script lang="ts">
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { Options, Vue } from "vue-class-component";
import ModalErrorBalance from "@/app/ui/views/shipment/booking/component/modal-error-balance.vue";
import PPOBPopupModal from "@/app/ui/components/ppob-popup-modal/index.vue";
import { flags } from "@/feature-flags";
import { FlagsPermissionBooking } from "@/feature-flags/flag-booking";
import { FlagsPermissionBookingV3 } from "@/feature-flags/flag-booking-v3";
import ModalInstantBoookingConfirmation from "../../../shipment/booking/component/modal-instant-booking-confirmation.vue";
import { InstantBookingController } from "@/app/ui/controllers/InstantBookingController";
import Pill from "@/app/ui/components/pill/index.vue";

@Options({
  components: {
    ModalErrorBalance,
    PPOBPopupModal,
    ModalInstantBoookingConfirmation,
    Pill
  }
})
export default class ShortcutBooking extends Vue {
  tncModal = false;

  async mounted() {
    await AccountController.getValidationAccount();
  }
  async goToCreate() {
    if (this.isBalanceUnderLimitForPos) {
      this.balanceUnderLimit = true;
      return;
    }
    await AccountController.getValidationAccount();
    if (this.validationAccount) {
      await this.$router.push("/booking/create");
      dataLayer("booking_manual_shortcut_button", {}, [
        "timestamp",
        "userType",
        "userId"
      ]);
    }
  }

  goToCreateV3() {
    this.$router.push("/booking-v2/create-v3");
    dataLayer("booking_manual_shortcut_button", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
  }

  goToCreateClientV3() {
    this.$router.push("/booking-v2/create-client-v3");
    dataLayer("booking_manual_shortcut_button", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
  }

  async goToCreateClientBook() {
    await AccountController.getValidationAccount();
    if (this.validationAccount) {
      await this.$router.push("/booking/create-client");
      dataLayer("booking_client_shortcut_button", {}, [
        "timestamp",
        "userType",
        "userId"
      ]);
    }
  }

  async goToCreateShipmentBook() {
    await AccountController.getValidationAccount();
    if (this.validationAccount) {
      await this.$router.push(`/booking/create/by-shipment-id`);
      dataLayer("booking_shipment_shortcut_button", {}, [
        "timestamp",
        "userType",
        "userId"
      ]);
    }
  }

  async goToCreateShipmentBookV3() {
    await AccountController.getValidationAccount();
    if (this.validationAccount) {
      await this.$router.push(`/booking-v2/create/by-shipment-id`);
      dataLayer("booking_shipment_shortcut_button", {}, [
        "timestamp",
        "userType",
        "userId"
      ]);
    }
  }

  async goToInstantBooking() {
    this.tncModal = false;
    InstantBookingController.setIsInstantBookingTncConfirmed(true);
    await AccountController.getValidationAccount();
    if (this.validationAccount) {
      await this.$router.push(
        "/booking/create/instant-booking-shipment"
      );
      dataLayer("booking_instant_shortcut_button", {}, [
        "timestamp",
        "userType",
        "userId"
      ]);
    }
  }

  get isCreateManualAble() {
    return FlagsPermissionBooking.permission_booking_create_manual.isEnabled();
  }
  
  get isCreateManualAbleV3() {
    return FlagsPermissionBookingV3.permission_booking_v3_create_manual.isEnabled();
  }

  get isCreateClientAbleV3() {
    return FlagsPermissionBookingV3.permission_booking_v3_create_client.isEnabled() &&
      !this.dataProfile.isPosChildAccount;
  }

  get isCreateForCorporateAble() {
    return (
      FlagsPermissionBooking.permission_booking_create_for_corporate.isEnabled() &&
      !this.dataProfile.isPosChildAccount
    );
  }

  get isAbleToCreateShipmentId() {
    return FlagsPermissionBooking.permission_booking_create_shipment_id.isEnabled();
  }

  get isAbleToCreateShipmentV3() {
    return FlagsPermissionBookingV3.permission_booking_v3_create_markeplace.isEnabled();
  }

  get isAbleToCreateInstantBooking() {
    return FlagsPermissionBooking.permission_instant_booking_create.isEnabled();
  }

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

  //ppob
  ppobDialogModelValue = false;
  async togglePPOBDialog(bool: boolean) {
    await AccountController.getValidationAccount();
    if (this.validationAccount) {
      this.ppobDialogModelValue = bool;
    }
  }

  get validationAccount() {
    return AccountController.validationAccount;
  }

  balanceUnderLimit = false;
  get isBalanceUnderLimitForPos() {
    return (
      BalanceController.balanceData.walletBalance <
        this.dataProfile.limit_rule_min_balance &&
      this.dataProfile.account_type === "partner"
    );
  }

  onCloseTncModal() {
    this.tncModal = false;
  }
}
</script>
