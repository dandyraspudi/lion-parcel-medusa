<template>
  <section
    class="bg-white rounded-xl p-3 border border-gray-lp-1400 w-full"
    @click="changeFieldIndex"
  >
    <div class="flex flex-row items-center gap-2 h-7">
      <img
        src="@/app/ui/assets/svg/ics_o_delivery_received.svg"
        alt="delivery-service"
      />
      <h3 class="font-semibold text-sm text-gray-lp-300">
        {{ $t("bookingV3.deliveryService.label") }}
      </h3>
      <div
        v-if="isDisabledCOD"
        class="flex flex-row items-center gap-1 px-2 py-1 bg-red-lp-1300 text-xs font-medium rounded-md text-red-lp-100"
      >
        <img
          class="w-5 h-5"
          src="@/app/ui/assets/svg/ics_f_announce_red.svg"
          alt="announce"
        />
        <div>{{ disabledCODMessage }}</div>
      </div>
    </div>
    <div class="flex flex-row gap-2 mt-3 pb-2">
      <label :id="idNonCod" class="label-delivery-service" for="non-cod">
        <input
          type="radio"
          id="non-cod"
          name="delivery-service"
          value="non-cod"
          class="absolute"
          :checked="modelValue === 'non-cod'"
          :disabled="disabled && !checkSelectedDisabledEdit()"
          @change="() => onChangeDeliveryService('non-cod')"
        />
        <div
          class="delivery-service-button"
          :selected="modelValue === 'non-cod'"
          :disabled="disabled && !checkSelectedDisabledEdit()"
        >
          Non COD
        </div>
      </label>
      <label
        :id="idCod"
        class="label-delivery-service"
        for="cod"
        @mouseenter="toggleTooltip($event, 'cod')"
        @mouseleave="hideTooltip($event, 'cod')"
      >
        <input
          type="radio"
          id="cod"
          name="delivery-service"
          value="cod"
          class="absolute"
          :checked="modelValue === 'cod'"
          :disabled="isDisabledCODButton && !checkSelectedDisabledEdit('cod')"
          @change="() => onChangeDeliveryService('cod')"
        />
        <div
          class="delivery-service-button"
          :disabled="isDisabledCODButton && !checkSelectedDisabledEdit('cod')"
          :selected="modelValue === 'cod'"
        >
          <img
            class="delivery-service-logo"
            enabled
            src="@/app/ui/assets/svg/new-cod.svg"
            alt="cod-logo-enabled"
          />
          <img
            class="delivery-service-logo"
            disabled
            src="@/app/ui/assets/svg/new-cod-disabled.svg"
            alt="cod-logo-disabled"
          />
        </div>
      </label>
      <label
        :id="idDfod"
        for="dfod"
        class="label-delivery-service"
        @mouseenter="toggleTooltip($event, 'dfod')"
        @mouseleave="hideTooltip($event, 'dfod')"
      >
        <input
          type="radio"
          id="dfod"
          name="delivery-service"
          value="dfod"
          class="absolute"
          :disabled="isDisabledDFODButton && !checkSelectedDisabledEdit('dfod')"
          :checked="modelValue === 'dfod'"
          @change="() => onChangeDeliveryService('dfod')"
        />
        <div
          class="delivery-service-button"
          :disabled="isDisabledDFODButton && !checkSelectedDisabledEdit('dfod')"
          :selected="modelValue === 'dfod'"
        >
          <img
            class="delivery-service-logo"
            enabled
            src="@/app/ui/assets/svg/new-dfod.svg"
            alt="dfod-logo-enabled"
          />
          <img
            class="delivery-service-logo"
            disabled
            src="@/app/ui/assets/svg/new-dfod-disabled.svg"
            alt="dfod-logo-disabled"
          />
        </div>
      </label>
    </div>
    <div
      class="border-t border-gray-lp-2100 pt-2 flex flex-row gap-2 items-center relative"
      :class="{ invisible: !isShowWoodpacking }"
      style="height: 29px;"
    >
      <template v-if="isShowWoodpacking && isLoadingWoodpacking">
        <Skeleton height="1.8rem" width="14rem" />
      </template>
      <template v-if="isShowWoodpacking && !isLoadingWoodpacking">
        <Checkbox
          class="woodpacking-checkbox"
          v-model="woodpackingModel"
          :binary="true"
          :disabled="!isAllowWoodpacking || isEdit"
        />
        <div
          class="flex flex-row gap-1 items-center text-sm text-gray-lp-300"
          :class="{ 'text-gray-lp-600': !isAllowWoodpacking }"
        >
          <div>Packing kayu</div>
          <div class="font-bold">({{ additionalWoodpackingPrice }}/kg)</div>
        </div>
      </template>
    </div>
  </section>
  <OverlayPanel
    id="delivery-service-tooltip-container"
    ref="delivery-service-tooltip"
    class="delivery-service-tooltip-container"
    alignOverlay
    horizontalAlign="center"
    :style="tooltipStyle"
  >
    <h3 class="font-bold">{{ deliveryTooltipContent.title }}</h3>
    <ul class="tooltip-content">
      <li
        v-for="(content, index) of deliveryTooltipContent.content"
        :key="index"
        v-sanitize-html="content"
      ></li>
    </ul>
  </OverlayPanel>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import OverlayPanel from "primevue/overlaypanel";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { DestinationCity } from "@/domain/entities/CreateBookingV3";
import { DetailClientManagement } from "@/domain/entities/ClientManagement";
import Checkbox from "primevue/checkbox";
import { ConfigPriceWoodpackingController } from "@/app/ui/controllers/ConfigPriceWoodpackingController";
import { WoodpackingData } from "@/domain/entities/ConfigWoodpacking";
import { formatPriceRP } from "@/app/infrastructures/misc/Utils";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import { parseZodError } from "../../utils";
import { deliveryServiceValidationScheme } from "./validation";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { CodConfigurationController } from "@/app/ui/controllers/CodConfigurationController";
import { ApiRequestList } from "@/domain/entities/MainApp";
import { SttAdjustmentRule } from "@/domain/entities/ShipmentBooking";
import absolutePosition from "@/app/infrastructures/misc/common-library/dom/absolutePosition";

class Props {
  modelValue = prop<string>({
    default: "",
    required: true
  });
  woodpacking = prop<boolean>({
    default: false,
    required: true
  });
  destination = prop<DestinationCity>({
    required: true,
    default: () => new DestinationCity()
  });
  formType = prop<"manual" | "client">({
    required: true,
    default: "manual"
  });
  clientManagementDetail = prop<DetailClientManagement>({
    required: true,
    default: () => new DetailClientManagement()
  });
  // for woorpacking
  originCityCode = prop<string>({
    default: "",
    required: true
  });
  // for cod fraud
  isLimited = prop<boolean>({
    default: false,
    required: true
  });
  // for cod fraud
  isBlacklist = prop<boolean>({
    default: false,
    required: true
  });
  disabled = prop<boolean>({
    default: false,
    required: false
  });
  disabledCOD = prop<boolean>({
    default: false,
    required: false
  });
  disabledDFOD = prop<boolean>({
    default: false,
    required: false
  });
  serviceTypeIndex = prop<number>({
    required: true
  });
  currentIndex = prop<number>({
    required: true
  });
  configDeliveryService = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  isEdit = prop<boolean>({
    default: false,
    type: Boolean
  });
  hideWoodpacking = prop<boolean>({
    default: false,
    type: Boolean
  });
  idNonCod = prop<string>({
    default: "",
    type: String
  });
  idCod = prop<string>({
    default: "",
    type: String
  });
  idDfod = prop<string>({
    default: "",
    type: String
  });
}

@Options({
  components: {
    OverlayPanel,
    Checkbox,
    Skeleton
  },
  watch: {
    isDisabledCODButton(val: boolean) {
      if (this.isEdit) return;
      if (val && this.deliveryServiceModel === "cod")
        this.$emit("update:modelValue", "non-cod");
    },
    isDisabledDFODButton(val: boolean) {
      if (this.isEdit) return;
      if (val && this.deliveryServiceModel === "dfod")
        this.$emit("update:modelValue", "non-cod");
    },
    isAllowWoodpacking(val: boolean) {
      if (!val && this.woodpackingModel)
        this.$emit("update:woodpacking", false);
    },
    deliveryServiceModel: {
      handler(val: string) {
        parseZodError(deliveryServiceValidationScheme, val);
      },
      immediate: true
    }
  }
})
export default class DeliveryService extends Vue.with(Props) {
  woodpackingData = new WoodpackingData();
  CODConfigurationData = new ResponsePayloadV2();
  onHoverDeliveryService = "cod";

  mounted() {
    this.getWoodpackingDetail();
  }

  get deliveryServiceModel() {
    return this.modelValue;
  }

  set deliveryServiceModel(val: string) {
    this.$emit("update:modelValue", val);
  }

  get woodpackingModel() {
    return this.woodpacking;
  }

  set woodpackingModel(val: boolean) {
    this.$emit("update:woodpacking", val);
  }

  get tooltipStyle() {
    return {
      fontFamily: "Montserrat",
      width: "400px",
      backgroundColor: "#4D4D4D",
      color: "#FFFFFF",
      fontSize: "12px",
      marginTop: "20px",
      visibility: "hidden"
    };
  }

  get isRetailBooking() {
    return this.formType === "manual";
  }

  get isDisabledCOD() {
    if ([!this.isEligiblePartnerCOD, !this.isEligibleClientCOD].includes(true))
      return true;
    if ([this.isPhoneNumberLimit, this.isPhoneNumberBlacklist].includes(true))
      return true;
    if (!this.destination.id) return false;
    return !this.isEligibleDestinationCOD;
  }

  get isDisabledDFOD() {
    if (this.disabledDFOD) return true;
    if (!this.isEligibleClientDFOD) return true;
    if (!this.destination.id) return false;
    return this.isDisabledCOD;
  }

  get isEligibleDestinationCOD() {
    if (!this.destination.id) return true;
    return this.destination.isCod === "yes";
  }

  get isEligiblePartnerCOD() {
    if (this.isForeignAccount) return false;
    const isPartnerCODBooking =
      AccountController.accountData.account_type_detail.partnerIsCodBooking;
    if (!this.isPOSAccount) return true;
    return this.isPOSAccount && isPartnerCODBooking;
  }

  get isEligibleClientCOD() {
    if (this.isPOSAccount && this.isRetailBooking) return true;
    if (this.isNonClientAccount && !this.clientManagementDetail.id) return true;
    if (this.isNonClientAccount) return this.clientManagementDetail.clientIsCod;
    return AccountController.accountData.account_type_detail.isCod;
  }

  get isEligibleClientDFOD() {
    if (this.isPOSAccount && this.isRetailBooking) return true;
    if (this.isNonClientAccount && !this.clientManagementDetail.id) return true;
    if (this.isNonClientAccount)
      return this.clientManagementDetail.clientIsDfod;
    return AccountController.accountData.account_type_detail.isDfod;
  }

  get isPhoneNumberBlacklist() {
    return this.isBlacklist;
  }

  get isPhoneNumberLimit() {
    return this.isLimited;
  }

  get isDisabledCODButton() {
    return [this.disabled, this.disabledCOD, this.isDisabledCOD].includes(true);
  }

  get isDisabledDFODButton() {
    return [
      this.disabled,
      this.disabledCOD,
      this.disabledDFOD,
      this.isDisabledCOD,
      this.isDisabledDFOD
    ].includes(true);
  }

  get isForeignAccount() {
    return AccountController.accountData.accountIsForeign;
  }

  get disabledCODMessage() {
    if (this.isPhoneNumberBlacklist) {
      return this.$t("bookingV3.deliveryService.error.phoneNumberBlacklist");
    }
    if (this.isPhoneNumberLimit) {
      return this.$t("bookingV3.deliveryService.error.phoneNumberLimit");
    }
    if (!this.isEligiblePartnerCOD || !this.isEligibleClientCOD) {
      return this.$t("bookingV3.deliveryService.error.eligiblePartnerCOD");
    }
    if (!this.isEligibleDestinationCOD) {
      return this.$t("bookingV3.deliveryService.error.eligibleDestinationCOD");
    }
    return this.$t("bookingV3.deliveryService.error.eligibleCOD");
  }

  get isShowWoodpacking() {
    return !this.hideWoodpacking && (
      !this.isRetailBooking ||
      AccountController.accountData.isAllClient ||
      AccountController.accountData.isInternalAccount ||
      this.isEdit
    );
  }

  get isAllowWoodpacking() {
    if (!this.originCityCode) return true;
    if (!this.woodpackingData.woodpackingAvailableCities.length) return false;
    if (this.woodpackingData.woodpackingAvailableCities[0].cityCode === "ALL")
      return true;
    return this.woodpackingData.woodpackingAvailableCities
      .map((city) => city.cityCode)
      .includes(this.originCityCode);
  }

  get additionalWoodpackingPrice() {
    return formatPriceRP(this.woodpackingData.additionalCost);
  }

  get isLoadingWoodpacking() {
    return ConfigPriceWoodpackingController.isLoading;
  }

  get CODTooltipContent() {
    return {
      title: "Cash On Delivery",
      content: [
        "<strong>Pengirim</strong> tidak perlu membayar ongkir.",
        "Pengiriman sudah termasuk proteksi.",
        "Harga barang COD minimal Rp10.000 - Rp5.000.000. Jika paket sudah sampai, <strong>pengirim</strong> dikenakan biaya COD minimal Rp4.000 atau 4% (Mana yang lebih besar) dari total (harga barang + ongkir). Jika terjadi retur, <strong>pengirim</strong> membayar 50% dari total biaya ongkir.",
        "<strong>Pengirim</strong> akan menerima penghasilan COD di saldo aplikasi Lion Parcel.",
        "Jika paket sudah sampai, <strong>penerima</strong> hanya membayar ongkir dan harga barang.",
        "<strong>POS booking</strong> mendapatkan diskon Agen sebesar 1,5% apabila paket diterima. Jika pengiriman gagal, tidak akan dapat diskon."
      ]
    };
  }

  get DFODTooltipContent() {
    return {
      title: "Delivery Fee On Delivery",
      content: [
        "<strong>Pengirim</strong> tidak perlu membayar ongkir.",
        "Pengiriman belum termasuk proteksi.",
        "Jika paket sudah sampai, <strong>penerima</strong> hanya membayar ongkir, dengan tambahan biaya DFOD minimal Rp1.000 atau 3% (Mana yang besar) dari total biaya ongkir. Jika terjadi retur, <strong>pengirim</strong> membayar 50% dari total biaya ongkir.",
        "<strong>Pengirim</strong> akan menerima penghasilan COD di saldo aplikasi Lion Parcel.",
        "<strong>POS booking</strong> mendapatkan diskon Agen sebesar 1% apabila paket diterima. Jika pengiriman gagal, tidak akan dapat diskon."
      ]
    };
  }

  get deliveryTooltipContent() {
    if (this.onHoverDeliveryService === "cod") {
      return this.CODTooltipContent;
    }

    return this.DFODTooltipContent;
  }

  get isPOSAccount() {
    const isPOSAccount = AccountController.accountData.isPosAccount;
    return isPOSAccount;
  }

  get isNonClientAccount() {
    const isInternalAccount = AccountController.accountData.isInternalAccount;

    return AccountController.accountData.isAllPartner || isInternalAccount;
  }

  checkSelectedDisabledEdit(type = "non-cod") {
    return this.isEdit && this.modelValue === type;
  }

  onChangeDeliveryService(val: string) {
    this.deliveryServiceModel = val;
    if (val === "cod" || val === "dfod") this.getCODConfiguration();
  }

  async getCODConfiguration() {
    this.CODConfigurationData = await CodConfigurationController.getList(
      new ApiRequestList({
        page: this.CODConfigurationData.pagination.page,
        limit: this.CODConfigurationData.pagination.limit
      })
    );

    this.$emit("cod-config", this.CODConfigurationData);
  }

  async getWoodpackingDetail() {
    this.woodpackingData = await ConfigPriceWoodpackingController.getDetailWoopacking(
      { id: 3 }
    );
  }

  async hideTooltip(event: any, service: string) {
    this.onHoverDeliveryService = service;
    const refs: any = this.$refs;
    refs["delivery-service-tooltip"].hide(event);
  }

  async toggleTooltip(event: any, service: string) {
    if (
      service === "cod" &&
      [this.isDisabledCOD, this.disabled, this.disabledCOD].includes(true)
    )
      return;
    if (
      service === "dfod" &&
      [
        this.isDisabledDFOD,
        this.disabled,
        this.disabledCOD,
        this.disabledCOD
      ].includes(true)
    )
      return;
    this.onHoverDeliveryService = service;
    const refs: any = this.$refs;
    refs["delivery-service-tooltip"].show(event);
    await this.$nextTick();
    const container = document.getElementById(
      "delivery-service-tooltip-container"
    );
    if (!container) return;
    absolutePosition(
      container,
      event.currentTarget,
      refs["delivery-service-tooltip"].visible,
      "center"
    );
  }

  changeFieldIndex() {
    this.$emit("update:currentIndex", this.serviceTypeIndex);
  }
}
</script>

<style scoped>
.delivery-service-button {
  @apply rounded-md border h-9 px-3 text-sm;
  @apply font-medium border-gray-lp-400 bg-white;
  @apply text-gray-lp-300 w-full flex justify-center items-center;

  transition: background-color 0.1s ease;
}

.delivery-service-button[selected="true"],
.delivery-service-button[selected="true"]:hover {
  @apply border-red-lp-100 bg-red-lp-1300 text-red-lp-100;
}

.delivery-service-button:hover {
  @apply border-gray-lp-1800 bg-gray-lp-1200;
}

.delivery-service-button[disabled="true"],
.delivery-service-button[disabled="true"]:hover,
.delivery-service-button:disabled,
.delivery-service-button:disabled:hover {
  @apply border-gray-lp-1800 bg-gray-lp-1400 cursor-not-allowed;
}

.delivery-service-button[disabled="true"] .delivery-service-logo[enabled],
.delivery-service-button:disabled .delivery-service-logo[enabled] {
  @apply hidden;
}

.delivery-service-button .delivery-service-logo[disabled] {
  @apply hidden;
}

.delivery-service-button[disabled="true"] .delivery-service-logo[disabled],
.delivery-service-button:disabled .delivery-service-logo[disabled] {
  @apply block;
}

.tooltip-content {
  @apply list-disc px-3 pt-2 pb-3;
}

.tooltip-content li {
  margin-left: 6px;
}

input[name="delivery-service"] {
  width: 0;
  height: 0;
  overflow: hidden;
}
input[name="delivery-service"]:focus {
  outline: none;
}

.label-delivery-service {
  @apply w-full;
}

.label-delivery-service:focus-within > div {
  @apply ring-2;
}
</style>
<style>
.delivery-service-tooltip-container.p-overlaypanel::before {
  display: flex;
  bottom: 100%;
  content: " ";
  position: absolute;
  pointer-events: none;
  width: 20px;
  height: 20px;
  border-radius: 0.25rem;
  border-left-width: 1px;
  border-right-width: 1px;
  transform: rotate(45deg);
  background-color: theme("colors.gray-lp.300");
  border-color: theme("colors.gray-lp.300");
  left: 50%;
  top: -9px;
}

.delivery-service-tooltip-container.p-overlaypanel.center-bottom::before {
  top: 96%;
  bottom: 0;
}

.woodpacking-checkbox .p-checkbox-box.p-disabled {
  @apply bg-gray-lp-600;
}

.woodpacking-checkbox.p-checkbox.p-checkbox-disabled,
.woodpacking-checkbox .p-checkbox-box.p-disabled {
  @apply cursor-not-allowed;
}
</style>
