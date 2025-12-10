<template>
  <DetailLayout
    title="Update STI SC"
    :onBack="() => $router.push('/sti-sc')"
    :vertical-separator="false"
    full-page
  >
    <template #data>
      <div class="flex flex-col gap-4 w-full items-center h-full">
        <div class="relative w-full" style="min-height: 211px;">
          <div class="absolute top-1 left-0">
            <Transition name="summary-card">
              <SummaryCard
                v-if="currentTotalSummary && STISCSTTDueSummaryData.posName"
                :posName="STISCSTTDueSummaryData.posName"
                :current="currentTotalSummary"
                :total="STISCSTTDueSummaryData.total"
                :sttOverdue="STISCSTTDueSummaryData.sttOverdue"
                @action="goToNeedToStiScPage"
              />
            </Transition>
          </div>
          <div class="absolute top-1 right-0">
            <Transition name="notification">
              <ScanFailedCard
                v-if="STISCScanFailedList.length"
                :data="STISCScanFailedList"
              />
            </Transition>
          </div>
          <div
            v-if="illustrationData.isEmpty && !loadingIllustration"
            class="flex flex-col gap-3 justify-center items-center w-full"
          >
            <img
              src="@/app/ui/assets/svg/sti-reverse-scan/scan-empty-state.svg"
              alt="empty-state"
            />
            <p class="text-sm font-semibold text-gray-lp-300">
              Yuk! Mulai masukkan/scan nomor STT sekarang.
            </p>
          </div>
          <div
            v-if="loadingIllustration || loadingTemporaryList"
            class="flex flex-col justify-center items-center gap-2 w-full"
          >
            <Skeleton width="283px" height="61px" />
            <Skeleton width="264px" height="110px" />
            <Skeleton width="205px" height="24px" />
          </div>
          <STISCReverseScanIllustration
            v-if="
              !loadingIllustration &&
                !illustrationData.isEmpty &&
                !loadingTemporaryList
            "
            class="w-full flex justify-center"
            :is-invalid="illustrationData.isInvalid"
            :flag="illustrationData.statusReturn"
          />
        </div>
        <div class="input-scan w-full">
          <lp-input
            ref="inputStt"
            v-model="form.sttNumber"
            sizeInput="24px"
            :bold="!!form.sttNumber"
            :labelStacked="$t('Contoh : 99LP1234567890123/88-22-12345678')"
            :placeholder="$t('Masukan no. STT atau scan barcode/QR code')"
            @enter="onScanSttNumber"
            @focus="onSetFocusRefs"
          />
        </div>
        <div class="flex flex-row justify-between items-center w-full">
          <div class="flex flex-row gap-2.5 items-center justify-start">
            <Search
              class="w-full mr-0"
              style="margin-right: 0; width: 220px;"
              placeholder="Cari no. STT/Shipment"
              :onInput="onSearch"
              :onClear="onClearSearch"
            />
            <SelectSearch
              placeholder="Semua POS/klien"
              customWidth="w-52"
              :serverSide="false"
              :options="controller.bookedListOptions"
              v-model="form.booked"
              @change="fetchTemporaryList"
            />
          </div>
          <lp-button
            title="Proses manifest"
            text-color="white"
            :disabled="
              !temporaryList.length ||
                loadingIllustration ||
                loadingTemporaryList ||
                loadingSummaryStiSc
            "
            @click="onConfirmStiScManifest"
          />
        </div>
        <div class="flex flex-row justify-between items-center w-full">
          <div class="flex flex-row rounded-log gap-x-4">
            <div class="flex flex-row">
              <p class="text-14px font-normal text-gray-lp-800">
                Total STT/Koli
              </p>
              <p class="ml-4 text-14px font-semibold text-black-lp-100">
                {{ totalStt }}/{{ totalPieces }}
              </p>
            </div>
            <div style="width: 1px; background: #D4D5D8;" class="h-auto" />
            <div class="flex flex-row">
              <p class="text-14px font-normal text-gray-lp-800">Berat Kotor</p>
              <p class="ml-4 text-14px font-semibold text-black-lp-100">
                {{ isValueDecimal(convertTotalKg(totalGrossWeight)) }} kg
              </p>
            </div>
          </div>
          <div class="" />
        </div>
        <div class="w-full h-">
          <TableV2
            v-if="temporaryList.length || loadingTemporaryList"
            :columns="columns"
            :data="temporaryList"
            pagination-style="v2"
            :is-hard-pagination="true"
            :pagination="pagination"
            isPinnedScrollBottom
            pinnedSubstractHeight="260px"
            :loading="loadingTemporaryList"
          />
          <div
            v-if="!temporaryList.length"
            class="flex justify-center w-full h-full flex-col items-center"
          >
            <template v-if="form.search || form.booked.value">
              <img
                src="@/app/ui/assets/svg/noData_filter.svg"
                alt="not-data-filter"
                width="160"
                height="135"
              />
              <div class="text-sm text-gray-lp-800">
                No. bag/STT tidak ditemukan.
              </div>
            </template>
            <img
              v-else
              src="@/app/ui/assets/svg/no-data-list.svg"
              alt="not-data-list"
              width="160"
              height="135"
            />
            <div class="text-sm text-gray-lp-800">
              Belum ada paket yang discan.
            </div>
          </div>
        </div>
      </div>
      <ModalV2
        v-if="isConfirmManifestModal"
        :showBorderTitle="false"
        :showFooter="false"
        width="w-104 sti-reverse-scan-modal"
        :onClose="
          () => {
            isConfirmManifestModal = false;
          }
        "
      >
        <template #content>
          <div
            class="flex flex-col justify-center items-center gap-2"
            style="max-width: 353px;"
          >
            <img
              src="@/app/ui/assets/svg/image-modal-success.svg"
              width="124"
              alt=""
            />
            <div class="text-center text-sm text-gray-lp-300 font-semibold">
              Ada STT belum di STI SC, lanjutkan proses manifest?
            </div>
            <div class="text-center text-xs text-gray-lp-800">
              Jika melanjutkan, maka STT yg belum di STISC akan di anggap belum
              di handover.
            </div>
            <LpButton
              class="w-full"
              customClass="w-full"
              textColor="white"
              fontBold
              title="Ya, lanjutkan manifest"
              @click="stiScReverseScanManifest"
              @enter="stiScReverseScanManifest"
            />
          </div>
        </template>
      </ModalV2>
    </template>
  </DetailLayout>
</template>
<script lang="ts">
import {
  convertDecimal,
  convertDecimalWithComma,
  FAILED_ERROR,
  formatDateNormal,
  getDataLocalStorage,
  parsingErrorResponse,
  removeDataLocalStorage,
  storeDatatoLocalStorage
} from "@/app/infrastructures/misc/Utils";
import { playNotification } from "@/app/infrastructures/misc/UtilsAudio";
import { StiSCController } from "@/app/ui/controllers/StiSCController";
import {
  CreateSTISCReverseScanRequest,
  STISCReverseScanManifestRequest,
  STISCReverseScanTemporaryListRequest,
  STISCSTTDueSummaryRequest
} from "@/data/payload/api/StiScApiRequest";
import {
  ErrorMessageEntities,
  ModalMessageEntities,
  OptionsClass
} from "@/domain/entities/MainApp";
import {
  STISCReverseScanCreateData,
  STISCReverseScanTemporary,
  STISCScanFailed,
  STISCSTTDueSummary
} from "@/domain/entities/StiSc";
import { Data } from "@vue/composition-api";
import { Options, Vue } from "vue-class-component";
import STISCReverseScanIllustration from "../component/scan-illustration/index.vue";
import ScanFailedCard from "../component/scan-failed-card/index.vue";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import SummaryCard from "../component/summary-card/index.vue";
import { debounce } from "lodash";
import { MainAppController } from "@/app/ui/controllers/MainAppController";

@Options({
  components: {
    STISCReverseScanIllustration,
    ScanFailedCard,
    Skeleton,
    SummaryCard
  }
})
export default class STISCUpdateReverseScan extends Vue {
  controller = StiSCController;
  pagination = {
    page: 1,
    limit: 20
  };

  form = {
    sttNumber: "",
    search: "",
    booked: new OptionsClass() as any
  };

  // Illustration state
  illustrationData = {
    isInvalid: false,
    isEmpty: true,
    statusReturn: ""
  };
  loadingIllustration = false;

  isConfirmManifestModal = false;
  refs?: Data = undefined;
  bookedListOptions: OptionsClass[] = [];
  loadingTemporaryList = false;

  mounted() {
    this.fetchTemporaryList();
    this.controller.setScanFailedData([]);
    const stiScScanFailedList = JSON.parse(
      getDataLocalStorage("sti-sc-scan-failed")
    ) as STISCScanFailed[];

    this.controller.setScanFailedData(stiScScanFailedList || []);
  }

  get columns() {
    return [
      ...this.columns1,
      {
        name: "Jenis pengiriman",
        styleHead: "text-left w-44",
        render: (item: STISCReverseScanTemporary) =>
          `<div class="text-sm text-black-lp-300 text-left">
            <div class="py-0.5 px-2.5 rounded-md bg-gray-lp-1400">
              ${item.sstProduct || "-"}
            </div>
          </div>`
      },
      {
        name: "Nama POS/Klien",
        styleHead: "text-left w-44",
        render: (item: STISCReverseScanTemporary) =>
          `<div class="text-sm text-black-lp-300 text-left break-all">
            ${item.sstBookedName || "-"}
          </div>`
      },
      {
        name: "Kota tujuan",
        styleHead: "text-left w-40",
        render: (item: STISCReverseScanTemporary) =>
          `<div class="text-sm text-black-lp-300 text-left">
            ${item.sstDestination}
          </div>`
      },
      {
        name: "Batas POD",
        styleHead: "text-left w-40",
        render: (item: STISCReverseScanTemporary) =>
          `<div class="text-sm text-black-lp-300 text-left">
            ${formatDateNormal(item.sstPodDate, "dddd, DD MMMM YYYY")}
          </div>`
      }
    ];
  }

  get columns1() {
    return [
      {
        name: "No.",
        styleHead: "text-left w-12",
        render: (_item: STISCReverseScanTemporary, index: number) => {
          const number =
            index === 0
              ? this.controller.STISCReverseScanTemporaryList.length
              : this.controller.STISCReverseScanTemporaryList.length - index;
          return `
            <div class="text-sm text-black-lp-300 text-left ${
              index === 0 && this.pagination.page === 1 ? "highlight" : ""
            }">
              ${number - this.pagination.limit * (this.pagination.page - 1)}
            </div>
          `;
        }
      },
      {
        name: "No. STT",
        styleHead: "text-left w-40",
        render: (item: STISCReverseScanTemporary) => {
          return `
            <div class="text-sm tect-black-lp-300 text-left">
              ${item.sstSttNo || "-"}
              ${
                !item.sstIsPaid
                  ? '<div class="unpaid-chips">Kurang bayar</div>'
                  : ""
              }
            </div>
          `;
        }
      },
      {
        name: "No. referensi",
        styleHead: "text-left w-40",
        render: (item: STISCReverseScanTemporary) => {
          return `
            <div class="text-sm tect-black-lp-300 text-left break-words">
              ${item.sstRefNo || "-"}
            </div>
          `;
        }
      }
    ];
  }

  get totalStt() {
    return this.controller.STISCReverseScanTemporaryList.length;
  }

  get calculatedStt() {
    return this.controller.STISCReverseScanTemporaryList.reduce(
      (a: any, b) => {
        return {
          sstGrossWeight: a.sstGrossWeight + b.sstGrossWeight,
          sstTotalPieces: a.sstTotalPieces + b.sstTotalPieces
        };
      },
      {
        sstGrossWeight: 0,
        sstTotalPieces: 0
      }
    );
  }

  get totalGrossWeight() {
    return this.calculatedStt.sstGrossWeight;
  }

  get totalPieces() {
    return this.calculatedStt.sstTotalPieces;
  }

  get temporaryList() {
    return this.controller.STISCReverseScanTemporaryList;
  }
  get lastTemporaryList() {
    return new STISCReverseScanTemporary(this.temporaryList?.[0]);
  }

  get STISCScanFailedList() {
    return this.controller.scanFailedData;
  }

  get STISCSTTDueSummaryData() {
    return this.controller.STISCSTTDueSummaryData;
  }

  get currentTotalCurrentScan() {
    return this.temporaryList.filter(
      data => data.sstBookedId === this.temporaryList[0].sstBookedId
    ).length;
  }

  get currentTotalSummary() {
    const totalOnTime = this.temporaryList.filter(
      (data) =>
        data.sstBookedId === this.lastTemporaryList.sstBookedId &&
        data.sttOverdue !== "late" &&
        new Date().getTime() <= new Date(data.cycleEnd).getTime()
    ).length;

    const totalLate = this.temporaryList.filter(
      (data) =>
        data.sstBookedId === this.lastTemporaryList.sstBookedId &&
        data.sttOverdue === "late" &&
        new Date().getTime() <= new Date(data.cycleEnd).getTime()
    ).length;

    return this.lastTemporaryList.sttOverdue === "late"
      ? totalLate
      : totalOnTime;
  }

  fetchTemporaryList() {
    this.pagination.page = 1;
    this.loadingTemporaryList = true;
    const payload = new STISCReverseScanTemporaryListRequest({
      bookedId: this.form.booked.value,
      bookedType: this.form.booked.code,
      sttNo: this.form.search
    });

    this.controller
      .getListSTISCReverseScanTemporary(payload)
      .then(res => {
        if (!res.length) {
          this.controller.setSTISCSTTDueSummaryData(new STISCSTTDueSummary());
          this.illustrationData = {
            ...this.illustrationData,
            isEmpty: true,
            isInvalid: false
          };
          this.controller.setBookedListOptions([]);
          return;
        }

        const lastData = res[0];

        if (!this.form.search.length) {
          this.illustrationData = {
            ...this.illustrationData,
            isEmpty: false,
            isInvalid: false,
            statusReturn: lastData.statusReturn
          };

          if (!this.form.booked?.value) {
            this.bookedListOptions = res
              .map(stt => {
                return new OptionsClass({
                  name: stt.sstBookedName,
                  value: stt.sstBookedId.toString(),
                  code: stt.sstBookedType
                });
              })
              .filter(
                (option1, i, arr) =>
                  arr.findIndex(option2 => option2.name === option1.name) === i
              )
              .filter(option => option.name !== "");

            storeDatatoLocalStorage(
              "st-sc-booked-list-options",
              this.bookedListOptions
            );

            this.controller.setBookedListOptions(this.bookedListOptions);
          }

          const bookedData = this.getSummaryStiScSttSummaryLocalStorage(
            lastData.sstBookedId
          );

          this.controller.setSTISCSTTDueSummaryData(
            new STISCSTTDueSummary({
              ...bookedData,
              sttOverdue: lastData.sttOverdue
            })
          );
        }
      })
      .finally(() => {
        this.loadingTemporaryList = false;
      });
  }

  get loadingSummaryStiSc() {
    return MainAppController.loadingModal;
  }
  async fetchSummaryData(data: STISCReverseScanTemporary): Promise<void> {
    try {
      MainAppController.showLoading();
      const res = await this.controller.getStiScSttDueSummary(
        new STISCSTTDueSummaryRequest({
          bookedId: data.sstBookedId,
          bookedType: data.sstBookedType
        })
      );
      const newSummaryData = new STISCSTTDueSummary({
        id: data.sstBookedId,
        posName: data.sstBookedName,
        total: res.total,
        totalOverdue: res.totalOverdue,
        totalNow: res.totalNow,
        current: this.currentTotalCurrentScan,
        type: data.sstBookedType,
        sttOverdue: data.sttOverdue
      });

      this.setSummaryStiScSummaruLocalStorage(
        newSummaryData.id,
        newSummaryData,
        Boolean(
          !this.getSummaryStiScSttSummaryLocalStorage(data.sstBookedId)?.id
        )
      );

      const newOption = new OptionsClass({
        name: data.sstBookedName,
        value: data.sstBookedId.toString(),
        code: data.sstBookedType
      });

      let newBookedListOptions = [
        ...this.controller.bookedListOptions,
        newOption
      ];

      newBookedListOptions = newBookedListOptions
        .filter(
          (option1, i, arr) =>
            arr.findIndex(option2 => option2.name === option1.name) === i
        )
        .filter(option => option.name !== "");

      this.controller.setBookedListOptions(newBookedListOptions);

      storeDatatoLocalStorage(
        "st-sc-booked-list-options",
        newBookedListOptions
      );

      MainAppController.closeLoading();
    } catch (error) {
      MainAppController.closeLoading();
    }
  }

  onScanSttNumber = debounce((val: string) => {
    const splitVal = val.split("#")[0];

    this.form.sttNumber = splitVal;
    this.createSTISCReverseScan(splitVal);
    this.setSttInputEl();
  }, 500);

  createSTISCReverseScan(sttNo: string) {
    if (!sttNo) return;
    if (this.loadingIllustration || this.checkIsSTTAlreadyExist(sttNo)) return;
    const payload = new CreateSTISCReverseScanRequest({
      sttNo
    });

    this.loadingIllustration = true;
    this.controller
      .createSTISCReverseScan(payload)
      .then(async resp => {
        if (resp.success) {
          this.form = {
            ...this.form,
            search: "",
            sttNumber: ""
          };
          const newTemporaryData = this.createTemporaryData(
            resp.data as STISCReverseScanCreateData
          );

          const storedSummaryData = this.getSummaryStiScSttSummaryLocalStorage(
            newTemporaryData.sstBookedId
          );

          this.illustrationData = {
            ...this.illustrationData,
            isEmpty: false,
            isInvalid: false,
            statusReturn: resp.data?.statusReturn || ""
          };

          this.controller.STISCReverseScanTemporaryList.unshift(
            newTemporaryData
          );

          this._decideStoreSummaryToLocalStorage(
            storedSummaryData as STISCSTTDueSummary,
            newTemporaryData
          );

          playNotification(
            this.illustrationData.statusReturn?.toLowerCase()?.includes("hal")
              ? "hal"
              : "success"
          );
        } else {
          this.setErrorScanStiSc();
        }
      })
      .catch(() => {
        this.setErrorScanStiSc();
      })
      .finally(() => {
        this.loadingIllustration = false;
      });
  }

  _decideStoreSummaryToLocalStorage(
    storedSummaryData: STISCSTTDueSummary,
    newTemporaryData: STISCReverseScanTemporary
  ) {
    if (storedSummaryData?.id) {
      this.updateSummaryLocalStorage(storedSummaryData, newTemporaryData);
    } else {
      if (newTemporaryData.sstBookedId) {
        this.fetchSummaryData(newTemporaryData);
      }
    }
  }

  async stiScReverseScanManifest() {
    try {
      const payload = new STISCReverseScanManifestRequest({
        bookedId: this.form.booked.value,
        bookedType: this.form.booked.code
      });
      this.isConfirmManifestModal = false;
      MainAppController.showLoading();
      MainAppController.closeErrorMessage();
      const resp = await this.controller.stiScReverseScanManifest(payload);
      if (this.form.booked?.value) {
        this.resetSummaryStiScSttSummaryByIdLocalStorage(
          this.form.booked.value
        );

        const bookedListOptions = this.controller.bookedListOptions.filter(
          option => {
            return option.name != this.form.booked.name;
          }
        );
        this.controller.setBookedListOptions(bookedListOptions);
      } else {
        removeDataLocalStorage("sti-sc-stt-summary");
        removeDataLocalStorage("sti-sc-booked-list-options");
        removeDataLocalStorage("sti-sc-scan-failed");
        this.controller.setBookedListOptions([]);
        this.controller.setScanFailedData([]);
      }
      this.printManifest(resp.stiScId);

      if (
        this.STISCSTTDueSummaryData.current < this.STISCSTTDueSummaryData.total
      ) {
        this.resetForm();
        this.fetchTemporaryList();
      } else {
        MainAppController.showMessageModal(
          new ModalMessageEntities({
            image: "image-modal-success",
            title: "Pembuatan manifest berhasil!",
            textSuccess: "OK",
            onSubmit: () => {
              MainAppController.closeMessageModal();
              this.resetForm();
              this.fetchTemporaryList();
            }
          })
        );
      }
    } catch (error) {
      const message = error.response.data.message;
      MainAppController.showErrorMessage(
        typeof message === "string"
          ? new ErrorMessageEntities({
              message: message,
              title: "Server Error",
              type: FAILED_ERROR
            })
          : parsingErrorResponse(error, "Perubahan Status Gagal!")
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  checkIsSTTAlreadyExist(sttNo: string): boolean {
    const isExist =
      this.controller.STISCReverseScanTemporaryList.findIndex(
        item => item.sstSttNo === sttNo
      ) > -1;

    if (isExist) {
      playNotification("error");
      this.form.sttNumber = "";
      this.illustrationData = {
        ...this.illustrationData,
        isEmpty: false,
        isInvalid: true
      };
      return true;
    }

    return false;
  }

  updateIllustrationData() {
    this.illustrationData = {
      ...this.illustrationData,
      isEmpty: false,
      isInvalid: false
    };
  }

  async updateSummaryLocalStorage(
    storedSummaryData: STISCSTTDueSummary,
    newTemporaryData: STISCReverseScanTemporary
  ) {
    const newSummaryStiScCycle = await this.checkAndTriggerSummaryUpdate(
      newTemporaryData
    );

    this.setSummaryStiScSummaruLocalStorage(
      storedSummaryData.id,
      new STISCSTTDueSummary({
        id: storedSummaryData.id,
        posName: newTemporaryData.sstBookedName,
        total: newSummaryStiScCycle.total || storedSummaryData.total,
        totalOverdue:
          newSummaryStiScCycle.totalOverdue || storedSummaryData.totalOverdue,
        totalNow: newSummaryStiScCycle.totalNow || storedSummaryData.totalNow,
        current: storedSummaryData.current + 1,
        type: storedSummaryData.type,
        sttOverdue: newTemporaryData.sttOverdue
      })
    );
  }
  async checkAndTriggerSummaryUpdate(
    data: STISCReverseScanTemporary
  ): Promise<STISCSTTDueSummary> {
    const checkUpdate =
      (data.sttOverdue !== "late" &&
        (!this.STISCSTTDueSummaryData.total ||
          this.STISCSTTDueSummaryData.total - this.currentTotalCurrentScan <=
            1)) ||
      new Date().getTime() > new Date(data.cycleEnd).getTime();

    if (checkUpdate) {
      await this.fetchSummaryData(data);
      return this.STISCSTTDueSummaryData;
    }

    return new STISCSTTDueSummary();
  }

  fetchSummaryDataIfNeeded(newTemporaryData: STISCReverseScanTemporary) {
    if (newTemporaryData.sstBookedId) {
      this.fetchSummaryData(newTemporaryData);
    }
  }

  onSetFocusRefs() {
    this.refs = this.$refs;
  }

  setSttInputEl() {
    (this.$refs?.["inputStt"] as HTMLInputElement)?.focus();
  }

  onSearch(val: string): void {
    this.form.search = val;
    this.fetchTemporaryList();
  }

  onClearSearch(): void {
    this.form.search = "";
    this.fetchTemporaryList();
  }

  isSttNumber(sttNumber: string): boolean {
    return /^\d{1,2}LP\w+$/g.test(sttNumber);
  }

  // convert value decimal
  isValueDecimal(value: number): number | string {
    return convertDecimal(value);
  }

  // format total kg
  convertTotalKg(value: number) {
    return convertDecimalWithComma(value, 2);
  }

  createTemporaryData(data: STISCReverseScanCreateData) {
    if (!data) return new STISCReverseScanTemporary();
    return new STISCReverseScanTemporary({
      sstSttNo: data.sttNo,
      sstRefNo: data.refNo,
      sstProduct: data.productType,
      sstBookedType: data.bookedType,
      sstBookedId: data.bookedId,
      sstBookedName: data.bookedName,
      sstPodDate: data.podDate,
      sstGrossWeight: data.totalGrossWeight,
      sstTotalPieces: data.totalPieces,
      sstIsPaid: data.isPaid,
      sstDestination: data.destinationCityCOde,
      statusReturn: data.statusReturn,
      sttOverdue: data.sttOverdue,
      cycleEnd: data.cycleEnd
    });
  }

  updateTemporaryList(newTemporaryData: STISCReverseScanTemporary) {
    const currentTemporaryListData = this.controller
      .STISCReverseScanTemporaryList;
    currentTemporaryListData.unshift(newTemporaryData);
  }

  getSummaryStiScSttSummaryLocalStorage(id: number) {
    this.resetSummaryStiScSttSummaryByIdLocalStorage(id);

    const summaryData =
      (JSON.parse(
        getDataLocalStorage("sti-sc-stt-summary")
      ) as STISCSTTDueSummary[]) ?? [];

    return summaryData.find(summary => summary.id === id);
  }

  setSummaryStiScSummaruLocalStorage(
    id: number,
    data: STISCSTTDueSummary,
    isNew = false
  ) {
    const summaryListData =
      (JSON.parse(
        getDataLocalStorage("sti-sc-stt-summary")
      ) as STISCSTTDueSummary[]) ?? [];

    if (!isNew) {
      const newSummaryListData = summaryListData.map(summary => {
        if (summary.id === id) {
          return {
            ...summary,
            ...data
          };
        }

        return summary;
      });

      storeDatatoLocalStorage("sti-sc-stt-summary", newSummaryListData);
    } else {
      summaryListData.push(data);
      storeDatatoLocalStorage("sti-sc-stt-summary", summaryListData);
    }

    this.controller.setSTISCSTTDueSummaryData(data);
  }

  resetSummaryStiScSttSummaryByIdLocalStorage(id: number) {
    const summaryListData =
      (JSON.parse(
        getDataLocalStorage("sti-sc-stt-summary")
      ) as STISCSTTDueSummary[]) ?? [];

    const newSummaryListData = summaryListData.filter(
      summary => summary.id.toString() != id.toString()
    );

    storeDatatoLocalStorage("st-sc-stt-summary", newSummaryListData);
  }

  onConfirmStiScManifest() {
    const isLate = /late/i.test(this.STISCSTTDueSummaryData.sttOverdue);

    if (
      this.currentTotalSummary < this.STISCSTTDueSummaryData.total && !isLate
    ) {
      this.isConfirmManifestModal = true;
    } else {
      this.stiScReverseScanManifest();
    }
  }

  setErrorScanStiSc() {
    this.illustrationData = {
      ...this.illustrationData,
      isEmpty: false,
      isInvalid: true
    };
    this.form.sttNumber = "";
    playNotification("error");
  }

  resetForm() {
    this.form = {
      booked: "",
      search: "",
      sttNumber: ""
    };
    this.form.booked = "";
    this.controller.setSTISCReverseScanTemporary([]);
    this.illustrationData = {
      ...this.illustrationData,
      isEmpty: true,
      isInvalid: false
    };
    this.controller.setSTISCSTTDueSummaryData(new STISCSTTDueSummary());
  }

  goToNeedToStiScPage() {
    this.$router.push({
      name: "need-to-sti-sc-booking"
    });
  }

  async printManifest(id: any) {
    const print: any = await import(
      "@/app/ui/views/out-going-shipment/sti-sc/component/modules/generate-reverse-scan.vue"
    );
    print.default.methods.printManifest(id);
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

::v-deep table thead th {
  @apply bg-white;
}

::v-deep table {
  @apply mt-0;
}

.notification-enter-active,
.notification-leave-active {
  transition: all 0.5s ease-out;
}
.notification-enter-from,
.notification-leave-to {
  transform: translateX(500px);
}

.summary-card-enter-active,
.summary-card-leave-active {
  transition: all 0.5s ease-out;
}
.summary-card-enter-from,
.summary-card-leave-to {
  transform: translateX(-500px);
}

::v-deep .unpaid-chips {
  @apply mt-1 text-xs px-2 text-white font-medium;

  background-color: theme("colors.yellow-lp.1300") !important;
  width: fit-content;
  border-radius: 4px;
}

::v-deep tr:has(.highlight) {
  @apply font-bold sticky bg-white;

  box-shadow: 0px 15px 36px 0px #00000029;
  transform: scale(1.005);
  z-index: 1;
  top: 42px;

  @media (min-width: 1280px) {
    top: 61px;
  }

  @media (min-width: 1024ox) {
    top: 50px;
  }
}

::v-deep .sti-reverse-scan-modal {
  border-radius: 16px !important;
}

::v-deep .sti-reverse-scan-modal > div:nth-child(1) {
  @apply absolute p-0 right-3 top-3;
}
</style>
