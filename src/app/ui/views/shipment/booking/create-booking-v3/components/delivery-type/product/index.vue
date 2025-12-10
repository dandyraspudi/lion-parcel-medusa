<template>
   <section
    :style="fullHeight ? '' : 'height: max-content;'"
    class="bg-white flex flex-col gap-2 rounded-xl p-3"
    :class="{
      'h-full': fullHeight
    }"
  >
    <div class="flex justify-between">
      <div class="flex flex-row gap-2 items-center">
        <img src="@/app/ui/assets/svg/ics_o_on_delivery.svg" class="w-6" />
        <span class="text-black-lp-300 text-14px font-semibold whitespace-nowrap px-1">{{
          $t("bookingV3.productType.title")
        }}</span>
        <div
          class="flex gap-1 items-center bg-green-lp-500 rounded-md px-2 py-1 text-green-lp-200"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M7.69394 5.0342C7.60255 4.94229 7.48935 4.87541 7.36507 4.83992C7.2408 4.80442 7.10958 4.80149 6.98386 4.83138C6.85814 4.86128 6.74209 4.92302 6.64673 5.01075C6.55137 5.09848 6.47986 5.20928 6.43898 5.33264L4.35041 11.6383L2.33315 13.6692C1.90661 14.0986 1.66699 14.6809 1.66699 15.2882C1.66699 15.8955 1.90661 16.4779 2.33315 16.9073C2.75968 17.3367 3.33818 17.5779 3.94139 17.5779C4.54459 17.5779 5.12309 17.3367 5.54962 16.9073L5.69973 16.7562L9.49892 18.6693C9.64128 18.741 9.80245 18.7658 9.95957 18.7401C10.1167 18.7145 10.2618 18.6397 10.3743 18.5263L10.9104 17.9866C11.0526 17.8435 11.1325 17.6494 11.1325 17.447C11.1325 17.2445 11.0526 17.0504 10.9104 16.9073L8.56132 14.5424L13.8304 12.7738C13.953 12.7327 14.063 12.6607 14.1502 12.5647C14.2373 12.4687 14.2987 12.3518 14.3284 12.2253C14.3581 12.0987 14.3551 11.9666 14.3199 11.8415C14.2846 11.7164 14.2182 11.6024 14.1269 11.5104L7.69394 5.0342Z"
              fill="#006644"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M13.4746 6.14186C13.1785 5.84381 13.1785 5.36057 13.4746 5.06252L15.0827 3.44352C15.3788 3.14547 15.8588 3.14547 16.1549 3.44352C16.4509 3.74157 16.4509 4.22481 16.1549 4.52286L14.5467 6.14186C14.2506 6.43991 13.7706 6.43991 13.4746 6.14186Z"
              fill="#006644"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M10.3022 4.96219C9.89773 4.8531 9.65773 4.4346 9.76609 4.02746L10.3547 1.81586C10.4631 1.40872 10.8788 1.1671 11.2832 1.27619C11.6876 1.38529 11.9276 1.80378 11.8193 2.21093L11.2306 4.42252C11.1223 4.82967 10.7066 5.07128 10.3022 4.96219Z"
              fill="#006644"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M14.6463 9.33552C14.5379 8.92838 14.7779 8.50988 15.1823 8.40079L17.3792 7.8082C17.7836 7.6991 18.1993 7.94072 18.3076 8.34786C18.416 8.75501 18.176 9.1735 17.7716 9.28259L15.5748 9.87519C15.1703 9.98428 14.7546 9.74267 14.6463 9.33552Z"
              fill="#006644"
            />
          </svg>
          <span class="text-12px cursor-pointer">
            {{ $t("bookingV3.productType.info.infoPrice") }}
            <b
              @mouseenter="onOpenTooltip($event)"
              @mouseleave="onOpenTooltip($event)"
              class="underline"
              >{{ $t("bookingV3.productType.info.otherPrice") }}</b
            >{{ $t("bookingV3.productType.info.infoTariff") }}
          </span>
          <OverlayPanel
            ref="openTooltip"
            appendTo="body"
            class="w-1/4 p-2"
            :style="{
              backgroundColor: '#4D4D4D',
              color: '#ffffff',
              fontSize: '12px',
            }"
          >
            <div class="font-normal">
              <div>
                {{ $t("bookingV3.productType.tooltip.title") }}
              </div>
              <div v-html="$t('bookingV3.productType.tooltip.priceMsg')"></div>
            </div>
          </OverlayPanel>
        </div>
      </div>
      <div v-if="isBookingRetail" class="flex flex-row gap-2 items-center">
        <span class="text-black-lp-300 text-12px font-semibold whitespace-nowrap px-1">{{
          $t("bookingV3.productType.titleToggle")
        }}</span>
        <ToggleV2
          @click="() => toggleReturnConfig()"
          :style-active="toggle - active"
          :model-value="isDiscountAgentHide"
        />
      </div>
    </div>

    <!-- loading -->
    <div v-if="isLoadingUpselling" class="h-full w-full grid grid-cols-5 gap-2.5 place-content-start">
      <skeleton v-for="product in listProduct" width="100%" height="132px" :key="product" />
    </div>

    <!-- card product -->
    <div
      v-else-if="!isLoadingUpselling && !isErrorUpselling"
      class="h-full w-full grid grid-cols-5 gap-2.5 place-content-start product-container"
    >
      <label
        v-for="(product, index) in getListProduct"
        :id="`button_product_poster_${product.name.toLowerCase()}`"
        :key="index"
        :class="[
          'relative p-2 h-full block overflow-hidden rounded-lg',
          cardActiveValidation(product.statusActive, product.isEmbargo)
            ? 'bg-gray-lp-1200'
            : 'bg-white cursor-pointer',
          new RegExp(`^${activeProducts}$`, 'i').test(product.name) &&
          !cardActiveValidation(product.statusActive, product.isEmbargo, true)
            ? 'label-border-selected'
            : 'border border-gray-lp-400'
        ]"
        style="height: 132px"
        @click="
          cardActiveValidation(product.statusActive, product.isEmbargo)
            ? () => {}
            : setProduct(product.name)
        "
      >
        <input
          type="radio"
          :name="`product-selection-${id}`"
          :value="product.name"
          :checked="new RegExp(`^${activeProducts}$`, 'i').test(product.name)"
          :id="`product-${product.name.toLowerCase()}-${id}`"
          @change="() => cardActiveValidation(product.statusActive, product.isEmbargo) ? {} : setProduct(product.name)"
          class="z-10 absolute opacity-0"
          :disabled="cardActiveValidation(product.statusActive, product.isEmbargo)"
        />
        <div>
          <img
            class="text-gray-lp-600"
            alt="products-cards"
            :src="
              require(`@/app/ui/assets/svg/product-logo-v3/${
                cardActiveValidation(product.statusActive, product.isEmbargo)
                  ? productTypeAsset(product.name).imageInactive
                  : productTypeAsset(product.name).imageActive
              }.svg`)
            "
            height="22.4"
          />
          <div class="mt-3 text-10px">
            <p
              :class="
                `${
                  cardActiveValidation(product.statusActive, product.isEmbargo)
                    ? 'text-gray-lp-600'
                    : 'text-gray-lp-800'
                } flex items-center`
              "
            >
              <span class="font-semibold flex items-center">{{
                productTypeAsset(product.name).label
              }}</span>
              <span
                v-if="!isEmbargo && product.statusActive && !product.isEmbargo"
                class="flex items-center gap-1 ml-1"
              >
                <span class="dot-small rounded-full bg-gray-lp-800"></span>
                {{ product.estimateSla }} {{ $t("bookingV3.productType.card.labelDay") }}
              </span>
            </p>
            <p
              class="text-gray-lp-600 font-semibold text-12px"
              v-if="isEmbargo || product.isEmbargo"
            >
              Embargo
            </p>
            <p
              class="text-gray-lp-600 font-semibold text-12px"
              v-else-if="!product.statusActive"
            >
              {{ $t("bookingV3.productType.card.labelAvailable") }}
            </p>
            <p
              v-else-if="
                !isEmbargo && product.statusActive && !product.isEmbargo
              "
              class="font-semibold text-black-lp-100"
            >
              {{ isFormBookClient || isInternalAccount || product.isMasking ? maskingValue : formatEstimationPrice(`${product.shippingCost}`) }}
            </p>
          </div>
        </div>
        <div class="w-full mt-4 rounded-b-md font-medium text-10px">
          <p
            :class="
              `${
                cardActiveValidation(product.statusActive, product.isEmbargo)
                  ? 'text-gray-lp-600'
                  : 'text-gray-lp-800'
              }`
            "
          >
            {{ $t("bookingV3.productType.card.labelDiscountAgen") }}
            <span
              v-if="discountAgentHide(product.statusActive, product.isEmbargo)"
              class="inline-block align-middle"
            >
              <b class="flex items-center gap-custom">
                <div class="dot rounded-full bg-gray-lp-600"></div>
                <div class="dot rounded-full bg-gray-lp-600"></div>
                %
              </b>
            </span>
            <b v-else>{{ isFormBookClient || isInternalAccount  ? "••%" :  formatDiscountAgent(product.commissionRate) }}%</b>
          </p>
          <strong
            :class="
              `${
                discountAgentValidation(product.statusActive, product.isEmbargo)
                  ? 'text-gray-lp-600'
                  : 'text-green-lp-400'
              }`
            "
          >
            <div
              class="flex items-center"
              v-if="discountAgentHide(product.statusActive, product.isEmbargo)"
            >
              {{ prefixCurrency }}
              <span class="flex items-center gap-custom">
                <div
                  :class="
                    `dot rounded-full ${
                      discountAgentValidation(
                        product.statusActive,
                        product.isEmbargo
                      )
                        ? 'bg-gray-lp-600'
                        : 'bg-green-lp-400'
                    }`
                  "
                ></div>
                <div
                  :class="
                    `dot rounded-full ${
                      discountAgentValidation(
                        product.statusActive,
                        product.isEmbargo
                      )
                        ? 'bg-gray-lp-600'
                        : 'bg-green-lp-400'
                    }`
                  "
                ></div>
                <div
                  :class="
                    `dot rounded-full ${
                      discountAgentValidation(
                        product.statusActive,
                        product.isEmbargo
                      )
                        ? 'bg-gray-lp-600'
                        : 'bg-green-lp-400'
                    }`
                  "
                ></div>
                <div
                  :class="
                    `dot rounded-full ${
                      discountAgentValidation(
                        product.statusActive,
                        product.isEmbargo
                      )
                        ? 'bg-gray-lp-600'
                        : 'bg-green-lp-400'
                    }`
                  "
                ></div>
                <div
                  :class="
                    `dot rounded-full ${
                      discountAgentValidation(
                        product.statusActive,
                        product.isEmbargo
                      )
                        ? 'bg-gray-lp-600'
                        : 'bg-green-lp-400'
                    }`
                  "
                ></div>
                <div
                  :class="
                    `dot rounded-full ${
                      discountAgentValidation(
                        product.statusActive,
                        product.isEmbargo
                      )
                        ? 'bg-gray-lp-600'
                        : 'bg-green-lp-400'
                    }`
                  "
                ></div>
              </span>
            </div>
            <span v-else>
              {{ isFormBookClient || isInternalAccount  ? maskingValue : formatEstimationPrice(`${product.bookingCommission}`) }}
            </span>
          </strong>
        </div>
        <svg
          class="absolute right-0 top-0 rounded-tr-lg"
          width="62"
          height="44"
          viewBox="0 0 62 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="61.0225"
            cy="-17.6784"
            r="44.917"
            :fill="
              isEmbargo || !product.statusActive || product.isEmbargo
                ? productTypeAsset(product.name).colorInactive
                : productTypeAsset(product.name).colorActive
            "
            fill-opacity="0.09"
          />
          <circle
            cx="61.4191"
            cy="-17.2819"
            r="61.0636"
            :fill="
              isEmbargo || !product.statusActive || product.isEmbargo
                ? productTypeAsset(product.name).colorInactive
                : productTypeAsset(product.name).colorActive
            "
            fill-opacity="0.08"
          />
        </svg>
        <!-- label bosspack -->
        <div
          v-if="product.name === 'BOSSPACK'"
          :class="
            `${
              isEmbargo || !product.statusActive || product.isEmbargo
                ? 'bg-gray-lp-1200'
                : 'bg-yellow-lp-1400'
            } rounded-br-sm rounded-bl-sm px-1 py-1.5 absolute top-0 right-5`
          "
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 45 45"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M19.2679 7.71456C20.59 4.92848 24.41 4.92848 25.7321 7.71456L28.9932 14.5865L36.285 15.6885C39.2414 16.1353 40.4218 19.9137 38.2826 22.0824L33.0061 27.4314L34.2517 34.9845C34.7567 38.0467 31.6663 40.3819 29.0221 38.9361L22.5 35.37L15.9779 38.9361C13.3337 40.3819 10.2433 38.0467 10.7483 34.9845L11.9939 27.4314L6.7174 22.0824C4.57818 19.9137 5.75863 16.1353 8.71496 15.6885L16.0069 14.5865L19.2679 7.71456Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </label>
    </div>

    <!-- error upselling -->
    <div
      v-else-if="!isLoadingUpselling && isErrorUpselling"
      class="h-96 flex items-center justify-center"
    >
      <div>
        <div class="p-3 text-center">
          <p class="text-14px text-gray-lp-300 font-semibold">
            {{ $t("bookingV3.productType.error.errorSystem.title") }}
          </p>
          <p class="text-12px text-gray-lp-300 mt-2">
            {{ $t("bookingV3.productType.error.errorSystem.subtitle") }}
          </p>
        </div>
        <div class="p-3">
          <div class="flex flex-row items-center justify-center">
            <lp-button
              @click="getProductType()"
              :title="$t('bookingV3.productType.error.errorSystem.button')"
              iconLeft="refresh-white"
              textColor="white"
              color="red-lp-100"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- error estimation -->
    <div v-if="!isLoadingUpselling && isErrorEstimation" class="flex text-red-lp-100 gap-1 mt-2">
      <Icons name="warning-triangle" class=" w-4" />
      <p class="text-14px">{{ isErrorEstimation }}</p>
    </div>
  </section>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import MainLoading from "@/app/ui/views/shipment/booking/component/product-poster/loading/main-loading.vue";
import ToggleV2 from "@/app/ui/components/toggle-v2/index.vue";
import OverlayPanel from "primevue/overlaypanel";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import {
  PosterProduct,
  ProductTypePoster,
} from "@/domain/entities/CreateBookingV3";
import { formatInputMoney, formatPrice, formatPriceRP, formatPriceRM, formatInputMoneyWithDecimal } from "@/app/infrastructures/misc/Utils";
import { productStyle } from "./data";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { SttAdjustmentRule } from "@/domain/entities/ShipmentBooking";
import { ConfigValidationForm } from "@/domain/entities/CreateBookingV3";
import formatPriceWithoutCurrency from "@/app/infrastructures/misc/common-library/FormatPriceWithoutCurrency";

class Props {
  id = prop<string>({
    default: "",
    type: String,
  });
  modelValue = prop<string>({
    default: "",
    type: String,
  });
  listProduct = prop<Array<string>>({
    default: [],
    type: Array,
  });
  upsellingData = prop<Array<PosterProduct>>({
    default: [],
    type: Array,
  });
  isLoadingUpselling = prop<boolean>({
    default: false,
    type: Boolean,
  });
  isErrorUpselling = prop<boolean>({
    default: false,
    type: Boolean,
  });
  isBookingRetail = prop<boolean>({
    default: true,
    type: Boolean,
  });
  productIndex = prop<number>({
    default: 0,
    type: Number,
  });
  currentIndex = prop<number>({
    default: 0,
    type: Number,
  });
  isEmbargo = prop<boolean>({
    default: false,
    type: Boolean,
  });
  configProductType = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object,
  });
  configTariff = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object,
  });
  formType = prop<string>({
    default: "manual",
    type: String
  });
  fullHeight = prop<boolean>({
    default: false,
    type: Boolean,
  });
  isEditSttMY = prop<boolean>({
    default: false,
    type: Boolean,
  });
  isEditStt = prop<boolean>({
    default: false,
    type: Boolean,
  });
  isCustomerApps = prop<boolean>({
    default: false
  });
  isErrorEstimation = prop<string>({
    default: "",
    type: String,
  });
}

@Options({
  emits: ["update:modelValue", "retry", "setProduct"],
  components: {
    MainLoading,
    ToggleV2,
    Skeleton,
    OverlayPanel,
  },
})
export default class Product extends Vue.with(Props) {
  isDiscountAgentHide = true;

  mounted() {
    if (this.shouldInitializeProduct() && !this.isEditStt) {
      this.initializeProduct(this.upsellingData[0].productType);
    }
  }

  discountAgentHide(status: boolean, embargo: boolean) {
    return (
      !this.isDiscountAgentHide ||
      this.isEmbargo ||
      !status ||
      embargo ||
      !this.isBookingRetail ||
      this.getRuleRuleTariffDisabled
    );
  }

  formatDiscountAgent(discount: number) {
    return formatPriceWithoutCurrency(discount);
  }

  get getRuleProductTypeDisabled() {
    return this.configProductType.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get getRuleRuleTariffDisabled() {
    return this.configTariff.rule.includes(ConfigValidationForm.NON_SHOW);
  }

  get prefixCurrency() {
    return !this.accountIsNonForeign || this.isEditSttMY ? "RM" : "Rp";
  }

  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
  }

  get activeProducts() {
    return this.modelValue;
  }

  set activeProducts(productType: string) {
    this.$emit("update:modelValue", productType);
  }

  get isFormBookClient() {
    return this.formType === "client";
  }

  get maskingValue() {
    return this.isEditSttMY ? "RM••••••" : "Rp••••••";
  }

  get isAccountClient() {
    return AccountController.accountData.isAllClient;
  }

  private shouldInitializeProduct() {
    return (
      this.upsellingData.length > 0 &&
      (!this.modelValue || !this.isModelValueInUpsellingData())
    );
  }

  private isModelValueInUpsellingData(): boolean {
    return this.upsellingData.some(
      (item) => item.productType === this.modelValue.toLowerCase()
    );
  }

  private initializeProduct(productType = ""): void {
    this.activeProducts = productType;
  }

  toggleReturnConfig() {
    this.isDiscountAgentHide = !this.isDiscountAgentHide;
  }

  onOpenTooltip(event: any) {
    const refs: any = this.$refs;
    refs.openTooltip.toggle(event);
  }

  getProductType() {
    this.activeProducts = "";
    this.$emit("retry");
  }

  setProduct(product = "") {
    this.activeProducts = product;
    this.$emit("setProduct");
  }

  formatEstimationPrice(curr: number) {
    return this.accountIsNonForeign
      ? this.currencyRupiah(curr)
      : this.currencyRinggit(curr);
  }

  currencyRupiah(curr: number) {
    if (curr) {
      return formatPrice(curr);
    }
    return formatPrice(0);
  }

  currencyRinggit(curr: number) {
    if (curr) {
      return formatPriceRM(curr);
    }
    return formatPriceRM(0);
  }

  productTypeAsset(value = "") {
    return productStyle[value as any];
  }

  cardActiveValidation(status = false, embargo = false, selected = false) {
    return (
      this.isEmbargo ||
      !status ||
      embargo ||
      (!selected && this.getRuleProductTypeDisabled)
    );
  }

  discountAgentValidation(status = false, embargo = false) {
    return this.isEmbargo || !status || embargo || !this.isBookingRetail;
  }

  get getListProduct(): ProductTypePoster[] {
    let product = this.listProduct;

    if (!this.accountIsNonForeign) {
      product = product.filter(
        (item) => item === "INTERPACK" || item === "INTERPACKMAXI"
      );
    } else {
      product = product.filter(
        (item) => item !== "INTERPACKMAXI"
      );
    }

    return product
      .map((type) => {
        const upsellingItem = this.findUpsellingItem(type);
        return this.buildProductPoster(type, upsellingItem);
    });
  }

  private findUpsellingItem(type = ""): PosterProduct | undefined {
    return this.upsellingData.find(
      (item) => item.productType.toLowerCase() === type.toLowerCase()
    );
  }

  private buildProductPoster(type = "", item?: any): ProductTypePoster {
    return new ProductTypePoster({
      name: type,
      estimateSla: item?.estimateSla.replace(" Hari", "") ?? "",
      totalTariffAfterDiscount: item?.totalTariffAfterDiscount ?? 0,
      commissionRate: item?.commissionRate ?? 0,
      bookingCommission: item?.bookingCommission ?? 0,
      isEmbargo: item?.isEmbargo ?? false,
      statusActive: !!item,
      shippingCost: item?.shippingCost,
      isMasking: item?.isMasking ?? false,
    });
  }

  get isInternalAccount() {
    return AccountController.accountData.isInternalAccount;
  }
}
</script>

<style scoped>
.label-border-selected {
  position: relative;
  border-radius: 12px;
  background: white; /* Isi kartu */
  padding: 13px 9px;
  z-index: 1;
  overflow: hidden;
}

.label-border-selected::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 2px; /* ketebalan border */
  background: linear-gradient(180deg, #ffcabe, #c24021); /* gradasi border */
  border-radius: inherit;
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  z-index: -1;
}

.dot {
  width: 3px;
  height: 3px;
}

.dot-small {
  width: 2px;
  height: 2px;
}
.gap-custom {
  gap: 1px;
}

.product-container:has(input:focus-visible) {
  outline: 2px solid currentColor;
  outline: 2px solid Highlight;
  outline: 2px solid -webkit-focus-ring-color;
}

::v-deep .toggle-switch {
  width: 42px;
  height: 24px;
}

::v-deep .toggle-knob {
  width: 18px;
  height: 18px;
  margin: 2px;
}

::v-deep .toggle-switch.toggle-active .toggle-knob {
  margin-left: 20px;
}
</style>
