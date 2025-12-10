<template>
  <div
    ref="modal"
    tabindex="0"
    v-if="modelValue"
    class="justify-center items-center flex bg-overlay fixed inset-0 z-50 overflow-hidden"
  >
    <div
      class="relative bg-white text-gray-lp-300 max-w-full flex-col flex rounded-lg"
      style="max-height: 85vh"
    >
      <div class="flex flex-no-wrap h-full overflow-scroll">
        <div style="width: 940px" class="relative p-4 space-y-4">
          <div
            class="flex flex-row items-center justify-between border-b-2 sticky top-0 bg-white z-10 pb-2"
          >
            <div class="text-20px">
              Setor Harian
              <span class="font-bold">
                - {{ detailDataCourier.courierName }}
              </span>
            </div>
            <div class="w-1/3">
              <DatePicker
                v-model="form.date"
                :max-date="new Date()"
                class="w-full mt-2"
                disabled
              />
            </div>
          </div>
          <div
            v-if="courierSummary.codAmountDeposit.pending"
            class="border border-gray-lp-1400 p-4 rounded-2xl space-y-2"
          >
            <div class="rounded-2xl border border-gray-lp-1400">
              <div
                class="bg-gray-lp-1000 rounded-2xl p-4 flex flex-row justify-between items-center"
              >
                <div class="text-red-lp-100 text-xl font-semibold">
                  Total uang harus disetor
                </div>
                <div
                  class="text-red-lp-100 text-2xl font-bold flex flex-row items-center space-x-2"
                >
                  <div>
                    {{
                      formatPriceRp(courierSummary.codAmountDeposit?.pending)
                    }}
                  </div>
                  <Icons
                    :name="[expandSttPending ? 'chevron-up' : 'chevron-down']"
                    class="w-5"
                    :class="[
                      courierSummary.codAmountDeposit?.pending
                        ? 'cursor-pointer'
                        : '',
                    ]"
                    @click="onExpandSttPending"
                  />
                </div>
              </div>
              <div
                v-if="expandSttPending"
                class="max-h-40 overflow-auto w-full pl-8 pr-4"
              >
                <ul
                  class="list-disc"
                  v-for="item in detailCourierSuccess"
                  :key="item.sttNo"
                >
                  <li>
                    <div
                      class="w-full py-2 flex flex-row justify-between items-center text-base text-black-lp-300"
                    >
                      <div>{{ item.sttNo }}</div>
                      <div>
                        {{ formatPriceRp(item.sttCodAmount) }}
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <DataWrapper
              label="Jumlah uang yang disetor"
              class="w-full"
              :font-size="14"
            >
              <LpInput
                v-model="form.deposit"
                placeholder="e.g 100.000"
                prefix="Rp"
                :format="formatMoney"
                :disabled="!courierSummary.codAmountDeposit?.pending"
                @change="(value) => validationInput(value, 'deposit')"
                class="py-3"
                :error="isErrorDeposit"
                errorCaption="Masukkan jumlah sesuai dengan uang yang harus disetor"
                :isErrorIconInput="false"
              />
            </DataWrapper>
            <div
              class="flex flex-row justify-between items-baseline w-full gap-10"
            >
              <div class="w-1/2">
                <!-- upload photo -->
                <SectionUploadPhotoCodReconcile
                  :key="JSON.stringify(courierNotePhotosUrl)"
                  v-model="courierNotePhotosUrl"
                  @onSuccessUploadImage="onSubmitCourierNotesPhoto"
                  @onSuccessDeleteImage="onSubmitCourierNotesPhoto"
                  @preview="
                    (index) => {
                      previewCourierNotesPhoto = true;
                      previewCourierNotesPhotoIndex = index;
                    }
                  "
                />
              </div>
              <div class="flex flex-col gap-2 w-1/2">
                <!-- notes -->
                <Notes
                  v-model:notes="courierNotes"
                  :loading="courierNotesLoading"
                />
                <div class="flex flex-col justify-end items-end">
                  <LpButton
                    title="Simpan"
                    customClass="px-4 py-2"
                    iconLeft="ics_f_save"
                    textColor="white"
                    compact
                    @click="onSubmitCourierNotes"
                  />
                </div>
              </div>
            </div>
            <HistoryTable
              v-if="courierHistory.length"
              :histories="courierHistory"
              @showModal="showModalStt"
              @showModalPreviewImage="showModalPreviewImage"
            />
          </div>
          <div
            v-if="courierSummaryCount.totalStt"
            class="border border-gray-lp-1400 p-4 rounded-2xl space-y-2"
          >
            <div
              class="bg-gray-lp-1000 p-4 rounded-2xl flex flex-row justify-between items-center"
            >
              <div class="flex flex-col">
                <div class="text-red-lp-100 text-xl font-semibold">
                  Total STT harus disetor
                </div>

                <div
                  class="flex flex-row items-center space-x-8 text-base text-gray-lp-800 w-full"
                >
                  <div class="flex flex-row items-center space-x-1">
                    <Icons name="dex" class="w-5" />
                    <div>
                      DEX
                      <span class="font-bold">
                        {{
                          formatPriceWithoutCurrency(
                            courierSummaryCount.totalSttDex
                          )
                        }}
                        STT
                      </span>
                      <span class="font-semibold">
                        ({{
                          formatPriceWithoutCurrency(
                            courierSummaryCount.totalSttDexPieces
                          )
                        }}
                        koli)
                      </span>
                    </div>
                  </div>
                  <div class="flex flex-row items-center space-x-1">
                    <Icons name="codrej" class="w-5" />
                    <div>
                      CODREJ
                      <span class="font-bold">
                        {{
                          formatPriceWithoutCurrency(
                            courierSummaryCount.totalSttCodrej
                          )
                        }}
                        STT
                      </span>
                      <span class="font-semibold">
                        ({{
                          formatPriceWithoutCurrency(
                            courierSummaryCount.totalSttCodrejPieces
                          )
                        }}
                        koli)
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="text-red-lp-100 text-2xl font-bold">
                {{ formatPriceWithoutCurrency(courierSummaryCount.totalStt) }}
                STT
                <span class="text-base font-semibold">
                  ({{
                    formatPriceWithoutCurrency(
                      courierSummaryCount.totalSttPieces
                    )
                  }}
                  koli)
                </span>
              </div>
            </div>

            <div class="flex flex-col">
              <div class="input-scan w-full">
                <lp-input
                  id="cod-reconcile-scan"
                  ref="inputStt"
                  :modelValue="sttNumber"
                  sizeInput="24px"
                  :labelStacked="
                    $t('Contoh : 99LP1234567890123/88-22-12345678')
                  "
                  :placeholder="$t('Masukan no. STT atau scan barcode/QR code')"
                  @enter="onScanSttNumber"
                  @event="onFocusStt"
                />
              </div>
              <div class="overflow-auto">
                <TableV2
                  ref="detailCourierTable"
                  :columns="columns"
                  :data="isEmptyList ? [] : detailCourier"
                  :isEmpty="isEmptyList"
                  @request="getDetailCourierFailed"
                  @update:checkedData="selectData"
                  hidePagination
                  :iconEmpty="emptyIcon"
                  :emptyHeaderMessage="emptyTitle"
                  :emptyMessage="emptyMessage"
                  pinnedSubstractHeight="415px"
                  isCheckBox
                  :borderTop="false"
                  :borderBottom="false"
                  iconColor="green-lp-100"
                  isNoPaddingBottom
                  :isDownloadCheckBox="false"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        class="sticky flex flex-row items-center justify-between space-x-4 p-4"
      >
        <div class="flex flex-row items-center space-x-2 pb-2">
          <div
            v-if="dataSelected.length"
            class="px-6 py-2 rounded-lg justify-start items-center gap-4 inline-flex"
            style="background: linear-gradient(135deg, #FFF9F7 0%, #F7C9D2 100%); border: 0.84px #DC8F92 solid;"
          >
            <div class="text-center text-red-lp-100 text-base font-bold">
              {{ formatPriceWithoutCurrency(dataSelected.length) }} STT dipilih
            </div>
          </div>

          <div
            class="px-6 py-2 rounded-lg justify-start items-center gap-4 inline-flex"
            style="background: linear-gradient(135deg, #FFF9F7 0%, #F7C9D2 100%); border: 0.84px #DC8F92 solid;"
          >
            <div class="text-center text-red-lp-100 text-base font-bold">
              {{ formatPriceRp(depositValue) }}
              yang disetor
            </div>
          </div>
        </div>

        <div class="flex flex-row items-center space-x-2">
          <LpButton
            title="Batal"
            outline
            textColor="red-lp-100"
            @click="() => closeDialog(false)"
          />
          <LpButton
            title="Setor"
            textColor="white"
            :disabled="isDisabled"
            @click="postCourierDailyDeposit"
          />
        </div>
      </div>
    </div>
    <ImagePreviewReconcile
      v-if="previewCourierNotesPhoto"
      @close="() => (previewCourierNotesPhoto = false)"
      :data="courierNotePhotosUrl.filter((url) => url)"
      :initialIndex="previewCourierNotesPhotoIndex"
    />
    <!-- preview image history -->
    <ImagePreviewReconcile
      v-if="isShowModalPreviewImage"
      @close="() => (isShowModalPreviewImage = false)"
      :data="previewImageDetalStt.filter((url) => url)"
      :initialIndex="0"
    />
  </div>
  <!-- list stt history -->
  <SttDetailModal
    v-model="showModalDetailStt"
    :sttList="sttList"
    @close="closeDetailStt"
  />
</template>

<script lang="ts">
import formatPriceRP from "@/app/infrastructures/misc/common-library/FormatPriceRP";
import formatInputMoneyWithDecimal from "@/app/infrastructures/misc/common-library/FormatInputMoneyWithDecimal";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import { Options, prop, Vue } from "vue-class-component";
import { CourierDailyDepositRequest } from "@/data/payload/api/DashboardRequests";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import {
  ErrorMessageEntities,
  ModalMessageEntities,
} from "@/domain/entities/MainApp";
import { CodReconcileController } from "@/app/ui/controllers/CodReconcileController";
import {
  CourierDetail,
  CourierDetailApiRequest,
  CourierHistory,
  CourierNotesPhoto,
  CourierSummary,
  DepositAmount,
} from "@/domain/entities/CodReconcile";
import whatsapp from "@/app/infrastructures/misc/common-library/Whatsapp";
import { CourierPartnerCodDashboard } from "@/domain/entities/Dashboard";
import { formatPriceWithoutCurrency } from "@/app/infrastructures/misc/Utils";
import { getHubData } from "@/app/infrastructures/misc/Cookies";
import SectionUploadPhotoCodReconcile from "./section-upload-photo-cod-reconcile.vue";
import Notes from "./notes.vue";
import {
  GetCourierNotes,
  SubmitCourierNotes,
  SubmitCourierNotesPhotos
} from "@/data/payload/api/CodReconcileApiRequest";
import { AccountController } from "@/app/ui/controllers/AccountController";
import ImagePreviewReconcile from "./image-preview-reconcile.vue";
import HistoryTable from "./history-table.vue";
import SttDetailModal from "@/app/ui/views/cod-delivery-v2/components/popup-detail-stt.vue";

class Props {
  modelValue = prop<boolean>({
    default: false,
    type: Boolean,
  });
  detailDataCourier = prop<any>({
    default: null,
  });
  type = prop<string>({
    default: "courier",
    type: String,
  });
  filterDate = prop<string>({
    default: "",
    type: String,
  });
}

@Options({
  emits: ["update:modelValue", "close"],
  components: {
    Notes,
    SectionUploadPhotoCodReconcile,
    ImagePreviewReconcile,
    HistoryTable,
    SttDetailModal
  }
})
export default class PopupSetorHarianKurir extends Vue.with(Props) {
  sttNumber = "";
  isSearchSTT = false;
  isEmptySTT = false;
  expandSttPending = false;
  refs = null as any;
  courierNotes = "";
  courierNotePhotos: CourierNotesPhoto[] = [];
  courierNotesLoading = false;
  courierNotesPhotosLoading = false;
  previewCourierNotesPhoto = false;
  previewCourierNotesPhotoIndex = 0;
  courierHistory: CourierHistory[] = [];

  showModalDetailStt = false;
  isShowModalPreviewImage = false;

  mounted() {
    this.form.date = new Date(this.filterDate);
    this.getDetailCourierFailed();
    this.getDetailCourierSuccess();
    this.getCourierSummaryDetail();
    this.getCourierNotes();
    this.getCourierHistory();
    this.refs = this.$refs;
  }
  closeDialog(success = false) {
    this.$emit("update:modelValue", false);
    this.$emit("close", success);
  }
  resetForm() {
    this.form.deposit = "";
    this.isErrorDeposit = false;
  }
  onExpandSttPending() {
    if (this.courierSummary.codAmountDeposit?.pending) {
      this.expandSttPending = !this.expandSttPending;
    }
  }

  get isDisabled() {
    return (
      (this.courierSummary.codAmountDeposit?.pending && !this.form.deposit) ||
      (!this.courierSummary.codAmountDeposit?.pending &&
        !this.dataSelected.length) ||
      this.isErrorDeposit
    );
  }

  get courierNotePhotosUrl() {
    return this.courierNotePhotos.map((photo) => photo.url);
  }
  set courierNotePhotosUrl(payload: string[]) {
    this.courierNotePhotos = payload.map((url) => {
      const existingData = this.courierNotePhotos.find(
        (photo) => photo.url === url
      );

      if (existingData) return existingData;
      return new CourierNotesPhoto({
        url,
        uploadedAt: new Date().toISOString(),
        uploadedBy: AccountController.accountData.account_id,
        uploadedByType: AccountController.accountData.account_type_detail.type
      });
    });
  }

  form = {
    date: DashboardController.filterDateCodDashboard,
    deposit: "",
  };
  maxDate = new Date();
  formatMoney(value: string) {
    return formatInputMoneyWithDecimal(value, 10);
  }
  formatNumber(value: string) {
    return value.replace(/[\D]+/g, "");
  }
  formatPriceRp(value: number) {
    return formatPriceRP(value);
  }
  formatPriceWithoutCurrency(value: number) {
    return formatPriceWithoutCurrency(value);
  }
  isErrorDeposit = false;
  validationInput(value: string, type: string) {
    const inputValue = value.toString();
    const inputDeposit = Number(
      inputValue.replace(/[.]/g, "").replace(/[,]/g, ".")
    );
    if (type === "deposit") {
      this.isErrorDeposit =
        !value ||
        (value !== "0" &&
          inputDeposit !== this.courierSummary.codAmountDeposit?.pending);
    }
    return false;
  }

  get depositValue() {
    return !this.form.deposit ||
      this.form.deposit === "0" ||
      this.isErrorDeposit
      ? 0
      : this.courierSummary.codAmountDeposit?.pending;
  }
  async postCourierDailyDeposit() {
    try {
      MainAppController.showLoading();
      const response = await DashboardController.postCourierDailyDepositV3({
        type: this.type,
        payload: new CourierDailyDepositRequest({
          driverPhone: this.detailDataCourier.courierPhone.replace(/^\+/, ""),
          picPhone: this.detailDataCourier.courierPhone.replace(/^\+/, ""),
          filterDate: this.$moment(this.form.date).format("YYYY-MM-DD"),
          totalAmount: this.depositValue,
          stt: this.dataSelected,
        }),
      });

      if (response.success) {
        MainAppController.showMessageModal(
          new ModalMessageEntities({
            title: "Setor harian berhasil!",
            message: `Uang sebesar ${this.formatPriceRp(this.depositValue)} & ${
              this.dataSelected.length ? `${this.dataSelected.length} STT` : ""
            } berhasil disetor.`,
            textSuccess: "OK",
            onSubmit: () => {
              MainAppController.closeMessageModal();
              this.closeDialog(true);
            },
          })
        );
      }
    } catch (error) {
      const errorMessage = (error as any)?.response?.data?.message?.id;
      MainAppController.showErrorMessage(
        errorMessage
          ? new ErrorMessageEntities({
              type: "client-error",
              title: "Setor harian gagal!",
              message: errorMessage,
              buttonSuccessText: "OK",
            })
          : parsingErrorResponse(
              error,
              "Setor harian gagal!",
              this.postCourierDailyDeposit
            )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  courierSummary = new CourierSummary();
  get courierSummaryCount(): CourierPartnerCodDashboard {
    const dex = new DepositAmount(
      this.courierSummary.sttDeposit.find(
        (e: DepositAmount) => e.status.toLowerCase() === "dex"
      )
    );

    const sttDex = dex.pending;
    const sttDexPieces = dex.pendingPieces;

    const codrej = new DepositAmount(
      this.courierSummary.sttDeposit.find(
        (e: DepositAmount) => e.status.toLowerCase() === "codrej"
      )
    );
    const sttCodrej = codrej.pending;
    const sttCodrejPieces = codrej.pendingPieces;

    return new CourierPartnerCodDashboard({
      totalSttDex: sttDex,
      totalSttDexPieces: sttDexPieces,
      totalSttCodrej: sttCodrej,
      totalSttCodrejPieces: sttCodrejPieces,
      totalStt: sttDex + sttCodrej,
      totalSttPieces: sttDexPieces + sttCodrejPieces,
    });
  }
  async getCourierSummaryDetail(date?: Date) {
    try {
      MainAppController.showLoading();
      const res: CourierSummary = await CodReconcileController.getCourierSummaryDetailV2({
        params: new CourierDetailApiRequest({
          type: "DRIVER",
          filterDate: this.$moment(date || this.form.date).format("YYYY-MM-DD"),
          driverPhone: this.detailDataCourier.courierPhone.replace(/^\+/, ""),
          hubId: getHubData()?.hubId || 0
        }),
        version: "v3"
     });

      this.courierSummary = res;
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(
          error,
          "Gagal Mendapatkan Summary!",
          this.getCourierSummaryDetail
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  async getDetailCourierFailed() {
    await CodReconcileController.getCourierDetail({
      params: new CourierDetailApiRequest({
        type: this.type,
        filterDate: this.$moment(this.form.date).format("YYYY-MM-DD"),
        driverPhone: this.detailDataCourier.courierPhone.replace(/^\+/, ""),
        picPhone: this.detailDataCourier.courierPhone,
        status: "failed",
      }),
      version: "v3"
  });
    this.isSearchSTT = false;
    this.isEmptySTT = false;
  }

  detailCourierSuccess: CourierDetail[] = [];
  async getDetailCourierSuccess() {
    try {
      MainAppController.showLoading();
      const res: CourierDetail[] = await CodReconcileController.getCourierDetailV2({
       params: new CourierDetailApiRequest({
          type: this.type,
          filterDate: this.$moment(this.form.date).format("YYYY-MM-DD"),
          driverPhone: this.detailDataCourier.courierPhone.replace(/^\+/, ""),
          status: "success",
        }),
        version: "v3"
    });
      this.detailCourierSuccess = res.filter(
        (e: CourierDetail) =>
          e.sttStatus === "POD" &&
          e.sttCollectionStatus.toLowerCase() === "belum setor"
      );
    } catch (error) {
      const message = (error as any)?.response?.data?.message;
      MainAppController.showErrorMessage(
        typeof message === "string"
          ? new ErrorMessageEntities({
              title: "Gagal Mengambil Detail Kurir",
              message,
            })
          : parsingErrorResponse(error)
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  async getCourierNotes() {
    const resp = await CodReconcileController.getCourierNotes(
      new GetCourierNotes({
        courierId:
          this.detailDataCourier.courierId ||
          this.detailDashbordCourier.courierId,
        date: this.$moment(this.form.date).format("YYYY-MM-DD") as string
      })
    );

    this.courierNotePhotos = resp.photos;
    this.courierNotes = resp.note;
    if (!this.courierNotePhotos.length) {
      this.courierNotePhotosUrl = ["", "", "", ""];
    } else {
      const remainingSlot = 4 - this.courierNotePhotos.length;
      for (let i = 0; i < remainingSlot; i++) {
        this.courierNotePhotosUrl.push("");
      }
    }
  }

  async getCourierHistory() {
    const resp = await CodReconcileController.getCourierHistory(
      new GetCourierNotes({
        courierId:
          this.detailDataCourier.courierId ||
          this.detailDashbordCourier.courierId,
        date: this.$moment(this.form.date).format("YYYY-MM-DD") as string
      })
    );

    this.courierHistory = resp;
  }

  async onSubmitCourierNotesPhoto(payload: { url: string; index: number }) {
    try {
      this.courierNotePhotosUrl[payload.index] = payload.url;
      MainAppController.showLoading();
      const requestPayload = new SubmitCourierNotesPhotos({
        courierId:
          this.detailDataCourier.courierId ||
          this.detailDashbordCourier.courierId,
        date: this.$moment(this.form.date).format("YYYY-MM-DD"),
        photos: this.courierNotePhotos.filter((photo) => photo.url)
      });
      await CodReconcileController.uploadCourierNotesPhotos(requestPayload);
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(
          error,
          "Gagal mengupload foto catatan kurir",
          this.onSubmitCourierNotesPhoto
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  async onSubmitCourierNotes() {
    try {
      this.courierNotesLoading = true;
      const payload = new SubmitCourierNotes({
        courierId:
          this.detailDataCourier.courierId ||
          this.detailDashbordCourier.courierId,
        date: this.$moment(this.form.date).format("YYYY-MM-DD"),
        note: this.courierNotes
      });
      await CodReconcileController.submitCourierNotes(payload);
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(
          error,
          "Gagal menyimpan catatan kurir",
          this.onSubmitCourierNotes
        )
      );
    } finally {
      this.courierNotesLoading = false;
    }
  }

  dataSelected: string[] = [];
  selectData(data: CourierDetail[]) {
    this.dataSelected = data.map((e: CourierDetail) => e.sttNo);
  }

  isScanning = false;
  lastScanChar = "";

  onScanSttNumber(val: string, self = this) {
    if (!val) return;
    MainAppController.setSnackbar(false);
    if (!self.sttNumber) {
      return
    }
    const splitVal = val.split("#")[0];
    const refs: any = self.refs.detailCourierTable;
    const selectedValue = self.detailCourier.find((item: any) => {
      return item.sttNo === self.sttNumber;
    });

    self.sttNumber = splitVal;
    self.isSearchSTT = true;
    if (selectedValue) {
      if (!self.dataSelected.includes(splitVal)) {
        refs.selectedCheckbox.push(selectedValue);
        MainAppController.setSnackbarMessage("Berhasil Scan");
        MainAppController.setSnackbarPositivity(true);
        MainAppController.setSnackbarTimeout(1500);
        MainAppController.setSnackbar(true);
      } else {
        MainAppController.setSnackbarMessage("STT sudah dipilih");
        MainAppController.setSnackbarPositivity(false);
        MainAppController.setSnackbarTimeout(1500);
        MainAppController.setSnackbar(true);
      }
      self.isEmptySTT = false;
    } else {
      self.isEmptySTT = true;
    }
    if (!self.isEmptySTT) {
      self.sttNumber = "";
    }
    this.isScanning = false;
  }

  onFocusStt(event: any) {
    const val = event.target.value?.toUpperCase();
    const inputType = event.inputType;
    const inputEl = document.getElementById(
      "cod-reconcile-scan"
    ) as HTMLInputElement;
    if (!this.isScanning) {
      this.sttNumber = "";
      inputEl.value = "";
      this.lastScanChar = val[val.length - 1] || "";
      this.isScanning = true;
      if (this.isEmptySTT) {
        if (inputType === "deleteContentBackward") {
          this.sttNumber = "";
        } else {
          if (inputType === "insertFromPaste") {
            let splitVal = val.split(" ");
            splitVal = splitVal[splitVal.length - 1];
            this.sttNumber = splitVal?.toUpperCase();
          } else {
            this.sttNumber = this.lastScanChar?.toUpperCase();
          }
        }
      } else {
        this.sttNumber = val?.toUpperCase();
      }
    } else {
      this.sttNumber = val?.toUpperCase();
    }
    if (this.isEmptySTT) {
      this.isEmptySTT = false;
    }
  }

  // table
  get detailCourier() {
    return CodReconcileController.courierDetailList.data;
  }

  get detailDashbordCourier() {
    return CodReconcileController.dashboardDeliveryCourierDetail;
  }

  get isLoading() {
    return CodReconcileController.isLoading;
  }

  get isEmptyList(): boolean {
    return !this.detailCourier.length || this.isEmptySTT;
  }

  get emptyIcon(): string {
    return this.isSearchSTT ? "noData_filter" : "noData_empty";
  }

  get emptyTitle(): string {
    return this.isSearchSTT ? "Nomor STT tidak ditemukan" : "";
  }

  get emptyMessage(): string {
    return this.isSearchSTT
      ? "Pastikan nomor STT sudah sesuai, cek & ubah lagi."
      : "Belum ada STT yang harus di setor";
  }

  get columns() {
    return [
      {
        name: "No",
        styleHead: "w-12 text-left whitespace-no-wrap",
        render: (item: CourierDetail, index: any) => {
          return `<div class="overflow-ellipsis text-left text-14px">${index +
            1}</div>`;
        },
      },
      {
        name: "No. STT",
        styleHead: "w-44 text-left whitespace-nowrap",
        render: (item: CourierDetail) => {
          return `<div class="text-left text-14px">${item.sttNo}</div>`;
        },
      },
      {
        name: "Status terakhir",
        styleHead: "w-44 text-left whitespace-nowrap",
        render: (item: CourierDetail) => {
          return `<div class="overflow-ellipsis text-left break-all text-14px">${item.sttStatus}</div>`;
        },
      },
      {
        name: "Alasan",
        styleHead: "w-56 text-left whitespace-nowrap",
        render: (item: CourierDetail) => {
          return `<div class="overflow-ellipsis text-left break-all text-14px">${item.sttReason}</div>`;
        },
      },
      {
        name: "Nama penerima",
        key: "actionable_column",
        styleHead: "w-52 text-left whitespace-nowrap",
        render: (item: CourierDetail) => {
          return `<div class="overflow-ellipsis text-left break-all text-14px mr-4">${item.sttRecipientName}</div>
            <div class="text-black-lp-300 font-semibold text-14px mr-4">${item.sttRecipientPhone}</div>`;
        },
        showButton: () => true,
        styleCustom: "items-end",
        icon: "whatsapp",
        iconStyle: "pt-4",
        disableButtonValue: () => false,
        onClickValue: this.onCLickWhatsapp,
      },
    ];
  }

  // whatsapp
  onCLickWhatsapp(item: CourierDetail) {
    whatsapp(item.sttRecipientPhone);
  }

  get sttList() {
    return CodReconcileController.courierDetailStt;
  };

  get previewImageDetalStt() {
    return CodReconcileController.previewImageDetailStt.map((photo: any) => photo.url);
  }

  closeDetailStt() {
    this.showModalDetailStt = false;
  }

  showModalStt() {
    this.showModalDetailStt = true;
  }

  showModalPreviewImage() {
    this.isShowModalPreviewImage = true;
  }
}
</script>
<style scoped>
.input-scan ::v-deep div > div {
  @apply w-full text-center text-sm;
}

.input-scan ::v-deep div > input {
  @apply text-center text-xl;
}
</style>
