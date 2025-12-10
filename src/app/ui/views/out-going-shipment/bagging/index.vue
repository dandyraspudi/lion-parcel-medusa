<template>
  <div
    id="outgoing-bagging"
    class="pt-8 bg-white flex flex-col text-14px overflow-hidden h-screen relative w-full"
  >
    <Breadcrumb />
    <Header class="items-center">
      <div class="flex z-20">
        <div
          class="font-semibold self-center mr-10 text-20px whitespace-no-wrap text-black-lp-200 capitalize"
        >
          {{ getTitle }}
        </div>
        <div class="card flex justify-content-center"></div>

        <Search
          :onInput="onSearch"
          :onClear="clearSearch"
          :value="searchValue"
          :placeholder="$t('bagging.placeholderSearch')"
        />
        <time-range-picker
          @select="setDateRange"
          :default="$t('7 hari terakhir')"
          :showOptions="
            `${$t('custom')}, ${$t('hari ini')}, ${$t('7 hari terakhir')}, ${$t(
              '14 hari terakhir'
            )}`
          "
          :minDate="minDate"
          :maxDate="maxDate"
          @dayClick="setDay"
          :isOptionDisabled="!isStartDate"
          @cancelRangePick="cancelRangePick"
        />
        <div class="pl-2">
          <MultipleSelect
            v-if="hubIdOptions.length > 0"
            v-model="hubIdSelected"
            :options="hubIdOptions"
            @change="onChangeHubIdSelected"
            @clear="onChangeHubIdSelected"
          />
        </div>
      </div>
      <lp-button
        v-if="ableToCreate"
        @click="handlerModalSTTPaid(true)"
        :title="$t('bagging.titleButtonCreate')"
        textColor="white"
      />
    </Header>
    <EmptyState
      data="Bagging"
      v-if="!isLoading && !periodeStart && !periodeEnd"
    />
    <TableV2
      v-else
      :columns="columns"
      :data="baggingList"
      :loading="isLoading"
      v-model:pagination="pagination"
      :totalColumnFreeze="1"
      :isRightFreeze="true"
      @request="fetchBaggingList"
      :errorCause="errorCause"
      :isDetailAble="ableToDetail"
      @click="goToDetail"
      :isCheckBox="isShowRTC"
      v-model:readyToProcess="readyToProcess"
      v-model:readyToDelete="readyToDelete"
      isHideHeadCheckbox
      customModelCheckbox
      customContentHeadCheckbox
      hiddenPagination="block"
    >
      <template
        #contentHeadCheckbox
        v-if="readyToProcess.length || readyToDelete.length"
      >
        <div class="flex flex-row items-center gap-x-4 mt-5">
          <div class="flex flex-col gap-x-4">
            <p
              class="text-14px font-montserrat text-black-lp-300 gap-y-2"
              v-if="readyToProcess.length"
            >
              Proses
              <strong class="font-semibold">
                {{ readyToProcess.length }} No. Bagging
              </strong>
              ke Siap Dikargo <br />
            </p>
            <p
              class="text-14px font-montserrat text-black-lp-300 gap-y-2"
              v-if="readyToDelete.length"
            >
              Hapus
              <strong class="font-semibold">
                {{ readyToDelete.length }} No. Bagging
              </strong>
              dari Siap Dikargo
            </p>
          </div>
          <lp-button
            @click="showPopupUpdateToReadyToCargo"
            title="Proses"
            textColor="white"
          />
        </div>
      </template>
    </TableV2>
    <div
      v-click-outside="() => (chevronUp = chevronUp.map(() => false))"
      class="hidden"
    ></div>
    <Modal
      v-show="showModalSTTPaid"
      :onSubmit="goToCreate"
      title="Pastikan Nomor STT Sudah Terbayar"
      message="Cek kembali nomor STT Adjusted atau yang kelebihan berat, pastikan sudah terbayar lunas"
      image="payment/payment-cash-illustration"
      textSuccess="OK"
      class="px-8"
    />
  </div>
  <div class="hidden">
    <Print ref="print" />
  </div>
</template>
<script lang="ts">
import { Vue, Options } from "vue-class-component";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import ellipsisString from "@/app/infrastructures/misc/common-library/EllipsisString";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { BaggingController } from "@/app/ui/controllers/BaggingController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { OUTGOING_SHIPMENT_BAGGING } from "@/app/infrastructures/misc/RolePermission";
import Print from "./modules/print.vue";
import debounce from "lodash/debounce";
import EmptyState from "@/app/ui/components/empty-list/index.vue";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";
import {
  BaggingData,
  PayloadUpdateReadyToCargo,
  BaggingRTCSttsFailedResponse
} from "@/domain/entities/Bagging";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import Checkbox from "primevue/checkbox";
import { flags } from "@/feature-flags";
import formatValueNumber from "@/app/infrastructures/misc/common-library/FormatValueNumber";
import XLSX from "xlsx";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import MultipleSelect from "@/app/ui/components/multiple-select/index.vue";
import { HubController } from "@/app/ui/controllers/HubController";
import { RequestHubList } from "@/domain/entities/Hub";
import { getHubData } from "@/app/infrastructures/misc/Cookies";
/* eslint-disable @typescript-eslint/camelcase */
@Options({
  components: {
    Print,
    EmptyState,
    Checkbox,
    MultipleSelect
  },
  computed: {
    getTitle() {
      return this.$route.meta.name;
    },
    ableToCreate() {
      return checkRolePermission(OUTGOING_SHIPMENT_BAGGING.CREATE);
    },
    ableToDetail() {
      return checkRolePermission(OUTGOING_SHIPMENT_BAGGING.DETAIL);
    }
  },
  directives: {
    "click-outside": {
      beforeMount: function(el, binding) {
        const ourClickEventHandler = (event: any) => {
          if (!el.contains(event.target) && el !== event.target) {
            binding.value(event);
          }
        };
        el.__vueClickEventHandler__ = ourClickEventHandler;
        document.addEventListener("click", ourClickEventHandler);
      },
      unmounted: function(el) {
        document.removeEventListener("click", el.__vueClickEventHandler__);
      }
    }
  }
})
export default class Bagging extends Vue {
  get isShowRTC() {
    return flags.feature_rtc_bagging_enabled.isEnabled() && !this.isAccountForeign;
  }

  get isAccountForeign() {
    return AccountController.accountData.accountIsForeign;
  }

  refs: any = this.$refs;
  mounted() {
    this.refs = this.$refs;
    if (getHubData()?.hubId) {
      BaggingController.setHubIdSelected([
        { label: getHubData()?.hubName, value: getHubData()?.hubId }
      ]);
      this.hubIdSelected = [
        { label: getHubData()?.hubName, value: getHubData()?.hubId }
      ]
    }
    this.getHubList();
  }

  unmounted() {
    this.clearSearch();
    BaggingController.setHubIdSelected([]);
  }

  formatValueNumber(number: number) {
    return formatValueNumber(number);
  }

  // multiple select
  hubIdSelected: any = BaggingController.hubIdSelected;
  hubIdOptions: any = [];

  async getHubList() {
    await HubController.getHubList(
      new RequestHubList({
        city:
          AccountController.accountData.account_type_detail?.partnerLocation
            ?.city_code,
        status: "active",
        partnerId: AccountController.accountData.account_type_detail?.id
      })
    ).then((res: any) => {
      this.hubIdOptions = res.data.map((item: any) => ({
        label: item.hubName,
        value: item.hubId
      }));
    });
  }

  onChangeHubIdSelected() {
    BaggingController.setHubIdSelected(this.hubIdSelected);
    this.fetchBaggingList();
  }

  showModalSTTPaid = false;
  handlerModalSTTPaid(val: boolean) {
    if (this.isAccountForeign) {
      this.$router.push("/bagging/create");
      dataLayer("buat_bagging_click", {}, ["userId", "username", "userType"]);
      dataLayer("page_view", { detail_bagging_form: "" }, []);
    } else {
      this.showModalSTTPaid = val;
    }
  }

  isRTC = false;

  // time-range-picker
  minDate: any = null;
  maxDate: any = null;
  tempPeriodeStart: any = null;
  tempPeriodeEnd: any = null;
  isStartDate = true;
  setDay(day: any) {
    if (this.isStartDate) {
      this.tempPeriodeStart = this.periodeStart;
      this.tempPeriodeEnd = this.periodeEnd;
      BaggingController.setPeriodeStart(null);
      BaggingController.setPeriodeEnd(null);
      this.minDate = new Date(
        new Date(day.id).setDate(new Date(day.id).getDate() - 13)
      );
      this.maxDate = new Date(
        new Date(day.id).setDate(new Date(day.id).getDate() + 13)
      );
      this.isStartDate = false;
    } else {
      this.periodeEnd && (this.isStartDate = true);
    }
  }

  cancelRangePick() {
    if (!this.isStartDate) {
      this.minDate = null;
      this.maxDate = null;
      BaggingController.setPeriodeStart(this.tempPeriodeStart);
      BaggingController.setPeriodeEnd(this.tempPeriodeEnd);
      this.tempPeriodeStart = null;
      this.tempPeriodeEnd = null;
      this.isStartDate = true;
    }
  }

  fetchBaggingList() {
    BaggingController.fetchBaggingList();
    this.readyToDelete = [];
    this.readyToProcess = [];
  }

  // notification
  get notificationsData() {
    return BaggingController.responseCreate.data;
  }

  // loading
  get isLoading() {
    return BaggingController.isLoading;
  }

  // error cause
  get errorCause() {
    return BaggingController.errorCause;
  }

  // filter date
  get periodeStart() {
    return BaggingController.periodeStart;
  }

  get periodeEnd() {
    return BaggingController.periodeEnd;
  }

  setDateRange(value: Array<any>) {
    this.minDate = null;
    this.maxDate = null;
    BaggingController.setPeriodeStart(value[0]);
    BaggingController.setPeriodeEnd(value[1]);
    this.$nextTick().then(() => {
      value[0] && value[1] && this.fetchBaggingList();
    })
  }

  // filter search
  get searchValue() {
    return BaggingController.filter.search;
  }

  onSearch = debounce((val: string) => {
    BaggingController.setSearch(val);
    this.fetchBaggingList();
  }, 250);

  clearSearch() {
    BaggingController.setSearch("");
    this.fetchBaggingList();
  }

  // goToCreate
  goToCreate() {
    this.$router.push("/bagging/create");
    this.handlerModalSTTPaid(false);
    dataLayer("buat_bagging_click", {}, ["userId", "username", "userType"]);
    dataLayer("page_view", { detail_bagging_form: "" }, []);
  }

  ellipsisString(value: string) {
    return ellipsisString(value, 15);
  }

  // Table

  get account() {
    return AccountController.accountData;
  }

  get columns() {
    return [
      {
        name: "No.",
        styleHead: "w-12 text-left whitespace-no-wrap",
        render: (item: BaggingData, index: any) => {
          return `<div class="overflow-ellipsis text-left">${index +
            1 +
            this.pagination.limit * (this.pagination.page - 1)}</div>`;
        }
      },
      {
        name: "No. Bag",
        styleHead: "w-50 text-left whitespace-no-wrap",
        render: (item: BaggingData) => {
          return `<div class="overflow-ellipsis text-left">${item.bagCode}</div>`;
        }
      },
      {
        name: "Total STT",
        styleHead: "w-28 text-left whitespace-no-wrap",
        render: (item: BaggingData) => {
          return `<div class="overflow-ellipsis text-left">${item.bagTotalStt.toLocaleString(
            "id"
          )}</div>`;
        }
      },
      {
        name: this.$t("bagging.tableTitle.totalPieces"),
        styleHead: "w-28 text-left whitespace-no-wrap",
        render: (item: BaggingData) => {
          return `<div class="overflow-ellipsis text-left">${item.bagTotalPiece.toLocaleString(
            "id"
          )}</div>`;
        }
      },
      {
        name: this.$t("bagging.tableTitle.totalSTTDG"),
        styleHead: "w-28 text-left whitespace-no-wrap",
        render: (item: BaggingData) => {
          return `<div class="overflow-ellipsis text-left">${formatValueNumber(item.totalSttDgCount)}</div>`;
        }
      },
      {
        name: "Berat bag dikenakan biaya",
        styleHead: "w-64 text-left whitespace-no-wrap",
        render: (item: BaggingData) => {
          return `<div class="overflow-ellipsis text-left">${this.formatValueNumber(item.bagCustomChargeableWeight)} kg</div>`;
        }
      },
      {
        name: "Total berat kotor bag",
        styleHead: "w-50 text-left whitespace-no-wrap",
        render: (item: BaggingData) => {
          return `<div class="overflow-ellipsis text-left">${this.formatValueNumber(item.bagCustomGrossWeight)} kg</div>`;
        }
      },
      {
        name: "Total berat volume bag",
        styleHead: "w-50 text-left whitespace-no-wrap",
        render: (item: BaggingData) => {
          return `<div class="overflow-ellipsis text-left">${this.formatValueNumber(item.bagCustomVolumeWeight)} kg</div>`;
        }
      },
      {
        name: "Dibuat oleh HUB",
        styleHead: "w-50 text-left whitespace-no-wrap",
        render: (item: BaggingData) => {
          return `<div class="break-all text-left">${this.ellipsisString(item.bagHubName) || '-'}</div>`;
        }
      },
      {
        name: this.$t("bagging.tableTitle.destinationType"),
        styleHead: "w-40 text-left whitespace-no-wrap",
        render: (item: BaggingData) => {
          return `<div class="overflow-ellipsis text-left">${item.bagDestinationCityCode} - ${item.bagDestinationCityName}</div>`;
        }
      },
      {
        name: this.$t("bagging.tableTitle.createdBy"),
        styleHead: "w-40 text-left whitespace-no-wrap",
        render: (item: BaggingData) => {
          return `<div class="">${formatDate(item.bagCreatedAt)} <br/> ${item.bagCreatedName}</div>`;
        }
      },
      {
        name: this.$t("bagging.tableTitle.updatedBy"),
        styleHead: "w-40 text-left whitespace-no-wrap",
        render: (item: BaggingData) => {
          return `<div class="">${formatDate(item.bagUpdatedAt)} <br/> ${item.bagUpdatedName}</div>`;
        }
      },
      {
        name: "Action",
        key: "button_column",
        styleHead: "w-24 text-left",
        styleButton: (item: BaggingData) => {
          return {
            outline: true,
            icon: "option-gray",
            title: "",
            textColor: "black",
            color: "gray-lp-400",
            customClass: "button-option",
            clickFunction: () => null,
            groupOptions: [
              {
                icon: "printer",
                label: "Print PDF",
                clickFunction: async () => {
                  MainAppController.showLoading();
                  const printManifest = await BaggingController.getDetailBagging(
                    item.bagId
                  );
                  if (printManifest) {
                    const data = BaggingController.baggingDetail;
                    this.refs.print.printManifest(data);
                  }
                  MainAppController.closeLoading();
                }
              },
              {
                icon: "invoice",
                label: "Print Label",
                clickFunction: async() =>{ 
                  MainAppController.showLoading();
                  const printLabel = await BaggingController.getDetailBagging(
                    item.bagId
                  );
                  if (printLabel) {
                    const bagVendorNo = BaggingController.baggingDetail.bagVendorNo;
                    this.refs.print.printLabel(item, bagVendorNo);
                    }
                  MainAppController.closeLoading()
                }
              },
              {
                icon: "download-gray",
                label: "Download Excel",
                clickFunction: () => {
                  const data = {
                    id: item.bagId,
                    bagCode: item.bagCode
                  }
                  BaggingController.downloadBagging(data)
                }
              }
            ]
          };
        }
      }
    ];
  }

  chevronUp: boolean[] = [];

  get pagination() {
    return BaggingController.baggingList.pagination;
  }

  goToDetail(item: BaggingData) {
    this.$router.push(`/bagging/${item.bagId}?params=${item.bagCode}`);
  }

  get baggingList() {
    const data = BaggingController.baggingList.data;
    this.chevronUp = data.map(() => false);
    return data;
  }

  get dataProfile() {
    return AccountController.accountData;
  }

  get roleAccount() {
    return (
      (this.dataProfile.account_type === "partner"
        ? this.dataProfile.account_type_detail.type
        : this.dataProfile.account_type) || "internal"
    );
  }

  readyToProcess: BaggingData[] = [];
  readyToDelete: BaggingData[] = [];

  get bundleData() {
    return this.readyToProcess
      .concat(this.readyToDelete)
      .map((key: BaggingData) => {
        return {
          is_rtc: key.isAbleRTC,
          bag_id: key.bagId,
          bag_no: key.bagCode
        };
      });
  }

  get errorMessageBaggingRTC() {
    return BaggingController.errorMessageBaggingRTC;
  }

  sttsFailedData = [new BaggingRTCSttsFailedResponse()];
  async updateBaggingToRTC() {
    this.sttsFailedData = [new BaggingRTCSttsFailedResponse()];
    const payload = new PayloadUpdateReadyToCargo({ bagList: this.bundleData });
    await BaggingController.updateToRTCBagging(payload)
      .then((res: ResponsePayloadV2) => {
        this.showSuccessReadyToCargo();
      })
      .catch(err => {
        const isSuccess = !err.response.data.success;
        const code = err.response.data.code;
        const isPartial = err.response.data.data?.is_partial;
        const showPartialError = isSuccess && code === 400 && isPartial;
        const isErrorBaggingRtcMessage = this.errorMessageBaggingRTC?.message || "";
        
        if (isErrorBaggingRtcMessage.includes(
            "Salah satu bag memiliki salah satu STT yang unpaid"
          )) {
          this.showPopupSTTUnpaid();
          return
        } else if (showPartialError) {
          this.sttsFailedData = err.response.data.data.stts_failed.map((item: any) => {
            return new BaggingRTCSttsFailedResponse({
              bagNo: item.bag_no,
              stt: item.stt_no,
              errorMessage: item.error_message,
              lastStatus: item.last_status,
            })
          });
          this.showPartialSuccessModal();
          return
        } else {
          this.showCancelReadyToCargo();
        }
      })
  }

  get titlePopupWording() {
    return `${
      this.readyToProcess.length ? "Lanjutkan Proses ke" : "Hapus Bagging dari"
    }`;
  }

  get subtitlePopupWording() {
    return `${
      this.readyToProcess.length
        ? "No. Bagging akan otomatis terupdate dan masuk ke daftar"
        : "No. Bagging akan otomatis terhapus dari daftar"
    }`;
  }

  get titlePopupErrorWording() {
    return `${
      this.readyToProcess.length
        ? "No. Bagging Gagal Diupdate"
        : "No. Bagging Gagal Dihapus"
    }`;
  }

  get subtitlePopupErrorWording() {
    return `${
      this.readyToProcess.length
        ? "No. Bagging telah gagal ditambahkan ke daftar"
        : "No. Bagging telah gagal terhapus dari daftar"
    }`;
  }

  showPartialSuccessModal() {
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        title: "Beberapa bagging gagal siap di kargo",
        image: "badge-warning-lg",
        message: "Ada status STT dalam bag tidak valid. Silakan cek & download bag",
        textCancel: "Kembali",
        textSuccess: "Download bag",
        onClose: () => {
          MainAppController.closeMessageModal();
        },
        onSubmit: () => {
          this.onDownloadXlsxFailedStt()
        }
      })
    );
  }

  showPopupUpdateToReadyToCargo() {
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        title:
          this.readyToProcess.length && this.readyToDelete.length
            ? "Lanjutkan Proses & Hapus ke Siap Dikargo?"
            : `${this.titlePopupWording} Siap Dikargo?`,
        image: "are-you-sure",
        message:
          this.readyToProcess.length && this.readyToDelete.length
            ? "Pastikan No. Bagging yang dipilih telah sesuai"
            : `${this.subtitlePopupWording} Siap Dikargo`,
        textCancel: "Kembali",
        textSuccess: this.readyToProcess.length ? "Lanjutkan" : "Hapus",
        onClose: () => {
          MainAppController.closeMessageModal();
        },
        onSubmit: () => {
          MainAppController.closeMessageModal();
          this.onShowLoadingSave();
        }
      })
    );
  }

  onDelaySave = debounce(()=>{
    this.updateBaggingToRTC()
  }, 250)

  onShowLoadingSave() {
    MainAppController.showLoading();
    this.onDelaySave();
  }

  resetReadyToCargo() {
    MainAppController.closeMessageModal();
    this.fetchBaggingList();
    this.readyToDelete = [];
    this.readyToProcess = [];
  }

  showSuccessReadyToCargo() {
    const onDeleteWording = this.readyToDelete.length ? 'dan Dihapus' : '';
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        image: this.readyToDelete.length && !this.readyToProcess.length ? "image-modal-success" : "rtc-background-process",
        title: this.readyToProcess.length
          ? `Bagging Akan Diproses ${onDeleteWording} RTC`
          : "No. Bagging Berhasil Dihapus",
        message:
          this.readyToDelete.length && !this.readyToProcess.length
            ? "No. Bagging telah terhapus dari daftar Siap Dikargo"
            : `Silahkan lihat bagging Anda saat proses booking kargo`,
        textSuccess: "OK",
        onSubmit: () => this.resetReadyToCargo()
      })
    );
  }

  showCancelReadyToCargo() {
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        image: "image-modal-failed",
        title:
          this.readyToProcess.length && this.readyToDelete.length
            ? "Tambah dan Hapus No. Bagging Gagal"
            : `${this.titlePopupErrorWording}`,
        message:
          this.readyToProcess.length && this.readyToDelete.length
            ? "Tambah dan hapus No. Bagging gagal dilakukan."
            : `${this.subtitlePopupErrorWording} Siap DiKargo`,
        textSuccess: "OK",
        onSubmit: () => this.resetReadyToCargo()
      })
    );
  }

  showPopupSTTUnpaid() {
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        image: "new-badge-failed",
        title: "Beberapa No. Bagging Gagal Diproses ",
        message: "Terjadi kelebihan berat dan kurang bayar. Tunggu sampai customer melunasi tagihan",
        textSuccess: "OK",
        onSubmit: () => this.resetReadyToCargo()
      })
    );
  }

  XLSX = XLSX;
  onDownloadXlsxFailedStt() {
    const data = this.XLSX.utils.json_to_sheet(
      this.sttsFailedData.map((d) => ({
        "Nomor Bag": d.bagNo,
        "Nomor STT": d.stt,
        "Status Terakhir STT/Bag": d.lastStatus,
        "Alasan Gagal": d.errorMessage
      }))
    );
    const wb = this.XLSX.utils.book_new();
    this.XLSX.utils.book_append_sheet(wb, data, "bagging_stt_failed");
    this.XLSX.writeFile(wb, "bagging_stt_failed.xlsx");
  }
}
</script>
<style scoped>
#outgoing-bagging ::v-deep(.icon-chevron-up img) {
  filter: brightness(0);
  width: 18px;
}
#outgoing-bagging ::v-deep(.icon-chevron-down img) {
  transform: rotate(180deg);
}

::v-deep(.button-option) {
  padding: 9px 16px 8px 16px;
}
</style>
