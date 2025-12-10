<template>
  <Breadcrumb v-if="!loading" class="pt-4 px-8 pusat-resolusi-v2-detail" />
  <div v-else class="pt-4 px-8">
    <Skeleton width="140px" height="14px" />
  </div>
  <div class="flex flex-col" style="height: calc(100% - 10px);">
    <div
      class="flex flex-row items-center justify-between pt-3 border-b border-gray-lp-200"
      style="padding-left: 30px; padding-bottom: 15px;"
    >
      <div v-if="!loading" class="flex flex-col">
        <div class="flex items-center gap-4 h-6">
          <img
            src="@/app/ui/assets/svg/arrow-left.svg"
            @click="goBack"
            class="w-6 cursor-pointer"
            alt="back"
          />
          <h1 class="text-xl font-bold text-black-lp-200">
            {{ ticketDetail.ticket.caseNumber }} - {{ title }}
          </h1>
          <Chips
            class="my-2"
            weight="bold"
            :color="currentStatus.bgColor"
            :textColor="currentStatus.color"
            :label="currentStatus.label"
            rounded
            border
            :borderColor="currentStatus.borderColor"
            :textSize="16"
            textTransform="normal-case"
          />
        </div>
        <div class="flex items-center gap-2 pl-10">
          <div :class="`${currentPriority.bgColor} px-1 rounded`">
            <span :class="`${currentPriority.color} text-14px font-medium`">{{
              currentPriority.label
            }}</span>
          </div>
          <div class="text-gray-lp-300 text-12px flex gap-1">
            <div class="text-gray-lp-800 text-12px">Diperbarui</div>
            {{ formatCreatedDate(ticketDetail.ticket.updatedAt) }}
          </div>
        </div>
      </div>
      <div v-else class="flex gap-2 w-full">
        <img
          src="@/app/ui/assets/svg/arrow-left.svg"
          @click="goBack"
          class="w-5 mr-3 cursor-pointer"
          alt="back"
        />
        <div class="flex flex-col gap-2 w-full">
          <Skeleton width="80%" />
          <Skeleton width="50%" />
        </div>
      </div>
    </div>
    <div class="flex-grow px-6 pb-6 flex overflow-hidden">
      <div class="w-2/3 pr-4 pb-3">
        <!-- History Section -->
        <HistorySection
          :data="ticketDetail"
          :action="ticketAction"
          :detailId="id"
          :websocket="websocket"
          @updateAction="updateAction"
          @getDetail="getTicketDetail"
        />
      </div>

      <div class="w-1/3 mt-6 pl-4 border-l">
        <!-- Summary Section -->
        <SummarySection
          :errorState="errorState"
          :data="ticketDetail"
          :action="ticketAction"
          :isLoading="loading"
          :websocket="websocket"
          @getDetail="getTicketDetail"
        />
      </div>
    </div>
  </div>
  <Modal
    v-if="showWebsocketErrorModal"
    v-bind="websocketErrorModalEntities">
    <template #custom-button>
      <lp-button
        id="button_retry_websocket_pusat_resolusi"
        title="Muat ulang"
        textColor="white"
        color="red-lp-100"
        fontWeight="semibold"
        iconLeft="refresh-white"
        isWidthFull
        @click="reconnectWebsocket"
      />
    </template>
  </Modal>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { formatDate } from "@/app/infrastructures/misc/Utils";
import { mapStatus, mappingListPriority } from "../utils/status-mapping";
import HistorySection from "./history-section.vue";
import SummarySection from "./summary-section.vue";
import { PusatResolusiV2Controller } from '@/app/ui/controllers/PusatResolusiV2Controller';
import { TicketDetail, TicketAction, Conversation } from '@/domain/entities/PusatResolusiV2';
import { CLIENT_ERROR, INTERNET_ERROR, INTERNAL_SERVER_ERROR } from '@/app/infrastructures/misc/Utils';import { MainAppController } from '@/app/ui/controllers/MainAppController';
import { ModalMessageEntities } from '@/domain/entities/MainApp';
import { PusatResolusiV2Mapper } from '@/data/persistences/mappers/PusatResolusiV2Mapper';
import { AccountController } from '@/app/ui/controllers/AccountController';
import { GetTicketActionRequest } from "@/data/payload/api/PusatResolusiV2ApiRequest";
import { getHubData } from "@/app/infrastructures/misc/Cookies";

@Options({
  components: {
    HistorySection,
    SummarySection
  }
})
export default class PusatResolusiDetailKendala extends Vue {
  CLIENT_ERROR = CLIENT_ERROR;
  INTERNAL_SERVER_ERROR = INTERNAL_SERVER_ERROR;
  INTERNET_ERROR = INTERNET_ERROR;

  ticketDetail = new TicketDetail();
  ticketAction = new TicketAction();
  loading = false;
  errorState = "";
  websocket: WebSocket | null = null;
  isCloseFromUnmounted = false;
  reconnectInterval: NodeJS.Timeout | null = null;
  websocketErrorModalEntities = new ModalMessageEntities({
    image: "error-token-ngen",
    imageWidth: "32",
    customWidth: "417px",
    title: "Terjadi gangguan sistem",
    message: `Klik "Muat ulang" atau coba laporkan beberapa saat lagi.`,
  });
  showWebsocketErrorModal = false;
  
  mounted() {
    this.getTicketDetail();
    this.connectWebsocket();
  }

   beforeUnmount() {
    this.isCloseFromUnmounted = true;
    this.closeWebsocketConnection();
    MainAppController.closeMessageModal();
  }

  get id() {
    return this.$route.params.id;
  }

  get title() {
    return this.ticketDetail.ticket.category.label || "";
  }
  goBack() {
    this.$router.back();
  }
  mapStatus = mapStatus;
  mappingListPriority = mappingListPriority;
  get currentStatus() {
    return mapStatus(this.ticketDetail.ticket.status);
  }
  get currentPriority() {
    return mappingListPriority(this.ticketDetail.ticket.priority.toUpperCase());
  }
  formatCreatedDate(date: any): string {
    return formatDate(date);
  }

  async getTicketDetail() {
    try {
      this.errorState = "";
      this.loading = true;
      this.ticketDetail = await PusatResolusiV2Controller.getTicketDetail(Number(this.$route.params.id as string));
      this.ticketAction = await PusatResolusiV2Controller.getTicketAction({
        id: Number(this.$route.params.id as string),
        params: new GetTicketActionRequest({
          hubId: getHubData()?.hubId || "0"
        })
      });
    } catch(err) {
      this._handleErrorGetTicketDetail(err);
    } finally {
      this.loading = false;
    }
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

  async connectWebsocket() {
    this.websocket = await PusatResolusiV2Controller
      .connectConversationWebsocket(Number(this.$route.params.id as string)) as WebSocket;
    this.websocket.addEventListener("open", () => {
      clearInterval(this.reconnectInterval as NodeJS.Timeout);
      this.reconnectInterval = null;
    })

    this.websocket.addEventListener("message", async (event) => {
      const mapper = new PusatResolusiV2Mapper();
      const conversation = mapper.convertHistoryChatResponseFromWebsocket(event.data)[0];
      if (conversation.error) {
        this.showWebsocketErrorModal = true;
        return;
      }

      if (!conversation.type) {
        this.ticketAction = new TicketAction({
          isOpenMultipleTab: conversation.isOpenMultipleTab,
          isAssignedToOther: conversation.isAssignedToOther,
          assignedUsername: conversation.assignedUsername,
          action: conversation.action
        })
        this.handleCloseWebsocketPopup(conversation);
        const currentUsername = AccountController.accountData.username;
        if (conversation.isOpenMultipleTab)
          return this.showWebsocketPopup(
            "other_tab",
            conversation.isEscalatePartner
          );
        if (conversation.isAssignedToOther && conversation.assignedUsername !== currentUsername) return this.showWebsocketPopup();
      }

      this.websocketAction(conversation);
    })

    this.websocket.addEventListener("close", () => {
      if (this.reconnectInterval) return;
      if (this.isCloseFromUnmounted) return 
      this.reconnectInterval = setInterval(async () => {
        this.connectWebsocket();
      }, 4000)
    })
  }

  websocketAction(conversation: Conversation) {
    if (!conversation.type) return;
    const obj = {
      CS_AGENT_CHANGE: () => {
        this.ticketDetail.ticket.agentCsFullname = conversation.value.newAgent;
      },
      PRIORITY_CHANGE: () => {
        this.ticketDetail.ticket.priority = conversation.value.newPriority || "";
      },
      STATUS_CHANGE: async () => {
        this.ticketAction = await PusatResolusiV2Controller.getTicketAction({
          id: Number(this.$route.params.id as string),
          params: new GetTicketActionRequest({
            hubId: getHubData()?.hubId || "0"
          })
        });
        this.ticketDetail.ticket.status = conversation.value.status; 
      },
      CATEGORY_CHANGE: () => {
        this.ticketDetail.ticket.category.label = conversation.value.newCategory;
      },
      ESCALATION_NOTE: () => {
        this.getTicketDetail();
      },
      ESCALATE_DONE: () => {
        this.getTicketDetail();
      },
    } as any

    if (!obj[conversation.type]) return;
    obj[conversation.type]();

  }

  reconnectWebsocket() {
    this.showWebsocketErrorModal = false;
    this.closeWebsocketConnection();
    this.connectWebsocket();
  }

  showWebsocketPopup(type = "already_escalated", isEscalatePartner = false) {
    let message = `
<div class="flex flex-col gap-2">
  <div class="text-gray-lp-300 text-sm font-semibold ">Tiket ${
    isEscalatePartner ? "eskalasi " : ""
  }Anda sedang dibuka di tab lain.</div>
  ${
    isEscalatePartner
      ? '<div class="text-xs text-gray-lp-800">Lanjutkan pengerjaan tiket di tab atau browser tersebut.</div>'
      : ""
  }
</div>
`
    if (type === "already_escalated") {
      message = `
<div class="flex flex-col gap-2">
  <div class="text-gray-lp-300 text-sm font-semibold ">Tiket sudah dieskalasi oleh ${this.ticketAction.assignedUsername || ''}</div>
  <div class="text-xs text-gray-lp-800">Anda masih bisa eskalasi tiket dari kendala lainnya.</div>
</div>
`
    }
    this.isCloseFromUnmounted = true;
    this.closeWebsocketConnection();
      
    MainAppController.showMessageModal(new ModalMessageEntities({
      image: "ill_badge_claim_confirmation",
      imageWidth: "32",
      message: message,
      textSuccess: "Oke, mengerti",
      customWidth: "417px",
      idButtonSubmit: "button_confirm_already_assigned",
      onSubmit: () => {
        MainAppController.closeMessageModal();
        this.goBack();
      }
    }))
  }

  updateAction(action: TicketAction) {
    this.ticketAction = action;
  }

  handleCloseWebsocketPopup(conversation: Conversation) {
    if (!conversation.isAssignedToOther || !conversation.isOpenMultipleTab) MainAppController.closeMessageModal();
  }

  closeWebsocketConnection() {
    if (!this.websocket) return;
    this.websocket.close();
    this.websocket = null;
    clearInterval(this.reconnectInterval as NodeJS.Timeout);
  }
}
</script>
<style>
#app > div > div.px-0.pt-0.flex.flex-col.w-full.overflow-hidden.relative.pb-4 {
  padding: 16px 0px;
}
#breadcrumb.pusat-resolusi-v2-detail div div {
  font-size: 14px !important;
}
</style>
