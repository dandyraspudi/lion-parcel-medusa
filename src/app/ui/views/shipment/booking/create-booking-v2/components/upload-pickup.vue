<template>
  <ModalV2
    v-if="modelValue"
    title="Upload bukti foto pick up"
    :onClose="onClose"
    :showFooter="false"
    width="w-667px"
    titlePadding="p-5"
    contentPadding="p-5"
    footerPadding="px-5 pb-5 pt-2"
  >
    <template #content>
      <div class="flex flex-col gap-y-4">
        <p class="text-black-lp-300 text-base">
          Anda harus upload bukti foto untuk melanjutkan proses booking
          <span class="font-bold">
            (BKD)
          </span>
          karena status terakhir shipment
          <span class="font-bold">
            {{ detail.shipmentId }} ({{ detail.statusAlgo }}).
          </span>
        </p>

        <DataWrapper label="Bukti Foto">
          <div class="flex flex-wrap gap-2 items-center">
            <template v-for="(_, index) in form.proofFiles" :key="index">
              <UploadImageTiny
                accept="image/png, image/jpg, image/jpeg"
                :title="`Foto ${index + 1}`"
                titleSize="10"
                v-model:modelValue="form.proofFiles[index]"
                :maxSize="5"
                isShipmentBooking
                :shipmentData="form"
                @preview="onPreview"
                @upload="onUpload"
                :latLon="latLon"
              />
            </template>

            <LpButton
              v-if="form.proofFiles.length < maxFiles"
              accept="image/png, image/jpg, image/jpeg"
              textColor="white"
              iconV2
              iconLeft="plus-icon"
              rounded
              compact
              @click="onAdd"
            />
          </div>

          <p class="text-12px text-gray-lp-600 mt-3">
            Bukti berupa foto paket saat di pick up. Maks. file: 5 MB, Format:
            jpg, jpeg, png.
          </p>
        </DataWrapper>

        <div class="flex items-center justify-end gap-x-4 pt-4">
          <LpButton
            title="Batalkan"
            @click="onClose"
            outline
            textColor="red-lp-100"
          />

          <LpButton
            text-color="white"
            title="Kirim"
            @click="onSend"
            :disabled="disabled"
          />
        </div>
      </div>
    </template>
  </ModalV2>

  <ImagePreview
    v-model:modelValue="isPreviewImage"
    single
    :image="imagePreview"
    classes="object-contain"
    @close="() => (isPreviewImage = false)"
  />
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import ImagePreview from "@/app/ui/components/image-preview/index.vue";
import { ProofPickup } from "@/domain/entities/ShipmentBooking";
import { BookingController } from '@/app/ui/controllers/BookingController';

class Props {
  modelValue = prop<boolean>({
    default: false,
    type: Boolean
  });
  detail = prop<ProofPickup>({
    type: Object,
    required: true,
    default: new ProofPickup({
      shipmentId: "B12356KHJZS",
      statusAlgo: "CRROTW"
    })
  });
  maxFiles = prop<number>({
    default: 4,
    type: Number
  });
}

@Options({
  name: "UploadPickup",
  emits: ["update:modelValue", "send"],
  components: {
    ImagePreview
  },
  watch: {
    modelValue(open) {
      if (open) {
        this.setGeolocation();
      }
    }
  }
})
export default class UploadPickup extends Vue.with(Props) {
  form = new ProofPickup({ ...this.detail });
  imagePreview = "";
  isPreviewImage = false;
  payloadImage: any[] = [];
  latLon = ""

  get disabled() {
    return !this.form.proofFiles.every(item => item);
  }

  onClose() {
    this.payloadImage = [];
    this.$emit("update:modelValue", false);
    BookingController.clearShipmentIdList();
    BookingController.setGenerate(false);
    this.form = new ProofPickup();
  }
  onAdd() {
    this.form.proofFiles.push(null);
  }
  onPreview(image: string) {
    this.imagePreview = image;
    this.isPreviewImage = true;
  }
  onUpload(file: any) {
    this.payloadImage.push(file.file);
  }
  onSend() {
    this.$emit("send", this.payloadImage);
    this.$emit("update:modelValue", false);
    this.form = new ProofPickup();
  }

  async setGeolocation() {
    this.latLon = await this.getGeoLocation();
  }
  
  async getGeoLocation(): Promise<string> {
    return new Promise((resolve) => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position: any) => {
          resolve(`${position.coords.latitude}, ${position.coords.longitude}`)
        }, () =>{ 
          resolve("")
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        });
      } else {
        resolve("")
        return 
      }
    })
  }
}
</script>
