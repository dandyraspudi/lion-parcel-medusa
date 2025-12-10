<template>
  <div class="relative" v-click-outside="forceClosePaymentMethods">
    <div class="text-12px xxl:text-14px text-gray-lp-300">{{ $t('bookingShipment.payment.title') }}</div>
    <div
      v-if="paymentMethodActive.name"
      class="flex items-center cursor-pointer select-none"
      @click="togglePaymentMethods"
    >
      <Cash
        v-if="paymentMethodActive.name === 'cash'"
        class="text-red-lp-300 mr-3"
      />
      <img
        v-else
        alt="payment-logo"
        class="self-center w-12 mr-3"
        :src="
          require(`@/app/ui/assets/svg/payment/${paymentMethodActive.logo}-active.svg`)
        "
      />
      <div class="text-20px text-red-lp-300 font-semibold">
        {{ accountIsNonForeign ? paymentMethodActive.title : $t('bookingShipment.payment.cash') }}
      </div>
      <div class="ml-4" v-if="accountIsNonForeign">
        <img
          alt=""
          class="cursor-pointer select-none"
          :src="
            require(`@/app/ui/assets/svg/${
              showPaymentMethods ? 'chevron-up-light' : 'chevron-down-light'
            }.svg`)
          "
        />
      </div>
    </div>
    <div
      v-show="showPaymentMethods"
      class="absolute border-l w-72 border-r flex flex-col bg-white rounded-bl rounded-br shadow"
      :style="`margin-top: ${isDiscount ? '50px' : '25px'};`"
    >
      <div class="border-b border-gray-lp-400">
        <div class="font-semibold text-16px p-4">Jenis Pembayaran</div>
      </div>
      <div class="px-4 cursor-pointer">
        <div @click="payWithCash" class="grid grid-cols-4 py-4">
          <Cash class="text-black" />
          <div class="text-14px font-medium text-gray-lp-300 col-span-3">
            Pembayaran Tunai
          </div>
        </div>
        <template v-for="(payment, index) in paymentMethods" :key="index">
          <hr />
          <div @click="payWithQr(payment)" class="grid grid-cols-4 py-4">
            <img
              alt="payment-logo"
              class="self-center w-8"
              :src="
                require(`@/app/ui/assets/svg/payment/${payment.logo}-active.svg`)
              "
            />
            <div class="text-14px font-medium text-gray-lp-300 col-span-3">
              Pembayaran {{ payment.title }}
            </div>
          </div>
        </template>
      </div>
    </div>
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
