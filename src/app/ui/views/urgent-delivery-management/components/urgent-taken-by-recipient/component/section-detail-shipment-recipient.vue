<template>
  <div class="flex flex-row gap-x-4">
    <!-- DETAIL STT -->
    <div
      class="flex flex-col rounded-md w-1/2 bg-white border border-gray-lp-1400"
    >
      <div
        class="bg-gray-lp-1000 w-full p-4 rounded-t-md flex flex-row items-center gap-x-2"
      >
        <div class="h-6" style="background: #B82025; width:6px;" />
        <p class="text-20px font-montserrat font-semibold text-gray-lp-300">
          Detail Paket
        </p>
      </div>

      <div class="grid grid-cols-2 p-4 gap-y-5 gap-x-2">
        <DataWrapper label="No. STT" :value="data.sttNo" :fontSize="14" />
        <DataWrapper
          label="Jenis Pengiriman"
          :value="data.sttProductTypeName"
          :fontSize="14"
        >
          <img
            v-if="
              data.sttProductTypeName.toUpperCase() === 'JUMBOPACK' ||
                data.sttProductTypeName.toUpperCase() === 'JUMBOPACKH2H'
            "
            src="@/app/ui/assets/svg/product-logo/jumbopack-active.svg"
          />
          <p v-else>-</p>
        </DataWrapper>

        <DataWrapper
          label="Berat"
          :value="convertDecimalWithComma(data.sttTotalChargeAbleWeight)"
          :fontSize="14"
        />
        <DataWrapper label="Status Terakhir" :fontSize="14">
          <Chips
            rounded
            class="font-medium mt-2"
            :label="statusChipsStyle.label"
            :color="statusChipsStyle.color"
            :textColor="statusChipsStyle.textColor"
          />
        </DataWrapper>
      </div>
    </div>
    <!-- DETAIL STT -->
    <!-- DETAIL RECIPIENT -->
    <div
      class="flex flex-col rounded-t-md w-1/2 bg-white border border-gray-lp-1400"
    >
      <div
        class="bg-gray-lp-1000 w-full p-4 rounded-md flex flex-row items-center gap-x-2"
      >
        <div class="h-6" style="background: #B82025; width:6px;" />
        <p class="text-20px font-montserrat font-semibold text-gray-lp-300">
          Detail Penerima
        </p>
      </div>

      <div class="grid grid-cols-2 p-4 gap-y-5 gap-x-2">
        <DataWrapper
          label="Nama Penerima"
          :value="data.sttRecipientName"
          :fontSize="14"
        />
        <DataWrapper
          label="No. Telepon Penerima"
          :value="phoneNumber"
          :fontSize="14"
        >
        </DataWrapper>
      </div>
      <div class="w-full  p-4 gap-y-5 gap-x-2">
        <DataWrapper
          label="Alamat Penerima"
          :value="data.sttRecipientAddress"
          :fontSize="14"
        />
      </div>
    </div>
    <!-- DETAIL RECIPIENT -->
  </div>
</template>
<script lang="ts">
import convertDecimalWithComma from "@/app/infrastructures/misc/common-library/ConvertDecimalWithComma";
import { formatPhoneNumber } from "@/app/infrastructures/misc/Utils";
import { ShipmentBookingDetail } from "@/domain/entities/ShipmentBooking";
import { Options, prop, Vue } from "vue-class-component";

class Props {
  data = prop<ShipmentBookingDetail>({
    default: new ShipmentBookingDetail({}),
    type: ShipmentBookingDetail,
  });
}
@Options({
  components: {},
})
export default class SectionDetailShipmentRecipient extends Vue.with(Props) {
  convertDecimalWithComma(value: any) {
    return `${convertDecimalWithComma(value, 2)} kg`;
  }

  get phoneNumber() {
    return formatPhoneNumber(
      `${this.data.sttRecipientPhoneCode}${this.data.sttRecipientPhone}`
    ).replace("+", "");
  }

  get statusChipsStyle() {
    return {
      label: this.data.sttLastStatus?.toUpperCase(),
      color: "gray-lp-200",
      textColor: "black-lp-300",
    };
  }
}
</script>
