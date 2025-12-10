<template>
  <div class="w-full h-full bg-gray-lp p-2 pb-4" >
    <div class="w-full h-full flex flex-col flex-grow overflow-y-auto">
      <Summary :dataSummary="dataSummary" />

      <EmptyState
        v-if="isEmptyList"
        class="bg-white h-full rounded-xl"
        icon="noData_empty"
        customHeaderMessage="Data belum tersedia"
        customMessage="Jika sudah ada data, maka akan muncul di sini secara otomatis."
      />
      <div v-else>
        <Filter
          class="mb-2"
          @filter="getFilter"
        />
        <Actions
          class="mb-2"
          @update="onConfirmUpdateStatus"
          @download="downloadHangingBkdConsole([])"
        />
        <CardProgress
          :total-completed="dataSummary.doneActivities"
          :total-activities="dataSummary.totalActivities"
          :total-pending="dataSummary.pendingActitivies"
          :is-loading="isLoadingFetch"
        />

        <div v-if="hangingBkdConsoleList.length || isLoadingList">
          <CardCollapsible
            :loading="isLoadingList"
            v-model="hangingBkdConsoleList"
            @confirm="onConfirmDone"
            @template="onClickTemplateMessage"
            @download="downloadHangingBkdConsole"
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
    v-model="openConfirmUpdateStatus"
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
import { Vue, Options } from 'vue-class-component';
import Summary from "./summary.vue";
import { HangingBkdSummaryConsole, HangingConsoleBkdListRequest, ConfirmHangingBkdConsole, DownloadHangingBkdConsole } from '@/domain/entities/HangingBkd';
import { CardHangingShared } from '@/domain/entities/CardHangingShared';
import { AccountController } from '@/app/ui/controllers/AccountController';
import { SttHangingController } from '@/app/ui/controllers/SttHangingController';
import { debounce } from 'lodash';
import { MainAppController } from '@/app/ui/controllers/MainAppController';
import ConfirmAction from "@/app/ui/views/dashboard/component/console/hanging/components/ConfirmAction.vue";
import CopyTemplate from "@/app/ui/views/dashboard/component/console/hanging/components/CopyTemplate.vue";
import Filter from "../tab-hanging-incoming/components/filter.vue";
import CardProgress from "../tab-hanging-incoming/components/card-progress.vue";
import CardCollapsible from "../shared/card-collapsible-hanging.vue";
import { ConfirmHangingOutgoingRequest } from '@/domain/entities/HangingOutgoing';
import { SubmitHangingConfirmationUpdateStatus } from '@/data/payload/api/HangingApiRequest';

@Options({
  components: {
    Summary,
    Filter,
    CardCollapsible,
    ConfirmAction,
    CopyTemplate,
    CardProgress,
  }
})
export default class TabHangingBkdConsole extends Vue {
  dataSummary = new HangingBkdSummaryConsole();
  isLoadingFetch = false;
  isLoadingList = false;
  hangingBkdConsoleList: CardHangingShared[] = [];
  filter = new HangingConsoleBkdListRequest();
  openConfirmUpdateStatus = false;
  messageHtml = "";
  lastStatus = "";
  isOpenTemplate = false;
  payloadUpdateStatus = new ConfirmHangingOutgoingRequest();
  selectedCard = {
    stt: [] as string [],
    groupName: ""
  }

  mounted() {
    this.getHangingOutgoingSummary();
    this.getHangingOutgoingList();
  }

  get isEmptyList() {
    const isEmptyFilter = Object.values(this.filter).every(value => value === "" || value == null);
    console.log("isEmptyFilter: ", isEmptyFilter)
    return !this.hangingBkdConsoleList.length && !this.isLoadingList && isEmptyFilter;
  }

  get accountData() {
    return AccountController.accountData;
  }

  async getHangingOutgoingSummary() {
    try {
      this.isLoadingFetch = true;
      const res = await SttHangingController.getHangingConsoleBkdSummary();
      this.dataSummary = res;
    } catch (error) {
      console.log("error: ", error);
    } finally {
      this.isLoadingFetch = false;
    }
  }

  async getHangingOutgoingList(params: HangingConsoleBkdListRequest = new HangingConsoleBkdListRequest()) {
    try {
      this.isLoadingList = true;
      const resp = await SttHangingController.getHangingConsoleBkdList(params);
      this.hangingBkdConsoleList = resp;
    } catch (error) {
      this.hangingBkdConsoleList = [];
    } finally {
      this.isLoadingList = false;
    }
  }

  getFilter = debounce((filter: any) => {
    const params = new HangingConsoleBkdListRequest({ existenceStatus: filter.existenceStatus, days: filter.days, search: filter.search, statusFollowUp: filter.statusFollowUp });
    this.filter = params;
    this.getHangingOutgoingList(this.filter);
  }, 250)

  downloadHangingBkdConsole(stts: string[] = []) {
    SttHangingController.downloadHangingBkdConsole(new DownloadHangingBkdConsole({
      listStt: stts,
      hubId: 0 // will set in the constructor
    }))
  }

  updateStatus(status: string) {
    this.lastStatus = status;
    this.messageHtml = `Apakah Anda yakin ingin update status ke <b>${status}?</b>`
    this.openConfirmUpdateStatus = true
  }

  onSuccessUpdateStatus() {
    this.getHangingOutgoingSummary();
    this.getHangingOutgoingList();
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

      await SttHangingController.confirmHangingBkdConsole(
        new ConfirmHangingBkdConsole({
          activityType: data.activityType,
          followUpPartnerName: data.followUp.partnerName,
          followUpPartnerCode: data.followUp.partnerCode,
          followUpPartnerType: data.followUp.partnerType,
          username: data.followUp.username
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
  };

  async onUpdateStatus() {
    try {
      this.openConfirmUpdateStatus = false;
      MainAppController.showLoading();
      const statusUppercase = this.lastStatus.toUpperCase();
      const listStt = this.hangingBkdConsoleList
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
