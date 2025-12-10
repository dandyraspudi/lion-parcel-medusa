<template>
  <div :class="detailData.sttFtzCipl.length > 0 || !isShowInfoDetail ? 'space-y-1' : 'space-y-6'">
    <Title :label="$t('bookingShipment.column.crossBorderInformation')" />
    <div v-if="detailData.sttFtzCipl.length > 0 || !isShowInfoDetail">
      <div class=" text-black-lp-300 text-16px font-bold">
        {{ $t("bookingShipment.column.titleCIPL") }}
      </div>
    </div>
    <!-- section table CIPL -->
    <table v-if="detailData.sttFtzCipl.length > 0 && isShowInfoDetail">
      <thead>
        <tr>
          <th>{{ $t("bookingShipment.column.detailitemCIPL") }}</th>
          <th>{{ $t("bookingShipment.column.quantityCIPL") }}</th>
          <th>{{ $t("bookingShipment.column.priceCIPL") }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, index) in detailData.sttFtzCipl" :key="index">
          <td>{{ item.item_detail || "-" }}</td>
          <td>{{ item.quantity ?? "-" }}</td>
          <td>
            {{ item.item_price != null ? formatPrice(item.item_price) : "-" }}
          </td>
        </tr>
      </tbody>
    </table>
    <table v-if="!isShowInfoDetail">
      <thead>
        <tr>
          <th>{{ $t("bookingShipment.column.detailitemCIPL") }}</th>
          <th>{{ $t("bookingShipment.column.quantityCIPL") }}</th>
          <th>{{ $t("bookingShipment.column.priceCIPL") }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><div class="bg-gray-lp-200 rounded h-4 w-96"></div></td>
          <td><div class="bg-gray-lp-200 rounded h-4 w-18"></div></td>
          <td><div class="bg-gray-lp-200 rounded h-4 w-18"></div></td>
        </tr>
      </tbody>
    </table>
    <div class="gap-y-6">
      <div class="flex w-full mt-2">
        <DataWrapper
          v-if="isShowInfoDetail"
          :label="$t('bookingShipment.column.ftzEmail')"
          :value="detailData.sttFtzRecipientEmail"
          class="w-6/12"
        />
        <DataWrapper
          v-else
          :label="$t('bookingShipment.column.ftzEmail')"
          class="w-6/12"
        >
          <div class="bg-gray-lp-200 rounded h-4 w-40"></div>
        </DataWrapper>
        <DataWrapper
          v-if="isShowInfoDetail"
          :label="$t('bookingShipment.column.ftzIdNumber')"
          :value="detailData.sttFtzIdentityNumber"
          class="w-6/12"
        />
        <DataWrapper
          v-else
          :label="$t('bookingShipment.column.ftzIdNumber')"
          class="w-6/12"
        >
          <div class="bg-gray-lp-200 rounded h-4 w-40"></div>
        </DataWrapper>
      </div>
      <div class="flex w-full mt-5">
        <DataWrapper
          v-if="isShowInfoDetail"
          :label="$t('bookingShipment.column.taxIdentificationNumber')"
          :value="detailData.sttTaxNumber"
          class="w-6/12"
        />
        <DataWrapper
          v-else
          :label="$t('bookingShipment.column.taxIdentificationNumber')"
          class="w-6/12"
        >
          <div class="bg-gray-lp-200 rounded h-4 w-40"></div>
        </DataWrapper>
        <DataWrapper
          v-if="isShowInfoDetail"
          :label="$t('bookingShipment.column.shipmentStatus')"
          :value="detailData.sttSenderStatus"
          class="w-6/12"
        />
        <DataWrapper
          v-else
          :label="$t('bookingShipment.column.shipmentStatus')"
          class="w-6/12"
        >
          <div class="bg-gray-lp-200 rounded h-4 w-40"></div>
        </DataWrapper>
      </div>
      <div class="flex mt-5 w-full">
        <DataWrapper
          v-if="accountIsNonForeign && isShowInfoDetail"
          label="Piece Per Pack"
          :value="detailData.sttPiecePerPack"
          class="w-6/12"
        />
        <DataWrapper v-else label="Piece Per Pack" class="w-6/12">
          <div class="bg-gray-lp-200 rounded h-4 w-40"></div>
        </DataWrapper>
        <DataWrapper
          v-if="accountIsNonForeign && isShowInfoDetail"
          label="Komoditas Selanjutnya"
          :value="detailData.sttNextCommodity"
          class="w-6/12"
        />
        <DataWrapper
          v-else
          label="Komoditas Selanjutnya"
          class="w-6/12"
        >
          <div class="bg-gray-lp-200 rounded h-4 w-40"></div>
        </DataWrapper>
      </div>
      <div class="flex mt-5 w-full">
         <DataWrapper
          v-if="isShowInfoDetail"
          :label="$t('bookingShipment.column.logisticsDocumentationPhoto')"
          class="w-6/12"
        >
          <div v-if="photos.length > 0" class="flex flex-row space-x-3 mt-2">
            <div v-for="photo in photos" :key="photo">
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
        <DataWrapper
          v-else
          :label="$t('bookingShipment.column.logisticsDocumentationPhoto')"
          class="w-6/12"
        >
          <div class="flex flex-row space-x-3 mt-2">
            <div>
              <div
                class="bg-gray-lp-200 rounded"
                style="height: 60px; width: 60px;"
              ></div>
            </div>
            <div>
              <div
                class="bg-gray-lp-200 rounded"
                style="height: 60px; width: 60px;"
              ></div>
            </div>
            <div>
              <div
                class="bg-gray-lp-200 rounded"
                style="height: 60px; width: 60px;"
              ></div>
            </div>
          </div>
        </DataWrapper>
      </div>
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
import { AccountController } from "@/app/ui/controllers/AccountController";
import { Vue, Options, prop } from "vue-class-component";
import formatPrice from "@/app/infrastructures/misc/common-library/FormatPrice";
import { ShipmentBookingDetail } from "@/domain/entities/ShipmentBooking";

class Props {
  detailData = prop<ShipmentBookingDetail>({
    required: true
  });
  photos = prop<string[]>({
    required: true,
    default: () => []
  });
  sttCipl = prop<string[]>({
    required: true,
    default: () => []
  });
  isShowInfoDetail = prop<boolean>({
    type: Boolean,
    default: false
  });
}

@Options({})
export default class DetailFtzSection extends Vue.with(Props) {
  formatPrice(val: number) {
    return formatPrice(val);
  }
  photoPreview = false;
  photo = "";
  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
  }

  onPreview(photo: string) {
    this.photo = photo;
    this.photoPreview = true;
  }

  get photoPreviews() {
    return this.photos.map((item: any) => {
      return {
        image: item,
        url: item
      }
    });
  }
}
</script>
<style scoped>
table {
  @apply bg-gray-lp-1000 w-4/5 mb-2 p-2 rounded-xl;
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

th{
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
</style>