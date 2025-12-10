<template>
  <div :class="`tab-height px-8 py-4 overflow-auto ${isAnyCashbackConfigActive ? 'pb-68' : 'pb-32'} text-black-lp-300`">
    <BannerCashback />
    <p class="text-12px xxl:text-14px font-montserrat font-semibold">
      Pilih Transfer Bank
    </p>
    <CustomDropdown
      class="w-1/2 mt-2"
      :options="banks"
      @select="onSelectMethodBank"
      :selectedItem="selectedBankManual"
      :customChevronStyle="`w-6`"
      isCustomWidth
    />

    <template v-if="detailSelectedBankManual">
      <div class="mt-16">
        <img
          :src="detailSelectedBankManual.internalBankAccountLogo"
          width="110.6"
          alt="bank_logo"
        />
        <p class="mt-8 text-12px xxl:text-14px font-normal">Nomor Rekening</p>
        <div class="flex flex-row justify-between">
          <p class="text-20px font-semibold">
            {{ detailSelectedBankManual.internalBankAccountAccountNumber }}
          </p>
          <p
            class="text-12px xxl:text-14px text-red-lp-500 font-medium cursor-pointer hover:underline"
            @click="
              copyManual(
                detailSelectedBankManual.internalBankAccountAccountNumber
              )
            "
          >
            Salin
          </p>
        </div>
        <p class="text-16px font-semibold">
          a/n
          {{ detailSelectedBankManual.internalBankAccountAccountName }}
        </p>
      </div>
      <p class="text-16px font-montserrat font-semibold mt-5">
        Cara Top Up
      </p>
      <div class="mt-5 ml-6 text-12px xxl:text-14px">
        <div
          v-sanitize-html="
            detailSelectedBankManual.internalBankAccountIntruction
          "
        />
      </div>
    </template>
    <div
      class="topup-manual-shadow absolute w-full -ml-8 bg-gray-lp-700 flex flex-row justify-between bottom-0 px-8 py-6"
    >
      <div
        class="flex gap-x-2 items-center cursor-pointer"
        @click="() => showTransactionHistory()"
        v-show="isViewTransactionHistory"
      >
        <p class="text-red-lp-100 underline text-13px font-medium">
          Lihat Riwayat Transaksi
        </p>
        <img
          :src="require('@/app/ui/assets/svg/chevron-next.svg')"
          class="w-6 max-w-none"
          alt="next"
        />
      </div>
      <lp-button
        textColor="white"
        title="Upload Bukti Transfer"
        class="cursor-pointer"
        @click="() => onUpload()"
      />
    </div>
  </div>
</template>
<script lang="ts">
import { Vue, Options } from "vue-class-component";
import copy from "copy-text-to-clipboard";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { FlagsPermissionTopUpManual } from "@/feature-flags/flags-permission-topup-manual";
import { AccountController } from "@/app/ui/controllers/AccountController";
import BannerCashback from "./program-cashback-banner.vue";

@Options({
  computed: {
    isViewTransactionHistory() {
      return FlagsPermissionTopUpManual.permission_topup_manual_history_view_list.isEnabled();
    }
  },
  components: {
    BannerCashback
  }
})
export default class ModalTabTopupManual extends Vue {
  created() {
    BalanceController.getListBankManual();
  }

  // filter status
  statusSelect = false;
  get banks() {
    if (BalanceController.listBankManual?.data.length === 0) {
      return [
        {
          name: "Pilih Bank",
          value: 0
        }
      ];
    }
    return BalanceController.listBankManual?.data.map(e => {
      return {
        name: e.internalBankAccountName,
        value: e.internalBankAccountId
      };
    });
  }
  get detailSelectedBankManual() {
    return BalanceController.detailBankManual;
  }
  onOpenStatusSelect() {
    this.statusSelect = true;
  }
  onCloseStatusSelect() {
    this.statusSelect = false;
  }
  get selectedBankManual() {
    return BalanceController.selectedBankManual;
  }
  onSelectMethodBank(value: { name: string; value: number }) {
    BalanceController.setSelectedBankManual(value);
    BalanceController.getDetailBankManual(value.value);
  }

  copyManual(value: string) {
    copy(value);
    if (copy(value)) {
      const x: any = document.getElementById("snackbar");
      x.className = "show";
      setTimeout(function() {
        x.className = x.className.replace("show", "");
      }, 3000);
    }
  }

  showTransactionHistory() {
    BalanceController.setShowTopupTransactionHistory(true);
    BalanceController.setOpenModalTopup(false);
  }

  onUpload() {
    BalanceController.setShowTopupUploadForm(true);
  }

  get activeCashback() {
    return AccountController.activeCashback;
  }

  get isAnyCashbackConfigActive() {
    return AccountController.accountData.isPosAccount && this.activeCashback.data.ccbId;
  }
}
</script>
<style>
ol {
  list-style-type: decimal;
}
#snackbar {
  visibility: hidden;
  font-family: "Poppins", sans-serif;
  width: 7%;
  color: #ffffff;
  text-align: center;
  border-radius: 5px;
  padding: 10px;
  position: fixed;
  z-index: 1;
  background-color: #4d4d4d;
  bottom: 60px;
  left: 75%;
  font-weight: 600;
  font-size: 14px;
}

#snackbar.show {
  visibility: visible;
  -webkit-animation: fadein 1s alternate;
  animation: fadein 1s alternate;
}

@-webkit-keyframes fadein {
  from {
    bottom: 0;
    opacity: 0;
  }
  to {
    bottom: 60px;
    opacity: 1;
  }
}

@keyframes fadein {
  from {
    bottom: 0;
    opacity: 0;
  }
  to {
    bottom: 60px;
    opacity: 1;
  }
}
</style>
<style scoped>
.topup-manual-shadow {
  box-shadow: 0px -4px 8px rgba(26, 20, 33, 0.15);
}
.tab-height {
  height: calc(calc(100vh / var(--viewport-scale)) - 143px);
}
.tab-height::-webkit-scrollbar {
  background: transparent;
  width: 4px;
  left: -10px;
}
.tab-height::-webkit-scrollbar-track {
  background: transparent;
}
.tab-height::-webkit-scrollbar-thumb {
  width: 3px;
  background: #d4d5d8;
  @apply rounded-lg;
}
.tab-height::-webkit-scrollbar-corner {
  background-color: transparent;
}
</style>
