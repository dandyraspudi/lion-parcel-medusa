<template>
  <div
    id="hub-tab-container"
    class="w-full h-full flex flex-col bg-gray-lp-1400 p-2 pb-4"
  >
    <div class="w-full h-full flex flex-col gap-y-4 flex-grow overflow-y-auto">
      <TabHangingOutgoingSummary :data="dataSummary" />

      <EmptyState
        v-if="isEmptyList"
        class="bg-white h-full rounded-xl"
        icon="noData_empty"
        customHeaderMessage="Data belum tersedia"
        customMessage="Jika sudah ada data, maka akan muncul di sini secara otomatis."
      />
      <div
        v-else
        class="bg-white rounded-2xl p-3 flex flex-col flex-grow gap-y-4 w-full flex-1"
      >
        <Filter @filter="getFilter" />

        <Actions is-last-mile :data="hangingList" @download="onDownload([])" />

        <CardProgress
          :total-completed="dataSummary.activities.done"
          :total-activities="dataSummary.activities.total"
          :total-pending="dataSummary.activities.pending"
          :is-loading="isLoadingFetch"
        />

        <CardCollapsible
          v-if="hangingList.length || isLoadingList"
          v-model="hangingList"
          :loading="isLoadingList"
          @confirm="onDone"
          @template="onClickTemplateMessage"
          @download="onDownload"
        />
        <EmptyState
          v-else
          class="h-full"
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
    :statusUpdateData="statusUpdateData"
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
      Mohon bantuannya, terima kasih
    </p>
  </CopyTemplate>
</template>

<script lang="ts">
import { defineComponent, ref, computed, onMounted } from "vue";
import { SttHangingController } from "@/app/ui/controllers/SttHangingController";
import {
  CLIENT_ERROR,
  INTERNET_ERROR,
  INTERNAL_SERVER_ERROR
} from "@/app/infrastructures/misc/Utils";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import {
  HangingConfirmDonePosBkdPayload,
  SubmitHangingConfirmationUpdateStatus
} from "@/data/payload/api/HangingApiRequest";
import Filter from "@/app/ui/views/dashboard/component/console/hanging/tab-hanging-incoming/components/filter.vue";
import { debounce } from "lodash";
import Actions from "@/app/ui/views/dashboard/component/console/hanging/tab-hanging-incoming/components/actions.vue";
import CardProgress from "@/app/ui/views/dashboard/component/console/hanging/tab-hanging-incoming/components/card-progress.vue";
import ConfirmAction from "@/app/ui/views/dashboard/component/console/hanging/components/ConfirmAction.vue";
import CopyTemplate from "@/app/ui/views/dashboard/component/console/hanging/components/CopyTemplate.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import TabHangingOutgoingSummary from "./summary.vue";
import { HangingBookingPosSummary } from "@/domain/entities/HangingOutgoing";
import CardCollapsible from "@/app/ui/views/dashboard/component/console/hanging/shared/card-collapsible-hanging.vue";
import {
  HangingList,
  HangingPosBkdListRequest
} from "@/domain/entities/Hanging";
import {
  CardHangingShared,
  FollowUp,
  Group,
  GroupSummary,
  Stt
} from "@/domain/entities/CardHangingShared";

export default defineComponent({
  name: "TabLastmile",
  components: {
    CardCollapsible,
    Filter,
    Actions,
    CardProgress,
    ConfirmAction,
    CopyTemplate,
    TabHangingOutgoingSummary
  },
  setup() {
    // ✅ State
    const isLoadingFetch = ref(false);
    const errorState = ref("");
    const dataSummary = ref(new HangingBookingPosSummary());
    const hangingList = ref<CardHangingShared[]>([]);
    const isLoadingList = ref(false);

    // ✅ Computed
    const accountData = computed(() => AccountController.accountData);

    // ✅ Error handler
    const handlerError = (error: any) => {
      if (!error.response) {
        errorState.value = INTERNET_ERROR;
        return;
      }
      if (error.response.status > 500) {
        errorState.value = CLIENT_ERROR;
        return;
      }
      errorState.value = INTERNAL_SERVER_ERROR;
    };

    // ✅ Fetch functions
    const getSummary = async () => {
      try {
        isLoadingFetch.value = true;
        errorState.value = "";
        dataSummary.value = await SttHangingController.getHangingBookingPosSummary();
      } catch (error) {
        handlerError(error);
      } finally {
        isLoadingFetch.value = false;
      }
    };

    const getHangingList = async (params = new HangingPosBkdListRequest()) => {
      try {
        isLoadingList.value = true;
        const res = await SttHangingController.getHangingPosBkd(params);
        hangingList.value = res.map(
          (item) =>
            new CardHangingShared({
              ...item,
              followUp: new FollowUp(item.followUp),
              groups: item.groups.map(
                (group) =>
                  new Group({
                    ...group,
                    summary: new GroupSummary(group.summary),
                    stts: group.stts.map((stt) => new Stt(stt))
                  })
              )
            })
        );
      } catch (error) {
        hangingList.value = [];
      } finally {
        isLoadingList.value = false;
      }
    };

    // ✅ Lifecycle
    onMounted(async () => {
      await getSummary();
      await getHangingList();
    });

    // ✅ Modals & states
    const buttonText = ref("Konfirmasi");
    const title = ref("Konfirmasi selesai?");
    const messageHtml = ref(
      "Pastikan kamu sudah melakukan follow up atau mencari STT."
    );
    const status = ref("Damage");
    const buttonTextTemplate = ref("Template Pesan");
    const statusUpdateData = ref(
      new SubmitHangingConfirmationUpdateStatus({
        customProcessStatus: "MISSING",
        sttNo: ["88LP1758092401560", "99LP1758006313265"],
        remarks: "Hanging",
        partnerId: 11325
      })
    );

    // ✅ Template modal
    const isOpenTemplate = ref(false);
    const selectedCard = ref({
      stt: [] as string[],
      groupName: ""
    });

    const onClickTemplateMessage = (item: HangingList) => {
      selectedCard.value = {
        stt: item.groups.flatMap((group) => group.stts).map((stt) => stt.sttNo),
        groupName: item.groups.flatMap((group) => group.groupName).join(",")
      };
      isOpenTemplate.value = true;
    };

    // ✅ Filters
    const filter = ref(new HangingPosBkdListRequest());

    const isEmptyList = computed(() => {
      const isEmptyFilter = Object.values(filter.value).every(
        (value) => !value
      );

      return !hangingList.value.length && !isLoadingList.value && isEmptyFilter;
    });

    const getFilter = debounce((filterInput: any) => {
      filter.value = new HangingPosBkdListRequest({
        existenceStatus: filterInput.existenceStatus,
        days: filterInput.days,
        search: filterInput.search,
        statusFollowUp: filterInput.statusFollowUp
      });

      getHangingList(filter.value);
    }, 250);

    // ✅ Status update
    const openConfirmUpdateStatus = ref(false);
    const lastStatus = ref("");

    const allSelectedStt = computed(() =>
      hangingList.value
        .flatMap((item) => item.groups)
        .flatMap((group) => group.stts)
        .filter((stt) => stt.isChecked)
        .map((stt) => stt.sttNo)
    );

    const onConfirmUpdateStatus = (statusStr: string) => {
      lastStatus.value = statusStr;
      const statusUppercase = statusStr.toUpperCase();
      const statusUpdate =
        statusUppercase === "NOT RECEIVED" ? "NOT_RECEIVED" : statusUppercase;

      messageHtml.value = `Apakah Anda yakin ingin update status ke <b>${statusStr}?</b>`;

      statusUpdateData.value = new SubmitHangingConfirmationUpdateStatus({
        customProcessStatus: statusUpdate,
        sttNo: allSelectedStt.value,
        remarks: "Hanging"
      });

      openConfirmUpdateStatus.value = true;
    };

    const refreshList = () => {
      getSummary();
      getHangingList(filter.value);
    };

    const onDone = async (data: HangingList) => {
      try {
        openConfirmUpdateStatus.value = false;
        MainAppController.closeErrorMessage();
        MainAppController.showLoading();

        await SttHangingController.confirmDoneHangingPosBkd(
          new HangingConfirmDonePosBkdPayload({
            activityType: data.activityType,
            followUpPartnerName:
              data.activityType === "follow_up_partner_client"
                ? data.followUp?.partnerName
                : "",
            followUpPartnerCode:
              data.activityType === "follow_up_partner_client"
                ? data.followUp?.partnerCode
                : "",
            followUpPartnerType:
              data.activityType === "follow_up_partner_client"
                ? data.followUp?.partnerType
                : "",
            username:
              data.activityType === "follow_up_username"
                ? data.followUp?.username
                : ""
          })
        );

        MainAppController.setSnackbarMessage(
          `<div class="font-bold">Berhasil update status aktivitas</div>`
        );
        MainAppController.setSnackbarPositivity(true);
        MainAppController.setSnackbarTimeout(2000);
        MainAppController.setSnackbar(true);

        refreshList();
      } catch (error) {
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

    const onDownload = (listStt: []) => {
      SttHangingController.donwloadHangingPosBkd(listStt);
    };

    // ✅ Expose to template
    return {
      // state
      isLoadingFetch,
      errorState,
      dataSummary,
      hangingList,
      isLoadingList,
      buttonText,
      title,
      messageHtml,
      status,
      buttonTextTemplate,
      statusUpdateData,
      isOpenTemplate,
      selectedCard,
      filter,
      openConfirmUpdateStatus,
      lastStatus,
      // computed
      accountData,
      isEmptyList,
      allSelectedStt,
      // methods
      getFilter,
      onClickTemplateMessage,
      onConfirmUpdateStatus,
      refreshList,
      onDownload,
      onDone
    };
  }
});
</script>
