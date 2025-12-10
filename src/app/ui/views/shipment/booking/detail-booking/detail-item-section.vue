<template>
  <div class="space-y-6">
    <Title :label="$t('bookingShipment.column.itemDetails')" />
    <div class="flex gap-y-6 flex-col sm:flex-row flex-wrap">
      <DataWrapper
        :label="$t('bookingShipment.column.commodity')"
        class="w-6/12"
      >
        <div class="flex w-full" v-if="detailData.sttCommodityName">
          <Chips class="my-2" :label="detailData.sttCommodityName" />
          <div class="flex flex-row ml-1 items-center mr-10">
            <span
              v-if="detailData.sttCommodityIsQuarantine"
              class="bg-yellow-lp-200 rounded text-center text-yellow-lp-100 font-medium text-xs px-1"
            >
              K
            </span>
            <span
              v-if="detailData.isDangerousGoods"
              class="ml-1 bg-red-lp-600 rounded text-center text-red-lp-1600 font-medium text-xs px-1"
            >
              DG
            </span>
          </div>
        </div>

        <div v-else>-</div>
      </DataWrapper>
      <DataWrapper
        :label="$t('bookingShipment.detail.serviceType')"
        class="w-6/12"
      >
        <Chips class="my-2" :label="productTypeName" />
      </DataWrapper>
      <DataWrapper
        :label="$t('bookingShipment.detail.totalPieces')"
        :value="detailData.sttTotalPiece"
        class="w-6/12"
      />
      <DataWrapper
        :label="$t('bookingShipment.detail.totalChargeableWeight')"
        :value="
          `${convertDecimalWithComma(detailData.sttTotalChargeAbleWeight)} Kg`
        "
        class="w-6/12"
      />
      <DataWrapper
        :label="$t('bookingShipment.detail.itemPriceEstimate')"
        :value="
          formatPrice(
            isSttForeign
              ? detailData.sttGoodsEstimatePrice
              : detailData.sttGoodsEstimatePriceForDetail
          )
        "
        class="w-6/12"
      />
      <DataWrapper
        :label="$t('bookingShipment.detail.shipmentInsurance')"
        class="w-6/12"
      >
        <Chips
          class="my-2"
          :label="detailData.sttInsuranceName.replace('Insurance ', '')"
        />
      </DataWrapper>
      <DataWrapper
        :label="$t('bookingShipment.detail.bookedBy')"
        :value="detailData.sttBookedBy"
        class="w-6/12"
      />
      <DataWrapper
        :label="$t('bookingShipment.detail.billedTo')"
        :value="detailData.sttBilledTo"
        class="w-6/12"
      />
      <DataWrapper
        :label="$t('bookingShipment.detail.source')"
        :value="detailData.sttSource"
        class="w-6/12"
      />
      <DataWrapper
        v-if="accountIsNonForeign"
        label="COD Amount"
        :value="formatPrice(detailData.sttCodAmountForDetail)"
        class="w-6/12"
      />
      <DataWrapper
        label="Tipe COD"
        class="w-6/12"
        :value="typeCod"
        v-if="accountIsNonForeign"
      />
      <DataWrapper
        v-if="isEnableCodBooking && accountIsNonForeign"
        label="Tipe COD"
        class="w-6/12"
      >
        <div class="mt-3 flex flex-row space-x-2">
          <template v-if="detailData.sttCodType?.length">
            <ChipsV2
              v-for="item in detailData.sttCodType"
              :key="item"
              :label="item"
              :title="item"
              square
            />
          </template>
          <span v-else>-</span>
        </div>
      </DataWrapper>
      <DataWrapper
        :label="$t('bookingShipment.detail.returnDO')"
        :value="detailData.sttReturnCod"
        class="w-6/12"
      />
      <DataWrapper
        :label="$t('bookingShipment.detail.dimensions')"
        class="w-6/12"
      >
        <div v-sanitize-html="getDimension"></div>
      </DataWrapper>
      <DataWrapper
        :label="$t('Packing Kayu')"
        class="w-6/12"
        :value="detailData.sttIsWoodPacking ? 'Yes' : 'No'"
      />
      <DataWrapper
        v-if="detailData.sttWeightAttachFiles.length > 1"
        label="Foto Pendukung Ubah Berat"
        class="w-6/12"
      >
        <div class="flex flex-row space-x-3 mt-2">
          <div v-for="photo in detailData.sttWeightAttachFiles" :key="photo">
            <img
              v-if="photo"
              :src="photo"
              alt="photo"
              class="rounded object-cover cursor-pointer"
              style="height: 60px; width: 60px"
              @click="() => onPreview(photo)"
            />
          </div>
        </div>
      </DataWrapper>
    </div>
  </div>
  <ImagePreview
    v-model="photoPreview"
    :data="photoPreviews"
    :image="photo"
    :isTerm="false"
  />
</template>

<script lang="ts">
import { Vue, prop, Options } from "vue-class-component";
import convertDecimalWithComma from "@/app/infrastructures/misc/common-library/ConvertDecimalWithComma";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { AccountController } from "@/app/ui/controllers/AccountController";
import formatPriceRP from "@/app/infrastructures/misc/common-library/FormatPriceRP";
import formatPriceRM from "@/app/infrastructures/misc/common-library/FormatPriceRM";
import { formatPrice, IS_SENDER_ACCOUNT } from "@/app/infrastructures/misc/Utils";
import mapProductTypeName from "@/app/infrastructures/misc/common-library/ProductTypeNameMapper";

class Props {
  detailData = prop<any>({
    default: {},
    type: Object
  });
}
export default class DetailItemSection extends Vue.with(Props) {
  get isEnableCodBooking() {
    return FlagsMedusa.config_new_cod_booking_enable.isEnabled();
  }

  convertDecimalWithComma(value: number) {
    return convertDecimalWithComma(value, 2);
  }

  get getDimension() {
    const dimensions = [];
    for (const item of this.detailData.SttPieces) {
      const dimension = `${item.dimension.length} x ${item.dimension.width} x ${item.dimension.height}`;
      dimensions.push(dimension);
    }

    return dimensions.join(" <br>");
  }

  get typeCod() {
    if (this.detailData.sttCod.toLowerCase() === "yes") {
      return this.detailData.sttIsDfod ? "DFOD" : "COD";
    }
    return "-";
  }

  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
  }

  get productTypeName() {
    return mapProductTypeName(this.detailData.sttProductTypeName);
  }

  formatPrice(value: any) {
    return this.isSttForeign
      ? formatPrice(
          Number(
            String(value)
              ?.replace(/\./gi, "")
              ?.replace(/,/gi, ".")
          ),
          "",
          "MYR"
        )
      : formatPriceRP(Number(value));
  }

  get isSttForeign() {
    if (IS_SENDER_ACCOUNT) return false;
    return this.detailData.sttBookedByCountry.toUpperCase() === "MY";
  }

  photoPreview = false;
  photo = "";
  onPreview(photo: string) {
    this.photo = photo;
    this.photoPreview = true;
  }

  get photoPreviews() {
    return this.detailData.sttWeightAttachFiles.map((item: any) => {
      return {
        image: item,
        url: item
      };
    });
  }
}
</script>
