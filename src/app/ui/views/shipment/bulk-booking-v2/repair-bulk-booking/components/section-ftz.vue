<template>
  <div>
    <!-- section ftz-->
    <Title
      fontSize="20"
      :label="$t('bookingShipment.column.crossBorderInformation')"
      fontColor="text-gray-lp-300"
      :hint="accountIsNonForeign ? '(Khusus area BATAM)' : ''"
    />
    <div class="grid grid-cols-2 gap-x-4 mt-6 gap-y-4">
      <DataWrapper
        :label="$t('bookingShipment.column.taxIdentificationNumber')"
        :tooltipTitle="$t('bookingShipment.tooltip.tax')"
        :tooltipDescription="$t('bookingShipment.tooltip.taxMsg')"
        :fontSize="14"
      >
        <lp-input
          v-if="accountIsNonForeign"
          v-model="modelValue.taxNumber"
          :format="formatted"
          @change="validateTaxNumber"
          errorCaption="Masukan No. NPWP dengan benar"
          :isErrorIconInput="false"
          :error="error.taxNumber"
          :placeholder="
            $t('bookingShipment.placeholder.taxIdentificationNumber')
          "
          maxLength="20"
          minLength="16"
          show-max-length
          @blur="handleErrorTaxNumber"
        />
        <lp-input
          v-else
          v-model="modelValue.taxNumber"
          :placeholder="
            $t('bookingShipment.placeholder.taxIdentificationNumber')
          "
          maxLength="20"
          show-max-length
        />
      </DataWrapper>
      <!--         :asterisk="
          (isFtzAccount || formType === 'client') && accountIsNonForeign
        " -->
      <DataWrapper
        :label="$t('bookingShipment.column.shipmentStatus')"
        :tooltipTitle="$t('bookingShipment.tooltip.shipmentStatus')"
        :tooltipDescription="$t('bookingShipment.tooltip.shipmentStatusMsg')"
        :fontSize="14"
      >
        <Select
          :onOpenSelect="
            () => {
              onOpenSelect();
            }
          "
          :onCloseSelect="onCloseSelect"
          :isOpenMenu="isStatusGoods"
          :value="modelValue.statusGoods"
          :onChooseSelect="onSelectStatus"
          :dataSelect="
            accountIsNonForeign
              ? listStatusGoodsForIndonesian
              : listStatusGoodsForEnglish
          "
          class="w-full whitespace-no-wrap my-1.5 z-10"
          errorCaption="Status Pengiriman wajib diisi."
          :isError="
            accountIsNonForeign
              ? errorStatusGoods && errorManadatoryShipmentStatus
              : false
          "
        />
      </DataWrapper>
      <DataWrapper
        v-if="accountIsNonForeign"
        :label="$t('bookingShipment.column.piecePerPack')"
        :tooltipTitle="$t('bookingShipment.tooltip.shipmentStatus')"
        :tooltipDescription="$t('bookingShipment.tooltip.shipmentStatusMsg')"
        :fontSize="14"
      >
        <lp-input
          v-model="modelValue.piecePerPack"
          :format="formatPiecePerPack"
          placeholder="Masukkan total koli per kemasan"
          :errorIcon="false"
          @change="(res: any) => {
            errorPiecePerPack = !res && isFtzAccount
          }"
          :error="errorPiecePerPack"
          errorCaption="Total koli per kemasan wajib diisi"
        />
      </DataWrapper>
      <DataWrapper
        v-if="accountIsNonForeign"
        label="Komoditas Selanjutnya"
        tooltipTitle="Komoditas Selanjutnya"
        tooltipDescription="Isi dengan komoditas barang yang ada dalam satu koli."
        :fontSize="14"
      >
        <lp-input
          v-model="modelValue.nextCommodity"
          placeholder="Masukkan komoditas selanjutnya"
          :errorIcon="false"
          @change="(res: any)=> {
            errorNextCommodity = !res && isFtzAccount
          }"
          :error="errorNextCommodity"
          :errorCaption="'Komoditas selanjutnya wajib diisi'"
        />
      </DataWrapper>
    </div>
    <!-- section ftz -->
  </div>
</template>

<script lang="ts">
import { formattedNPWP } from "@/app/infrastructures/misc/Utils";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { Options, prop, Vue } from "vue-class-component";
class Props {
  modelValue = prop<any>({
    required: true
  });
  error = prop<any>({
    required: true
  });
  formType = prop<string>({
    default: "",
    type: String
  });
}
@Options({
  emits: ["update:modelValue", "update:error"],
  components: {
    // call your component here
  }
})
export default class SectionFTZ extends Vue.with(Props) {
  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
  }

  get isFtzAccount() {
    return this.getAccount.accountType === "internal"
      ? this.modelValue.originCity?.isFtz === "yes"
      : AccountController.accountData.account_location?.city_free_trade_zone ===
          "yes";
  }

  get getAccount(): any {
    return {
      accountType: AccountController.accountData.account_type,
      cityCode: AccountController.accountData.account_type_detail
        .partnerLocation
        ? AccountController.accountData.account_type_detail.partnerLocation
            .city_code
        : "",
      accountClientId: AccountController.accountData.account_type_detail.id
        ? AccountController.accountData.account_type_detail.id
        : "",
      isCodBooking:
        AccountController.accountData.account_type_detail.partnerIsCodBooking,
      accountTypeDetail: AccountController.accountData.account_type_detail
    };
  }

  formatted(value: string) {
    const newValue = value.replace(/[^0-9.-]/g, "");
    return newValue;
  }
  validateTaxNumber(value: string) {
    this.error.taxNumber = !/[0-9-.]+/.test(value);
    if (value.length < 16) {
      this.error.taxNumber = true;
    }
    this.$emit("update:error", {
      ...this.error,
      taxNumber: this.error.taxNumber
    });
  }

  handleErrorTaxNumber() {
    if (!this.modelValue.taxNumber) {
      this.error.taxNumber = false;
      this.$emit("update:error", {
        ...this.error,
        taxNumber: false
      });
    }
  }

  errorStatusGoods = false;
  errorNextCommodity = false;
  errorPiecePerPack = false;

  get errorManadatoryShipmentStatus() {
    return this.isFtzAccount || this.formType === "client";
  }

  isStatusGoods = false;

  onOpenSelect() {
    this.isStatusGoods = true;
  }

  onCloseSelect() {
    this.isStatusGoods = false;
  }

  onSelectStatus(key: string, value: string) {
    BookingController.setStatusGoods(value);
    this.errorStatusGoods = !this.modelValue.statusGoods;
  }

  get listStatusGoodsForIndonesian() {
    return [
      { name: "Masukkan status pengiriman", value: "" },
      { name: "Ecommerce", value: "ecommerce" },
      { name: "Produk lokal / Batam", value: "batam" },
      { name: "Eks luar Batam / transit", value: "transit" },
      { name: "Salah kirim / return", value: "return" },
      { name: "Personal effect", value: "personal-effect" }
    ];
  }

  get listStatusGoodsForEnglish() {
    return [
      { name: "Select shipment status", value: "" },
      { name: "Retail", value: "retail" },
      { name: "Diplomatic Pouch", value: "diplomatic-pouch" },
      { name: "Personal Effect", value: "personal-effect" },
      { name: "Marketplace", value: "ecommerce" }
    ];
  }

  formatPiecePerPack(value: string) {
    return value.replace(/[\D]+/g, "").replace(/\D|^0+/g, "");
  }
}
</script>
