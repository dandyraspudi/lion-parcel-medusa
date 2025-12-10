<template>
  <!-- informasi -->
  <div class="bg-detail space-y-6">
    <div class="flex gap-y-6 flex-row flex-wrap">
      <div class="flex overflow-hidden flex-row items-center text-12px xxl:text-14px text-gray-lp-500">
        <img src="@/app/ui/assets/svg/ics_o_clipboard.svg" class="w-7 mr-1" alt="informasi" /><Title
          fontSize="20"
          label="Informasi STT"
          fontColor="text-gray-lp-300"
        />
      </div>
    </div>

    <div class="flex gap-y-6 flex-row flex-wrap p-3 mt1">
      <div class="w-6/12 space-y-6">
        <div>
          <div class="text-gray-lp-800 text-12px mb-2">
            {{ $t("bookingShipment.column.numberShipment") }}
          </div>
          <div class="mt-1 mb-0.5 font-semibold text-black-lp-300 text-12px xxl:text-14px">
            {{ shipmentBookingDetailDataProps.sttShipmentId || "-" }}
          </div>
        </div>
      </div>
      <div class="w-6/12 space-y-6">
        <div>
          <div class="text-gray-lp-800 text-12px mb-2">
            {{ $t("bookingShipment.column.externalRefNumber") }}
          </div>
          <div class="mt-1 mb-0.5 font-semibold text-black-lp-300 text-12px xxl:text-14px">
            {{ shipmentBookingDetailDataProps.sttNoRefExternal || "-" }}
          </div>
        </div>
      </div>
      <div class="w-6/12 space-y-6">
        <div>
          <div class="text-gray-lp-800 text-12px mb-2">
            {{ $t("bookingShipment.detail.createdDate") }}
          </div>
          <div class="mt-1 mb-0.5 font-semibold text-black-lp-300 text-12px xxl:text-14px">
            {{ shipmentBookingDetailDataProps.sttCreatedBy || "-" }}
          </div>
          <div class="text-gray-lp-300 text-12px xxl:text-14px">
            {{ Formatdate(shipmentBookingDetailDataProps.sttCreatedAt) || "-" }}
          </div>
        </div>
      </div>
      <div class="w-6/12 space-y-6">
        <div>
          <div class="text-gray-lp-800 text-12px mb-2">
            {{ $t("bookingShipment.detail.modifiedDate") }}
          </div>
          <div class="mt-1 mb-0.5 font-semibold text-black-lp-300 text-12px xxl:text-14px">
            {{ shipmentBookingDetailDataProps.sttUpdatedBy || "-" }}
          </div>
          <div class="text-gray-lp-300 text-12px xxl:text-14px">
            {{ Formatdate(shipmentBookingDetailDataProps.sttUpdatedAt) || "-" }}
          </div>
        </div>
      </div>
      <div class="w-6/12 space-y-6">
        <div>
          <div class="text-gray-lp-800 text-12px mb-2">
            {{ $t("bookingShipment.detail.createdFor") }}
          </div>
          <div class="mt-1 mb-0.5 font-semibold text-black-lp-300 text-12px xxl:text-14px">
            {{ shipmentBookingDetailDataProps.sttBilledTo || "-" }}
          </div>
        </div>
      </div>
      <div class="w-6/12 space-y-6">
        <div>
          <div class="text-gray-lp-800 text-12px mb-2">
            {{ $t("bookingShipment.detail.bookedVia") }}
          </div>
          <div class="mt-1 mb-0.5 font-semibold text-black-lp-300 text-12px xxl:text-14px">
            {{ shipmentBookingDetailDataProps.sttBookedBy || "-" }}
          </div>
        </div>
      </div>
      <div class="w-6/12 space-y-6">
        <div>
          <div class="text-gray-lp-800 text-12px mb-2">
            {{ $t("bookingShipment.detail.estimatedArrivalTime") }}
          </div>
          <div class="mt-1 mb-0.5 font-semibold text-black-lp-300 text-12px xxl:text-14px">
            {{ shipmentBookingDetailDataProps.estimateSla || "-" }}
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- end informasi -->
  <!-- pengirim -->
  <div class="bg-detail space-y-6">
    <div class="flex gap-y-6 flex-row flex-wrap">
      <div class="flex overflow-hidden flex-row items-center text-12px xxl:text-14px text-gray-lp-500">
        <img src="@/app/ui/assets/svg/ics_o_delivery_received.svg" class="w-7 mr-1" alt="informasi" /><Title
          fontSize="20"
          label="Pengirim"
          fontColor="text-gray-lp-300"
        />
      </div>
    </div>

    <div class="flex gap-y-6 flex-row flex-wrap p-3 mt1">
      <div class="w-full space-y-6">
        <div>
          <div class="text-gray-lp-800 text-12px mb-2">
            {{ $t("bookingShipment.column.shipperNameBookingNew") }}
          </div>

          <div class="flex mt-1 font-semibold text-black-lp-300 text-12px xxl:text-14px">
            <span class="mt-1">{{ ellipsisString(shipmentBookingDetailDataProps.sttSenderName) || "-" }}</span>
            <TooltipV2 :description="shipmentBookingDetailDataProps.sttSenderName" v-if="shipmentBookingDetailDataProps.sttSenderName.length > 50" />
            <img src="@/app/ui/assets/svg/phone.svg" class="w-3 mr-1 ml-3" alt="phone" /><Title
              fontSize="14"
              :label="`${shipmentBookingDetailDataProps.sttSenderPhoneCode}${shipmentBookingDetailDataProps.sttSenderPhone}`"
              fontColor="text-gray-lp-500"
            />
          </div>
        </div>
      </div>
      <div class="w-full space-y-6">
        <div>
          <div class="text-gray-lp-800 text-12px mb-2">
            {{ $t("bookingV3.shipperAddress") }}
          </div>
          <div class="mt-1 mb-0.5 font-semibold text-black-lp-300 text-12px xxl:text-14px">
            {{ shipmentBookingDetailDataProps.sttSenderAddress || "-" }}
          </div>
        </div>
      </div>

      <div class="w-6/12 space-y-6">
        <div>
          <div class="text-gray-lp-800 text-12px mb-2">
            {{ $t("bookingV3.districtCity") }}
          </div>
          <div class="mt-1 mb-0.5 font-semibold text-black-lp-300 text-12px xxl:text-14px">
            {{ shipmentBookingDetailDataProps.sttOriginAddress || "-" }}
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- end pengirim -->
  <!-- penerima -->
  <div class="bg-detail space-y-6">
    <div class="flex gap-y-6 flex-row flex-wrap">
      <div class="flex overflow-hidden flex-row items-center text-12px xxl:text-14px text-gray-lp-500 w-8/12">
        <img src="@/app/ui/assets/svg/ics_o_active_client.svg" class="w-7 mr-1" alt="informasi" /><Title
          fontSize="20"
          label="Penerima"
          fontColor="text-gray-lp-300"
        />
      </div>
      <div class="w-4/12 justify-items-end">
        <Chips class="my-2" :label="shipmentBookingDetailDataProps.sttRecipientAddressType == 'home' ? 'Rumah' : 'Kantor'" />
      </div>
    </div>

    <div class="flex gap-y-6 flex-row flex-wrap p-3 mt1">
      <div class="w-full space-y-6">
        <div>
          <div class="text-gray-lp-800 text-12px mb-2">
            {{ $t("bookingShipment.column.shipperNameBookingNew") }}
          </div>

          <div class="flex mt-1 font-semibold text-black-lp-300 text-12px xxl:text-14px">
            <span class="mt-1">{{ ellipsisString(shipmentBookingDetailDataProps.sttRecipientName) || "-" }}</span>
            <TooltipV2 :description="shipmentBookingDetailDataProps.sttRecipientName" v-if="shipmentBookingDetailDataProps.sttRecipientName.length > 50" />
            <img src="@/app/ui/assets/svg/phone.svg" class="w-3 mr-1 ml-3" alt="phone" /><Title
              fontSize="14"
              :label="`${shipmentBookingDetailDataProps.sttRecipientPhoneCode}${shipmentBookingDetailDataProps.sttRecipientPhone}`"
              fontColor="text-gray-lp-500"
            />
          </div>
        </div>
      </div>
      <div class="w-full space-y-6">
        <div>
          <div class="text-gray-lp-800 text-12px mb-2">
            {{ $t("bookingV3.shipperAddress") }}
          </div>
          <div class="mt-1 mb-0.5 font-semibold text-black-lp-300 text-12px xxl:text-14px">
            {{ shipmentBookingDetailDataProps.sttRecipientAddress || "-" }}
          </div>
        </div>
      </div>

      <div class="w-6/12 space-y-6">
        <div>
          <div class="text-gray-lp-800 text-12px mb-2">
            {{ $t("bookingV3.districtCity") }}
          </div>
          <div class="mt-1 mb-0.5 font-semibold text-black-lp-300 text-12px xxl:text-14px">
            {{ shipmentBookingDetailDataProps.sttDestinationDistrictName || "-" }} - {{ shipmentBookingDetailDataProps.postalCodeDestination || "-" }}
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- end penerima -->
  <!-- pengiriman luar negeri -->
  <div class="bg-detail space-y-6">
    <div class="flex gap-y-6 flex-row flex-wrap">
      <div class="flex overflow-hidden flex-row items-center text-12px xxl:text-14px text-gray-lp-500">
        <img src="@/app/ui/assets/svg/ics_o_clipboard.svg" class="w-7 mr-1" alt="informasi" /><Title
          fontSize="20"
          label="Detail pengiriman luar negeri"
          fontColor="text-gray-lp-300"
        />
      </div>
    </div>
    <div class="flex gap-y-1 flex-row flex-wrap p-3 mt1">
      <div class="w-full space-y-1">
        <lp-button outline title="Commercial Invoice" text-color="red-lp-100" iconLeft="ics_o_download" />
      </div>
    </div>

    <div class="flex gap-y-6 flex-row flex-wrap p-3 mt1">
      <div class="w-full space-y-6">
        <div>
          <div class="text-12px mb-2 text-black-lp-500">
            <span>Detail barang untuk CIPL (Commercial Invoice and Packing List)</span>
          </div>

          <div>
            <table v-if="shipmentBookingDetailDataProps.sttCipl.length > 0">
              <thead>
                <tr>
                  <th>{{ $t("bookingV3.docInternational.itemDetailCIPLHeadingText") }}</th>
                  <th>{{ $t("bookingV3.docInternational.quantityCIPLHeadingText") }}</th>
                  <th>{{ $t("bookingV3.docInternational.itemPriceCIPLHeadingText") }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in shipmentBookingDetailDataProps.sttCipl" :key="index">
                  <td>{{ item.item_detail || "-" }}</td>
                  <td>
                    {{ item.quantity || "-" }}
                  </td>
                  <td>
                    {{ convertCurrency(item.item_price) }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div class="w-full space-y-6">
        <div>
          <div class="text-gray-lp-800 text-12px mb-2">
            {{ $t("bookingShipment.column.sttRecipientEmail") }}
          </div>
          <div class="mt-1 mb-0.5 font-semibold text-black-lp-300 text-12px xxl:text-14px">
            {{ shipmentBookingDetailDataProps.sttRecipientEmail || "-" }}
          </div>
        </div>
      </div>

      <div class="w-6/12 space-y-6">
        <div>
          <div class="text-gray-lp-800 text-12px mb-2">
            {{ $t("bookingV3.docInternational.idNumberLabel") }}
          </div>
          <div class="mt-1 mb-0.5 font-semibold text-black-lp-300 text-12px xxl:text-14px">
            {{ shipmentBookingDetailDataProps.sttIdentityNumber || "-" }}
          </div>
        </div>
      </div>
      <div class="photo-list flex w-full">
        <DataWrapper :label="$t('bookingShipment.column.logisticsDocumentationPhoto')" class="w-6/12">
          <div class="flex flex-row space-x-3 mt-2">
            <div>
              <img :src="shipmentBookingDetailDataProps.sttKtpImage" alt="photo" class="rounded object-cover" style="height: 80px; width: 80px;" />
              <div>
                {{ $t("bookingV3.docInternational.supportingDocumentIdLabel") }}
              </div>
            </div>
            <div v-if="shipmentBookingDetailDataProps.sttTaxImage">
              <img :src="shipmentBookingDetailDataProps.sttTaxImage" alt="photo" class="rounded object-cover" style="height: 80px; width: 80px;" />
              <div>
                {{ $t("bookingV3.docInternational.supportingDocumentTaxLabel") }}
              </div>
            </div>
            <div v-if="shipmentBookingDetailDataProps.sttAttachFiles[0]">
              <img :src="shipmentBookingDetailDataProps.sttAttachFiles[0]" alt="photo" class="rounded object-cover" style="height: 80px; width: 80px;" />
              <div>
                {{ $t("bookingV3.docInternational.supportingDocumentBeforePackingLabel") }}
              </div>
            </div>
            <div v-if="shipmentBookingDetailDataProps.sttAttachFiles[1]">
              <img :src="shipmentBookingDetailDataProps.sttAttachFiles[1]" alt="photo" class="rounded object-cover" style="height: 80px; width: 80px;" />
              <div>
                {{ $t("bookingV3.docInternational.supportingDocumentAfterPackingLabel") }}
              </div>
            </div>
          </div>
        </DataWrapper>
      </div>
    </div>
  </div>
  <!-- end pengiriman luar negeri -->
  <!-- FTZ -->
  <div class="bg-detail space-y-6">
    <div class="flex gap-y-6 flex-row flex-wrap">
      <div class="flex overflow-hidden flex-row items-center text-12px xxl:text-14px text-gray-lp-500">
        <img src="@/app/ui/assets/svg/ics_o_clipboard.svg" class="w-7 mr-1" alt="informasi" /><Title
          fontSize="20"
          label="Free trade zone"
          fontColor="text-gray-lp-300"
        />
      </div>
    </div>

    <div class="flex gap-y-6 flex-row flex-wrap p-3 mt1">
      <div class="w-full space-y-6">
        <div class="ftz">
          <div class="text-12px mb-2 text-black-lp-500">
            <span>Detail barang untuk CIPL (Commercial Invoice and Packing List)</span>
          </div>

          <div>
            <table v-if="shipmentBookingDetailDataProps.sttFtzCipl.length > 0">
              <thead>
                <tr>
                  <th>{{ $t("bookingV3.docInternational.itemDetailCIPLHeadingTextFTZ") }}</th>
                  <th>{{ $t("bookingV3.docInternational.quantityCIPLHeadingTextFTZ") }}</th>
                  <th>{{ $t("bookingV3.docInternational.itemPriceCIPLHeadingTextFTZ") }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in shipmentBookingDetailDataProps.sttFtzCipl" :key="index">
                  <td>{{ item.item_detail || "-" }}</td>
                  <td>
                    {{ item.quantity || "-" }}
                  </td>
                  <td>
                    {{ convertCurrency(item.item_price) }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      <div class="w-full space-y-6">
        <div>
          <div class="text-gray-lp-800 text-12px mb-2">
            {{ $t("bookingShipment.column.sttRecipientEmail") }}
          </div>
          <div class="mt-1 mb-0.5 font-semibold text-black-lp-300 text-12px xxl:text-14px">
            {{ shipmentBookingDetailDataProps.sttFtzRecipientEmail || "-" }}
          </div>
        </div>
      </div>

      <div class="w-full space-y-6">
        <div>
          <div class="text-gray-lp-800 text-12px mb-2">
            {{ $t("bookingV3.docInternational.idNumberLabel") }}
          </div>
          <div class="mt-1 mb-0.5 font-semibold text-black-lp-300 text-12px xxl:text-14px">
            {{ shipmentBookingDetailDataProps.sttFtzIdentityNumber || "-" }}
          </div>
        </div>
      </div>

      <div class="w-full space-y-6">
        <div>
          <div class="text-gray-lp-800 text-12px mb-2">
            {{ $t("bookingV3.docInternational.taxNumberLabelFTZ") }}
          </div>
          <div class="mt-1 mb-0.5 font-semibold text-black-lp-300 text-12px xxl:text-14px">
            {{ shipmentBookingDetailDataProps.sttFtzIdentityNumber || "-" }}
          </div>
        </div>
      </div>

      <div class="photo-list flex w-full">
        <DataWrapper :label="$t('bookingShipment.column.logisticsDocumentationPhoto')" class="w-6/12">
          <div class="flex flex-row space-x-3 mt-2">
            <div>
              <img :src="shipmentBookingDetailDataProps.sttFtzKtpImage" alt="photo" class="rounded object-cover" style="height: 80px; width: 80px;" />
              <div>
                {{ $t("bookingV3.docInternational.supportingDocumentIdLabel") }}
              </div>
            </div>
            <div v-if="shipmentBookingDetailDataProps.sttFtzTaxImage">
              <img :src="shipmentBookingDetailDataProps.sttFtzTaxImage" alt="photo" class="rounded object-cover" style="height: 80px; width: 80px;" />
              <div>
                {{ $t("bookingV3.docInternational.supportingDocumentTaxLabel") }}
              </div>
            </div>
            <div v-if="shipmentBookingDetailDataProps.sttFtzAttachFiles[0]">
              <img :src="shipmentBookingDetailDataProps.sttFtzAttachFiles[0]" alt="photo" class="rounded object-cover" style="height: 80px; width: 80px;" />
              <div>
                {{ $t("bookingV3.docInternational.supportingDocumentBeforePackingLabel") }}
              </div>
            </div>
            <div v-if="shipmentBookingDetailDataProps.sttFtzAttachFiles[1]">
              <img :src="shipmentBookingDetailDataProps.sttFtzAttachFiles[1]" alt="photo" class="rounded object-cover" style="height: 80px; width: 80px;" />
              <div>
                {{ $t("bookingV3.docInternational.supportingDocumentAfterPackingLabel") }}
              </div>
            </div>
          </div>
        </DataWrapper>
      </div>
    </div>
  </div>
  <!-- end FTZ -->
</template>
<script lang="ts">
import { Vue, prop } from "vue-class-component";
import { ShipmentBookingDetail } from "@/domain/entities/ShipmentBooking";
import { formatPrice, formatPriceRM, formatDate } from "@/app/infrastructures/misc/Utils";
import convertDecimalWithComma from "@/app/infrastructures/misc/common-library/ConvertDecimalWithComma";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { ellipsisString } from "@/app/infrastructures/misc/Utils";

class Props {
  shipmentBookingDetailDataProps = prop<ShipmentBookingDetail>({
    type: ShipmentBookingDetail,
    required: true,
  });
}

export default class DetailPengiriman extends Vue.with(Props) {
  convertCurrency(value: number) {
    return this.accountIsForeign ? formatPriceRM(value) : formatPrice(value);
  }
  convertDecimalWithComma(value: number) {
    return convertDecimalWithComma(value, 2);
  }
  Formatdate(date: string) {
    return formatDate(date);
  }
  get accountIsForeign() {
    return AccountController.accountData.accountIsForeign;
  }
  ellipsisString(value: string) {
    return ellipsisString(value, 50);
  }
}
</script>

<style scoped>
.bg-detail {
  @apply bg-white mb-2 p-2 rounded-xl;
  margin-top: 6px;
  border-collapse: separate;
  border-spacing: 0;
  overflow: hidden;
  border: solid 1px #e3e3e3;
}
.mt1 {
  margin-top: 1px !important;
}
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
.ftz {
  @apply bg-gray-lp-1000 mb-2 p-2 rounded-xl;
  margin-top: 6px;
  border-collapse: separate;
  border-spacing: 0;
  overflow: hidden;
}
</style>
