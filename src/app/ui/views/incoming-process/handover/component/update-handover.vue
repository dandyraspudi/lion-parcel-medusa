<template>
  <div
    class="pt-8 bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative w-full"
  >
    <Breadcrumb />
    <DetailLayout
      :onBack="goBack"
      title="Update Handover"
      :vertical-separator="false"
      :is-floating-action="true"
      fullPage
    >
      <template #data>
        <div class="w-3/4 grid gap-6 grid-cols-2">
          <DataWrapper :label="$t('handover.update.handoverTo.title')">
            <SelectSearch
              @filter="fetchPartnerVendor"
              @focus="fetchPartnerVendor"
              :isLoading="isLoadingPartnerVendor"
              :options="partnerVendorList"
              keyName="name"
              keyValue="code"
              :placeholder="$t('handover.update.handoverTo.placeholder')"
              v-model="form.handoverName"
              :key="form.handoverName"
              @change="onChangePartnerVendor"
              class="mt-1.5"
            />
          </DataWrapper>
          <DataWrapper
            v-if="form.handoverName.value === 'vendorinternal'"
            :label="$t('handover.update.vendorName.title')"
          >
            <LpInput
              v-model="form.remarks"
              type="textarea"
              :placeholder="$t('handover.update.vendorName.placeholder')"
              textAreaRows="1"
              :minLength="5"
              :maxLength="200"
              :format="onlyAcceptedSomeChar"
            />
          </DataWrapper>
          <DataWrapper class="col-span-2" :label="$t('handover.update.sttNumber.title')">
            <LpInput
              ref="inputStt"
              @enter="onValidateSttNumber"
              sizeInput="24px"
              :labelStacked="$t('handover.update.sttNumber.label')"
              v-model="form.sttNumber"
              :placeholder="$t('handover.update.sttNumber.placeholder')"
              :bold="!!form.sttNumber"
              :error="!isPaid || errorSttNumber !== ''"
              @change="() => {isPaid = true; onCloseNotification();}"
              :isErrorIconCaption="!errorSttNumber"
              :isErrorIconInput="!errorSttNumber"
              :errorCaption="
                !isPaid
                  ? 'Terjadi kelebihan berat sehingga status tidak dapat diupdate ke Handover'
                  : errorSttNumber
              "
            />
          </DataWrapper>
        </div>
        <div class="w-2/12">
          <LpButton
            @click="addSttNumber"
            customClass="px-12 py-2.5"
            :title="$t('handover.update.add')"
            textColor="white"
            :disabled="isDisableAddSttNumber"
          />
        </div>
        <template v-if="dataSttToBeUpdate.length > 0">
          <div class="py-3">
            <hr />
          </div>
          <div class="flex items-end justify-between">
            <div class="flex gap-x-16">
              <div class="space-y-2">
                <div class="font-semibold text-black-lp-300">{{ $t('handover.update.sttInfo.totalStt') }}</div>
                <div class="font-semibold text-20px text-red-lp-300">
                  {{ totalStt }}
                </div>
              </div>
              <div class="space-y-2">
                <div class="font-semibold text-black-lp-300">{{ $t('handover.update.sttInfo.totalPieces') }}</div>
                <div class="font-semibold text-20px text-red-lp-300">
                  {{ totalPieces }}
                </div>
              </div>
              <div class="space-y-2">
                <div class="font-semibold text-black-lp-300">
                  {{ $t('handover.update.sttInfo.totalGrossWeight') }}
                </div>
                <div class="font-semibold text-20px text-red-lp-300">
                  {{ isValueDecimal(convertTotalKg(totalGrossWeight)) }} Kg
                </div>
              </div>
              <div class="space-y-2">
                <div class="font-semibold text-black-lp-300">
                  {{ $t('handover.update.sttInfo.totalDimensionWeight') }}
                </div>
                <div class="font-semibold text-20px text-red-lp-300">
                  {{ isValueDecimal(convertTotalKg(totalVolumeWeight)) }} Kg
                </div>
              </div>
            </div>
            <div class="flex gap-x-4">
              <LpButton
                outline
                iconLeft="delete"
                :title="$t('handover.update.sttInfo.delete')"
                @click="onShowDelete"
                textColor="red-lp-300"
              />
              <LpButton
                @click="togglePanel"
                :icon="
                  $refs.op?.visible ? 'chevron-up-white' : 'chevron-down-white'
                "
                :title="$t('handover.update.sttInfo.process')"
                textColor="white"
                :disabled="isDisabledSave"
              />
              <OverlayPanel ref="op" appendTo="body" style="width: auto">
                <LpButton
                  class="w-60"
                  @click="createAndPrint(false)"
                  flat
                  dense
                  iconLeft="handover"
                  :title="$t('handover.update.process.update')"
                />
                <hr />
                <LpButton
                  class="w-full"
                  @click="createAndPrint(true)"
                  flat
                  dense
                  iconLeft="printer"
                  :title="$t('handover.update.process.print')"
                />
              </OverlayPanel>
            </div>
          </div>
          <div class="relative">
            <TableV2
              :data="dataSttToBeUpdate"
              :columns="columns"
              :borderTop="false"
              :pagination="pagination"
              :is-hard-pagination="true"
              :is-quick-search="true"
              :is-sorting="true"
              pagination-style="v2"
              :isPinnedScrollBottom="false"
              isRightFreeze
              :total-column-freeze="0"
            />
          </div>
        </template>
      </template>
    </DetailLayout>
  </div>

  <!-- Modal Popup -->
  <Modal
    v-show="openSuccess || isFailed || isPartial || isErrorValidationScan"
    :onSubmit="
      isPartial || isFailed ? alertPopup.onDownload : alertPopup.onClick
    "
    :onClose="isPartial || isFailed ? alertPopup.onClick : () => {}"
    :title="alertPopup.title"
    :message="alertPopup.message"
    :image="alertPopup.image"
    :textSuccess="isPartial || isFailed ? 'Download' : 'OK'"
    :textCancel="isPartial || isFailed ? 'OK' : ''"
    class="px-8"
    :customButton="isPartial || isFailed ? 'px-10' : 'px-6'"
  >
    <template #custom>
      <div
        class="flex-col grid col-gap-2 grid-cols-8 justify-center w-full mt-2"
      >
        <div class="col-span-2"></div>
        <div class="col-span-4 space-y-1">
          <div v-show="isPartial" class="flex flex-row space-x-2 items-center">
            <img
              src="@/app/ui/assets/svg/check-circle.svg"
              class="w-5"
              alt="check-circle"
            />
            <div class="text-12px text-black-lp-300">
              {{ `${countSuccess} ${$t('handover.update.onUpdate.noSttSuccess')}` }}
            </div>
          </div>
          <div
            v-show="isPartial || isFailed"
            class="flex flex-row space-x-2 items-center"
          >
            <img
              src="@/app/ui/assets/svg/x-circle.svg"
              class="w-5"
              alt="x-circle"
            />
            <div class="text-12px text-black-lp-300">
              {{ `${countFailed} ${$t('handover.update.onUpdate.noSttFailed')}` }}
            </div>
          </div>
        </div>
      </div>
    </template>
  </Modal>

  <!-- Close when changed -->
  <Modal
    v-show="openConfirmationLeave"
    :onSubmit="handlerClose"
    :onClose="handlerCancelClose"
    :title="$t('handover.update.leave.title')"
    :message="$t('handover.update.leave.message')"
    image="are-you-sure"
    :textSuccess="$t('handover.update.leave.textSuccess')"
    :textCancel="$t('handover.update.leave.textCancel')"
    class="px-8"
  />

  <!-- Save data -->
  <Modal
    v-show="openConfirmationSave"
    :onSubmit="onSave"
    :onClose="handleConfirmationSave"
    :title="$t('handover.update.confirmation.title')"
    :message="$t('handover.update.confirmation.message')"
    image="are-you-sure"
    :textSuccess="$t('handover.update.confirmation.textSuccess')"
    :textCancel="$t('handover.update.confirmation.textCancel')"
    class="px-8"
  />

  <!-- Notification -->
  <Notification
    v-model="notification"
    @close="onCloseNotification"
    :data="detailSttNotification"
    :status="isUnpaidNotification ? 'error' : 'success'"
  />

  <!-- Remove Stt Pieces -->
  <Dialog
    v-model="showDeleteSttNumber"
    :persistent="true"
    :onReset="onCloseDelete"
  >
    <div class="flex flex-row">
      <img
        :src="
          require(`@/app/ui/assets/svg/${
            sttNumberSuccessDelete ? 'delete-success' : 'delete-confirm'
          }.svg`)
        "
        class="w-40 mr-12"
        alt="delete-success"
      />
      <div class="flex flex-col space-y-3">
        <div class="text-20px font-semibold text-black-lp-200">
          {{ $t('handover.update.removePieces.title') }}
        </div>
        <div class="space-y-1">
          <div class="text-12px xxl:text-14px text-gray-lp-600 pr-12" v-sanitize-html="$t('handover.update.removePieces.message')"/>
          <LpInput
            ref="deleteStt"
            :error="!!errorSttNumberDelete"
            :errorCaption="errorSttNumberDelete"
            @enter="onValidateDeleteSttNumber"
            v-model="sttNumberToDelete"
          />
        </div>
        <div v-if="sttNumberListTrash.length > 0" class="space-y-2">
          <div class="text-gray-lp-600 text-12px xxl:text-14px">{{ $t('handover.update.removePieces.removed') }}</div>
          <div
            class="flex flex-row"
            v-for="item of sttNumberListTrash"
            :key="item"
          >
            <img
              src="@/app/ui/assets/svg/check-circle.svg"
              class="w-5 mr-2"
              alt="check-circle"
            />
            <div class="text-gray-lp-300 text-12px xxl:text-14px">
              {{ item }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="flex justify-end space-x-3">
      <LpButton
        @click="onCloseDelete"
        customClass="px-10 py-2"
        textColor="red-lp-100"
        outline
        :title="$t('handover.update.removePieces.cancel')"
        class="mt-10"
      />
      <LpButton
        :disabled="!sttNumberToDelete"
        @click="onDeleteSttNumber"
        customClass="px-10 py-2"
        textColor="white"
        :title="$t('handover.update.removePieces.delete')"
        class="mt-10"
      />
    </div>
  </Dialog>

  <!-- Generate Logo -->
  <img
    id="logo"
    :src="require(`@/app/ui/assets/images/logo-${roleAccount}.png`)"
    class="hidden"
    alt="logo"
  />

  <div class="hidden">
    <Print ref="print" />
  </div>
</template>

<script lang="ts">
import { mixins, Options } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import Notification from "@/app/ui/components/notification/index.vue";
import OverlayPanel from "primevue/overlaypanel";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { HandoverController } from "@/app/ui/controllers/HandoverController";
import InputDimension from "@/app/ui/components/input-dimension/index.vue";
import InputAdornment from "@/app/ui/components/input-adornment/index.vue";
import { BaggingController } from "@/app/ui/controllers/BaggingController";
import {
  convertDecimal,
  convertDecimalAfterComma,
  convertDecimalWithComma,
  ellipsisString,
  removeDataLocalStorage,
  storeDatatoLocalStorage
} from "@/app/infrastructures/misc/Utils";
import { ResponseUpdate } from "@/domain/entities/Handover";
import DownloadCsv from "@/app/ui/views/out-going-shipment/out-going-mixin";
import Print from "../modules/print.vue";
import { playNotification } from "@/app/infrastructures/misc/UtilsAudio";
import debounce from "lodash/debounce";
import {
  RequestPartnerVendorList,
  UpdateApiRequest
} from "@/data/payload/api/HandoverApiRequest";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { TrackingController } from "@/app/ui/controllers/TrackingController";
import { TrackingSttData, TrackingSttDetailData } from "@/domain/entities/TrackingStt";

@Options({
  components: {
    DetailLayout,
    OverlayPanel,
    Notification,
    InputDimension,
    InputAdornment,
    Print
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.openSuccess && !this.isPartial) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      next();
      this.setPartial(false);
      this.setOpenSuccess(false);
    }
  }
})
export default class UpdateHandover extends mixins(DownloadCsv) {
  mounted() {
    AccountController.checkAccountLocation();
    this.getListSubconsole();
    if (!this.sourceSttFromLocalStorage.length) return;
    this.form.destinationCityCode = this.sourceSttFromLocalStorage[this.sourceSttFromLocalStorage.length - 1].destinationCityId
  }
  unmounted() {
    this.form.destinationCityCode = "";
    this.setPartial(false);
    this.setOpenSuccess(false);
  }

  pagination = {
    page: 1,
    limit: 50
  };

  // delete stt
  sttNumberListTrash: Array<string> = [];
  showDeleteSttNumber = false;
  sttNumberToDelete = "";
  sttNumberSuccessDelete = "";
  errorSttNumberDelete = "";
  async onValidateDeleteSttNumber(val: any) {
    const splitVal = val.split("#");
    if (splitVal.length > 0) this.sttNumberToDelete = splitVal[0];
    this.onDeleteSttNumber();
  }
  onDeleteSttNumber() {
    if (this.sttNumberToDelete) {
      this.errorSttNumberDelete = "";
      this.sttNumberSuccessDelete = "";
      this.sttNumberToDelete = this.sttNumberToDelete.toUpperCase();

      // find index no. stt
      const indexSttNumber = this.dataSttToBeUpdate.findIndex((data: any) => {
        return data.sttNumber === this.sttNumberToDelete;
      });

      // no. stt not found
      if (indexSttNumber < 0) {
        this.errorSttNumberDelete = this.$t('handover.update.removePieces.errorCaption');
      } else {
        this.dataSttToBeUpdate.splice(indexSttNumber, 1);
        this.sttNumberListTrash.push(this.sttNumberToDelete);
        this.sttNumberSuccessDelete = this.sttNumberToDelete;
        this.sttNumberToDelete = "";
      }
    }
    const deleteStt: any = this.$refs.deleteStt;
    deleteStt?.focus();
  }
  onShowDelete() {
    this.errorSttNumberDelete = "";
    this.showDeleteSttNumber = true;
    this.sttNumberToDelete = "";
    this.sttNumberSuccessDelete = "";
  }
  onCloseDelete() {
    this.showDeleteSttNumber = false;
    this.sttNumberListTrash = [];
  }

  // get profile account
  get dataProfile() {
    return AccountController.accountData;
  }
  get parentId() {
    return AccountController.accountData.account_type_detail.id;
  }

  // handover
  get partnerVendorList() {
    const arr = HandoverController.partnerVendorList;
    const data: Array<any> = [
      {
        name: "Vendor Internal",
        value: "vendorinternal",
        code: "vendorinternal",
        id: 0,
        type: "vendor",
        cityCode: ""
      }
    ];
    const ids = arr.map(e => e.partnerName || e.vendorName);
    arr.forEach((item, index) => {
      const isExist = !ids.includes(
        item.partnerName || item.vendorName,
        index + 1
      );

      if (isExist) {
        data.push({
          name: item.partnerName || item.vendorName,
          value: item.code,
          code: item.code,
          id: item.partnerId,
          type: item.type,
          cityCode: item.cityCode
        });
      }
    });

    return data;
  }
  fetchPartnerVendor = debounce((search: string) => {
    if (!search.length || search.length >= 3) {
      HandoverController.getPartnerVendor(
        new RequestPartnerVendorList({
          page: 1,
          limit: 10,
          search: search
        })
      );
    }
  }, 250);
  get isLoadingPartnerVendor() {
    return HandoverController.isLoadingPartnerVendor;
  }
  onChangePartnerVendor(value: any) {
    this.form.handoverName = value;
    this.form.remarks = "";
  }

  // handle stt number
  isPaid = true;
  isUnpaidNotification = false;
  errorSttNumber = "";
  isValidateScan = false;

  onCloseNotification() {
    this.isUnpaidNotification = false;
    this.notification = false;
  }

  async handleScanOthers(str: string) {
    MainAppController.showLoading();
    try {
      const resp = await TrackingController.trackStt({
        sttNo: str,
        isGetSla: false,
        isSecondCall: false,
        cache: true,
      });
      if (resp) {
        return {
          sttNo: TrackingController.trackingSttData.sttDetail.sttNo,
          bagNo: "",
          noRefExternal: str,
        };
      } else {
        playNotification("error");
        this.errorSttNumber = "No. STT tidak ditemukan";
        this.isErrorValidationScan = true;
        this.isValidateScan = false;
      }
    } finally {
      TrackingController.setTrackingSttData(
        new TrackingSttData(new TrackingSttDetailData(), [])
      );
      MainAppController.closeLoading();
    }
  }
   async handleValidationSTTOthers():Promise<{ sttNo: string; bagNo: string; noRefExternal: string; }> {
    let sttNoOthers: any = { sttNo: "", bagNo:"", noRefExternal: "" };
    const isSTT = this.checkIsSTT(this.form.sttNumber);
    if (!isSTT) {
      if (this.form.sttNumber.toLowerCase().startsWith('tkp') && !this.form.sttNumber.toLowerCase().includes('bag')) { //TKP01-XXXXX
        sttNoOthers = await this.handleScanOthers(this.form.sttNumber);
      } else { //TKP01-BAG-XXX or 3LC-XXXXX
        sttNoOthers = {sttNo: "", bagNo: this.form.sttNumber, noRefExternal: ""}
      }
    }
    return sttNoOthers;
  }

  checkIsSTT(val: string) {
    return !!val.trim().match(/^\d{1,2}LP\w+$/g)
  }

  async onValidateSttNumber(val: any) {
    if (!this.isDisableAddSttNumber) {
      this.isValidateScan = true;
      const splitVal = val.split("#");
      if (splitVal.length > 0) this.form.sttNumber = splitVal[0];
      await this.addSttNumber();
    }
  }

  // add stt number
  payloadAddSttNumber(sttNoOthers: {
    sttNo: string;
    bagNo: string;
    noRefExternal: string;
  }) {
    return {
      stt: !this.checkIsSTT(this.form.sttNumber)
        ? sttNoOthers?.sttNo
        : this.form.sttNumber,
      callback: this.addSttNumberToUpdate,
      bagNo: sttNoOthers.bagNo ? sttNoOthers.bagNo : "",
      partnerCode:
        (typeof this.form.handoverName === "object" &&
          this.form.handoverName?.name) ||
        "",
      noRef: sttNoOthers?.noRefExternal
    };
  }
  async addSttNumber() {
    if (!this.isDisableAddSttNumber) {
      try {
        this.errorSttNumber = "";
        const sttNoOthers = await this.handleValidationSTTOthers();
        await HandoverController.getSttDetail(
          this.payloadAddSttNumber(sttNoOthers)
        );
      } catch (error) {
        this.errorSttNumber = (error as any)?.response?.data?.message?.id;
      }
    }
  }

  addSttNumberToUpdate(detailStt: any, noRefExternal: string) {
    if (detailStt.isAllowUpdateStatus) {
      if (detailStt.data?.length) {
        for (const detail of detailStt.data) {
          this.onValidateSttResult({isPaid : detailStt.isPaid, data: {...detail, sttNoRefExternal: ""}}, noRefExternal);
        }
      } else {
        this.onValidateSttResult(detailStt, noRefExternal);
      }

      // reset form
      if (!this.isErrorValidationScan) {
        this.isValidateScan = false;
      }

      if (this.isPaid) {
        // remove notification after 15 second
        setTimeout(() => {
          this.notification = false;
        }, 15000);
      }
            // re focus
      const inputStt: any = this.$refs.inputStt;
      inputStt.focus();
    } else {
      if (!this.isValidateScan) this.isErrorTyping = true;
      this.errorSttNumber = detailStt.errorMessage || detailStt.message?.id;
      playNotification("error");
    }
  }
  onValidateSttResult(detailStt: any, noRefExternal: string) {
    const indexCurrentSttNumber = this.dataSttToBeUpdate.findIndex(
      (data: any) => {
        return data.sttNumber === detailStt.data.sttNumber;
      }
    );
    if (indexCurrentSttNumber > -1) {
      playNotification("error");
      this.errorSttNumber = "No. STT sudah di input";
      this.isErrorValidationScan = this.isValidateScan;
      this.isErrorTyping = !this.isValidateScan;
      this.isValidateScan = false;
    } else {
      this.isPaid = detailStt.isPaid;
      this.isValidateScan = true;
      if (this.isPaid) {
        // store destination city
        this.form.destinationCityCode = detailStt.data.destinationCityId;
        // store to data table
        detailStt.data.sttNoRefExternal = noRefExternal;
        this.dataSttToBeUpdate.push(detailStt.data);
        playNotification("success");
      } else {
        this.isUnpaidNotification = !detailStt.isPaid;
        playNotification("error");
      }
      this.detailSttNotification = detailStt.data;
      this.form.sttNumber = "";
      this.notification = true;
    }
  }
  get totalStt() {
    return this.dataSttToBeUpdate.length;
  }
  get calculatedStt() {
    return this.dataSttToBeUpdate.reduce(
      (a: any, b: any) => {
        return {
          totalPieces: a.totalPieces + b.totalPieces,
          totalGrossWeight: a.totalGrossWeight + b.totalGrossWeight,
          totalVolumeWeight: a.totalVolumeWeight + b.totalVolumeWeight
        };
      },
      {
        totalPieces: 0,
        totalGrossWeight: 0,
        totalVolumeWeight: 0
      }
    );
  }
  get totalPieces() {
    return this.calculatedStt.totalPieces;
  }
  get totalGrossWeight() {
    return this.calculatedStt.totalGrossWeight;
  }
  get totalVolumeWeight() {
    return this.calculatedStt.totalVolumeWeight;
  }

  // alert popup
  isErrorTyping = false;
  isErrorValidationScan = false;
  isPartial = false;
  setPartial(value: boolean) {
    this.isPartial = value;
  }
  onDownloadCsvFailed() {
    this.downloadCsvFailedStt({
      fileName: "handover_stt_failed.csv",
      listStt: this.sttFailedList
    });
  }

  get alertPopup() {
    // if success
    if (this.openSuccess)
      return {
        onClick: () => this.onCloseSuccess(),
        title: this.$t('handover.update.onUpdate.titleSuccess'),
        message: this.$t('handover.update.onUpdate.messageSuccess'),
        image: "image-modal-success"
      };
    // if success partially
    else if (this.isPartial)
      return {
        onClick: () => this.onCloseSuccess(),
        onDownload: () => this.onDownloadCsvFailed(),
        title: this.$t('handover.update.onUpdate.titleSuccess'),
        message: this.$t('handover.update.onUpdate.messagePartial'),
        image: "image-modal-warning"
      };

    // default is failed
    return {
      onClick: () => this.setFailed(false),
      onDownload: () => this.onDownloadCsvFailed(),
      title: this.$t('handover.update.onUpdate.titleFailed'),
      message: this.$t('handover.update.onUpdate.messageFailed'),
      image: "image-modal-failed"
    };
  }

  // form model
  form = {
    date: new Date(),
    handoverName: "" as any,
    remarks: "",
    sttNumber: "",
    destinationCityCode: ""
  };

  onlyAcceptedSomeChar(value: string) {
    const regex = /[^a-zA-Z0-9 ]/g;
    return value.replaceAll(regex, "");
  }

  get isDisableAddSttNumber() {
    return !this.form.sttNumber || this.isDisabledSave;
  }

  // SubConsol List
  getListSubconsole() {
    return HandoverController.getListSubconsole({
      parentId: Number(this.parentId)
    });
  }

  // convert value decimal
  isValueDecimal(value: number): number | string {
    return convertDecimal(value);
  }

  // format total kg
  convertTotalKg(value: number) {
    return convertDecimalAfterComma(value, 1);
  }

  // panel pickup
  togglePanel(event: any) {
    if (this.form.handoverName) {
      const refs: any = this.$refs;
      refs.op.toggle(event);
    }
  }

  // notification handler
  notification = false;
  detailSttNotification = null;

  // table
  sourceSttFromLocalStorage: any = JSON.parse(
    localStorage.getItem("handover") || "[]"
  );
  get dataSttToBeUpdate() {
    storeDatatoLocalStorage("handover", this.sourceSttFromLocalStorage);
    return this.sourceSttFromLocalStorage;
  }
  get columns() {
    return [
      {
        name: "No.",
        styleHead: "w-10 text-left whitespace-no-wrap",
        render: (_: any, index: number) => {
          return `<div class="text-black-lp-300">${index +
            1 +
            this.pagination.limit * (this.pagination.page - 1)}</div>`;
        }
      },
      {
        name: `No. STT`,
        styleHead: "w-56 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="text-black-lp-300">${item.sttNumber}</div>`;
        }
      },
      {
        name: this.$t('handover.update.table.noRef'),
        styleHead: "w-56 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="text-black-lp-300">${item.sttNoRefExternal || "-"}</div>`;
        }
      },
      {
        name: this.$t('handover.update.table.product'),
        styleHead: "w-44 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="text-black-lp-300 flex">
                  <div class="rounded px-2 py-0 bg-gray-lp-400">
                      ${item.product}
                  </div>
                </div>`;
        }
      },
      {
        name: this.$t('handover.update.table.commodity'),
        styleHead: "w-64 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="text-black-lp-300">${ellipsisString(
            item.commodity,
            25
          )}</div>`;
        }
      },
      {
        name: this.$t('handover.update.table.pieces'),
        styleHead: "w-24 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="text-black-lp-300">${item.totalPieces}</div>`;
        }
      },
      {
        name: this.$t('handover.update.table.weight'),
        styleHead: "w-36 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="text-black-lp-300">${convertDecimalWithComma(
            item.totalGrossWeight,
            2
          )} Kg</div>`;
        }
      },
      {
        name: this.$t('handover.update.table.dimension'),
        styleHead: "w-40 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="text-black-lp-300">${convertDecimalWithComma(
            item.totalVolumeWeight,
            2
          )} Kg</div>`;
        }
      },
      {
        name: "Dest.",
        styleHead: "w-20 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="text-black-lp-300 flex">
                  <div class="rounded px-2 py-0 bg-gray-lp-400">
                      ${item.destinationCityId}
                  </div>
                </div>`;
        }
      }
    ];
  }

  // role account user
  get roleAccount() {
    return (
      (this.dataProfile.account_type === "partner"
        ? this.dataProfile.account_type_detail.type
        : this.dataProfile.account_type) || "internal"
    );
  }

  withPrint = false;
  countSuccess = 0;
  countFailed = 0;
  sttFailedList: Array<any> = [];
  get partnerVendorData(): any {
    return this.form.handoverName;
  }
  get isDisabledSave() {
    return (
      !this.partnerVendorData ||
      (this.partnerVendorData?.value === "vendorinternal" &&
        (!this.form.remarks ||
          this.form.remarks.length < 5 ||
          this.form.remarks.length > 200)) ||
      this.totalStt >= 250
    );
  }
  async onSave() {
    if (!this.isDisabledSave) {
      const handover: any = this.partnerVendorList.find(
        e => e.code === this.partnerVendorData?.code
      );

      const res: ResponseUpdate = await HandoverController.onUpdate(
        new UpdateApiRequest({
          destinationPartnerId: handover.id,
          destinationPartnerCode: handover.code,
          destinationPartnerType: handover.type,
          destinationCityCode: this.form.destinationCityCode,
          remarks: this.form.remarks,
          handoverSttNo: this.dataSttToBeUpdate.map((e: any) => e.sttNumber)
        })
      );
      this.handleConfirmationSave(false);

      if (res) {
        if (res.totalSttFailed)
          this.sttFailedList = res.sttFailed.map(stt => ({
            "STT Failed": stt
          }));
        // checking for update data
        if (res.totalSttSuccess && res.totalSttFailed) {
          this.countFailed = res.totalSttFailed;
          this.countSuccess = res.totalSttSuccess;
          this.isPartial = true;
        } else if (res.totalSttFailed) {
          this.countFailed = res.totalSttFailed;
          this.setFailed(true);
        } else {
          this.setOpenSuccess(true);
        }

        // with print
        if (this.withPrint) {
          const refs: any = this.$refs;
          const accountType = this.dataProfile.account_type_detail.type;
          refs.print.print(accountType, res.handoverId);
        }

        this.sourceSttFromLocalStorage = [];
      }
    }
  }

  createAndPrint(withPrint: boolean) {
    const refs: any = this.$refs;
    refs.op?.hide();
    this.withPrint = withPrint;
    this.handleConfirmationSave(true);
  }

  // handle route leave and modal
  // navigation
  get openSuccess(): boolean {
    return BaggingController.isOpenSuccess;
  }
  setOpenSuccess(value: boolean) {
    BaggingController.setOpenSuccess(value);
  }

  // failed for create
  get isFailed(): boolean {
    return BaggingController.isFailed;
  }
  setFailed(value: boolean) {
    BaggingController.setFailed(value);
  }

  openConfirmationLeave = false;
  openConfirmationSave = false;
  answer = false;
  newPath = "";
  handleConfirmationLeave(value: boolean) {
    this.openConfirmationLeave = value;
  }
  handleConfirmationSave(value: boolean) {
    this.openConfirmationSave = value;
  }
  goBack() {
    this.$router.push("/handover");
  }
  onOpenClosePage(to: any) {
    this.handleConfirmationLeave(true);
    this.newPath = to.path;
  }
  handlerClose() {
    removeDataLocalStorage("handover");
    this.handleConfirmationLeave(false);
    this.answer = true;
    this.$router.push(this.newPath);
  }
  handlerCancelClose() {
    this.answer = false;
    this.handleConfirmationLeave(false);
  }
  onCloseSuccess() {
    this.goBack();
  }
}
</script>
