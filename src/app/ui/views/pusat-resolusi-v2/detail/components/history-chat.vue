<template>
  <div id="conversation-container" class="overflow-auto pt-6 pb-4 flex-auto flex w-full history-chat-container">
    <div v-if="historyChatData.data.unreadCount && !errorState" class="w-full absolute top-0 p-2.5 flex flex-row rounded-b-xl bg-blue-lp-800 text-white text-sm justify-between items-center z-10">
      <div class="font-medium">{{ historyChatData.data.unreadCount }} pesan baru pada jam {{ getTime(historyChatData.data.firstUnreadMessageAt) }}.</div>
      <button class="font-bold underline cursor-pointer" @click="readUnreadMessage">Lihat pesan</button>
    </div>
    <div v-if="errorState" class="align-top pt-10 w-full">
      <EmptyState
        v-if="errorState === CLIENT_ERROR || errorState === INTERNAL_SERVER_ERROR"
        customClass="error-class"
        customHeaderMessage="Terjadi gangguan sistem"
        customMessage='Klik "Muat ulang" atau coba beberapa saat lagi.'
        icon="error-token-ngen"
        :buttonAction="{
          title: 'Muat ulang',
          textColor: 'white',
          fontWeight: 'semibold',
          iconLeft: 'reload-white',
          sizeIcon: '12px'
        }"
        @action="() => getHistoryChat()"
      />
      <EmptyState
        v-if="errorState === INTERNET_ERROR"
        icon="error-internet"
        customClass="error-class"
        customHeaderMessage="Jaringan internet terputus"
        customMessage='Periksa jaringan internal Anda lalu klik "Muat ulang".'
        :buttonAction="{
          title: 'Muat ulang',
          textColor: 'white',
          fontWeight: 'semibold',
          iconLeft: 'reload-white',
          sizeIcon: '12px'
        }"
        @action="() => getHistoryChat()"
      />
    </div>
    <div v-else class="w-full">
      <div v-if="isLoading" class="flex flex-col gap-8">
        <div class="flex flex-col gap-2">
          <Skeleton width="90%" />
          <Skeleton width="70%" />
          <Skeleton width="100%" />
          <Skeleton width="50%" />
        </div>
        <div class="flex flex-col gap-2">
          <Skeleton width="90%" />
          <Skeleton width="70%" />
          <Skeleton width="100%" />
          <Skeleton width="50%" />
        </div>
        <div class="flex flex-col gap-2">
          <Skeleton width="90%" />
          <Skeleton width="70%" />
          <Skeleton width="100%" />
          <Skeleton width="50%" />
        </div>
        <div class="flex flex-col gap-2">
          <Skeleton width="90%" />
          <Skeleton width="70%" />
          <Skeleton width="100%" />
          <Skeleton width="50%" />
        </div>
        <div class="flex flex-col gap-2">
          <Skeleton width="90%" />
          <Skeleton width="70%" />
          <Skeleton width="100%" />
          <Skeleton width="50%" />
        </div>
      </div>
      <div id="infinite-scroll-conversation-chat" />
      <div 
        v-for="(group, index) in groupedConversation"
        :key="index"
      >
        <div 
          class="flex flex-row items-center gap-3 relative"
          :class="{ 'mt-3' : index !== 0 }"
        >
          <div class="w-full" :class="`${group.isGroupingUnread && group.groupDateUnread && isHighlight ? 'bg-red-lp-100' : 'bg-gray-lp-1400'}`" style="height: 1px;"/>
          <div class="font-medium text-xs whitespace-nowrap text-center" :class="`${group.isGroupingUnread && group.groupDateUnread && isHighlight ? 'text-red-lp-100' : 'text-gray-lp-600'}`" >{{ group.date }}</div>
          <div class="w-full" :class="`${group.isGroupingUnread && group.groupDateUnread && isHighlight ? 'bg-red-lp-100' : 'bg-gray-lp-1400'}`" style="height: 1px;"/>
          <div v-if="group.isGroupingUnread && group.groupDateUnread && isHighlight" class="absolute font-medium text-xs text-white px-1 text-center bg-red-lp-100 rounded right-0">Baru</div>
        </div>
        <div 
          v-for="(conversation, index) in group.items"
          :key="index"
          :id="`conversation-element-${conversation.id}`"
        >
          <div
            class="mt-3"
          >
            <div 
              v-if="isCardView(conversation)"
              class="flex flex-row w-full p-1 gap-3"
              :class="`${ conversation.isMentioned && conversation.type === 'CHAT' ? 'bg-red-lp-1100 hover:bg-red-lp-2100 border-l-2 border-red-lp-100' : 'hover:bg-gray-lp-1000' }`"
            >
              <img
                v-if="conversation.type === 'ESCALATION_NOTE' || !conversation.createdByPartnerCode"
                src="@/app/ui/assets/images/cs_avatar.png"
                class="w-9 h-9 object-cover align-top rounded"
                alt="User"
              />
              <img
                v-else
                src="@/app/ui/assets/svg/user-avatar-square.svg"
                class="w-9 h-9 object-cover align-top"
                alt="User"
              />
              <div class="w-full">
                <div class="w-full flex flex-col text-sm gap-0.5 text-gray-lp-300">
                  <div class="w-full flex flex-row flex-wrap gap-x-1 font-semibold">{{ mapChatLabel(conversation) }}<div class="text-gray-lp-800 text-16px">•</div><div class="text-gray-lp-600 font-normal" v-sanitize-html="getTime(conversation.createdAt)"/></div>
                  <div 
                    v-if="conversation.type === 'ESCALATION_NOTE'"
                    class="flex flex-col p-2.5 rounded-xl border max-w-400px"
                    :class="`${ conversation.value.isSolved ? 'border-green-lp-300 bg-green-lp-1400' : 'border-purple-lp-400 bg-aqua-lp-600' }`"
                  >
                    <div class="mb-2.5 flex flex-row justify-between">
                      <div class="flex flex-row gap-x-1 items-center">
                        <Icons name="clipboard" :color="`${conversation.value.isSolved ? '#006644' : '#4F46A4'}`"/>
                        <div class="font-medium" :class="`${conversation.value.isSolved ? 'text-green-lp-200' : 'text-purple-lp-800'}`">Tugas eskalasi</div>
                      </div>
                      <div class="flex flex-row gap-x-1 items-center">
                        <div class="font-medium" :class="`${conversation.value.isSolved ? 'text-green-lp-400' : 'text-purple-lp-700'}`">{{ conversation.value.isSolved ? 'Selesai' : conversation.isMentioned ? 'Selesaikan kendala' : 'Dalam proses' }}</div>
                        <img 
                          v-if="conversation.value.isSolved"
                          src="@/app/ui/assets/svg/check-circle.svg"
                          class="w-6"
                          alt="check"
                        />
                        <Checkbox
                          v-else-if="conversation.isMentioned"
                          name="finish"
                          :id="index"
                          :v-model="false"
                          @click="onShowModalFinish"
                        />
                        <img 
                          v-else
                          src="@/app/ui/assets/svg/ics_o_clock2.svg"
                          class="w-6"
                          alt="clock"
                        />
                      </div>
                    </div>
                    <div class="mb-1 font-semibold text-gray-lp-300">{{ conversation.value.note }}</div>
                    <div class="font-medium text-gray-lp-600 inline">Dieskalasi ke: <div class="text-gray-lp-300 ml-1 inline" v-sanitize-html="getPartnerName(conversation)"/></div>
                  </div>
                  <div v-else>
                    <div v-if="conversation.type === 'CHAT'">
                      <div v-for="(mention, index) in conversation.value.mentions" :key="index" class="font-semibold text-red-lp-100 bg-red-lp-1100 inline-block mr-1">@{{mention.hubName ? mention.hubName + ' - ' : '' }}{{ mention.type === 'agent' ? 'Lion parcel' : mention.code }} - {{ mention.name }}</div>
                      <div class="inline ql-text" v-sanitize-html="conversation.value.message"/>
                    </div>
                    <div v-else class="flex flex-col">
                      <div class="inline font-semibold text-gray-lp-800" v-sanitize-html="conversation.value.title"/>
                      <div class="inline" v-sanitize-html="conversation.value.message"/>
                    </div>
                    <!-- Attachment Section -->
                    <div v-if="conversation.value.attachments.length > 0" class="space-y-2">
                      <div
                        class="flex flex-row flex-wrap gap-1 max-w-[calc((40px+0.25rem)*6)]"
                      >
                        <div
                          v-for="(item, index) in conversation.value.attachments"
                          :key="index"
                          class="relative"
                        >
                          <!-- Image Preview -->
                            <div class="relative border border-gray-lp-1400 rounded-lg p-1">
                              <!-- Image & Video Thumbnail Preview -->
                              <div v-if="isImageFile(item.ext.replace('.', ''))">
                                <template
                                  v-if="
                                    ['mp4', 'webm'].includes(
                                      item.ext.replace('.', '').toLowerCase()
                                    )
                                  "
                                >
                                  <div class="relative h-10 w-10">
                                    <video
                                      :src="item.url"
                                      class="h-10 w-10 object-cover rounded-lg cursor-pointer relative"
                                      preload="metadata"
                                      @click="() => openImagePreview(item, conversation)"
                                    ></video>
                                    <!-- Play Icon Overlay -->
                                    <img
                                      src="@/app/ui/assets/svg/icon-play-video.svg"
                                      alt="Play"
                                      class="absolute  left-1/4 top-1/4 mt-1 ml-2px -translate-x-1/2 -translate-y-1/2 h-4 w-4 cursor-pointer pointer-events-none"

                                    />
                                  </div>
                                </template>
                                <img
                                  v-else
                                  :src="item.url"
                                  :alt="item.name"
                                  class="h-10 w-10 object-cover rounded-lg cursor-pointer"
                                  @click="() => openImagePreview(item, conversation)"
                                />
                              </div>
                              <!-- MOV File Icon -->
                              <div
                                v-else-if="item.ext.replace('.', '').toLowerCase() === 'mov'"
                              >
                                <img
                                  :src="require(`@/app/ui/assets/svg/play-mov.svg`)"
                                  alt="MOV"
                                  class="h-10 w-10 object-cover rounded-lg cursor-pointer"
                                  @click="() => openInNewTab(item.url)"
                                />
                              </div>
                              <img
                                v-else
                                :src="
                                  'data:image/svg+xml;utf8,' +
                                    encodeURIComponent(
                                      `<svg viewBox='0 0 40 40' fill='none' xmlns='http://www.w3.org/2000/svg'><path fill-rule='evenodd' clip-rule='evenodd' d='M9.69462 0H24L36 12V34.7926C36 37.6711 33.5088 40 30.4403 40H9.57031C6.49114 40 4 37.6711 4 34.7926V5.20733C3.99995 2.32878 6.61539 0 9.69462 0Z' fill='${getFileColor(
                                        item.ext.replace('.', '')
                                      )}'/><path d='M24.0257 8.16V0L36 12H28.0171C24.4248 12 23.8593 9.44 24.0257 8.16Z' fill='white' fill-opacity='0.3'/></svg>`
                                    )
                                "
                                :alt="item.name"
                                class="h-10 w-10 object-cover rounded-lg cursor-pointer"
                                @click="() => downloadFile(item.url)"
                              />

                              <div v-if="!isImageFile(item.ext.replace('.', '')) && item.ext.replace('.', '').toLowerCase() !== 'mov'" class="">
                                <span
                                  class=" text-10px font-bold absolute bottom-3 transform left-1/2 -translate-x-1/2 cursor-pointer"
                                  :style="{
                                    color: item.ext.replace('.', '') === 'csv' ? '#626262' : '#ffffff'
                                  }"
                                  @click="() => downloadFile(item.url)"
                                >
                                {{ item.ext.replace(".", "").toUpperCase() }}
                                </span>
                              </div>
                            </div>
                          <!-- File Preview -->
                        </div>
                      </div>
                    </div>
                    <!-- Image Preview Modal -->
                    <ImagePreview
                      v-if="showImagePreview && showImageConversationId === conversation.id"
                      title="Lampiran"
                      :images="mapConversationImages(conversation)"
                      :title-images="mapConversationTitle(conversation)"
                      :initial-index="selectedImage"
                      @close="closeImagePreview"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div v-else class="w-full text-sm text-gray-lp-300">
              <div v-if="conversation.type === 'CS_AGENT_CHANGE'"
                class="w-full flex flex-row flex-wrap justify-center gap-x-1">Agen CS bertugas
                <div class="font-semibold" v-sanitize-html="conversation.value.oldAgent" /> dipindahkan ke
                <div class="font-semibold" v-sanitize-html="conversation.value.newAgent" />
                <div class="text-gray-lp-800 text-16px font-semibold">•</div>
                <div class="text-gray-lp-600" v-sanitize-html="getTime(conversation.createdAt)" />
              </div>
              <div v-else-if="conversation.type === 'PRIORITY_CHANGE'"
                class="w-full flex flex-row flex-wrap justify-center gap-x-1">Prioritas tiket diubah ke <div
                  class="font-semibold" :class="`${mappingListPriority(conversation.value.newPriority).color}`">{{
                    mappingListPriority(conversation.value.newPriority).label }}</div> oleh
                <div class="font-semibold" v-sanitize-html="conversation.createdName" />
                <div class="text-gray-lp-800 text-16px font-semibold">•</div>
                <div class="text-gray-lp-600" v-sanitize-html="getTime(conversation.createdAt)" />
              </div>
              <div v-else-if="conversation.type === 'CATEGORY_CHANGE'"
                class="w-full flex flex-row flex-wrap justify-center gap-x-1">Kategori kendala<div
                  class="font-semibold">"{{ conversation.value.oldCategory }}"</div> diubah ke <div
                  class="font-semibold">"{{ conversation.value.newCategory }}"</div> oleh
                <div class="font-semibold" v-sanitize-html="conversation.createdName" />
                <div class="text-gray-lp-800 text-16px font-semibold">•</div>
                <div class="text-gray-lp-600" v-sanitize-html="getTime(conversation.createdAt)" />
              </div>
              <div v-else-if="conversation.type === 'ESCALATE_DONE'"
                class="w-full flex flex-row flex-wrap justify-center gap-x-1">Tugas eskalasi
                <div class="font-semibold" v-sanitize-html="getPartnerName(conversation)" /> diselesaikan oleh
                <div class="font-semibold"
                  v-sanitize-html="conversation.createdBy ? userInformationLabel(conversation) : conversation.createdName" />
                <div class="text-gray-lp-800 text-16px font-semibold">•</div>
                <div class="text-gray-lp-600" v-sanitize-html="getTime(conversation.createdAt)" />
              </div>
              <div v-else-if="conversation.type === 'ESCALATE_TO'"
                class="w-full flex flex-row flex-wrap justify-center gap-x-1">Tiket <div
                  class="font-semibold text-purple-lp-700">dalam eskalasi</div> oleh
                <div class="font-semibold" v-sanitize-html="conversation.createdName" /> untuk <div
                  class="font-semibold">{{`${conversation.value.hubName ? conversation.value.hubName + ' - ' : '' } ${conversation.value.escalatePartnerCode} -
                  ${conversation.value.escalatePartnerName}` }}</div>
                <div class="text-gray-lp-800 text-16px font-semibold">•</div>
                <div class="text-gray-lp-600" v-sanitize-html="getTime(conversation.createdAt)" />
              </div>
              <div v-else class="w-full flex flex-row flex-wrap justify-center gap-x-1">Tiket
                <div class="font-semibold" :class="mapStatusTicket(conversation).style"
                  v-sanitize-html="mapStatusTicket(conversation).label" /> {{ mapStatusTicket(conversation).madeBy }}
                <div class="font-semibold" v-sanitize-html="userInformationLabel(conversation)" />
                <div class="text-gray-lp-800 text-16px font-semibold">•</div>
                <div class="text-gray-lp-600" v-sanitize-html="getTime(conversation.createdAt)" />
              </div>
            </div>
            <div 
              v-if="!group.isGroupingUnread && group.lastReadId === conversation.id && isHighlight"
              class="flex flex-row items-center relative mt-3"
            >
              <div class="w-full bg-red-lp-100" style="height: 1px;"/>
              <div class="absolute font-medium text-xs text-white px-1 text-center bg-red-lp-100 rounded right-0">Baru</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <ModalFinishIssue v-model="modalFinish" @submit="onSubmitFinish" />
  <ModalSuccessFinish v-model="modalSuccessFinish" :noIssue="caseNumber" />
</template>

<script lang="ts">
import { PusatResolusiV2Controller } from '@/app/ui/controllers/PusatResolusiV2Controller';
import { FinishIssuePusatResolusiV2Request, GetConversationRequest } from '@/data/payload/api/PusatResolusiV2ApiRequest';
import { Conversation, ConversationValueAttachment, HistoryChatResponse } from '@/domain/entities/PusatResolusiV2';
import { Options, prop, Vue } from 'vue-class-component';
import { dateToDateString, formatDate, parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import groupBy from "lodash/groupBy";
import ImagePreview from "@/app/ui/views/pusat-resolusi-v2/components/image-preview.vue";
import downloadFile from "@/app/infrastructures/misc/common-library/DownloadFile";
import fileNameFromUrl from "@/app/infrastructures/misc/common-library/FileNameFromUrl";
import fileExtensionFromUrl from "@/app/infrastructures/misc/common-library/FileExtensionFromUrl";
import Checkbox from 'primevue/checkbox';
import { CLIENT_ERROR, INTERNET_ERROR, INTERNAL_SERVER_ERROR } from '@/app/infrastructures/misc/Utils';
import { PusatResolusiV2Mapper } from '@/data/persistences/mappers/PusatResolusiV2Mapper';
import { lastTicketStatus, mappingListPriority } from '../../utils/status-mapping';
import { MainAppController } from '@/app/ui/controllers/MainAppController';
import ModalFinishIssue from './modal-finish-issue.vue';
import ModalSuccessFinish from "./modal-success-finish.vue";
import { AccountController } from '@/app/ui/controllers/AccountController';
import { getHubData } from '@/app/infrastructures/misc/Cookies';

class Props {
  detailId = prop<number>({
    required: true
  });
  websocket = prop<WebSocket>({
    required: true
  });
  caseNumber = prop<string>({
    required: true
  });
}

@Options({
  components: {
    ImagePreview,
    Checkbox,
    ModalFinishIssue,
    ModalSuccessFinish,
  },
  emits: [],
  watch: {
    websocket: {
      handler(ws: WebSocket) {
        ws.addEventListener("message", async event => {
          const mapper = new PusatResolusiV2Mapper();
          const conversation = mapper.convertHistoryChatResponseFromWebsocket(event.data)[0];

          if (this.isMounted) {
            await this.$nextTick();
            const id = this.historyChatData.data.conversations[this.historyChatData.data.conversations.length - 1]?.id;
            const element = document.getElementById("conversation-element-"+id);
            if (element) {
              setTimeout(() => {
                element.scrollIntoView({
                  behavior: "smooth",
                  block: "end",
                  inline: "end"
                });
              }, 100)
            }
            this.isMounted = false;
          }
          if (!conversation.type) return;
          this.websocketAction(conversation);
        })
      }
    }
  }
})

export default class HistoryChat extends Vue.with(Props) {
  CLIENT_ERROR = CLIENT_ERROR;
  INTERNAL_SERVER_ERROR = INTERNAL_SERVER_ERROR;
  INTERNET_ERROR = INTERNET_ERROR;
  
  showImagePreview = false;
  selectedImage = null as number | null;
  isLoading = false;
  errorState = "";
  isHighlight = false;
  mappingListPriority = mappingListPriority;
  isMounted = true;
  showImageConversationId = 0;
  historyChatData = new HistoryChatResponse()
  historyChatRealtimeData: Conversation[] = [];
  previousScrollHeightMinusScrollTop = 0;
  conversationContainerBottomOffset = 0;
  isAllConversationLoaded = false;
  
  // unread realtime logic: START
  isUnreadRealtime = false;
  realtimeLastReadId = 0;
  realtimeNewMessageId = 0;
  realtimeReadObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        this.realtimeReadObserver.unobserve(entry.target);
        const idSplit = entry.target.id.split("-");
        const convId = Number(idSplit[idSplit.length - 1]);
        if (convId > this.realtimeLastReadId) {
          this.realtimeLastReadId = convId;
        }
      }
    });
  });

  get allConversation() {
    return this.historyChatData.data.conversations.concat(this.historyChatRealtimeData)
  }

  get realtimeUnreadCount() {
    return this.allConversation
      .filter(item => item.id > this.realtimeLastReadId 
        && item.createdName !== AccountController.accountData.username
      )
      .length
  }
  // unread realtime logic: END

  async mounted() {
    await this.getHistoryChat();
    await this.$nextTick();
    this.handleInfiniteScroll();
  }

  unmounted() {
    window.dispatchEvent(new Event("unmount-history-chat"))
    this.lastReadObserver.disconnect();
    this.realtimeReadObserver.disconnect();
  }

  initHistoryChat(response: HistoryChatResponse) {
    if (!this.historyChatData.data.conversations.length) {
      this.historyChatData.data.unreadCount = response.data.unreadCount;
      this.historyChatData.data.lastReadId = response.data.lastReadId;
      this.historyChatData.data.lastReadAt = response.data.lastReadAt;
      this.historyChatData.data.firstUnreadMessageAt = response.data.firstUnreadMessageAt;
      this.isHighlight = response.data.unreadCount > 0;
    }
    // menyimpan last read id pertama kali
    const lastMessage = response.data.conversations.length - 1
    const lastMessageId = response.data.conversations[lastMessage]?.id || 0
    if (lastMessageId > this.realtimeLastReadId) {
      this.realtimeLastReadId = lastMessageId;
    }
  }

  get hubId() {
    return getHubData()?.hubId || "0";
  }

  async getHistoryChat() {
    if (this.isLoading) return;
    try {
      this.errorState = "";
      this.isLoading = true;
      const element = document.getElementById("conversation-container");
      if (element) {
        this.previousScrollHeightMinusScrollTop = element?.scrollHeight - element?.scrollTop
      }
      const response = await PusatResolusiV2Controller.getConversation({
        id: Number(this.detailId),
        params: new GetConversationRequest({
          limit: this.historyChatData.limit,
          beforeId: this.historyChatData.beforeId,
          hubId: this.hubId
        })
      });

      this.checkLoadedChat(response.data.conversations);

      this.historyChatData.beforeId = response.beforeId;
      this.historyChatData.limit = response.limit;
      this.historyChatData.totalRecords = response.totalRecords;
      const newConv = response.data.conversations.concat(this.historyChatData.data.conversations);
      this.$emit("update-conversation", newConv)

      this.initHistoryChat(response);

      this.historyChatData.data.conversations = newConv;
      if (element) {
        await this.$nextTick();;
        element.scrollTop = element.scrollHeight - this.previousScrollHeightMinusScrollTop;
      }

      this.observeUnreadMessage();
    } catch (error) {
      this._handleErrorGetTicketDetail(error);
    } finally {
      this.isLoading = false;
    }
  }

  get groupedConversation() {
    const conversations = this.allConversation;
    const groupedDataObject = groupBy(conversations, "groupDate");
    const data: any = [];
    const isGroupingUnread = dateToDateString(this.historyChatData.data.lastReadAt) !== dateToDateString(this.historyChatData.data.firstUnreadMessageAt) && this.historyChatData.data.firstUnreadMessageAt ? true : false;


    Object.entries(groupedDataObject).forEach(([date, items]) => {
      data.push({
        date: this.getDateLabel(date),
        items: items,
        lastReadId: this.historyChatData.data.lastReadId,
        lastReadAt: this.historyChatData.data.lastReadAt,
        firstUnreadMessageAt: this.historyChatData.data.firstUnreadMessageAt,
        unreadCount: this.historyChatData.data.unreadCount,
        isGroupingUnread: isGroupingUnread,
        groupDateUnread: this.historyChatData.data.firstUnreadMessageAt ? this.getDateLabel(this.historyChatData.data.firstUnreadMessageAt) === this.getDateLabel(date) : false
      });
    });

    return data;
  }

  websocketAction(conversation: Conversation) {
    const conversationContainer = document.getElementById("conversation-container");
    if (!conversationContainer) return;
    this.conversationContainerBottomOffset = conversationContainer.scrollHeight - conversationContainer.scrollTop - conversationContainer.clientHeight;

    const obj = {
      CS_AGENT_CHANGE: () => {
        this.pushConversation(conversation);
      },
      PRIORITY_CHANGE: () => {
        this.pushConversation(conversation);
      },
      STATUS_CHANGE: () => {
        this.pushConversation(conversation);

        if (lastTicketStatus.includes(conversation.value.status)) {
          this.historyChatData.data.conversations = this.historyChatData.data.conversations.map((conv) => {
            if (conv.type === "ESCALATION_NOTE") return { ...conv, value: { ...conv.value, isSolved: true } }
            return conv;
          })

          this.historyChatRealtimeData = this.historyChatRealtimeData.map((conv) => {
            if (conv.type === "ESCALATION_NOTE") return { ...conv, value: { ...conv.value, isSolved: true } }
            return conv;
          })
        }
      },
      CATEGORY_CHANGE: () => {
        this.pushConversation(conversation);
      },
      ESCALATION_NOTE: () => {
        this.pushConversation(conversation);
      },
      ESCALATE_DONE: () => {
        this.pushConversation(conversation);
        this.historyChatRealtimeData = this.historyChatRealtimeData.map(conv => {
          if (conv.id === conversation.value.escalateNoteConversationId) return { ...conv, value: { ...conv.value, isSolved: true } }
          return conv
        })
        this.historyChatData.data.conversations = this.historyChatData.data.conversations.map(conv => {
          if (conv.id === conversation.value.escalateNoteConversationId) return { ...conv, value: { ...conv.value, isSolved: true } }
          return conv
        })
      },
      DESCRIPTION: () => {
        this.pushConversation(conversation);
      },
      CHAT: () => {
        this.pushConversation(conversation);
      },
      ESCALATE_TO: () => {
        this.pushConversation(conversation);
      },
    } as any

    if (!obj[conversation.type]) return;
    obj[conversation.type]();

  }

  async pushConversation(conversation: Conversation) {
    this.historyChatRealtimeData.push(conversation);
    let offset = 40;
    const conversationContainer = document.getElementById("conversation-container");
    if (!conversationContainer) return;
    if (conversation.createdName === AccountController.accountData.username) {
      offset = 1000;
    } 
    const shouldScrollBottom = Math.abs(this.conversationContainerBottomOffset) <= offset;
    if (shouldScrollBottom) {
      await this.$nextTick();
      conversationContainer?.scrollTo({
        behavior: "smooth",
        top: conversationContainer.scrollHeight,
      })
    }
    // unread realtime logic: START
    await this.$nextTick();
    const convElement = document.getElementById(`conversation-element-${conversation.id}`)
    if (convElement) {
      this.realtimeReadObserver.observe(convElement)
    }
    this.updateRealtimeUnread(shouldScrollBottom)
    // unread realtime logic: END
  }

  async updateRealtimeUnread(isOnBottom: boolean) {
    await this.$nextTick();
    if (this.isHighlight && this.isUnreadRealtime) {
      this.historyChatData.data.unreadCount = this.realtimeUnreadCount;
      return
    }
    if (this.isHighlight || !this.realtimeUnreadCount) return
    if (!isOnBottom) {
      this.isHighlight = true;
      this.historyChatData.data.unreadCount = this.realtimeUnreadCount;
    }
    this.isUnreadRealtime = true;
    const lastReadIndex = this.allConversation.findIndex((item) => item.id === this.realtimeLastReadId)
    const firstNewMessage = this.allConversation[lastReadIndex + 1]
    this.historyChatData.data.firstUnreadMessageAt = firstNewMessage.createdAt;
    this.historyChatData.data.lastReadAt = this.allConversation[lastReadIndex].createdAt;
    this.lastReadObserver.disconnect();
    this.historyChatData.data.lastReadId = this.realtimeLastReadId;
    this.realtimeNewMessageId = firstNewMessage.id;
    const element = this.getConversationElement(this.realtimeLastReadId);
    if (element) {
      this.lastReadObserver.observe(element);
    }
  }
  
  public getDateLabel(inputDate: string) {
    const input = new Date(inputDate);
    const now = new Date();

    const inputDateOnly = new Date(input.getFullYear(), input.getMonth(), input.getDate());
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    if (inputDateOnly.getTime() === today.getTime()) {
      return 'Hari ini';
    }

    if (inputDateOnly.getTime() === yesterday.getTime()) {
      return 'Kemarin';
    }

    return dateToDateString(inputDate, true);
  }

  isCardView(conversation: Conversation) {
    const type = conversation.type;
    return type === "DESCRIPTION" || type === "ESCALATION_NOTE" || type === "CHAT"
  }

  mapStatusTicket(conversation: Conversation) {
    const status = conversation.value.status;
    const statusLabel: any = () => {
      const obj = {
        NEW: "baru",
        WORKING: "dalam proses",
        ESCALATED: "dalam eskalasi",
        "ON HOLD": "ditunda sementara",
        SOLVED: "sudah direspon",
        CLOSED: "ditutup",
        RESOLVED: "selesai",
        "DOCUMENT REQUIRED": "menunggu dokumen",
        "DOCUMENT RECEIVED": "dokumen diterima",
        INVESTIGATION: "dalam investigasi",
        INSURANCE: "diproses asuransi",
        "CUSTOMER CONFIRMATION": "konfirmasi customer",
        PAID: "dibayar",
        REJECT: "ditolak",
        RECONCILE: "rekonsiliasi"
      } as any
      return obj[status] ?? status;
    }
    const style: any = () => {
      const obj = {
        NEW: "text-blue-lp-500",
        WORKING: "text-yellow-lp-100",
        ESCALATED: "text-purple-lp-700",
        "ON HOLD": "text-gray-lp-300",
        SOLVED: "text-aqua-lp-500",
        CLOSED: "text-chocolate-lp-200",
        RESOLVED: "text-green-lp-200",
        "DOCUMENT REQUIRED": "text-gray-lp-300",
        "DOCUMENT RECEIVED": "text-gray-lp-300",
        INVESTIGATION: "text-gray-lp-300",
        INSURANCE: "text-pink-lp-600",
        "CUSTOMER CONFIRMATION": "text-gray-lp-300",
        PAID: "text-gray-lp-300",
        REJECT: "text-gray-lp-300",
        RECONCILE: "text-gray-lp-300"
      } as any
      return obj[status] ?? "";
    }
    const madeBy = status === "new" ? "dibuat oleh" : "oleh"
    return {
      label: statusLabel(),
      style: style(),
      madeBy: madeBy
    }
  }

  userInformationLabel(conversation: Conversation) {
    const createdName = conversation.createdName ? `${conversation.createdByPartnerCode ? ' - ' : ''}${conversation.createdName}` : ""
    return `${this.getPartnerName(conversation)}${createdName}`;
  }

  getPartnerName(conversation: Conversation) {
    const partnerInfo = `${conversation.createdByPartnerCode} - ${conversation.createdByPartnerName}`;
    return conversation.createdByPartnerCode
      ? conversation.value.hubName
        ? `${conversation.value.hubName} - ${partnerInfo}`
        : partnerInfo
      : "";
  }

  getTime(date: any) {
    return formatDate(date).split(", ")[1];
  }
    
  openImagePreview(item: ConversationValueAttachment, conversation: Conversation): void {
    const images = this.mapConversationImages(conversation);
    const index = images.findIndex(img => img === item.url);
    this.selectedImage = index;
    this.showImagePreview = true;
    this.showImageConversationId = conversation.id;
  }

  closeImagePreview(): void {
    this.showImagePreview = false;
    this.selectedImage = null;
    this.showImageConversationId = 0;
  }

  isImageFile(ext?: string): boolean {
    return ["png", "jpg", "jpeg", "gif", "webp", "mp4", "webm"].includes(ext?.toLowerCase() ?? "");
  }

  isPdfFile(ext?: string): boolean {
    return ext?.toLowerCase() === "pdf";
  }

  getFileColor(ext?: string): string {
    if (!ext) return "#EDEDED";

    const lowerExt = ext.toLowerCase();
    switch (lowerExt) {
      case "doc":
      case "docx":
        return "#155EEF";
      case "pdf":
        return "#AD0C00";
      case "xlsx":
        return "#016F3E";
      case "xls":
        return "#079455";
      case "csv":
        return "#EDEDED";
      default:
        return "#EDEDED";
    }
  }

  getFileExtension(filename: string): string {
    return filename.split('.').pop() || '';
  }

  downloadFile(url: string): void {
    downloadFile(url, fileNameFromUrl(url), fileExtensionFromUrl(url));
  }

  mapChatLabel(conversation: Conversation) {
    return conversation.type === "ESCALATION_NOTE" ? conversation.createdName : this.userInformationLabel(conversation);
  }

  _handleErrorGetTicketDetail(error: any) {
    if (!error.response) {
      this.errorState = INTERNET_ERROR;
      return;
    }
    if (error.response.status > 500) {
      this.errorState = CLIENT_ERROR;
      return;
    }

    this.errorState = INTERNAL_SERVER_ERROR;
  }

  async handleInfiniteScroll() {
    await this.$nextTick()
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (this.isAllConversationLoaded) return;
          this.getHistoryChat();
        }
      });
    }, {
      });

    const element = document.getElementById("infinite-scroll-conversation-chat");
    if (element) {
      observer.observe(element);
      window.addEventListener("unmount-history-chat", () => {
        observer.disconnect();
      })
    }

  }

   mapConversationImages(conversation: Conversation) {
    return conversation.value.attachments
      .filter((item) => this.isImageFile(item.ext))
      .map((item) => item.url)
  }

  mapConversationTitle(conversation: Conversation) {
    return conversation.value.attachments
      .filter((item) => this.isImageFile(item.ext))
      .map((item) => item.name)
  }

  getConversationElement(id: number) {
    return document.getElementById(`conversation-element-${id}`);
  }

  async readUnreadMessage() {
    let element = this.getConversationElement(this.historyChatData.data.lastReadId);
    if (this.isUnreadRealtime && this.realtimeNewMessageId) {
      element = this.getConversationElement(this.realtimeNewMessageId)
    }
    const observer = this.lastReadObserver;

    if (element) {
      element?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "nearest"
      })
      observer.observe(element)
      MainAppController.closeLoading();
      window.addEventListener("unmount-history-chat", () => {
        observer.disconnect();
      })
    } else {
      MainAppController.showLoading();
      await this.getHistoryChat();
      await this.$nextTick();
      this.readUnreadMessage()
    }

  }
  // modal finish
  modalFinish = false;
  modalSuccessFinish = false;
  onShowModalFinish() {
    this.modalFinish = !this.modalFinish;
  }
  onShowModalSuccessFinish() {
    this.modalSuccessFinish = !this.modalSuccessFinish;
  }

  resetValueChat() {
    PusatResolusiV2Controller.setChatMessageFinish("");
    PusatResolusiV2Controller.setMentionSelectedFinish([]);
    PusatResolusiV2Controller.setUploadedFilesFinish([]);
  }

  async onSubmitFinish() {
    this.modalFinish = false;
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();

    try {
      const finish = await PusatResolusiV2Controller.finishTicket({
        id: Number(this.detailId),
        // fill payload when work on ticket chat component
        payload: new FinishIssuePusatResolusiV2Request({
          message: PusatResolusiV2Controller.chatMessageFinish,
          hubId: this.hubId,
          mentions: PusatResolusiV2Controller.mentionSelectedFinish,
          attachments: PusatResolusiV2Controller.uploadedFilesFinish.filter((e): e is File => e !== null)
        })
      });
      if (finish) {
        this.onShowModalSuccessFinish();
        this.resetValueChat();
      }
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(
          error,
          "Gagal meneyelesaikan kendala!",
          this.onSubmitFinish,
          this.resetValueChat
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  checkLoadedChat(conversation: Conversation[]) {
    if (conversation.length < this.historyChatData.limit) {
      this.isAllConversationLoaded = true;
    }
  }

  observeUnreadMessage() {
    const lastReadElement = this.getConversationElement(this.historyChatData.data.lastReadId);
    const observer = this.lastReadObserver

    if (lastReadElement) {
      observer.observe(lastReadElement);
      window.addEventListener("unmount-history-chat", () => {
        observer.disconnect();
      })
    }
  }

  lastReadObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        this.lastReadObserver.disconnect();
        this.historyChatData.data.unreadCount = 0;
        setTimeout(() => {
          this.isHighlight = false;
        }, 3000)
      }
    })
  })
  openInNewTab(url: string): void {
      const newWindow = window.open(url, '_blank');
      if (newWindow) newWindow.opener = null;
  }
}
</script>
<style lang="css" scoped>
::v-deep a {
  @apply text-blue-lp-700;
}
::v-deep ul > li::before {
  content: '\2022';
}
::v-deep ::v-deep .ql-text ol li:not(.ql-direction-rtl),
::v-deep ::v-deep .ql-text ul li:not(.ql-direction-rtl) {
  padding-left: 1.5em;
}
::v-deep .ql-text ol li.ql-direction-rtl,
::v-deep .ql-text ul li.ql-direction-rtl {
  padding-right: 1.5em;
}
::v-deep .ql-text ol li {
  counter-reset: list-1 list-2 list-3 list-4 list-5 list-6 list-7 list-8 list-9;
  counter-increment: list-0;
}
::v-deep .ql-text ol li:before {
  content: counter(list-0, decimal) '. ';
}
::v-deep .ql-text ol li.ql-indent-1 {
  counter-increment: list-1;
}
::v-deep .ql-text ol li.ql-indent-1:before {
  content: counter(list-1, lower-alpha) '. ';
}
::v-deep .ql-text ol li.ql-indent-1 {
  counter-reset: list-2 list-3 list-4 list-5 list-6 list-7 list-8 list-9;
}
::v-deep .ql-text ol li.ql-indent-2 {
  counter-increment: list-2;
}
::v-deep .ql-text ol li.ql-indent-2:before {
  content: counter(list-2, lower-roman) '. ';
}
::v-deep .ql-text ol li.ql-indent-2 {
  counter-reset: list-3 list-4 list-5 list-6 list-7 list-8 list-9;
}
::v-deep .ql-text ol li.ql-indent-3 {
  counter-increment: list-3;
}
::v-deep .ql-text ol li.ql-indent-3:before {
  content: counter(list-3, decimal) '. ';
}
::v-deep .ql-text ol li.ql-indent-3 {
  counter-reset: list-4 list-5 list-6 list-7 list-8 list-9;
}
::v-deep .ql-text ol li.ql-indent-4 {
  counter-increment: list-4;
}
::v-deep .ql-text ol li.ql-indent-4:before {
  content: counter(list-4, lower-alpha) '. ';
}
::v-deep .ql-text ol li.ql-indent-4 {
  counter-reset: list-5 list-6 list-7 list-8 list-9;
}
::v-deep .ql-text ol li.ql-indent-5 {
  counter-increment: list-5;
}
::v-deep .ql-text ol li.ql-indent-5:before {
  content: counter(list-5, lower-roman) '. ';
}
::v-deep .ql-text ol li.ql-indent-5 {
  counter-reset: list-6 list-7 list-8 list-9;
}
::v-deep .ql-text ol li.ql-indent-6 {
  counter-increment: list-6;
}
::v-deep .ql-text ol li.ql-indent-6:before {
  content: counter(list-6, decimal) '. ';
}
::v-deep .ql-text ol li.ql-indent-6 {
  counter-reset: list-7 list-8 list-9;
}
::v-deep .ql-text ol li.ql-indent-7 {
  counter-increment: list-7;
}
::v-deep .ql-text ol li.ql-indent-7:before {
  content: counter(list-7, lower-alpha) '. ';
}
::v-deep .ql-text ol li.ql-indent-7 {
  counter-reset: list-8 list-9;
}
::v-deep .ql-text ol li.ql-indent-8 {
  counter-increment: list-8;
}
::v-deep .ql-text ol li.ql-indent-8:before {
  content: counter(list-8, lower-roman) '. ';
}
::v-deep .ql-text ol li.ql-indent-8 {
  counter-reset: list-9;
}
::v-deep .ql-text ol li.ql-indent-9 {
  counter-increment: list-9;
}
::v-deep .ql-text ol li.ql-indent-9:before {
  content: counter(list-9, decimal) '. ';
}
::v-deep .ql-text p:first-child {
  display: inline;
}
::v-deep .ql-text ol, ::v-deep .ql-text ul {
  padding-left: 1.5em;
}
::v-deep .ql-text * {
  white-space: pre-wrap;
}
.history-chat-container::-webkit-scrollbar {
  background: transparent;
  height: 8px;
  width: 4px;
}
.history-chat-container::-webkit-scrollbar-track {
  background: #F5F5F5;
  @apply rounded-lg;
}
.history-chat-container::-webkit-scrollbar-thumb {
  width: 3px;
  background: #CCCCCC;
  @apply rounded-lg;
}
.history-chat-container::-webkit-scrollbar-corner {
  background-color: transparent;
}
</style>
