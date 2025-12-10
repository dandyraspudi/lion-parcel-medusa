<template>
  <Breadcrumb class="pt-4 px-8 pusat-resolusi-v2-detail" v-if="isInternal"/>
  <section
    class="flex flex-row items-center justify-between mt-3 px-6"
    style="border-bottom: 1px solid rgba(224, 224, 224, 1); padding-bottom: 15px;" 
  >
    <h1 class="text-xl text-black-lp-200 font-bold">Pusat resolusi</h1>

    <div class="flex flex-row items-center gap-3">
      <DownloadLaporan v-if="showDownloadLaporan"/>
      <LpButton
        v-if="showCekKendalaButton || isInternal"
        id="check-ticket-button"
        title="Cek kendala"
        outline
        fontWeight="semibold"
        textColor="red-lp-200"
        iconV2
        iconLeft="check-circle-outline"
        iconColor="red-lp-200"
        @click="onClickCheckIssueButton"
      />

      <LpButton
        v-if="showBuatKendalaButton"
        id="create-ticket-button"
        title="Laporkan kendala"
        textColor="white"
        fontWeight="semibold"
        iconLeft="plus-circle-white"
        @click="toCreate()"
      />
    </div>
  </section>
  <section class="flex flex-grow bg-gray-lp-1000">
    <PusatResolusiV2TabTicket />
  </section>

  <ModalCheckIssue
    v-model="showModalCheckIssue"
    @onCheckIssue="onReportIssue"
  />

  <Modal
    v-if="showPopupReportIssue"
    id="modal_stt_belum_pernah_dilaporkan"
    title="No. STT/kendala belum pernah dilaporkan"
    message="Anda bisa melaporkan kendala untuk STT/kendala ini."
    image="Ill_badge_input_manifest_gagal"
    class="px-8"
    customWidth="417px"
  >
    <template #custom-button>
      <div class="flex flex-row justify-center items-center gap-x-4 w-full">
        <lp-button
          title="Batal"
          textColor="red-lp-100"
          color="red-lp-100"
          outline
          class="w-1/2"
          customClass="w-full"
          @click="onCloseReportIssue"
        />
        <lp-button
          id="btn_form_modal_cek_kendala"
          title="Laporkan kendala"
          textColor="white"
          color="red-lp-100"
          @click="toCreate(refNo)"
          class="w-1/2"
          customClass="w-full"
        />
      </div>
    </template>
  </Modal>

  <PopupIssueInformation 
    v-if="showPopupInformationIssue"
    v-model="ticketIssue"
    @close="onClosePopupInformationIssue"
  />

  <ErrorMessage
    v-if="isError"
    :errorType="errorCause"
    :onCancel="closeModalError"
    :onTryAgain="onCheck"
    modal
  />

  <WidgetDownload
    v-if="showWidgetDownload"
    id="button_toggle_widget_download_pusat_resolusi"
    customTitle="Download data"
  />
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { FlagsPermissionPusatResolusiV2 } from "@/feature-flags/flags-pusat-resolusi-v2";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import CustomDropdown from "@/app/ui/components/custom-dropdown/index.vue";
import Checkbox from "primevue/checkbox";
import ModalCheckIssue from './components/check-issue/modal-check-issue.vue';
import PopupIssueInformation from './components/check-issue/popup-issue-information.vue';
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { CheckIssuePusatResolusi } from '@/domain/entities/PusatResolusiV2';
import { PusatResolusiV2Controller } from '../../controllers/PusatResolusiV2Controller';
import { CheckTicketPusatResolusiRequest } from '@/data/payload/api/PusatResolusiV2ApiRequest';
import PusatResolusiV2TabTicket from "./components/tab-ticket.vue";
import { parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import { AccountController } from "@/app/ui/controllers/AccountController";
import DownloadLaporan from "./components/download-laporan.vue";
import WidgetDownload from "./components/widget-download.vue";

@Options({
  components: {
    Skeleton,
    CustomDropdown,
    Checkbox,
    ModalCheckIssue,
    PopupIssueInformation,
    PusatResolusiV2TabTicket,
    DownloadLaporan,
    WidgetDownload
  },
})

export default class PusatResolusiV2 extends Vue {
  showModalCheckIssue = false;
  showPopupReportIssue = false;
  showPopupInformationIssue = false;
  isError = false;
  errorCause = "";
  refNo: any = "";

  mounted() {
    if (this.isInternal) {
      this.$router.replace('/pusat-resolusi-v2/list');
    } else {
      this.$router.replace('/pusat-resolusi-v2/tiket-eskalasi');
    }
  }

  onClickCheckIssueButton() {
    this.showModalCheckIssue = !this.showModalCheckIssue;
  }

  onCloseReportIssue() {
    this.showPopupReportIssue = false;
    this.onClickCheckIssueButton();
  }

  onClosePopupInformationIssue() {
    this.showPopupInformationIssue = false;
    this.onClickCheckIssueButton();
  }

  onReportIssue(refNo: any) {
    this.refNo = refNo;
    this.onCheck();
  }

  get showCekKendalaButton() {
    return FlagsPermissionPusatResolusiV2.permission_pusat_resolusi_cek_kendala.isEnabled();
  }

  get showBuatKendalaButton() {
    return FlagsPermissionPusatResolusiV2.permission_pusat_resolusi_buat_kendala.isEnabled();
  }

  toCreate(refNo = "") {
    const referenceNumber = refNo ? `?sttNo=${refNo}` : '';
    this.$router.push(`/pusat-resolusi-v2/create${referenceNumber}`);
  }
  
  toDetail(id: number) {
    this.$router.push(`/pusat-resolusi-v2/detail/${id}`);
  }

  ticketIssue = new CheckIssuePusatResolusi();
  async onCheck() {
    try {
      MainAppController.showLoading();
      this.ticketIssue = new CheckIssuePusatResolusi();
      this.ticketIssue = await PusatResolusiV2Controller.checkIssue(
        new CheckTicketPusatResolusiRequest({
          refNo: this.refNo
        })
      );
      const action = this.ticketIssue.action.toUpperCase() || "";
      if (action === "VIEW_DETAIL") {
        this.toDetail(this.ticketIssue.id);
      } else {
        if (!action) {
          this.showPopupReportIssue = true;
        } else {
          this.showPopupInformationIssue = true;
        }
      }
      this.onClickCheckIssueButton();
    } catch (error) {
      if (error?.response?.status === 404) {
        this.showPopupReportIssue = true;
        this.onClickCheckIssueButton();
      } else {
        MainAppController.showErrorMessage(
          parsingErrorResponse(error, "Cek Kendala Gagal!", () => {
            this.onCheck();
            MainAppController.closeErrorMessage();
          })
        );
      }
      this.ticketIssue = new CheckIssuePusatResolusi();
    } finally {
      MainAppController.closeLoading();
    }
  }

  closeModalError() {
    this.isError = false;
    this.errorCause = "";
  }

  get isInternal() {
    return AccountController.accountData.isInternalAccount;
  }

  get showWidgetDownload(): boolean {
    return FlagsPermissionPusatResolusiV2.permission_pusat_resolusi_widget_laporan.isEnabled();
  }
  get showDownloadLaporan(): boolean {
    return FlagsPermissionPusatResolusiV2.permission_pusat_resolusi_download_laporan.isEnabled();
  }
}
</script>
<style>
#create-ticket-button,
#check-ticket-button, #download-laporan-button {
  @apply px-4;

  height: 32px;
}
</style>
