<template>
  <div class="h-screen">
    <Dialog v-model="visible" customBody="p-4">
      <template #header>
        <div
          class="flex justify-between items-center px-4 py-4 border-b border-gray-200"
        >
          <div class="flex flex-col">
            <h2 class="text-xl font-semibold text-black-lp-300">
              Berhasil setor {{ isSetorUang ? "uang" : "paket" }}
            </h2>
            <span class="text-sm text-black-lp-100 font-semibold">
              {{ formattedDate }}
              <span class="font-normal">oleh</span> {{ data.updatedByName }}
            </span>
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
            v-if="isSetorUang"
            class="flex flex-col gap-y-1 text-sm text-gray-lp-2700 w-1/2"
          >
            <span class="font-medium">
              Nominal uang
            </span>

            <span class="text-base font-semibold text-red-lp-100">
              {{ formatPriceRP(data.amount) }}
            </span>
          </div>

          <div class="flex flex-col gap-y-1 text-sm text-gray-lp-2700 w-auto">
            <span class="font-medium">
              Total STT
            </span>

            <span class="text-base font-semibold text-red-lp-100">
              {{ data.stt.length }} STT
              <span class="font-normal"> ({{ data.totalPiece }} koli) </span>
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

        <div class="flex flex-col gap-y-1 text-sm text-gray-lp-2700">
          <span class="font-medium">
            Catatan
          </span>

          <span class="text-sm font-semibold text-black-lp-200 break-all">
            {{ data.note || "-" }}
          </span>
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
                {{ isSetorUang ? "No. STT" : "No. STT/Shipment" }}
              </th>
              <th class="p-4 text-left">
                {{ isSetorUang ? "Layanan" : "Last Status" }}
              </th>
              <th class="p-4 text-left">
                {{ isSetorUang ? "Nominal" : "Koli" }}
              </th>
              <th class="p-4 text-left">Bukti setor</th>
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
                  {{ isSetorUang ? item.codType.replace("_", " ") : item.lastStatus }}
                </td>
                <td class="p-4">
                  {{
                    isSetorUang ? formatPriceRP(item.amount) : item.totalPiece
                  }}
                </td>
                <td
                  class="p-4 text-right"
                  :class="{
                    'rounded-br-xl': index === data.stt.length - 1
                  }"
                >
                  <div class="flex">
                    <button
                      class="font-bold text-blue-lp-700 underline w-max"
                      @click="() => onOpenProof(item)"
                    >
                      Lihat bukti
                    </button>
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

    <PopupDepositDetail
      v-model="isSeeProof"
      :data="selectedData"
      @update:modelValue="onCloseProof"
      :typeDeposit="isSetorUang ? 'uang' : 'paket'"
    />
  </div>
</template>

<script lang="ts">
import {
  FAILED_ERROR,
  formatPriceRP,
  parsingErrorResponse
} from "@/app/infrastructures/misc/Utils";
import PreviewImagePod from "../../shipment/tracking-stt-cargo/tracking-stt-tab/component/preview-image-pod.vue";
import {
  CourierHistory,
  CourierSttHistory,
  DetailDepositRiwayat,
  PhotosDetailSetorRiwayat
} from "@/domain/entities/CodReconcile";
import { computed, defineComponent, PropType, ref } from "vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import moment from "moment";
import { configDates } from "@/app/infrastructures/misc/common-library/modules/Date";
import PopupDepositDetail from "./popup-deposit-detail.vue";
import { CodReconcileController } from "@/app/ui/controllers/CodReconcileController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";

export default defineComponent({
  name: "PopupBerhasilSetorPaket",
  props: {
    modelValue: { type: Boolean, required: true },
    isSetorUang: { type: Boolean, default: false },
    data: {
      type: Object as PropType<CourierHistory>,
      default: () => new CourierHistory()
    }
  },
  emits: ["update:modelValue", "see-proof"],
  components: { PreviewImagePod, PopupDepositDetail },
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

    const isSeeProof = ref(false);
    const selectedData = ref(new DetailDepositRiwayat());
    const onOpenProof = async (item: CourierSttHistory) => {
      if (!item.settlementId) {
        MainAppController.showMessageModal(
          new ModalMessageEntities({
            title: "Belum ada riwayat setor dari Driver App",
            image: "circle-error",
            textSuccess: "OK",
            onSubmit: MainAppController.closeMessageModal
          })
        );
        return;
      }

      try {
        MainAppController.showLoading();
        const res = await CodReconcileController.getTaskSettlementCourierDetail(
          item.settlementId
        );

        selectedData.value = new DetailDepositRiwayat({
          ...res,
          totalStt: res.stt.length,
          recipientName: res.personName,
          recipientLocation: res.location,
          paymentMethod: res.paymentMethod,
          photos: res.proofUrls.map(
            (url) =>
              new PhotosDetailSetorRiwayat({
                url
              })
          ),
          stt: res.stt
        });

        visible.value = false;
        isSeeProof.value = true;
      } catch (error) {
        MainAppController.showErrorMessage(
          parsingErrorResponse(
            error,
            "Gagal mengambil data setllement",
            onOpenProof
          )
        );
      } finally {
        MainAppController.closeLoading();
      }
    };

    const onCloseProof = () => {
      isSeeProof.value = false;
      visible.value = false;
    };

    const formattedDate = computed(() => {
      if (!props.data.updatedAt) return "-";

      const timezone =
        AccountController.accountData.account_type_detail.partnerLocation?.city
          ?.timezone;
      const utcOffset = timezone.replace("GMT+", "+0").replace(":", "");
      const tzName = configDates(timezone)["id"];

      const formatDate = moment(props.data.updatedAt)
        .utcOffset(utcOffset)
        .format("DD MMM YYYY, HH.mm");

      return `${formatDate} ${tzName}`;
    });

    return {
      visible,
      isPreviewPhotos,
      formattedDate,
      previewPhotos: computed(() =>
        props.data.photos.map((p: PhotosDetailSetorRiwayat) => p.url)
      ),
      isSeeProof,
      selectedData,
      onOpenProof,
      onCloseProof,
      formatPriceRP,
      onPreview,
      onClosePreview
    };
  }
});
</script>
