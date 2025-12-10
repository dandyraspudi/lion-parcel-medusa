<template>
  <div :class="`tab-height px-8 py-4 overflow-auto ${isAnyCashbackConfigActive ? 'pb-48' : 'pb-32'} text-black-lp-300`">
    <BannerCashback />
    <p class="text-12px xxl:text-14px font-montserrat font-semibold">
      Pilih Virtual Account
    </p>
    <CustomDropdown
      class="w-1/2 mt-2"
      :options="banks"
      @select="onSelectMethodBank"
      :selectedItem="selectedBankVirtualAccount"
      :customChevronStyle="`w-6`"
      isCustomWidth
    />

    <div class="text-12px xxl:text-14px text-red-lp-300 mt-2">
      Virtual Account lama sudah tidak berlaku. Mohon gunakan Virtual Account
      terbaru yang tertera pada halaman ini.
    </div>

    <template v-if="detailSelectedBankVirtualAccount">
      <div class="mt-10">
        <img
          :src="detailSelectedBankVirtualAccount.bankLogo"
          width="110.6"
          alt="bank_logo"
        />
        <p class="mt-8 text-12px xxl:text-14px font-normal">
          Nomor Virtual Account
        </p>
        <div class="flex flex-row justify-between">
          <p class="text-20px font-semibold">
            {{ detailSelectedBankVirtualAccount.accountNumber }}
          </p>
          <p
            class="text-12px xxl:text-14px text-red-lp-500 font-medium cursor-pointer hover:underline"
            @click="
              copyVirtualAccount(detailSelectedBankVirtualAccount.accountNumber)
            "
          >
            Salin
          </p>
        </div>
      </div>
      <p
        v-if="detailSelectedBankVirtualAccount.paymentProcedure"
        class="text-16px font-montserrat font-semibold mt-5"
      >
        Cara Top Up
      </p>
      <div class="mt-5 ml-6 text-12px xxl:text-14px">
        <div v-sanitize-html="detailSelectedBankVirtualAccount.paymentProcedure" />
      </div>
    </template>
  </div>
</template>
<script lang="ts">
import { Vue, Options } from "vue-class-component";
import copy from "copy-text-to-clipboard";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import BannerCashback from "./program-cashback-banner.vue";

@Options({
  components: {
    BannerCashback
  }
})
export default class ModalTabTopupVa extends Vue {
  created() {
    BalanceController.getListBankVirtualAccount();
  }

  // filter status
  statusSelect = false;
  get banks() {
    if (BalanceController.listBankVirtualAccount?.data.length === 0) {
      return [
        {
          name: "Pilih Bank",
          value: 0
        }
      ];
    }
    return BalanceController.listBankVirtualAccount?.data.map(e => {
      return {
        name: e.label,
        value: e.id
      };
    });
  }
  get detailSelectedBankVirtualAccount() {
    if (!this.selectedBankVirtualAccount) {
      return null;
    }
    return BalanceController.listBankVirtualAccount?.data.find(e => {
      return e.id === this.selectedBankVirtualAccount.value;
    });
  }
  onOpenStatusSelect() {
    this.statusSelect = true;
  }
  onCloseStatusSelect() {
    this.statusSelect = false;
  }
  get selectedBankVirtualAccount() {
    return BalanceController.selectedBankVirtualAccount;
  }
  onSelectMethodBank(value: any) {
    BalanceController.setSelectedBankVirtualAccount(value);
  }

  copyVirtualAccount(value: string) {
    copy(value);
    if (copy(value)) {
      const x: any = document.getElementById("snackbar");
      x.className = "show";
      setTimeout(function() {
        x.className = x.className.replace("show", "");
      }, 3000);
    }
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
