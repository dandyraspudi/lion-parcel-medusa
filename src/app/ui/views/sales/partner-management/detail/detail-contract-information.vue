<template>
  <div class="space-y-6 ml-4">
    <Title label="Periode Kontrak" />
    <div class="flex gap-y-6 flex-row flex-wrap">
      <div class="w-6/12 space-y-6">
        <DataWrapper
          class="w-full"
          label="Dimulai Dari"
          :value="formatDateWithoutTime(detailData.partnerStartContract)"
        />
      </div>
      <div class="w-6/12 space-y-6">
        <DataWrapper
          class="w-full"
          label="Sampai"
          :value="formatDateWithoutTime(detailData.partnerEndContract)"
        />
      </div>
    </div>

    <div class="flex gap-y-6 flex-row flex-wrap">
      <DataWrapper label="Berkas Pendukung" class="w-full">
        <div
          v-if="filesView.length > 1"
          :class="`${filesView.length > 5 ? 'grid grid-cols-5' : 'flex flex-row'} gap-3 mt-2`"
        >
          <div v-for="photo in filesView" :key="photo">
            <img
              v-if="photo.type.toLowerCase() === 'pdf'"
              :src="require(`@/app/ui/assets/images/default-pdf.jpeg`)"
              alt="file"
              class="rounded object-cover cursor-pointer"
              style="height: 104px; width: 104px"
              @click="() => onPreview(require(`@/app/ui/assets/images/default-pdf.jpeg`))"
            />
            <img
              v-else
              :src="photo.url"
              alt="file"
              class="rounded object-cover cursor-pointer"
              style="height: 104px; width: 104px"
              @click="() => onPreview(photo.url)"
            />
          </div>
        </div>
      </DataWrapper>
    </div>
  </div>
  <ImagePreview v-model="photoPreview" :data="photoPreviews" :image="photo" :isTerm="false" />
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";

class Props {
  detailData = prop<any>({
    type: Object,
    required: true,
  });
}

@Options({
  components: {
    Title,
  },
  props: {
    detailData: {
      type: Object,
      required: true,
    },
  },
})
export default class DetailContractInformation extends Vue.with(Props) {
  photoPreview = false;
  photo = "";
  onPreview(photo: string) {
    this.photo = photo;
    this.photoPreview = true;
  }

  get photoPreviews() {
    return this.detailData.partnerPosAttachFiles?.map((item: any) => {
      return {
        image: item,
        url: item,
      };
    });
  }

  get filesView() {
    const fileMap = this.detailData.partnerPosAttachFiles.map((item: string) => {
      const formatSplited = item.split(".")
      return {
        url: item,
        type: formatSplited[formatSplited.length - 1]
      }
    })

    return fileMap;
  }
}
</script>
