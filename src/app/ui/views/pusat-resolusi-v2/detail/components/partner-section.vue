<template>
  <div class="mitra-section mb-8">
    <div class="mitra-item">
      <h3 class="text-gray-500">Mitra pelapor</h3>
      <div v-if="data.reporter?.partnerName" class="flex flex-col mt-2">
        <div class="flex items-center gap-2">
          <div
            class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden"
          >
            <img
              v-if="data.reporter?.avatar"
              :src="data.reporter.avatar"
              class="w-full h-full object-cover"
            />
            <img
              v-else
              src="@/app/ui/assets/svg/user-avatar.svg"
              class="w-5 h-5 object-cover"
              alt="User"
            />
          </div>
          <div class="flex flex-col">
            <div class="flex-1 flex-row flex justify-between">
              <p
                @mouseenter="toggleTooltip($event, data.reporter.partnerCode)"
                @mouseleave="toggleTooltip($event, data.reporter.partnerCode)"
                class="font-medium whitespace-nowrap cursor-default"
              >
                {{ ellipsisText(mitraValueByCondition(data.reporter), 28) }}
              </p>
              <div v-if="data.reporter.partnerTier" class="flex flex-row items-center">
                <img
                  width="16"
                  height="16"
                  :src="require(`@/app/ui/assets/svg/level/${level?.icon}.svg`)"
                  alt="level"
                />
                <div :class="`text-xs font-medium text-${level?.color}`">
                  {{ level?.title }}
                </div>
              </div>
              <OverlayPanel
                :ref="data.reporter.partnerCode"
                appendTo="body"
                class="w-1/4"
                :style="{
                  backgroundColor: '#4D4D4D',
                  color: '#ffffff'
                }"
              >
                <div class="w-full flex flex-col text-12px">
                  <div class="font-bold">
                    {{ mitraValueByCondition(data.reporter) }}
                  </div>
                </div>
              </OverlayPanel>
            </div>
            <p class="text-sm text-gray-500 mt-1">
              {{ formatDateTime(data.reporter?.date) || "-" }}
            </p>
          </div>
        </div>
      </div>
      <p v-else class="text-gray-500 mt-1">-</p>
    </div>

    <div class="mitra-item mt-4">
      <h3 class="text-gray-500">Mitra eskalasi</h3>
      <template v-if="data.escalation?.length">
        <div
          v-for="(escalation, index) in data.escalation"
          :key="index"
          class="flex flex-col mt-2"
          :class="{
            'opacity-50' : escalation?.finishAt
          }"
        >
          <div class="flex items-center gap-2">
            <div
              class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden"
            >
              <img
                v-if="escalation?.avatar"
                :src="escalation.avatar"
                class="w-full h-full object-cover"
              />
              <img
                v-else
                src="@/app/ui/assets/svg/user-avatar.svg"
                class="w-5 h-5 object-cover"
                alt="User"
              />
            </div>
            <div class="flex flex-col">
              <div class="flex-1">
                <p
                  @mouseenter="toggleTooltip($event, escalation.partnerCode)"
                  @mouseleave="toggleTooltip($event, escalation.partnerCode)"
                  class="font-medium whitespace-nowrap cursor-default"
                >
                  {{ ellipsisText(mitraValueByCondition(escalation), 28) }}
                  <span v-if="escalation?.isYou">(Anda)</span>
                </p>
                <OverlayPanel
                  :ref="escalation.partnerCode"
                  appendTo="body"
                  class="w-1/4"
                  :style="{
                    backgroundColor: '#4D4D4D',
                    color: '#ffffff'
                  }"
                >
                  <div class="w-full flex flex-col text-12px">
                    <div class="font-bold">
                      {{ mitraValueByCondition(escalation) }}
                    </div>
                  </div>
                </OverlayPanel>
              </div>
              <div v-if="escalation?.finishAt" class="flex flex-row text-xs text-gray-500 mt-1">
                <img
                  src="@/app/ui/assets/svg/check-circle-gray.svg"
                  class="w-4 h-4 mr-1"
                  alt="User"
                />
                Selesai pada {{ formatDateTime(escalation?.finishAt) }}
              </div>
              <p v-else class="text-sm text-gray-500 mt-1">
                {{ formatDateTime(escalation?.date) }}
              </p>
            </div>
          </div>
        </div>

        <div
          v-if="data.escalationBefore?.length"
          class="text-red-lp-100 underline font-semibold cursor-pointer mt-2"
          @click="showEscalationModal = true"
        >
          Lihat eskalasi sebelumnya
        </div>
      </template>
      <p v-else class="text-gray-500 mt-1">-</p>
    </div>

    <div class="mitra-item mt-4">
      <h3 class="text-gray-500">Agent CS bertugas</h3>
      <div
        v-if="data.agent?.partnerFullname || data.agent?.partnerCode || data.agent?.partnerName"
        class="flex flex-col mt-2"
      >
        <div class="flex items-center gap-2">
          <div class="w-8 h-8">
            <img
              src="@/app/ui/assets/svg/lion-parcel-red.svg"
              class="w-full h-full object-contain"
              alt="Lion Parcel"
            />
          </div>
          <div class="flex flex-col">
            <div class="flex-1">
              <p
                @mouseenter="toggleTooltip($event, data.agent.partnerFullname)"
                @mouseleave="toggleTooltip($event, data.agent.partnerFullname)"
                class="font-medium cursor-default"
              >
                {{ ellipsisText(data.agent.partnerFullname, 28) }}
              </p>
              <OverlayPanel
                :ref="data.agent.partnerFullname"
                appendTo="body"
                class="w-1/4"
                :style="{
                  backgroundColor: '#4D4D4D',
                  color: '#ffffff'
                }"
              >
                <div class="w-full flex flex-col text-12px">
                  <div class="font-bold">
                    {{ data.agent.partnerFullname }}
                  </div>
                </div>
              </OverlayPanel>
            </div>
            <p class="text-sm text-gray-500 mt-1">
              {{ formatDateTime(data.agent?.date) }}
            </p>
          </div>
        </div>
      </div>
      <p v-else class="text-gray-500 mt-1">-</p>
    </div>

    <div v-if="!isSummary" class="mitra-item mt-4">
      <h3 class="text-gray-500">Mitra pengikut</h3>
      <template v-if="data.followers?.length">
        <div v-if="!showAllFollowers && data.followers.length > 1" class="mt-2">
          <div class="flex items-center gap-2">
            <div class="flex -space-x-6">
              <div
                v-for="(follower, index) in data.followers.slice(0, 3)"
                :key="index"
                class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden border-2 border-white"
              >
                <img
                  v-if="follower?.avatar"
                  :src="follower.avatar"
                  class="w-full h-full object-cover"
                />
                <img
                  v-else
                  src="@/app/ui/assets/svg/user-avatar.svg"
                  class="w-5 h-5 object-cover"
                  alt="User"
                />
              </div>
            </div>
            <span class="text-sm font-medium"
              >{{ hasCurrentUser ? "Anda & " : "" }}+{{
                displayedFollowerCount
              }}
              pengikut</span
            >
          </div>
        </div>

        <div v-else class="space-y-2">
          <div
            v-for="(follower, index) in data.followers"
            :key="index"
            class="flex items-center gap-2 mt-2"
          >
            <div
              class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden"
            >
              <img
                v-if="follower?.avatar"
                :src="follower.avatar"
                class="w-full h-full object-cover"
              />
              <img
                v-else
                src="@/app/ui/assets/svg/user-avatar.svg"
                class="w-5 h-5 object-cover"
                alt="User"
              />
            </div>
            <div class="flex flex-col">
              <div class="flex-1">
                <p
                  @mouseenter="toggleTooltip($event, follower.partnerCode)"
                  @mouseleave="toggleTooltip($event, follower.partnerCode)"
                  class="font-medium whitespace-nowrap cursor-default"
                >
                  {{ ellipsisText(mitraValueByCondition(follower), 28) }}
                  <span v-if="follower.isYou">(Anda)</span>
                </p>
                <OverlayPanel
                  :ref="follower.partnerCode"
                  appendTo="body"
                  class="w-1/4"
                  :style="{
                    backgroundColor: '#4D4D4D',
                    color: '#ffffff'
                  }"
                >
                  <div class="w-full flex flex-col text-12px">
                    <div class="font-bold">
                      {{ mitraValueByCondition(follower) }}
                    </div>
                  </div>
                </OverlayPanel>
              </div>
            </div>
          </div>
        </div>

        <div
          v-if="data.followers.length > 1"
          class="text-red-lp-100 underline font-semibold cursor-pointer mt-2"
          @click="toggleFollowersList"
        >
          {{ showAllFollowers ? "Lihat sedikit" : "Lihat semua" }}
        </div>
      </template>
      <p v-else class="text-gray-500 mt-1">-</p>
    </div>

    <!-- Modal for previous escalations -->
    <div
      v-if="showEscalationModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click="showEscalationModal = false"
    >
      <div
        class="bg-white rounded-lg pb-4 max-w-lg w-full mx-4 max-h-[80vh] overflow-y-auto"
        @click.stop
      >
        <div
          class="flex justify-between items-center mb-2 border-b border-gray-200 px-4"
        >
          <h2 class="text-lg font-semibold">
            Mitra eskalasi yang bertugas sebelumnya
          </h2>
          <button
            class="text-red-lp-100 hover:text-red-lp-700"
            @click="showEscalationModal = false"
          >
            <span class="text-4xl font-thin">&times;</span>
          </button>
        </div>

        <div
          v-if="data.escalationBefore?.length"
          class="space-y-2 px-4 overflow-y-auto partner-history-container mr-3"
          style="max-height: 244px;"
        >
          <div
            v-for="(escalation, index) in data.escalationBefore"
            :key="index"
            class="flex items-center gap-4 py-2"
            :class="{
              'border-b border-gray-200':
                index !== data.escalationBefore.length - 1,
                'opacity-50' : escalation?.finishAt
            }"
          >
            <div
              class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden"
            >
              <img
                v-if="escalation?.avatar"
                :src="escalation.avatar"
                class="w-full h-full object-cover"
              />
              <img
                v-else
                src="@/app/ui/assets/svg/user-avatar.svg"
                class="w-5 h-5 object-cover"
                alt="User"
              />
            </div>
            <div class="flex-1">
              <p class="font-medium">
                {{ ellipsisText(mitraValueByCondition(escalation), 28) }}
                <span v-if="escalation.isYou">(Anda)</span>
              </p>
              <div v-if="escalation?.finishAt" class="flex flex-row text-xs text-gray-500 mt-1">
                <img
                  src="@/app/ui/assets/svg/check-circle-gray.svg"
                  class="w-4 h-4 mr-1"
                  alt="User"
                />
                Selesai pada {{ formatDateTime(escalation?.finishAt) }}
              </div>
              <p v-else class="text-sm text-gray-500 mt-1">
                {{ formatDateTime(escalation?.date) }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import levelingPartner from "@/app/infrastructures/misc/common-library/LevelingPartner";
import { ellipsisString, formatDate } from "@/app/infrastructures/misc/Utils";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { Options, prop, Vue } from "vue-class-component";
import OverlayPanel from "primevue/overlaypanel";

interface MitraData {
  reporter?: {
    partnerCode: string;
    partnerName: string;
    partnerUsername: string;
    partnerTier?: string;
    date: string;
    isYou?: boolean;
    avatar?: string;
  };
  escalation?: Array<{
    partnerCode: string;
    partnerName: string;
    partnerUsername: string;
    date: string;
    type?: string;
    isYou?: boolean;
    finishAt: string;
  }>;
  escalationBefore?: Array<{
    partnerCode: string;
    partnerName: string;
    partnerUsername: string;
    date: string;
    isYou?: boolean;
    type?: string;
    finishAt: string;
  }>;
  agent?: {
    partnerCode: string;
    partnerName: string;
    partnerUsername: string;
    partnerFullname: string;
    date: string;
  };
  followers?: Array<{
    partnerCode: string;
    partnerName: string;
    partnerUsername: string;
    isYou?: boolean;
    avatar?: string;
  }>;
}

class Props {
  data = prop<MitraData>({ required: true, default: () => ({}) });
  isSummary = prop<boolean>({
    type: Boolean,
    default: false
  });
}

@Options({
  components: {
    OverlayPanel
  }
})
export default class PartnerSection extends Vue.with(Props) {
  get level() {
    return this.data?.reporter?.partnerTier
      ? levelingPartner(this.data.reporter.partnerTier)
      : null;
  }

  ellipsisText(val: string, length: number) {
    return ellipsisString(val, length);
  }
  formatDateTime(date: any): string {
    return formatDate(date);
  }
  showEscalationModal = false;
  yourUsername(username: string) {
    return username.toLowerCase() === AccountController.accountData.username;
  }

  showAllFollowers = false;

  get displayedFollowers() {
    if (!this.data.followers?.length) return [];
    return this.showAllFollowers
      ? this.data.followers
      : this.data.followers.slice(0, 1);
  }

  toggleFollowersList() {
    this.showAllFollowers = !this.showAllFollowers;
  }

  get hasCurrentUser() {
    return (
      this.data.followers?.some((follower) =>
        this.yourUsername(follower.partnerUsername)
      ) ?? false
    );
  }

  get displayedFollowerCount() {
    if (!this.data.followers?.length) return 0;
    return this.hasCurrentUser
      ? this.data.followers.length - 1
      : this.data.followers.length;
  }

  mitraValueByCondition(val: any) {
    const parts = [val.partnerCode, val.partnerName];
    if (val.partnerUsername) parts.push(val.partnerUsername);
    if (val.partnerHubName) parts.unshift(val.partnerHubName);
    return parts.join(" - ");
  }

  toggleTooltip(event: any, partnerCode: string) {
    const refs: any = this.$refs;
    refs[partnerCode].toggle(event);
  }
}
</script>

<style scoped>
.mitra-section {
  @apply p-2 bg-white rounded-lg text-sm;
}

.partner-history-container::-webkit-scrollbar {
  background: transparent;
  height: 8px;
  width: 4px;
}
.partner-history-container::-webkit-scrollbar-track {
  background: #F5F5F5;
  @apply rounded-lg;
}
.partner-history-container::-webkit-scrollbar-thumb {
  width: 3px;
  background: #CCCCCC;
  @apply rounded-lg;
}
.partner-history-container::-webkit-scrollbar-corner {
  background-color: transparent;
}
</style>
