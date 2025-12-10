<template>
  <div class="space-y-6 ml-4">
    <div class="flex gap-y-6 flex-row flex-wrap space-x-4">
      <Chips class="my-2" :label="shipmentBookingDetailDataProps.sttInsuranceName.replace('Insurance ', '')" />
      <Chips v-if="shipmentBookingDetailDataProps.sttIsWoodPacking" class="my-2" :label="$t('bookingShipment.column.woodPacking')" />
    </div>
    <div class="flex gap-y-6 flex-row flex-wrap">
      <div class="w-4/12 space-y-6">
        <DataWrapper
          class="w-full"
          :label="$t('bookingShipment.column.itemPrice')"
          :value="convertCurrency(getFormat(shipmentBookingDetailDataProps.sttGoodsEstimatePrice))"
        />
      </div>
      <div class="w-4/12 space-y-6">
        <DataWrapper
          class="w-full"
          :label="$t('bookingShipment.column.totalGrossWeight')"
          :value="`${convertDecimalWithComma(Number(shipmentBookingDetailDataProps.sttGrossWeight))} Kg`"
        />
      </div>
      <div class="w-4/12 space-y-6">
        <DataWrapper
          class="w-full"
          :label="$t('bookingShipment.column.totalDimensionWeight')"
          :value="`${convertDecimalWithComma(Number(shipmentBookingDetailDataProps.sttVolumeWeight))} Kg`"
        />
      </div>
      <div class="w-4/12 space-y-6">
        <DataWrapper
          class="w-full"
          :label="$t('bookingShipment.column.chargeableWeight')"
          :value="`${convertDecimalWithComma(Number(shipmentBookingDetailDataProps.sttTotalChargeAbleWeight))} Kg`"
        />
      </div>
      <DataWrapper :label="$t('bookingShipment.column.commodity')" class="w-6/12">
        <div class="flex w-full" v-if="shipmentBookingDetailDataProps.sttCommodityName">
          <Chips class="my-2" :label="shipmentBookingDetailDataProps.sttCommodityName" />
          <div class="flex flex-row ml-1 items-center mr-10">
            <span
              v-if="shipmentBookingDetailDataProps.sttCommodityIsQuarantine"
              class="bg-yellow-lp-200 rounded text-center text-yellow-lp-100 font-medium text-xs px-1"
            >
              K
            </span>
            <span
              v-if="shipmentBookingDetailDataProps.isDangerousGoods"
              class="ml-1 bg-red-lp-600 rounded text-center text-red-lp-1600 font-medium text-xs px-1"
            >
              DG
            </span>
          </div>
        </div>

        <div v-else>-</div>
      </DataWrapper>
    </div>
  </div>
  <hr />
  <div>
    <table v-if="shipmentBookingDetailDataProps.SttPieces.length > 0">
      <thead>
        <tr>
          <th>{{ $t("trackingCargo.columnsSttDetail.colPieces") }}</th>
          <th>{{ $t("bookingShipment.column.grossWeight") }}</th>
          <th>{{ $t("bookingShipment.detail.dimensions") }}</th>
          <th>{{ $t("bookingShipment.column.dimensionWeight") }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, index) in shipmentBookingDetailDataProps.SttPieces" :key="index">
          <td>{{ index + 1 }}</td>
          <td>{{ `${convertDecimalWithComma(Number(item.grossWeight))} Kg` || "-" }}</td>
          <td>
            {{ item.dimension ? `${item.dimension.length}cm x ${item.dimension.width}cm x ${item.dimension.height}cm` : "-" }}
          </td>
          <td>
            {{ `${convertDecimalWithComma(Number(item.volumeWeight))} Kg` || "-" }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="photo-list flex mt-5 w-full" v-if="shipmentBookingDetailDataProps.sttWeightAttachFiles.length > 0">
    <DataWrapper :label="$t('bookingShipment.column.logisticsDocumentationPhoto')" class="w-6/12">
      <div class="flex flex-row space-x-3 mt-2">
        <div v-for="(photo, i) in shipmentBookingDetailDataProps.sttWeightAttachFiles" :key="i">
          <img
            v-if="photo"
            :src="photo"
            alt="photo"
            class="rounded object-cover cursor-pointer"
            style="height: 60px; width: 60px;"
            @click="() => onPreview(photo)"
          />
        </div>
      </div>
    </DataWrapper>
  </div>
  <ImagePreview v-model="photoPreview" :data="photoPreviews" :image="photo" />
</template>
<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import { ShipmentBookingDetail } from "@/domain/entities/ShipmentBooking";
import { formatPrice, formatPriceRM } from "@/app/infrastructures/misc/Utils";
import convertDecimalWithComma from "@/app/infrastructures/misc/common-library/ConvertDecimalWithComma";
import { AccountController } from "@/app/ui/controllers/AccountController";

class Props {
  shipmentBookingDetailDataProps = prop<ShipmentBookingDetail>({
    type: ShipmentBookingDetail,
    required: true,
  });
}

export default class DetailBarang extends Vue.with(Props) {
  convertCurrency(value: number) {
    return this.accountIsForeign ? formatPriceRM(value) : formatPrice(value);
  }
  getFormat(value: string) {
    return Number(value.replace(/[.]/g, "").replaceAll(",", "."));
  }
  convertDecimalWithComma(value: number) {
    return convertDecimalWithComma(value, 2);
  }
  get accountIsForeign() {
    return AccountController.accountData.accountIsForeign;
  }
  photoPreview = false;
  photo = "";
  onPreview(photo: string) {
    this.photo = photo;
    this.photoPreview = true;
  }

  get photoPreviews() {
    return this.shipmentBookingDetailDataProps.sttWeightAttachFiles.map((item: any) => {
      return {
        image: item,
        url: item,
      };
    });
  }
}
</script>

<style scoped>
table {
  @apply bg-gray-lp-1000 w-full mb-2 p-2 rounded-xl;
  margin-top: 6px;
  border-collapse: separate;
  border-spacing: 0;
  overflow: hidden;
}

thead {
  @apply bg-gray-lp-1600 text-left;
}

thead tr {
  @apply bg-red-lp-900;
  border-radius: 5px;
}
thead tr:first-child th:first-child {
  border-top-left-radius: 5px;
  border-bottom-left-radius: 5px;
}

thead tr:first-child th:last-child {
  border-top-right-radius: 5px;
  border-bottom-right-radius: 5px;
}

th {
  padding: 10px 12px;
  @apply text-gray-lp-300 font-normal text-14px;
}
td {
  padding: 10px 12px;
  @apply text-gray-lp-300 font-medium text-base;
}

tbody tr:nth-child(odd) {
  @apply bg-gray-lp-1000;
}

.photo-list {
  @apply bg-gray-lp-1000 mb-2 p-2 rounded-xl;
  margin-top: 6px;
  border-collapse: separate;
  border-spacing: 0;
  overflow: hidden;
}
</style>
