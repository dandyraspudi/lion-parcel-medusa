<template>
  <Dialog v-model="visible" customBody="p-4 px-6">
    <template #header>
      <div
        class="flex justify-between items-center px-6 py-4 border-b border-gray-200"
      >
        <div class="flex flex-col">
          <h2 class="text-xl font-semibold text-black-lp-300">
            Setoran {{ typeDeposit }} masuk
          </h2>
        </div>

        <button @click="visible = false">
          <img
            src="@/app/ui/assets/svg/x.svg"
            class="w-5 cursor-pointer"
            alt="x"
          />
        </button>
      </div>
    </template>

    <div
      class="flex flex-col gap-y-4 overflow-y-auto"
      style="width: 578px; max-height: 514px"
    >
      <div class="flex w-full">
        <div
          v-if="isMoneyDeposit"
          class="flex flex-col gap-y-1 text-sm text-gray-lp-2700 w-1/2"
        >
          <span class="font-medium">
            Nominal uang
          </span>

          <span class="text-base font-semibold text-red-lp-100">
            {{ formatPriceRP(data.totalAmount) }}
          </span>
        </div>

        <div
          v-else
          class="flex flex-col gap-y-1 text-sm text-gray-lp-2700 w-1/2"
        >
          <span class="font-medium">
            Total STT
          </span>

          <span class="text-base font-semibold text-red-lp-100">
            {{ data.totalPackage }} STT
            <span class="font-normal"> ({{ data.totalPiece }} koli) </span>
          </span>
        </div>

        <div class="flex flex-col gap-y-1 text-sm text-gray-lp-2700 w-1/2">
          <span class="font-medium">
            Tanggal
          </span>

          <span class="text-base font-semibold">
            {{ formattedDate }}
          </span>
        </div>
      </div>

      <div v-if="isMoneyDeposit" class="flex w-full">
        <div class="flex flex-col gap-y-1 text-sm text-gray-lp-2700 w-1/2">
          <span class="font-medium">
            Total STT
          </span>

          <span class="text-base font-semibold">
            {{ data.totalPackage }} STT
            <span class="font-normal"> ({{ data.totalPiece }} koli) </span>
          </span>
        </div>

        <div class="flex flex-col gap-y-1 text-sm text-gray-lp-2700 w-1/2">
          <span class="font-medium">
            Metode pembayaran
          </span>

          <span class="text-base font-semibold">
            {{ data.paymentMethod || "-" }}
          </span>
        </div>
      </div>

      <div v-if="isMoneyDeposit" class="flex w-full">
        <div class="flex flex-col gap-y-1 text-sm text-gray-lp-2700 w-1/2">
          <span class="font-medium">
            Penerima
          </span>

          <span class="text-base font-semibold break-all">
            {{ data.recipientName || "-" }}
          </span>
        </div>

        <div class="flex flex-col gap-y-1 text-sm text-gray-lp-2700 w-1/2">
          <span class="font-medium">
            Lokasi setor
          </span>

          <span class="text-base font-semibold break-all">
            {{ data.recipientLocation || "-" }}
          </span>
        </div>
      </div>

      <div v-if="!isMoneyDeposit" class="flex w-full">
        <div class="flex flex-col gap-y-1 text-sm text-gray-lp-2700 w-1/2">
          <span class="font-medium">
            Lokasi setor
          </span>

          <span class="text-base font-semibold break-all">
            {{ data.recipientLocation || "-" }}
          </span>
        </div>
        <div class="flex flex-col gap-y-1 text-sm text-gray-lp-2700 w-1/2">
          <span class="font-medium">
            Penerima
          </span>

          <span class="text-base font-semibold break-all">
            {{ data.recipientName || "-" }}
          </span>
        </div>
      </div>

      <div class="flex flex-col gap-y-1 text-sm text-gray-lp-2700">
        <span class="font-medium">
          Bukti foto
        </span>

        <div v-if="data.photos?.length" class="flex flex-wrap gap-3">
          <div
            v-for="(item, index) in data.photos"
            :key="index"
            class="p-1 rounded-lg bg-gray-lp-1000 flex items-center justify-center cursor-pointer"
            style="height: 50px; width: 50px;"
          >
            <img
              :src="item.url"
              class="w-full h-full object-cover rounded-lg"
              :alt="`Bukti foto perubahan berat koli ${index + 1}`"
              @click="onPreview"
            />
          </div>
        </div>
        <span v-else>-</span>
      </div>

      <div
        v-if="!data.stt.length"
        class="flex flex-col items-center justify-center gap-y-2 py-8"
      >
        <img
          src="@/app/ui/assets/svg/noData_empty.svg"
          class="w-40"
          alt="no data"
        />
        <span class="text-center text-gray-lp-600 text-sm">
          Oops.. Belum ada data yang dapat ditampilkan
        </span>
      </div>
      <div v-else class="rounded-xl border border-gray-lp-1400 w-full">
        <table
          class="bg-gray-lp-1000 rounded-xl w-full text-black-lp-300 text-sm"
        >
          <thead class="font-bold">
            <th class="p-4 text-left">No.</th>
            <th class="p-4 text-left">
              {{ isMoneyDeposit ? "No. STT" : "No. STT/Shipment" }}
            </th>
            <th class="p-4 text-left">
              {{ isMoneyDeposit ? "Layanan" : "Status" }}
            </th>
            <th v-if="isMoneyDeposit" class="p-4 text-center">
              Berhasil setor
            </th>
            <th class="p-4 text-left">
              {{ isMoneyDeposit ? "Nominal" : "Jumlah" }}
            </th>
            <th v-if="!isMoneyDeposit" class="p-4 text-center">
              Berhasil setor
            </th>
          </thead>

          <tbody class="bg-white">
            <tr
              v-for="(item, index) in data.stt"
              :key="index"
              class="border-t border-gray-lp-1400"
            >
              <td
                class="p-4"
                :class="{
                  'rounded-bl-xl': index === data.stt.length - 1
                }"
              >
                {{ index + 1 }}
              </td>
              <td class="p-4">
                {{ item.sttNo }}
              </td>
              <td class="p-4">
                {{ isMoneyDeposit ? item.codType : item.lastStatus }}
              </td>
              <td v-if="isMoneyDeposit" class="p-4">
                <div class="flex items-center justify-center">
                  <img
                    :src="
                      item.isReconciled
                        ? require('@/app/ui/assets/svg/ics_f_check_circle.svg')
                        : require('@/app/ui/assets/svg/ics_f_min_circle.svg')
                    "
                    class="w-7 h-7"
                    alt="check"
                  />
                </div>
              </td>
              <td class="p-4">
                {{
                  isMoneyDeposit
                    ? formatPriceRP(item.totalAmount)
                    : item.totalPiece
                }}
              </td>
              <td v-if="!isMoneyDeposit" class="p-4">
                <div class="flex items-center justify-center">
                  <img
                    :src="
                      item.isReconciled
                        ? require('@/app/ui/assets/svg/ics_f_check_circle.svg')
                        : require('@/app/ui/assets/svg/ics_f_min_circle.svg')
                    "
                    class="w-7 h-7"
                    alt="check"
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </Dialog>

  <PreviewImagePod
    v-if="isPreviewPhotos"
    :data="previewPhotos"
    :onClose="onClosePreview"
  />
</template>

<script lang="ts">
import { formatPriceRP } from "@/app/infrastructures/misc/Utils";
import PreviewImagePod from "../../shipment/tracking-stt-cargo/tracking-stt-tab/component/preview-image-pod.vue";
import {
  DetailDepositRiwayat,
  PhotosDetailSetorRiwayat
} from "@/domain/entities/CodReconcile";
import { computed, defineComponent, PropType, ref } from "vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import moment from "moment";
import { configDates } from "@/app/infrastructures/misc/common-library/modules/Date";

export default defineComponent({
  name: "PopupDepositDetail",
  props: {
    modelValue: { type: Boolean, required: true },
    typeDeposit: { type: String, default: "uang" },
    data: {
      type: Object as PropType<DetailDepositRiwayat>,
      default: () => new DetailDepositRiwayat()
    }
  },
  emits: ["update:modelValue", "see-proof"],
  components: { PreviewImagePod },
  setup(props, { emit }) {
    const visible = computed({
      get: () => props.modelValue,
      set: (v) => emit("update:modelValue", v)
    });

    const isPreviewPhotos = ref(false);

    const onPreview = () => {
      visible.value = false;
      isPreviewPhotos.value = true;
    };

    const onClosePreview = () => {
      isPreviewPhotos.value = false;
      visible.value = true;
    };

    const formattedDate = computed(() => {
      if (!props.data.createdAt) return "-";

      const timezone =
        AccountController.accountData.account_type_detail.partnerLocation?.city
          ?.timezone;
      const utcOffset = timezone.replace("GMT+", "+0").replace(":", "");
      const tzName = configDates(timezone)["id"];

      const formatDate = moment(props.data.createdAt)
        .utcOffset(utcOffset)
        .format("DD MMM YYYY, HH.mm");

      return `${formatDate} ${tzName}`;
    });

    const isMoneyDeposit = computed(() => props.typeDeposit === "uang");

    return {
      visible,
      isPreviewPhotos,
      formattedDate,
      previewPhotos: computed(() =>
        props.data.photos.map((p: PhotosDetailSetorRiwayat) => p.url)
      ),
      isMoneyDeposit,
      formatPriceRP,
      onPreview,
      onClosePreview
    };
  }
});
</script>
