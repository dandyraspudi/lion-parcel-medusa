<template>
  <div class="space-y-6 ml-4 overflow-y-auto">
    <Title :label="$t('Detail Bagging')" />
    <div class="grid grid-cols-2 gap-6">
      <DataWrapper
        :label="$t('Total STT & koli')"
        :value="`${detailData.totalStt} (${detailData.totalPiece} koli)`"
      >
      </DataWrapper>
      <DataWrapper
        :label="$t('Jumlah STT DG')"
        :value="`${detailData.totalSttDgCount} STT`"
      >
      </DataWrapper>
      <DataWrapper
        label="Chargeable weight (STT)"
        :value="`${formatValueNumber(detailData.totalSttChargeableWeight)} kg`"
      />
      <DataWrapper
        :label="$t('Chargeable weight (Timbang ulang)')"
        :value="`${formatValueNumber(detailData.totalBagChargeableWeight)} kg`"
      />
      <DataWrapper
        :label="$t('Total berat kotor STT')"
        :value="`${formatValueNumber(detailData.totalSttGrossWeight)} kg`"
      />
      <DataWrapper
        :label="$t('Total berat kotor bag')"
        :value="`${formatValueNumber(detailData.totalBagGrossWeight)} kg`"
      />
      <DataWrapper
        :label="$t('Total berat volume STT')"
        :value="`${formatValueNumber(totalVolumeWeight)} kg`"
      />
      <DataWrapper
        :label="$t('Total berat volume bag')"
        :value="`${formatValueNumber(detailData.totalBagVolumeWeight)} kg`"
      />
      <DataWrapper class="w-1/2" :label="$t('Bukti foto perubahan')">
        <div v-if="detailData.photoProof?.length" class="flex flex-wrap gap-2">
          <div
            v-for="(item, index) in detailData.photoProof"
            :key="index"
            class="p-1 rounded-lg bg-gray-lp-1000 w-10 h-10 flex items-center justify-center"
          >
            <img
              :src="item"
              class="w-full h-full object-cover rounded-lg"
              :alt="`Bukti foto perubahan berat koli ${index + 1}`"
              @click="isPreviewPhotoProof = true"
            />
          </div>
        </div>
        <span v-else>-</span>
      </DataWrapper>
    </div>
    <div class="pr-6">
      <TableV2
        :data="detailData.sttResult"
        :columns="columns"
        :borderTop="false"
        :hidePagination="true"
        :isRightFreeze="true"
        :isPinnedScrollBottom="false"
        :totalColumnFreeze="0"
      />
    </div>
  </div>

  <PreviewImagePod
    v-if="isPreviewPhotoProof"
    :data="detailData.photoProof"
    :onClose="() => (isPreviewPhotoProof = false)"
  />
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { convertDecimalWithComma } from "@/app/infrastructures/misc/Utils";
import { BaggingDataDetail, SttResult } from "@/domain/entities/Bagging";
import formatValueNumber from "@/app/infrastructures/misc/common-library/FormatValueNumber";
import PreviewImagePod from "../../../shipment/tracking-stt-cargo/tracking-stt-tab/component/preview-image-pod.vue";

class Props {
  detailData = prop<BaggingDataDetail>({
    type: Object,
    required: true
  });
}
@Options({
  components: {
    Title,
    PreviewImagePod
  }
})
export default class DetailBaggingSection extends Vue.with(Props) {
  formatValueNumber(number: number) {
    return formatValueNumber(number);
  }

  get totalVolumeWeight() {
    const weightVolumeStt = this.detailData.sttResult.reduce((sum: any, item: any) => sum + item.sttVolumeWeight, 0);
    return weightVolumeStt;
  }
  get columns() {
    const column = [
      {
        name: "No.",
        styleHead: "w-10 text-left whitespace-no-wrap",
        styleCustom: "align-top",
        render: (item: SttResult, index: number) => {
          return `<div class="text-black-lp-300">${index + 1}</div>`;
        }
      },
      {
        name: `No. STT`,
        styleHead: "w-48 text-left whitespace-no-wrap",
        styleCustom: "align-top",
        render: (item: SttResult) => {
          return `<div class="text-black-lp-300">${item.sttNo}</div>`;
        }
      },
      {
        name: this.$t("No. Referensi"),
        styleHead: "w-48 text-left whitespace-no-wrap",
        styleCustom: "align-top",
        render: (item: SttResult) => {
          return `<div class="text-black-lp-300 break-all">${item.sttNoRefExternal ||
            "-"}</div>`;
        }
      },
      {
        name: "Chargeable weight",
        styleHead: "w-32 text-left whitespace-no-wrap",
        styleCustom: "align-top",
        render: (item: SttResult) => {
          return `<div class="text-black-lp-300">${convertDecimalWithComma(
            item.sttChargeableWeight,
            2
          )} kg</div>`;
        }
      },
      {
        name: this.$t("Berat kotor"),
        styleHead: "w-48 text-left whitespace-no-wrap",
        styleCustom: "align-top",
        render: (item: SttResult) => {
          return `<div class="text-black-lp-300">${convertDecimalWithComma(
            item.sttGrossWeight,
            2
          )} kg</div>`;
        }
      },
      {
        name: this.$t("Berat volume"),
        styleHead: "w-48 text-left whitespace-no-wrap",
        styleCustom: "align-top",
        render: (item: SttResult) => {
          return `<div class="text-black-lp-300">${convertDecimalWithComma(
            item.sttVolumeWeight,
            2
          )} kg</div>`;
        }
      },
      {
        name: this.$t("Koli"),
        styleHead: " w-20 text-left whitespace-no-wrap",
        styleCustom: "align-top",
        render: (item: SttResult) => {
          return `<div class="text-black-lp-300">${item.sttTotalPiece}</div>`;
        }
      },
      {
        name: this.$t("Komoditas"),
        styleHead: "w-68 text-left whitespace-no-wrap",
        styleCustom: "align-top",
        render: (item: SttResult) => {
          return `<div class="text-black-lp-300 break-all">${item.sttCommodityName}</div>`;
        }
      },
      {
        name: this.$t("Kota tujuan"),
        styleHead: "w-28 text-left whitespace-no-wrap",
        styleCustom: "align-top",
        render: (item: SttResult) => {
          return `<div class="text-black-lp-300 flex">
                  <div class="rounded px-2 py-0 bg-gray-lp-400">
                      ${item.sttDestinationCityId}
                  </div>
                </div>`;
        }
      },
      {
        name: this.$t("Dangerous goods"),
        styleHead: "w-36 text-left whitespace-no-wrap",
        styleCustom: "align-top",
        render: (item: SttResult) =>
          `<div class="text-black-lp-300">
          ${item.isDangerousGoods ? "Ya" : "Tidak"}
            </div>`
      }
    ];

    if (!this.detailData.isPaid) {
      column.splice(2, 0, {
        name: this.$t("Pembayaran"),
        styleHead: "w-48 text-left text-black-lp-300 whitespace-no-wrap",
        styleCustom: "align-top",
        render: (item: SttResult) => {
          return `<div class='text-left ${
            item?.paymentStatus === "unpaid"
              ? "bg-yellow-lp-500"
              : "bg-green-lp-700"
          } text-white font-medium font-montserrat rounded-md px-3 py-1 whitespace-no-wrap text-12px xxl:text-14px'>${
            item?.paymentStatus === "unpaid"
              ? this.$t("Kurang Bayar")
              : this.$t("Sudah Lunas")
          }</div>`;
        }
      });
    }
    return column;
  }

  // photo proof
  isPreviewPhotoProof = false;
}
</script>
