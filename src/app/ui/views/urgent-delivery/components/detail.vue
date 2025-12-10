<template>
  <ModalV2
    width="w-6/12"
    :showFooter="false"
    :onClose="() => close()"
    :title="data.rpdSttNo"
  >
    <template #content>
      <div class="w-full grid grid-cols-2 pb-4">
        <DataWrapper label="Tipe Permintaan" class="grid-cols-1">
          {{ data.rpdRequestType || "-" }}
        </DataWrapper>
        <DataWrapper label="Status Terakhir" class="grid-cols-1">
          {{ data.sttLastStatusId || "-" }}
        </DataWrapper>
      </div>
      <div class="w-full grid grid-cols-2 py-4">
        <DataWrapper label="Batas Waktu" class="grid-cols-1">
          {{ data.formatDeadline }}
        </DataWrapper>
        <DataWrapper label="Alasan" class="grid-cols-1">
          {{ data.rpdReason || "-" }}
        </DataWrapper>
      </div>
      <div class="w-full grid grid-cols-2 py-4">
        <DataWrapper label="Tanggal dibuat" class="grid-cols-1">
          <div>
            {{ data.formatCreatedAt }}
          </div>
          <div class="text-gray-lp-500">
            {{ data.rpdCreatedBy || "-" }}
          </div>
        </DataWrapper>
        <DataWrapper label="Tanggal diubah" class="grid-cols-1">
          <div>
            {{ data.formatUpdatedAt }}
          </div>
          <div class="text-gray-lp-500">
            {{ data.rpdUpdatedBy || "-" }}
          </div>
        </DataWrapper>
      </div>
      <div class="w-full grid grid-cols-2 py-4">
        <DataWrapper label="Link data pendukung" class="grid-cols-1">
          <div v-if="data.rpdLink.length > 0">
            <div v-for="(link, index) in data.rpdLink" :key="index" :class="`${index > 0 ? 'mt-2' : ''}`">
              <a :href="isValidLink(link)" target="_blank" class="underline text-blue-lp-700 pr-1"
              style="word-break: break-all; overflow-wrap: break-word;">
                {{ link }}
              </a>
            </div>
          </div>
          <div v-else>-</div>
        </DataWrapper>
        <DataWrapper label="Tujuan" class="grid-cols-1">
          {{ data.sttDestinationCity || "-" }}
        </DataWrapper>
      </div>
      <div class="w-full grid grid-cols-1 py-4">
        <DataWrapper label="Catatan" class="grid-cols-1">
          {{ data.rpdNotes || "-" }}
        </DataWrapper>
      </div>
      <div class="w-full grid grid-cols-1 py-4">
        <DataWrapper label="Bukti">
          <div v-if="data.rpdProofPhoto.length > 0" class="grid grid-cols-4 w-full gap-2">
            <div v-for="image in data.rpdProofPhoto" :key="image" class="">
              <img 
              :src="image" 
              alt="" 
              class="w-48 h-48 rounded-md"
              @click="() => onPreview(image)" />
            </div>
          </div>
          <div v-else>-</div>
        </DataWrapper>
      </div>
    <ImagePreview v-model="photoPreview" :data="photoPreviews" :image="photo" :isTerm="false" />
    </template>
  </ModalV2>
</template>

<script lang="ts">
import { UrgentDeliveryDetailData } from "@/domain/entities/UrgentDelivery";
import { PropType } from "vue";
import { Vue, prop } from "vue-class-component";

class Props {
  data = prop<UrgentDeliveryDetailData>({
    required: true,
    default: new UrgentDeliveryDetailData()
  })
  close = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function,
  });
}
export default class Detail extends Vue.with(Props) {
  photoPreview = false;
  photo = "";
  onPreview(photo: string) {
    this.photo = photo;
    this.photoPreview = true;
  }

  get photoPreviews() {
    return this.data.rpdProofPhoto.map((item: any) => {
      return {
        image: item,
        url: item
      }
    });
  }

  isValidLink(link: string) {
    const urlPattern = /^https?:\/\//i;
    return urlPattern.test(link) ? link : `http://${link}`;
  }
}
</script>
