<template>
  <div class="space-y-6">
    <div class="flex gap-x-6">
      <DataWrapper class="w-6/12" label="Tanggal Dibuat">
        <div class="mt-1 mb-0.5 text-gray-lp-300 text-12px xxl:text-14px">
          {{ createdAt }}
        </div>
        <div class="text-gray-lp-300 opacity-50 text-12px xxl:text-14px">
          {{ detailData.sttCreatedBy }}
        </div>
      </DataWrapper>
      <DataWrapper class="w-6/12" label="Tanggal Diubah">
        <div class="mt-1 mb-0.5 text-gray-lp-300 text-12px xxl:text-14px">
          {{ updatedAt }}
        </div>
        <div class="text-gray-lp-300 opacity-50 text-12px xxl:text-14px">
          {{ detailData.sttUpdatedBy }}
        </div>
      </DataWrapper>
    </div>
    <Title label="Detail Pengiriman" />
    <div class="flex gap-x-6">
      <DataWrapper
        label="No. STT Genesis"
        class="w-6/12"
        :value="detailData.sttNo"
      />
      <DataWrapper
        label="Shipment ID"
        class="w-6/12"
        :value="detailData.sttShipmentId"
      />
    </div>
    <div class="flex gap-x-6">
      <DataWrapper
        label="Kecamatan, Kota Asal"
        class="w-6/12"
        :value="detailData.sttOriginDistrictName"
      />
      <DataWrapper
        label="Kecamatan, Kota Tujuan"
        class="w-6/12"
        :value="detailData.sttDestinationDistrictName"
      />
    </div>
    <div class="flex gap-x-6">
      <DataWrapper
        label="No. Referensi Eksternal"
        class="w-6/12"
        :value="detailData.sttNoRefExternal"
      />
      <DataWrapper
        label="Dibooking Untuk"
        class="w-6/12"
        :value="detailData.sttBookedFor"
      />
    </div>
    <div class="py-3">
      <hr />
    </div>
    <div class="flex gap-x-6">
      <DataWrapper
        label="Nama Pengirim"
        class="w-6/12"
        :value="detailData.sttSenderName"
      />
      <DataWrapper
        label="No.Telepon Pengirim"
        class="w-6/12"
        :value="detailData.sttSenderPhone"
      />
    </div>
    <DataWrapper
      class="w-6/12"
      label="Alamat Pengirim"
      :value="detailData.sttSenderAddress"
    />
    <div class="py-3">
      <hr />
    </div>
    <div class="flex gap-x-6">
      <DataWrapper
        label="Nama Penerima"
        class="w-6/12"
        :value="detailData.sttRecipientName"
      />
      <DataWrapper
        label="No. Telepon Penerima"
        class="w-6/12"
        :value="detailData.sttRecipientPhone"
      />
    </div>
    <DataWrapper
      class="w-6/12"
      label="Alamat Penerima"
      :value="detailData.sttRecipientAddress"
    />
    <DataWrapper
      class="w-6/12"
      label="Tipe Alamat"
      :value="
        detailData.sttRecipientAddressType.toLowerCase() === 'home'
          ? 'Rumah'
          : 'Kantor'
      "
    />
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { formatDateWithoutTime } from "@/app/infrastructures/misc/Utils";

@Options({
  components: {
    Title
  },
  props: {
    detailData: {
      type: Object,
      required: true
    }
  }
})
export default class SectionDeliveryDetail extends Vue {
  props: any = this.$props;
  get createdAt() {
    return `${formatDateWithoutTime(
      this.props.detailData.sttCreatedAt,
      false
    )}`;
  }

  get updatedAt() {
    return `${formatDateWithoutTime(
      this.props.detailData.sttUpdatedAt,
      false
    )}`;
  }
}
</script>
