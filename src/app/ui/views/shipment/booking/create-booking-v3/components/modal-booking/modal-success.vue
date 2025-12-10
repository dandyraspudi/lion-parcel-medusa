<template>
  <!--    modal message   -->
  <Modal v-bind="messageEntities">
    <template #custom>
      <div class="flex flex-col gap-2 w-full">
        <div class="flex flex-row justify-center items-center text-center relative gap-2">
          <img v-show="detailData.isCod || detailData.isDfod" class="invisible" :src="require(`@/app/ui/assets/svg/${detailData.isDfod ? 'dfod' : 'cod'}-logo-2.svg`)" />
          <h1 class="text-2xl underline font-bold text-red-lp-100 w-max">{{ detailStt.sttNo }}</h1>
          <div v-show="detailData.isCod || detailData.isDfod" class="rounded-lg border border-gray-lp-2100 bg-gray-lp-100 p-2">
            <img :src="require(`@/app/ui/assets/svg/${detailData.isDfod ? 'dfod' : 'cod'}-logo-2.svg`)" />
          </div>
        </div>
        <div class="flex flex-col border border-gray-lp-1400 w-full text-gray-lp-300 text-xs">
          <div class="flex flex-row py-2 px-2 border-b border-gray-lp-1400">
            <div class="w-1/3 flex flex-col gap-1 justify-center">
              <div>{{ $t('bookingV3.modalSuccess.recipient') }}</div>
              <div class="font-semibold text-sm">{{ recipientName }}</div>
            </div>
            <div class="w-1/3 border-l border-r border-gray-lp-1400 flex flex-col gap-1 justify-center">
              <div>{{ $t('bookingV3.modalSuccess.serviceType') }}</div>
              <div class="px-2 py-0.5 bg-gray-lp-200 rounded text-sm font-medium self-center">{{ detailStt.productType }}</div>
            </div>
            <div class="w-1/3 flex flex-col gap-1 justify-center">
              <div>{{ $t('bookingV3.modalSuccess.chargableWeight') }}</div>
              <div class="font-semibold text-sm">{{ detailStt.chargeableWeight }} kg</div>
            </div>
          </div>
          <div class="w-full flex flex-row py-2 px-2">
            <div class="w-2/3 flex flex-col gap-1 justify-destination">
              <div>{{ $t('bookingV3.modalSuccess.destination') }}</div>
              <div class="font-semibold text-sm">{{ detailStt.sttDestinationDistrictName }}</div>
            </div>
            <div class="w-64 border-l border-gray-lp-1400 flex flex-col gap-1 justify-center">
              <div>{{ $t('bookingV3.modalSuccess.estimation') }}</div>
              <div class="font-semibold text-sm">{{ estimationDate }}</div>
            </div>
          </div>
        </div>
        <div class="py-1 px-2 rounded-lg border border-gray-lp-1400 bg-gray-lp-1000">
          <div v-if="detailData.isCod || detailData.isDfod" class="flex flex-col">
            <div class="flex flex-row justify-between items-center">
              <div class="text-xs text-gray-lp-300">{{ $t('bookingV3.modalSuccess.codFee') }}</div>
              <div class="text-sm text-gray-lp-300 font-semibold">
                {{
                  isBookingClient
                    ? formatHidePrice
                    : formatPriceRP(detailData.codFee)
                }}
              </div>
            </div>
            <div class="flex flex-row justify-between items-center">
              <div class="text-xs text-gray-lp-300 font-semibold">{{ $t('bookingV3.modalSuccess.payable') }}</div>
              <div class="text-sm text-gray-lp-300 font-bold">
                {{ formatPriceRP(detailData.codAmount) }}
              </div>
            </div>
          </div>
          <div v-else>
            <div class="flex flex-row justify-between items-center">
              <div class="text-xs text-gray-lp-300 font-semibold">{{ $t('bookingV3.modalSuccess.tariff') }}</div>
              <div class="flex flex-row text-sm text-gray-lp-300 font-semibold gap-1 items-center">
                <div class="flex flex-row gap-1 items-center" v-sanitize-html="generateDiscountElement()"/>
                <div class="text-gray-lp-300 font-semibold items-center text-center">{{ isBookingClient ? formatHidePrice : formatPriceRP(detailStt.totalAfterDiscount) }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </Modal>
</template>

<script lang="ts">
import { ellipsisString, formatDateNormal, formatPriceRP } from "@/app/infrastructures/misc/Utils";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { SuccessBooking } from "@/domain/entities/CreateBookingV3";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { Vue, Options, prop } from "vue-class-component";

class Props {
  data = prop<SuccessBooking>({
    required: true
  });
  formType = prop<string>({
    default: "manual",
    required: true
  });
}

@Options({
  emits: ["print", "close"]
})

export default class ModalSuccess extends Vue.with(Props) {
  messageEntities = new ModalMessageEntities();

  mounted() {
    this.setBookingSuccessModal();
  }

  get detailData() {
    return this.data;
  }

  get detailStt() {
    return this.detailData.stt[0];
  }

  get isAccountForeign() {
    return AccountController.accountData.accountIsForeign;
  }
  
  get isPos() {
    return AccountController.accountData.isAllPartner;
  }
  
  get isInternal() {
    return AccountController.accountData.isInternalAccount;
  }

  get estimationDate() {
    const isMonthYearIsSame = formatDateNormal(this.detailData.estimationDate.split(" - ")[0], "MMMM YYYY") === formatDateNormal(this.detailData.estimationDate.split(" - ")[1], "MMMM YYYY")
    const estimationDateStart = formatDateNormal(this.detailData.estimationDate.split(" - ")[0], `${isMonthYearIsSame ? 'D' : 'D MMMM YYYY'}`);
    const estimationDateEnd = formatDateNormal(this.detailData.estimationDate.split(" - ")[1], "D MMMM YYYY");

    return `${estimationDateStart} - ${estimationDateEnd}`;
  }

  setBookingSuccessModal() {
    this.messageEntities = new ModalMessageEntities({
      customWidth: "640px",
      image: "badge-success",
      imageWidth: "24",
      imageheight: "24",
      title: this.$t('bookingV3.modalSuccess.title'),
      textSuccess: this.$t('bookingV3.modalSuccess.print'),
      textCancel: this.$t('bookingV3.modalSuccess.close'),
      onSubmit: () => {
        this.$emit("print", this.detailStt.sttId, this.detailStt.sttNo);
        this.$emit("close");
      },
      onClose: () => {
        this.$emit("close");
      },
      customButton: "w-full text-sm",
      customParentButton: "w-full",
      customWrapperButton: "w-full px-6",
      customTitleMessagePadding: "px-8 py-2.5"
    })
  }

  formatPriceRP(price: any) {
    return formatPriceRP(price, this.isAccountForeign ? "MYR" : "IDR");
  }

  get formatHidePrice() {
    return !this.isAccountForeign ? "Rp••••••" : "RM••••••";
  }

  get isBookingClient() {
    return (
      this.formType === "client" || AccountController.accountData.isAllClient
    );
  }

  get recipientName() {
    return ellipsisString(this.detailData.recipientName, 10);
  }

  generateDiscountElement() {
    if (!this.detailData.listDiscount.length || this.detailStt.totalBeforeDiscount === this.detailStt.totalAfterDiscount) return '';

    return this.detailData.listDiscount.map((discount: any, index: number) => {
      return `
        <div class="flex flex-row items-center gap-1 px-1 rounded bg-green-lp-700 text-white text-10px">
          <div>${discount.config.pdc_promo_discount}% Off</div>
          <img class="w-4 h-4" src="${require('@/app/ui/assets/svg/information-circle-green-1.svg')}" />
        </div>
        ${index !== this.detailData.listDiscount.length - 1 ? '<div class="text-base font-semibold text-gray-lp-600">+</div>' : ''}
        `
            }).join("") + `
        <div class="text-sm text-gray-lp-600">
          <s>${formatPriceRP(this.detailStt.totalBeforeDiscount)}</s>
        </div>
      `
  }
}
</script>

<style scoped></style>