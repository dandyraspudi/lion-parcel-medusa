<template>
  <!-- Topup Approval -->
  <ModalV2
    title="Status Laporan Kendala"
    :onClose="onClose"
    v-if="modalStatus"
    :showFooter="false"
  >
    <template #content>
      <div class="w-full">
        <div class="flex gap-y-2 flex-col pb-2">
          <DataWrapper label="No. Kendala" :value="detailData.caseNumber ? detailData.caseNumber : detailData.ticketNoSf" />
          <DataWrapper
            label="Genesis ID"
            :value="detailData.ticketNoGenesis"
          />
          <DataWrapper
            :customStyleValue="`my-1 font-normal break-words text-red-lp-100`"
            label="STT Bermasalah"
            :value="detailData.sttOrShipmentNo"
          />
          <DataWrapper
            label="Kategori"
            :value="detailData.category"
          />
        </div>
        <div class="flex flex-row justify-center gap-x-10 py-3 px-10 border-2 border-black-lp-200-opacity-50 rounded-lg">
            <div class="flex flex-row py-3 w-full gap-2 items-start">
                <div class="flex items-start">
                  <Icons name="profile-gray" class="text-gray-lp-600 w-4" />
                </div>
                <div class="flex flex-col">
                    <p :class="`w-1/2 pb-1 text-gray-lp-600 text-${fontSize}px`">Pengirim</p>
                    <p class="font-semibold text-14px text-gray-lp-300">
                      {{detailData.senderName}}, {{detailData.senderPhoneNumber}}
                    </p>
                    <DataWrapper
                        :value="detailData.senderAddress"
                    />
                </div>
            </div>
            <div class="h-fit vertical-line"></div>
            <div class="flex flex-row py-3 gap-2 w-full items-start">
                <div class="flex items-start">
                  <Icons name="location-gray" class="text-gray-lp-600 w-4" />
                </div>
                <div class="flex flex-col">
                    <p :class="`w-1/2 pb-1 text-gray-lp-600 text-${fontSize}px`">Penerima</p>
                    <p class="font-semibold text-14px text-gray-lp-300">
                      {{detailData.recipientName}}, {{detailData.recipientPhoneNumber}}
                    </p>
                    <DataWrapper
                        :value="detailData.recipientAddress"
                    />
                </div>
            </div>
        </div>
        <div class="flex flex-col mt-4" v-for="(item, index) in detailData.statusHistory.slice().reverse()" :key="index">
            <div class="flex flex-row gap-2 items-start">
                <div class="flex flex-col items-center gap-3">
                    <div :class="index === 0 ? `bg-red-lp-100 p-1 rounded-md` : `bg-gray-lp-1300 p-1 rounded-md`">
                        <Icons v-if="index+1 !== detailData.statusHistory.length" name="task-white" class="w-5" />
                        <Icons name="send-white" :class="detailData.statusHistory.length > 1 ? 'text-gray-lp-1300 w-5' : 'text-red-lp-100 w-5'" v-else />
                    </div>
                    <div v-if="index+1 !== detailData.statusHistory.length" class="vertical-line-connector"></div>
                </div>
                <DataWrapper
                    :label="formatDate(item.statusHistoryCreatedAt)"
                    class="w-1/3"
                    v-if="index+1 !== detailData.statusHistory.length"
                    :value="detailData.caseOwner ? `${item.statusHistoryDescription} (Nama CS: ${detailData.caseOwner})` : item.statusHistoryDescription"
                />
                <DataWrapper
                    :label="formatDate(item.statusHistoryCreatedAt)"
                    v-else
                    class="w-1/3"
                    :value="item.statusHistoryDescription"
                />
            </div>
        </div>
      </div>
    </template>
  </ModalV2>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Vue, Options, prop } from "vue-class-component";
import {
  formatDate,
} from "@/app/infrastructures/misc/Utils";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import UploadImage from "@/app/ui/components/upload-image/index.vue";
import { PusatResolusiController } from "@/app/ui/controllers/PusatResolusiController";
import { ModalStatusRequest } from "@/data/payload/api/PusatResolusiApiRequest";
import ProfileGray from "@/app/ui/components/lp-icon/svgs/profile-gray.vue";
import LocationGray from "@/app/ui/components/lp-icon/svgs/location-gray.vue";
import TaskWhite from "@/app/ui/components/lp-icon/svgs/task-white.vue";
import SendWhite from "@/app/ui/components/lp-icon/svgs/send-white.vue";
import { PusatResolusiModalStatusData } from "@/domain/entities/PusatResolusi";

class Props {
  fontSize = prop<number>({
    default: 12,
    type: Number
  });
  noTicket = prop<string>({
    type: String
  });
}

@Options({
  components: {
    Title,
    UploadImage,
    ProfileGray,
    LocationGray,
    TaskWhite,
    SendWhite
  }
})
export default class ModalStatusPusatResolusi extends Vue.with(Props) {

  formatDate(date: string) {
    return formatDate(date).replace(",", " -");
  }

  handleStatusMsg(status: string, name: string) {
    let message = "";
    switch (status) {
        case "new":
        message = "Laporan kendala telah dikirim";
        break;
        case "in_handling":
        message = `Laporan kendala dalam penanganan (Nama CS: ${name})`;
        break;
        default:
        break;
    }
    return message
  }

  get modalStatus() {
    const isShow = PusatResolusiController.getModalStatus;
    if(isShow) {
      this.getDetail();
    }
    return isShow;
  }

  onClose() {
    PusatResolusiController.setModalStatus(false);
  }
  
  detailData = new PusatResolusiModalStatusData();
  async getDetail() {
    this.detailData =  await PusatResolusiController.modalStatusController(new ModalStatusRequest({
      ticketNoSf: this.noTicket
    }));
  }
}
</script>
