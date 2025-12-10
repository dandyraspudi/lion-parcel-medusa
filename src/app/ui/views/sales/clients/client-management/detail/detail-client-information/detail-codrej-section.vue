<template>
  <Title label="Pengembalian STT return" />
  <Title label="Detail Penerima" :fontSize="14" />
  <div class="flex">
    <DataWrapper
      class="w-1/2"
      label="Nama Penerima"
      :value="detailData.clientCodReject.clientCodName"
    />
  </div>
  <div class="flex">
    <DataWrapper
      class="w-1/2"
      label="Alamat Penerima"
      :value="detailData.clientCodReject.clientCodAddress"
    />
  </div>
  <div class="flex">
    <DataWrapper
      v-if="detailData.clientCodReject.clientCodDistrict"
      class="w-1/2"
      label="Kecamatan, Kota"
      :value="`${detailData.clientCodReject.clientCodDistrict.name || ''}`"
    />
    <DataWrapper v-else class="w-1/2" label="Kecamatan, Kota" :value="'-'" />
    <DataWrapper
      class="w-1/2"
      label="No. Telepon"
      :value="detailData.clientCodReject.clientCodPhone"
    />
  </div>
  <div v-if="isEnableCodOngkir" class="border-t-2">
    <Title label="Tipe COD" :fontSize="14" class="col-span-2 py-4" />
    <DataWrapper v-if="detailData.clientIsCod" class="col-span-2">
      <div class="p-field-checkbox mt-3 ml-2 flex flex-row">
        <img
          src="@/app/ui/assets/images/cod-logo.png"
          class="max-w-none w-16"
          alt="cod-logo"
        />
        <label for="cod" class="mt-4 ml-2.5">Cash on delivery</label>
      </div>
    </DataWrapper>
    <div
      class="flex w-2/12 bg-gray-lp-200 py-4 rounded-md text-black-lp-300 justify-center mb-6 mt-4"
    >
      <span>{{ detailData.clientCodConfigAmount.name }}</span>
    </div>
    <DataWrapper v-if="detailData.clientIsDfod" class="col-span-2">
      <div class="p-field-checkbox mt-3 ml-2 mb-2 flex flex-row">
        <img
          src="@/app/ui/assets/images/dfod-logo.png"
          class="max-w-none w-16"
          alt="cod-logo"
        />
        <label for="cod" class="mt-2 ml-2.5">Delivery fee on delivery</label>
      </div>
    </DataWrapper>
  </div>
  <div class="grid grid-cols-2 border-t-2">
    <Title
      label="Biaya & Persentase COD"
      :fontSize="14"
      class="col-span-2 py-4"
    />
    <DataWrapper
      label="Biaya COD"
      :value="`${detailData.clientCodReject.clientCodCommission}%`"
    />
    <DataWrapper
      v-if="isEnableCodOngkir"
      label="Persentase Diskon COD"
      :value="detailData.clientCodShipmentDiscount + '%'"
    />
    <DataWrapper
      v-if="isEnableCodBooking"
      label="Biaya PAD"
      :value="`${detailData.clientPadFee}%`"
    />
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { DetailClientManagement } from "@/domain/entities/ClientManagement";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
class Props {
  detailData = prop<DetailClientManagement>({
    required: true,
    default: new DetailClientManagement(),
  });
}
@Options({
  components: {
    Title,
  },
})
export default class DetailCodrejSection extends Vue.with(Props) {
  get isEnableCodBooking() {
    return FlagsMedusa.config_new_cod_booking_enable.isEnabled();
  }
  get isEnableCodOngkir() {
    return FlagsMedusa.config_cod_ongkir_enable.isEnabled();
  }
}
</script>
