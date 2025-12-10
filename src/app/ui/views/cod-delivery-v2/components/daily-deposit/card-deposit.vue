<template>
  <div class="w-full">

    
    
    <div class="flex justify-between items-center mb-2">
      <h3 class="font-semibold text-gray-lp-300 text-base">
        Setoran masuk ({{ deposits.length }})
      </h3>
      <div class="flex gap-2">
        <button @click="scrollLeft" class="px-2 rounded-full style-button">
          <img
            src="@/app/ui/assets/svg/icon-arrow-left.svg"
            class="w-1.5 h.1.5 cursor-pointer"
            alt="close-icon"
          />
        </button>
        <button @click="scrollRight" class="px-2 rounded-full style-button">
          <img
            src="@/app/ui/assets/svg/icon-arrow-right.svg"
            class="w-1.5 h.1.5 cursor-pointer"
            alt="close-icon"
          />
        </button>
      </div>
    </div>

    <!-- empty state -->
     <div v-if=" deposits.length === 0" class="w-full h-full">
      <div
        class="w-full h-full justify-center items-center flex flex-col mx-auto text-12px xxl:text-14px overflow-hidden border-t border-gray-lp-200"
      >
        <img
          src="@/app/ui/assets/svg/noData_empty.svg"
          class="w-32 mt-8 mx-auto"
          alt="noData_empty"
        />
        <p class="text-gray-lp-300 py-2">
          Belum ada data setoran masuk
        </p>
      </div>
    </div>
    <div
     v-else
      ref="scrollContainer"
      class="flex overflow-x-auto scroll-smooth gap-4 pb-2"
    >
      <div
        v-for="(item, index) in deposits"
        :key="index"
        class="min-w-[280px] flex-shrink-0 rounded-xl"
      >
        <div
          class=" flex flex-row gap-4 justify-between items-baseline h-16  bg-gradient-to-r from-red-lp-1300 to-red-lp-2300 p-2 mb-2 rounded-2xl"
        >
          <div v-if="type == 'uang'" class="text-red-lp-100 font-semibold text-base">
            {{ formatPriceRP(item.totalAmount) }}
          </div>
          <div  v-else class="text-red-lp-100 font-semibold text-base">
            {{ item.stt.length }} STT
          </div>
          <div class="text-gray-lp-300 font-medium text-sm ">
            {{ formatDateToString(item.createdAt) }} 
          </div>
        </div>

        <div class="border border-gray-lp-1400 rounded-2xl bg-white p-2 -mt-9">
          <div class="flex flex-row gap-2 justify-between items-baseline">
            <div class="text-gray-lp-300 font-semibold text-sm mb-2">
              {{ type == 'uang' ? item.stt.length  : item.totalPiece  }} {{ type == 'uang' ? 'STT' : 'Koli' }}
            </div>
            <div class="flex gap-2 items-center justify-between">
              <button
                class="text-blue-lp-800 text-sm font-semibold cursor-pointer"
                @click="openPopup(item)"
              >
                Lihat detail
              </button>

              <span class="text-xs text-gray-500">{{
                item.sttCountText || ""
              }}</span>
            </div>
          </div>
          <div class="flex gap-2 mb-2 overflow-hidden">
            <div
              v-for="(photo, i) in item.proofUrls"
              :key="i"
              class="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 cursor-pointer"
              @click="onPreview(item.proofUrls)"
            >
              <img
                :src="photo"
                class="object-cover w-full h-full"
                alt="bukti setor"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Preview Image Modal -->
    <PreviewImagePod
      v-if="isPreviewPhotos"
      :data="previewPhotos"
      :onClose="onClosePreview"
    />
  </div>
  <!-- Popup Deposit Detail -->
  <PopupDepositDetail
    v-model="showPopup"
    :typeDeposit="type"
    :data="selectedDeposit"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import {
  formatDate,
} from "@/app/infrastructures/misc/Utils";
import PopupDepositDetail from "@/app/ui/views/cod-delivery-v2/components/popup-deposit-detail.vue";
import PreviewImagePod from "@/app/ui/views/shipment/tracking-stt-cargo/tracking-stt-tab/component/preview-image-pod.vue";

import {
  TaskSetllementCourier,
  SttDetailSetorRiwayat,
  PhotosDetailSetorRiwayat,
  DetailDepositRiwayat
} from "@/domain/entities/CodReconcile";

@Options({
  components: { PreviewImagePod, PopupDepositDetail },
  props: {
    deposits: {
      type: Array as () => TaskSetllementCourier[],
      default: () => []
    },
    type: {
      type: String,
      default: 'uang'
    }
  }
})
export default class CardDeposit extends Vue {
  // props
  deposits!: TaskSetllementCourier[];

  // local state
  showPopup = false;
  isPreviewPhotos = false;
  previewPhotos: string[] = [];
  selectedDeposit: DetailDepositRiwayat | null = null;

  // preview image handlers
  onPreview(photos: Array<string | PhotosDetailSetorRiwayat>) {
    this.previewPhotos = photos
      .map((p: string | PhotosDetailSetorRiwayat) =>
        typeof p === "string"
          ? p
          : (p && (p as PhotosDetailSetorRiwayat).url) || ""
      )
      .filter((u) => !!u);
    this.isPreviewPhotos = true;
  }

  onClosePreview() {
    this.isPreviewPhotos = false;
  }

  // utils
  formatPriceRP(value: number) {
    return value ? `Rp${value.toLocaleString("id-ID")}` : "";
  }

  // scroll controls
  scrollLeft() {
    const container = this.$refs.scrollContainer as HTMLElement | null;
    if (container) container.scrollBy({ left: -250, behavior: "smooth" });
  }

  scrollRight() {
    const container = this.$refs.scrollContainer as HTMLElement | null;
    if (container) container.scrollBy({ left: 250, behavior: "smooth" });
  }

  // open popup detail with typed dummy structure using entities
  openPopup(item: TaskSetllementCourier) {
    const photosEntities = (item.proofUrls || []).map((img: any) => {
      if (img instanceof PhotosDetailSetorRiwayat) return img;
      if (img && typeof img === "object" && "url" in img) {
        return new PhotosDetailSetorRiwayat({ url: (img as any).url || "" });
      }

      if (typeof img === "string") {
        return new PhotosDetailSetorRiwayat({ url: img });
      }

      return new PhotosDetailSetorRiwayat({ url: "" });
    });

    const sttEntities = (item.stt || []).map(
      (stt: any) =>
        new SttDetailSetorRiwayat({
          sttNo: stt.sttNo || '',
          lastStatus: stt.lastStatus || '',
          isReconciled: stt.isReconciled ?? true,
          totalAmount: stt.totalAmount || 0,
          totalPiece: stt.totalPiece || 0,
          codType: stt.codType || '',
        })
    );

    this.selectedDeposit = new DetailDepositRiwayat({
      createdAt: item.createdAt || '',
      totalAmount: item.totalAmount || 0,
      totalPackage: item.stt.length || 0,
      totalPiece: item.stt.length || 0,
      photos: photosEntities,
      stt: sttEntities,
      recipientName: item.personName,
      recipientLocation: item.location,
      paymentMethod: item.paymentMethod
    });

    this.showPopup = true;
  }

  formatDateToString(dateString: string): string {
    const date = new Date(dateString);
    const options = {
      day: '2-digit',
      month: 'short', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Jakarta'
    };

    const formattedDate = date.toLocaleDateString('id-ID', options as any);
    return `${formattedDate} WIB`;
  }

}
</script>

<style scoped>
::-webkit-scrollbar {
  display: none;
}
.style-button {
  box-shadow: 0px 1px 4px 0px #1a142126;
  border: 1px solid var(--Pensive3, #ebebeb);
  width: 26px;
  height: 26px;
}
</style>
