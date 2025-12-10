<template>
  <div class="w-full h-full bg-gray-lp p-2 pb-4" >
    <div class="w-full h-full flex flex-col flex-grow overflow-y-auto">
      <Summary :dataSummary="dataSummary" />
      
      <EmptyState
        v-if="isEmptyList"
        class="bg-white mt-2 h-full rounded-xl"
        icon="noData_empty"
        customHeaderMessage="Data belum tersedia"
        customMessage="Jika sudah ada data, maka akan muncul di sini secara otomatis"
      />
      <div v-else>
        <Filter
          class="mb-2"
          @filter="getFilter"
          isHangingIncoming
        />
        <Actions
          class="mb-2"
          :isOutgoing="true"
          @update="onConfirmUpdateStatus"
          @download="downloadHangingOutgoing([])"
        />
        <CardProgress
          :total-completed="dataSummary.doneActivities"
          :total-activities="dataSummary.totalActivities"
          :total-pending="dataSummary.pendingActitivies"
          :isLoading="isLoadingFetch"
        />

        <div v-if="hangingOutgoingList.length || isLoadingList">
          <CardCollapsible
            :loading="isLoadingList"
            v-model="hangingOutgoingList"
            @template="onClickTemplateMessage"
            @download="downloadHangingOutgoing"
            @confirm="onConfirmDone"
          />
        </div>
        <EmptyState
          v-else
          class="mt-2 h-full"
          icon="ill_spot_search"
          customHeaderMessage="Hasil pencarian tidak ditemukan"
          customMessage="Coba periksa kembali kata kunci atau filter."
        />
      </div>
    </div>
  </div>

  <ConfirmAction
    v-model="isOpenModal"
    title="Update Status?"
    textSuccess="Ya, update"
    :messageHtml="messageHtml"
    @confirm="onUpdateStatus"
  />

  <CopyTemplate v-model="isOpenTemplate">
    <p>
      Halo, saya dari Konsolidator Lion Parcel
      {{ accountData.account_type_detail.partnerLocation?.city?.code }}.
    </p>

    <p>
      Saya ingin follow up STT dengan status hanging ({{
        selectedCard.groupName
      }}) lebih dari 3 hari.
    </p>

    <p>Total ada {{ selectedCard.stt.length }} STT yaitu:</p>

    <ol class="list-decimal ml-6">
      <li v-for="(item, index) in selectedCard.stt" :key="index">
        {{ item }}
      </li>
    </ol>

    <p>
      Apakah STT di atas ada di sana? Mohon bantuannya, terima kasih
    </p>
  </CopyTemplate>
</template>

<script lang="ts">
import Summary from "./summary.vue";
import { Options, Vue } from 'vue-class-component';
import { SttHangingController } from '@/app/ui/controllers/SttHangingController';
import { HangingOutgoingSummary, HangingOutgoingRequest, DownloadHangingOutgoing, ConfirmHangingOutgoingRequest } from '@/domain/entities/HangingOutgoing';
import Actions from "../tab-hanging-incoming/components/actions.vue";
import CardProgress from "../tab-hanging-incoming/components/card-progress.vue";
import CardCollapsible from "../shared/card-collapsible-hanging.vue";
import { CardHangingShared } from '@/domain/entities/CardHangingShared';
import { debounce } from 'lodash';
import Filter from "../tab-hanging-incoming/components/filter.vue";
import ConfirmAction from "@/app/ui/views/dashboard/component/console/hanging/components/ConfirmAction.vue";
import CopyTemplate from "@/app/ui/views/dashboard/component/console/hanging/components/CopyTemplate.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { MainAppController } from '@/app/ui/controllers/MainAppController';
import { SubmitHangingConfirmationUpdateStatus } from '@/data/payload/api/HangingApiRequest';

@Options({
  components: {
    Summary,
    Filter,
    Actions,
    CardProgress,
    CardCollapsible,
    ConfirmAction,
    CopyTemplate
  }
})
export default class TabHangingOutgoing extends Vue {
  dataSummary = new HangingOutgoingSummary();
  isLoadingFetch = false;
  isLoadingList = false;
  hangingOutgoingList: CardHangingShared[] = [];
  filter = new HangingOutgoingRequest();
  isOpenModal = false;
  messageHtml = "";
  lastStatus = "";
  isOpenTemplate = false;
  payloadUpdateStatus = new ConfirmHangingOutgoingRequest();
  selectedCard = {
    stt: [] as string[],
    groupName: ""
  };

  mounted() {
    this.getHangingOutgoingSummary();
    this.getHangingOutgoingList(new HangingOutgoingRequest())
  }

  get isEmptyList() {
    const isEmptyFilter = Object.values(this.filter).every(value => value === "" || value == null);
    console.log(
      !this.hangingOutgoingList.length,
      !this.isLoadingList,
      !isEmptyFilter,
      this.filter
    )
    return !this.hangingOutgoingList.length && !this.isLoadingList && isEmptyFilter;
  }

  get accountData() {
    return AccountController.accountData;
  }

  async getHangingOutgoingSummary() {
    try {
      this.isLoadingFetch = true;
      const res = await SttHangingController.getHangingOutgoingSummary();
      this.dataSummary = res;
    } catch (error) {
      console.log("error: ", error);
    } finally {
      this.isLoadingFetch = false;
    }
  }

  async getHangingOutgoingList(params: HangingOutgoingRequest) {
    try {
      this.isLoadingList = true;
      const resp = await SttHangingController.getHangingOutgoing(params);
      this.hangingOutgoingList = resp;
      console.log(this.hangingOutgoingList);
    } catch (error) {
      console.log("error: ", error);
      this.hangingOutgoingList = [];
    } finally {
      this.isLoadingList = false;
    }
  }

  getFilter = debounce((filter: any) => {
    const params = new HangingOutgoingRequest({ existenceStatus: filter.existenceStatus, days: filter.days, search: filter.search, statusFollowUp: filter.statusFollowUp });
    this.filter = params;
    this.getHangingOutgoingList(this.filter);
  }, 250)

  downloadHangingOutgoing(stts: string[] = []) {
    SttHangingController.downloadHangingOutgoing(new DownloadHangingOutgoing(stts));
  }

  onConfirmUpdateStatus(status: string) {
    this.lastStatus = status;
    this.messageHtml = `Apakah Anda yakin ingin update status ke <b>${status}?</b>`
    this.isOpenModal = true
  }

  onSuccessUpdateStatus() {
    this.getHangingOutgoingSummary();
    this.getHangingOutgoingList(this.filter);
  }

  async onClickTemplateMessage(item: CardHangingShared) {
    this.selectedCard = {
      stt: item.groups.flatMap((group) => group.stts).map((stt) => stt.sttNo),
      groupName: item.groups.flatMap((group) => group.groupName).join(",")
    }
    await this.$nextTick()
    this.isOpenTemplate = true;
  }

  async onConfirmDone(data: CardHangingShared){
    try {
      MainAppController.closeErrorMessage();
      MainAppController.showLoading();

      await SttHangingController.confirmHangingOutgoing(
        new ConfirmHangingOutgoingRequest({
          activityType: data.activityType,
          opsUsername: data.followUp.opsUsername
        })
      );

      MainAppController.setSnackbarMessage(
        `<div class="font-bold">Berhasil update status aktivitas</div>`
      );
      MainAppController.setSnackbarPositivity(true);
      MainAppController.setSnackbarTimeout(2000);
      MainAppController.setSnackbar(true);

      this.onSuccessUpdateStatus();
    } catch {
      MainAppController.setSnackbarMessage(
        `<div class="font-bold">Gagal update status aktivitas</div`
      );
      MainAppController.setSnackbarPositivity(false);
      MainAppController.setSnackbarTimeout(2000);
      MainAppController.setSnackbar(true);
    } finally {
      MainAppController.closeLoading();
    }
  }

  async onUpdateStatus() {
    try {
      this.isOpenModal = false;
      MainAppController.showLoading();
      const statusUppercase = this.lastStatus.toUpperCase();
      const listStt = this.hangingOutgoingList
        .flatMap(item => item.groups)
        .flatMap(group => group.stts)
        .filter(stt => stt.isChecked)
        .map(stt => stt.sttNo);

      const payload = new SubmitHangingConfirmationUpdateStatus({
        customProcessStatus: statusUppercase,
        sttNo: listStt,
        remarks: "Hanging",
        pageType: "hanging"
      })
      const resp = await SttHangingController.submitHangingConfirmationUpdateStatus(payload)
      const message = resp.totalSttFailed ? `<div class="text-base">Berhasil update status <b>${this.lastStatus} ${resp.totalSttSuccess}/${resp.totalSttSuccess + resp.totalSttFailed}</b><div>` : `<div class="text-base">Berhasil update status <b>${this.lastStatus}</b><div>`;
      const color = resp.totalSttFailed ? '#FAB713' : '#36B37E';
      MainAppController.setSnackbarMessage(message);
      MainAppController.setSnackbarPositivity(true);
      MainAppController.setSnackbarTimeout(2000);
      MainAppController.setSnackbarBackgroundColor(color);
      MainAppController.setSnackbar(true);
      this.onSuccessUpdateStatus()
    } catch (err) {
      MainAppController.setSnackbarMessage(`<div class="text-base">Gagal update status <b>${this.lastStatus}</b</div>`);
      MainAppController.setSnackbarPositivity(false);
      MainAppController.setSnackbarTimeout(2000);
      MainAppController.setSnackbar(true);
    } finally {
      MainAppController.closeLoading();
    }
  }

}
</script>
