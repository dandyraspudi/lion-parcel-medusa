<template>
  <div class="space-y-6 ml-4">
    <Title label="Detail Partner" />
    <div class="flex gap-y-6 flex-row flex-wrap">
      <DataWrapper
        v-if="detailData.partnerType.toLowerCase() === 'console'"
        class="w-6/12"
        label="Kode Consolidator"
        :value="detailData.partnerCode"
      />
      <DataWrapper
        v-else-if="detailData.partnerType.toLowerCase() === 'sub-console'"
        class="w-6/12"
        label="Nama Sub Consolidator"
        :value="detailData.partnerName"
      />
      <DataWrapper
        v-else
        class="w-6/12"
        label="Nama POS"
        :value="detailData.partnerName"
      />
      <DataWrapper
        class="w-6/12"
        label="Kode Elexys"
        :value="detailData.partnerElexysCode"
      />
      <DataWrapper
        v-if="detailData.partnerType.toLowerCase() === 'console'"
        class="w-6/12"
        label="Nama Consolidator"
        :value="detailData.partnerName"
      />
      <DataWrapper
        v-else-if="detailData.partnerType.toLowerCase() === 'sub-console'"
        class="w-6/12"
        label="Kode Sub Consolidator"
        :value="detailData.partnerCode"
      />
      <DataWrapper
        v-else
        class="w-full"
        label="Kode POS"
        :value="detailData.partnerCode"
      />
      <DataWrapper
        v-if="detailData.partnerType.toLowerCase().includes('console')"
        class="w-6/12"
        label="POS Pengembalian STT"
        :value="detailData.partnerPosReverseJourney"
        tooltipDescription="Akun untuk booking STT yang dikembalikan ke pengirim atau diteruskan ke alamat yang benar"
        optional
      />
      <DataWrapper
        class="w-9/12"
        label="Alamat"
        :value="detailData.partnerAddress"
      />
      <DataWrapper
        v-if="
          ['pos', 'sub-console'].includes(detailData.partnerType.toLowerCase())
        "
        class="w-9/12"
        label="Kecamatan, Kota"
        :value="detailData.partnerDistrict"
      />
      <DataWrapper
        v-else
        class="w-6/12"
        label="Kecamatan, Kota"
        :value="detailData.partnerDistrict"
      />
      <DataWrapper
        v-if="detailData.partnerType.toLowerCase() === 'console'"
        class="w-6/12"
        label="Kota Tambahan"
        :value="additionalCities"
        isTooltip
        icon="info"
        iconActive="info-red"
        tooltipTitle="Kota Tambahan"
        tooltipDescription="Masukan kota tambahan yang ingin ditangani. Partner dapat menangani lebih dari satu (1) kota."
      />
      <DataWrapper
        v-if="detailData.partnerType.toLowerCase() === 'console'"
        class="w-6/12"
        label="No. Telepon"
        :value="detailData.partnerPhoneNumber"
      />
      <DataWrapper
        v-if="detailData.partnerType.toLowerCase() === 'console'"
        class="w-6/12"
        label="No. Registrasi Pajak (NPWP)"
        :value="detailData.partnerTaxNumber"
      />
      <DataWrapper
        v-else-if="detailData.partnerType.toLowerCase() === 'sub-console'"
        class="w-6/12"
        label="Nama Kepemilikan Subkonsolidator"
        :value="detailData.partnerOwnershipName"
      />
      <DataWrapper
        v-if="detailData.partnerType.toLowerCase() === 'sub-console'"
        class="w-6/12"
        label="Nama Partner Area"
        :value="detailData.partnerParentName"
      />
      <DataWrapper
        v-if="
          ['console', 'sub-console'].includes(
            detailData.partnerType.toLowerCase()
          )
        "
        class="w-6/12"
        :class="{
          'w-9/12': detailData.partnerType.toLowerCase() === 'sub-console'
        }"
        label="Periode Kontrak"
        :value="
          `${formatDateWithoutTime(detailData.partnerStartContract)} -
            ${formatDateWithoutTime(detailData.partnerEndContract)}`
        "
      />
      <DataWrapper
        v-else
        class="w-6/12"
        label="Tipe Partner Area"
        :value="detailData.partnerParentType"
      />
      <DataWrapper
        v-if="detailData.partnerType.toLowerCase() === 'pos'"
        class="w-6/12"
        label="Nama Partner Area"
        :value="detailData.partnerParentName"
      />
    </div>
    <div class="flex gap-y-6 flex-row flex-wrap">
      <DataWrapper
        class="w-6/12"
        label="Latitude"
        :value="detailData.partnerLatitude"
      />
      <DataWrapper
        class="w-6/12"
        label="Longitude"
        :value="detailData.partnerLongitude"
      />
    </div>
    <div
      class="flex gap-y-6 flex-row flex-wrap"
      v-if="detailData.partnerType === 'pos'"
    >
      <DataWrapper
        class="w-6/12"
        label="Tipe POS"
        :value="
          mappingPosType(detailData.partnerPosType)
        "
      />
      <DataWrapper
        class="w-6/12"
        label="Nama Kepemilikan POS"
        :value="detailData.partnerOwnershipName"
      />
      <DataWrapper
        v-if="detailData.partnerPosType === 'branch' || detailData.partnerPosType === 'pickup'"
        class="w-6/12"
        label="POS Parent"
        :value="detailData.partnerPosParentName"
      />
      <DataWrapper
        v-if="detailData.partnerPosType !== 'pickup'"
        class="w-9/12"
        label="Komisi Pos Cabang"
        :value="commissionBranchValue"
      />
      <DataWrapper
        class="w-6/12"
        label="COD Delivery Partner"
        :value="detailData.partnerIsCodDelivery ? 'Yes' : 'No'"
      />
      <DataWrapper
        class="w-6/12"
        label="COD Booking Partner"
        :value="detailData.partnerIsCodBooking ? 'Yes' : 'No'"
      />
      <DataWrapper
        class="w-6/12"
        label="PCU"
        :value="detailData.partnerIsPcu ? 'Yes' : 'No'"
      />
      <DataWrapper
        class="w-6/12"
        label="Booking Vippack"
        :value="detailData.partnerIsAllowBookVippack ? 'Yes' : 'No'"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";

class Props {
  detailData = prop<any>({
    type: Object,
    required: true
  });
}

@Options({
  components: {
    Title
  }
})
export default class DetailPartnerInformation extends Vue.with(Props) {
  get additionalCities() {
    if (this.detailData.partnerCity.length > 0) {
      return this.detailData.partnerCity
        .map((item: any) => item.name)
        .join(", ");
    }
    return "-";
  }
  mappingPosType(type: string) {
    const mapping: any = {
      "branch": "POS Child",
      "pickup": "POS Dipickup",
      "parent": "POS Parent"
    };
    return mapping[type];
  }
  get commissionBranchValue() {
    return this.detailData.partnerPosBranchCommission ? `${this.detailData.partnerPosBranchCommission}%` : "-"
  }
}
</script>
