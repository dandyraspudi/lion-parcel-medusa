<template>
  <div
    class="relative bg-gray-lp-1000 px-2 rounded pt-1 pb-2"
    v-click-outside="forceClosePaymentMethods"
  >
    <div
      class="text-12px xxl:text-14px text-gray-lp-300 font-semibold pb-1 text-left"
    >
      {{ $t("bookingShipment.payment.title") }}
    </div>
    <button
      v-if="paymentMethodActive.name"
      :tabindex="showPaymentMethods ? -1 : 0"
      :class="
        `flex items-center ${
          configShowPayment ? 'cursor-pointer' : ''
        } select-none rounded-md px-1`
      "
      @mousedown="isMouseDown = true"
      @mouseup="isMouseDown = false"
      @focus="onFocusTrigger"
      @click="togglePaymentMethods"
      style="width: 164px"
      :id="id"
    >
      <Cash
        v-if="paymentMethodActive.name === 'cash'"
        class="text-gray-lp-300 w-4 mr-2"
      />
      <img
        v-else
        alt="payment-logo"
        class="self-center w-4 mr-2"
        :src="
          require(`@/app/ui/assets/svg/payment/${paymentMethodActive.logo}2-active.svg`)
        "
      />
      <div class="flex text-16px font-semibold text-gray-lp-300">
        {{
          accountIsNonForeign
            ? paymentMethodActive.title
            : $t("bookingShipment.payment.cash")
        }}
      </div>
      <div class="ml-1" v-if="accountIsNonForeign && configShowPayment">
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
    </button>
    <!-- POPUP -->
    <div
      v-show="showPaymentMethods"
      class="absolute border-l w-72 border-r flex flex-col bg-white rounded-lg shadow top-parent z-50"
      :style="`margin-top: ${isDiscount ? '50px' : '25px'};`"
    >
      <div class="border-b border-gray-lp-400">
        <div class="font-semibold text-14px p-4 text-gray-lp-300">
          {{ $t("bookingShipment.payment.choose") }}
        </div>
      </div>
      <div class="px-4 cursor-pointer">
        <button
          ref="paymentMethodCash"
          :tabindex="cashTabIndex"
          class="flex flex-row gap-2 py-2 items-center w-full"
          @click="payWithCash"
          @keydown="onKeydownPayCash"
        >
          <Cash class="text-red-lp-300 w-6 self-center" />
          <div class="text-14px font-medium text-gray-lp-300 col-span-3">
            Tunai
          </div>
        </button>
        <template v-for="(payment, index) in paymentMethods" :key="index">
          <button
            :tabindex="paymentTabIndex"
            :ref="`paymentMethodItem-${index}`"
            @click="payWithQr(payment)"
            @keydown="onItemKeydown($event, index)"
            class="flex flex-row gap-2 py-2 items-center w-full"
          >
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
          </button>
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
  id = prop<string>({
    default: "",
    type: String
  });
  payment = prop<string>({
    default: "",
    type: String
  });
  configShowPayment = prop<boolean>({
    default: true,
    type: Boolean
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
    if (this.accountIsNonForeign && this.configShowPayment) {
      this.showPaymentMethods = !this.showPaymentMethods;

      this.$nextTick(() => {
        if (this.showPaymentMethods) {
          this.cashTabIndex = 0;

          (this.$refs as any)?.paymentMethodCash?.focus?.();
        }
      });
    }
  }
  forceClosePaymentMethods() {
    this.showPaymentMethods = false;
  }
  isMouseDown = false;
  onFocusTrigger() {
    if (this.isMouseDown) return;

    this.togglePaymentMethods();
  }

  cashTabIndex = -1;
  paymentTabIndex = -1;
  onKeydownPayCash(e: KeyboardEvent) {
    if (e.key === "Escape" || e.key === "Tab") {
      setTimeout(() => {
        this.showPaymentMethods = false;
      }, 50);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      this.paymentTabIndex = 0;
      (this.$refs as any)?.["paymentMethodItem-0"]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      this.paymentTabIndex = 0;
      (this.$refs as any)?.["paymentMethodItem-1"]?.focus();
    }
  }
  onItemKeydown(e: KeyboardEvent, index: number) {
    if (e.key === "Escape" || e.key === "Tab") {
      this.cashTabIndex = -1;
      this.paymentTabIndex = -1;
      setTimeout(() => {
        this.showPaymentMethods = false;
      }, 50);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();

      if (!index) {
        (this.$refs as any)?.[`paymentMethodItem-${index + 1}`]?.focus();
        return;
      }

      this.paymentTabIndex = -1;
      (this.$refs as any)?.paymentMethodCash?.focus?.();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();

      if (index) {
        (this.$refs as any)?.[`paymentMethodItem-${index - 1}`]?.focus();
        return;
      }

      this.paymentTabIndex = -1;
      (this.$refs as any)?.paymentMethodCash?.focus?.();
    }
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
