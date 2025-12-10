<template>
  <div class="relative" v-click-outside="forceClosePaymentMethods">
    <div class="text-12px xxl:text-14px text-gray-lp-300 font-semibold">{{ $t('bookingShipment.payment.title') }}</div>
    <div
      v-if="paymentMethodActive.name"
      class="flex items-center cursor-pointer select-none border border-gray-lp-400 rounded-md py-1 px-1 bg-white"
      @click="togglePaymentMethods"
      style="height: 36px;"
    >
      <Cash
        v-if="paymentMethodActive.name === 'cash'"
        class="text-red-lp-300 w-4 mr-3 ml-2"
      />
      <img
        v-else
        alt="payment-logo"
        class="self-center w-4 mr-3 ml-2"
        :src="
          require(`@/app/ui/assets/svg/payment/${paymentMethodActive.logo}2-active.svg`)
        "
      />
      <div class="flex flex-grow text-14px text-gray-lp-300">
        {{ accountIsNonForeign ? paymentMethodActive.title : $t('bookingShipment.payment.cash') }}
      </div>
      <div class="ml-4" v-if="accountIsNonForeign">
        <img
          alt=""
          class="cursor-pointer select-none  w-4"
          :src="
            require(`@/app/ui/assets/svg/${
              showPaymentMethods ? 'chevron-up-new' : 'chevron-down-new'
            }.svg`)
          "
        />
      </div>
    </div>
    <!-- POPUP -->
    <div
      v-show="showPaymentMethods"
      class="absolute border-l w-72 border-r flex flex-col bg-white rounded-lg shadow top-parent z-50"
      :style="`margin-top: ${isDiscount ? '50px' : '25px'};`"
    >
      <div class="border-b border-gray-lp-400">
        <div class="font-semibold text-14px p-4 text-gray-lp-300">Pilih jenis pembayaran</div>
      </div>
      <div class="px-4 cursor-pointer">
        <div @click="payWithCash" class="flex flex-row gap-2 pt-4 pb-4 items-center">
          <Cash class="text-red-lp-300 w-6 self-center"/>
          <div class="text-14px font-medium text-gray-lp-300 col-span-3">
            Tunai
          </div>
        </div>
        <template v-for="(payment, index) in paymentMethods" :key="index">
          <div @click="payWithQr(payment)" class="flex flex-row gap-2 pb-4 items-center">
            <img
              alt="payment-logo"
              class="self-center w-6"
              :src="
                require(`@/app/ui/assets/svg/payment/${payment.logo}2-active.svg`)
              "
            />
            <div class="text-14px font-medium text-gray-lp-300 col-span-3">
              {{ payment.title }}
            </div>
          </div>
        </template>
      </div>
    </div>
    <!-- END POPUP -->
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import { PaymentController } from "@/app/ui/controllers/PaymentController";
import { PaymentMethod } from "@/domain/entities/Payment";
import Cash from "@/app/ui/components/icons/modules/cash.vue";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";
import { AccountController } from "@/app/ui/controllers/AccountController";

class Props {
  isDiscount = prop<boolean>({
    default: false
  });
}

@Options({
  components: { Cash }
})
export default class SelectPaymentMethods extends Vue.with(Props) {
  mounted() {
    this.payWithCash();
    this.togglePaymentMethods();
    PaymentController.getPaymentMethodsAvailable();
  }
  get paymentMethodActive() {
    return PaymentController.paymentMethod;
  }
  get paymentMethods() {
    return PaymentController.paymentMethods.filter(
      (payment: PaymentMethod) => payment.status === "active"
    );
  }

  showPaymentMethods = false;
  togglePaymentMethods() {
    if (this.accountIsNonForeign) {
      this.showPaymentMethods = !this.showPaymentMethods;
    }
  }
  forceClosePaymentMethods() {
    this.showPaymentMethods = false;
  }

  payWithCash() {
    PaymentController.changeState("");
    PaymentController.changePaymentMethod(
      new PaymentMethod({
        name: "cash",
        title: "Tunai",
        method: "cash"
      })
    );
    this.togglePaymentMethods();
  }
  payWithQr(paymentMethod: PaymentMethod) {
    if (paymentMethod.status === "inactive") return;
    PaymentController.changeState("");
    PaymentController.changePaymentMethod(paymentMethod);
    this.togglePaymentMethods();
    if (
      paymentMethod.name === "bca_qris" ||
      paymentMethod.name === "ovo_qris"
    ) {
      const eventName = paymentMethod.name;
      GTMCommonEvent(`booking_pembayaran_${eventName}`);
    }
  }

  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
  }
}
</script>

<style scoped>
div.top-parent {
  position: absolute;
  bottom: 65%;
}
</style>