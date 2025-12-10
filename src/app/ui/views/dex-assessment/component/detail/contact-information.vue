<template>
  <Card class="p-4">
    <Title label="Informasi Kontak" />
    <div class="grid grid-cols-8 my-4 gap-y-5 gap-x-4">
      <DataWrapper class="col-span-2" label="Kurir">
        <div class="flex flex-col gap-y-1">
          <div class="flex flex-row gap-x-1">
            <p class="font-normal text-14px text-gray-lp-600">Nama</p>
            <p class="font-normal text-14px text-black-lp-100">
              : {{ data.daDeliveryCourierName || "-" }}
            </p>
          </div>
          <div class="flex flex-row gap-x-1">
            <p class="font-normal text-14px text-gray-lp-600">Kontak</p>
            <div
              class="flex gap-x-1 flex-row items-center font-normal text-14px text-black-lp-100"
            >
              :
              <Icons
                v-if="data.daDeliveryCourierPhone"
                name="whatsapp"
                class="cursor-pointer w-5 h-5"
                style="color: #36b37e"
                @click="goToWhatsapp(data.daDeliveryCourierPhone)"
              />
              {{ data.daDeliveryCourierPhone || "-" }}
            </div>
          </div>
        </div>
      </DataWrapper>
      <DataWrapper class="col-span-2" label="Konsol">
        <div class="flex flex-col gap-y-1">
          <div class="flex flex-row gap-x-1">
            <p class="font-normal text-14px text-gray-lp-600">Nama</p>
            <p class="font-normal text-14px text-black-lp-100">
              : {{ data.daAssignedPartnerName || "-" }}
            </p>
          </div>
          <div class="flex flex-row gap-x-1">
            <p class="font-normal text-14px text-gray-lp-600">Kontak</p>

            <div
              class="flex gap-x-1 flex-row items-center font-normal text-14px text-black-lp-100"
            >
              :
              <Icons
                v-if="data.daAssignedPartnerPhone"
                name="whatsapp"
                class="cursor-pointer w-5 h-5"
                style="color: #36b37e"
                @click="goToWhatsapp(data.daAssignedPartnerPhone)"
              />
              {{ data.daAssignedPartnerPhone || "-" }}
            </div>
          </div>
        </div>
      </DataWrapper>
      <DataWrapper class="col-span-2" label="Kapten Kurir">
        <div class="flex flex-col gap-y-1">
          <div class="flex flex-row gap-x-1">
            <p class="font-normal text-14px text-gray-lp-600">Nama</p>
            <p class="font-normal text-14px text-black-lp-100">
              : {{ data.daDeliveryCaptainCourierName || "-" }}
            </p>
          </div>
          <div class="flex flex-row gap-x-1">
            <p class="font-normal text-14px text-gray-lp-600">Kontak</p>
            <div
              class="flex gap-x-1 flex-row items-center font-normal text-14px text-black-lp-100"
            >
              :
              <Icons
                v-if="data.daDeliveryCaptainCourierPhone"
                name="whatsapp"
                class="cursor-pointer w-5 h-5"
                style="color: #36b37e"
                @click="goToWhatsapp(data.daDeliveryCaptainCourierPhone)"
              />
              {{ data.daDeliveryCaptainCourierPhone || "-" }}
            </div>
          </div>
        </div>
      </DataWrapper>
      <DataWrapper class="col-span-2" label="Penerima">
        <div class="flex flex-col gap-y-1">
          <div class="flex flex-row gap-x-1">
            <p class="font-normal text-14px text-gray-lp-600">Nama</p>
            <p class="font-normal text-14px text-black-lp-100">
              : {{ data.daRecipientName || "-" }}
            </p>
          </div>
          <div class="flex flex-row gap-x-1">
            <p class="font-normal text-14px text-gray-lp-600">Kontak</p>
            <div
              class="flex gap-x-1 flex-row items-center font-normal text-14px text-black-lp-100"
            >
              :
              <Icons
                v-if="data.daRecipientPhone"
                name="whatsapp"
                class="cursor-pointer w-5 h-5"
                style="color: #36b37e"
                @click="goToWhatsapp(data.daRecipientPhone)"
              />
              {{ data.daRecipientPhone || "-" }}
            </div>
          </div>
        </div>
      </DataWrapper>
      <DataWrapper class="col-span-2" label="Pengirim">
        <div class="flex flex-col gap-y-1">
          <div class="flex flex-row gap-x-1">
            <p class="font-normal text-14px text-gray-lp-600">Nama</p>
            <p class="font-normal text-14px text-black-lp-100">
              : {{ data.daSenderName || "-" }}
            </p>
          </div>
          <div class="flex flex-row gap-x-1">
            <p class="font-normal text-14px text-gray-lp-600">Kontak</p>

            <div
              class="flex gap-x-1 flex-row items-center font-normal text-14px text-black-lp-100"
            >
              :
              <Icons
                v-if="data.daSenderPhone"
                name="whatsapp"
                class="cursor-pointer w-5 h-5"
                style="color: #36b37e"
                @click="goToWhatsapp(data.daSenderPhone)"
              />
              {{ data.daSenderPhone || "-" }}
            </div>
          </div>
        </div>
      </DataWrapper>
    </div>
  </Card>
</template>
<script lang="ts">
import { DexAssessmentData } from "@/domain/entities/DexAssessment";
import { Options, prop, Vue } from "vue-class-component";

class Props {
  data = prop<any>({
    default: new DexAssessmentData(),
  });
}
@Options({
  components: {},
})
export default class ContactInformationSection extends Vue.with(Props) {
  goToWhatsapp(phoneNumber: string) {
    const phoneFormat = phoneNumber?.replace(/\+/g, "").slice(1, phoneNumber.length);
    window.open(`https://api.whatsapp.com/send?phone=62${phoneFormat}`, "_blank");
  }
}
</script>
