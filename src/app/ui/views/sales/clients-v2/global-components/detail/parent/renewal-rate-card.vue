<template>
  <section>
    <Card rounded="xl" class="py-5">
      <div class="flex flex-row justify-between items-center px-6">
        <Title label="Update harga" :fontSize="20" />
        <div v-if="isEmpty" class="flex flex-row gap-2">
          <LpButton
            @click="onShowPopupChangeRate"
            v-show="showButtonChangeRate"
            :disabled="!decideDisableChangeRateButton"
            title="Ubah harga"
            textColor="red-lp-300"
            outline
            fontWeight="bold"
          />
          <LpButton
            v-show="showButtonChangeInsurance"
            @click="changeInsurance"
            title="Ubah asuransi"
            textColor="red-lp-300"
            outline
            fontWeight="bold"
            :disabled="!decideDisableChangeInsuranceButton"
          />
          <LpButton
            @click="onShowPopupRenewRate"
            title="Harga baru"
            textColor="white"
            iconLeft="plus-white"
            fontWeight="bold"
            :disabled="isExpired || !ableToRenewRatesByFlags"
          />
          <LpButton
            v-show="false"
            title="Ubah harga"
            outline
            iconLeft="ics_o_sync"
            textColor="red-lp-100 font-semibold"
            fontWeight="bold"
            :disabled="isExpired || !ableToUpdateLiveRateByFlags"
            @click="$emit('renew-rate')"
          />
        </div>
        <div v-else>
          <Chips
            v-if="isApproved"
            label="Diterima"
            rounded
            textColor="green-lp-200"
            color="bg-green-lp-1200"
            weight="bold px-6 py-1"
            :textSize="16"
          />
          <Chips
            v-if="isRequested"
            label="Requested"
            rounded
            textColor="yellow-lp-100"
            color="bg-yellow-lp-400"
            weight="bold px-6"
            :textSize="16"
          />
          <Chips
            v-if="isRejected"
            label="Rejected"
            rounded
            textColor="red-lp-100"
            color="bg-red-lp-50"
            weight="bold px-6"
            :textSize="16"
          />
          <Chips
            v-if="isUploading"
            :label="
              `Upload ${detailData.dataProcessedRenewal}/${detailData.totalDataRenewal}`
            "
            rounded
            textColor="yellow-lp-100"
            color="bg-yellow-lp-400"
            weight="bold px-6"
            :textSize="16"
          />
        </div>
      </div>
      <div v-if="!isEmpty" :class="!isUploading || !ratesRetryUploadConfig ? 'mt-3' : ''">
        <div v-if="isRequested" class="pb-4 px-6">
          <div class="border-t border-gray-lp-1300 flex flex-row gap-2 pt-3">
            <div
              class="flex-1 flex flex-row items-center gap-1 p-3 rounded-md bg-gray-lp-1500"
            >
              <Icons name="warning-circle-fill" />
              <div class="text-gray-lp-300 font-semibold text-sm">
                Pastikan informasi harga telah sesuai
              </div>
            </div>
            <div class="flex flex-row gap-2 items-center">
              <div class="flex-1">
                <LpButton
                  v-show="false"
                  title="Ubah harga"
                  textColor="white"
                  fontWeight="semibold"
                  customClass="py-4"
                />
              </div>
              <div class="flex-1">
                <LpButton
                  v-if="isCustomRateFile"
                  title="Download file lampiran"
                  textColor="red-lp-100"
                  fontWeight="semibold"
                  outline
                  iconLeft="download"
                  customClass="py-4"
                  @click="
                    download(
                      detailData.clientRenewalRate.clientFileCustomRate,
                      detailData.clientRenewalRate.clientFileNameCustomRate
                    )
                  "
                />
              </div>
            </div>
          </div>
        </div>
         
        <div v-if="isApproved" class="px-6 pb-6 py-2">
          <div class="flex flex-col border-t border-gray-lp-1300 pt-3 gap-3">
            <div
              class="bg-gray-lp-1500 flex flex-row items-center px-3 py-2 rounded-md"
            >
              <Icons name="check-green-fill" />
              <div class="text-sm text-gray-lp-300 font-semibold ml-1">
                Permintaan klien berhasil diterima. Harga, berat, & asuransi
                sudah memenuhi syarat.
              </div>
            </div>
            <div class="flex flex-row gap-4">
              <div class="flex flex-row items-center gap-3" style="flex: 2;">
                <div
                  class="bg-gray-lp-1200 flex flex-row items-center px-3 py-2 rounded-xl"
                  style="flex: 2;"
                >
                  <div class="flex flex-row items-center gap-2" style="flex: 2">
                    <div class="text-sm text-gray-lp-300 font-semibold">
                      Tanggal diterima:
                    </div>
                    <div class="text-xs text-gray-lp-800">
                      {{ statusRenewalUpdateAt }}
                    </div>
                  </div>
                  <div
                    class="rounded-xl flex flex-row gap-1 p-2 bg-purple-lp-100 items-center text-xs"
                  >
                    <div class="text-gray-lp-600">Diterima oleh</div>
                    <div class="flex flex-row gap-1 items-center text-">
                      <Icons name="icon-profile-fill" />
                      <div class="font-semibold text-gray-lp-300">
                        {{ statusRenewalUpdatedBy }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <LpButton
                v-if="isCustomRateFile"
                title="Download file lampiran"
                textColor="red-lp-100"
                fontWeight="semibold"
                outline
                iconLeft="download"
                customClass="w-full py-4"
                @click="
                  download(
                    detailData.clientRenewalRate.clientFileCustomRate,
                    detailData.clientRenewalRate.clientFileNameCustomRate
                  )
                "
              />
            </div>
          </div>
        </div>
        <div v-if="isRejected" class="px-6 pb-6 py-2">
          <div class="flex flex-col border-t border-gray-lp-1300 pt-3 gap-3">
            <div class="flex flex-row items-center gap-2 w-full">
              <div
                class="bg-gray-lp-1500 flex flex-row px-3 py-2 rounded-md items-center w-full"
              >
                <Icons name="close-circle-fill" />
                <div
                  class="text-sm text-gray-lp-300 font-semibold ml-1 flex flex-row items-center"
                >
                  {{ statusRenewalCaptions }}
                </div>
              </div>
              <LpButton
                v-if="isErrorCustomRateFile"
                title="Download file gagal"
                textColor="red-lp-100"
                fontWeight="semibold"
                outline
                iconLeft="download"
                customClass="py-4"
                @click="
                  download(
                    detailData.clientRenewalRate.clientErrorFileCustomRate,
                    detailData.clientRenewalRate.clientErrorNameCustomRate
                  )
                "
              />
            </div>
            <div class="flex flex-row items-center gap-4">
              <div class="flex flex-row gap-3" style="flex: 2;">
                <div
                  class="bg-gray-lp-1200 flex flex-row items-center px-3 py-2 rounded-xl"
                  style="flex: 2;"
                >
                  <div
                    class="flex flex-row items-center gap-2"
                    style="flex: 2;"
                  >
                    <div class="text-sm text-gray-lp-300 font-semibold">
                      Tanggal ditolak:
                    </div>
                    <div class="text-xs text-gray-lp-800">
                      {{ statusRenewalUpdateAt }}
                    </div>
                  </div>
                  <div
                    class="rounded-xl flex flex-row gap-1 p-2 bg-purple-lp-100 items-center text-xs"
                  >
                    <div class="text-gray-lp-600">Ditolak oleh</div>
                    <div class="flex flex-row gap-1 items-center text-">
                      <Icons name="icon-profile-fill" />
                      <div class="font-semibold text-gray-lp-300">
                        {{ statusRenewalUpdatedBy }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="flex flex-row items-center gap-2">
                <LpButton
                  title="Harga baru"
                  textColor="white"
                  fontWeight="semibold"
                  customClass="w-full py-4"
                  @click="onShowPopupRenewRate"
                />
                <LpButton
                  v-if="isCustomRateFile"
                  title="Download file lampiran"
                  textColor="red-lp-100"
                  fontWeight="semibold"
                  outline
                  iconLeft="download"
                  customClass="py-4"
                  @click="
                    download(
                      detailData.clientRenewalRate.clientFileCustomRate,
                      detailData.clientRenewalRate.clientFileNameCustomRate
                    )
                  "
                />
              </div>
            </div>
          </div>
        </div>
        <div v-if="isUploading && ratesRetryUploadConfig" class="flex flex-col px-6 pb-5 pt-1">
          <div class="w-full flex flex-row gap-x-1">
            <Icons name="reload" class="w-5 text-gray-lp-600" />
            <div class="font-semibold text-14px text-gray-lp-600 self-center">Terakhir diproses {{ rateVersionUpdatedAt }}</div>
          </div>
          <div
            class="flex flex-row w-full pt-3 gap-3"
          >
            <div
              class="w-full bg-gray-lp-1500 flex flex-row px-3 py-2 rounded-md items-center"
            >
              <Icons name="warning-circle-fill" class="flex-shrink-0 w-6 h-6"/>
              <div
                class="w-full text-sm text-gray-lp-300 font-semibold ml-1 flex flex-row items-center"
              >
                Pastikan informasi harga telah sesuai!
              </div>
              <LpButton
                title="Coba lagi"
                textColor="white"
                fontWeight="semibold"
                customClass="h-full"
                @click="onOpenRetryConfirmationUploadRate"
                :disabled="validationRetryButton"
              />
            </div>
          </div>
        </div>
        <div class="border-t border-gray-lp-1300 px-6 flex flex-col py-6">
          <div class="flex flex-row mb-4">
            <DataWrapper label="Periode harga" style="flex: 1;" :fontSize="16">
              <span class="text-sm text-gray-lp-300"
                >{{ renewalRatePeriod }}
              </span>
            </DataWrapper>
            <DataWrapper
              label="Tipe kustomisasi harga"
              style="flex: 1;"
              :fontSize="16"
            >
              <span class="text-sm text-gray-lp-300">{{
                priceTypeRenewRates
              }}</span>
            </DataWrapper>
            <DataWrapper label="Harga khusus" style="flex: 1;" :fontSize="16">
              <span class="text-sm text-gray-lp-300">{{
                renewalCustomRateValue
              }}</span>
            </DataWrapper>
          </div>
          <div class="flex flex-row mb-4">
            <DataWrapper label="Harga" style="flex: 1;" :fontSize="16">
              <span class="text-sm text-gray-lp-300">{{ renewalRate }} </span>
            </DataWrapper>
            <DataWrapper
              label="Perhitungan berat"
              style="flex: 1;"
              :fontSize="16"
            >
              <span class="text-sm text-gray-lp-300"
                >Chargeable Weight (Pembulatan aktif)</span
              >
            </DataWrapper>
            <DataWrapper
              label="Perhitungan asuransi"
              style="flex: 1;"
              :fontSize="16"
            >
              <span class="text-sm text-gray-lp-300">{{
                insuranceRateCalculation || "-"
              }}</span>
            </DataWrapper>
          </div>
          <DataWrapper label="3LC Origin" style="flex: 1;" :fontSize="16">
            <div v-if="isCustomRate" class="text-sm">
              -
            </div>
            <div
              v-else-if="lcOptions.length"
              class="flex flex-row gap-2 item text-sm text-gray-lp-300"
            >
              {{ lcOptions.length }}
              <button
                class="flex flex-row gap-1 items-center text-xs font-semibold text-red-lp-100"
                @click="letterCodeModal = true"
              >
                <Icons name="eye-red" />
                Lihat Semua
              </button>
            </div>
            <div v-else class="text-sm my-1">
              All 3LCs
            </div>
          </DataWrapper>
        </div>
      </div>
    </Card>
    <Dialog
      v-model="letterCodeModal"
      title="3LC Origin"
      customBody="renewal-rate-3lc"
      showOverflow
      customHeight="300px"
    >
      <div class="p-6 text-gray-lp-300 flex flex-col gap-3">
        <div v-for="lc of lcOptions" :key="lc">
          {{ lc }}
        </div>
      </div>
    </Dialog>
  </section>

  <PopupRenewRate
    v-model="showModalRenewRate"
    :clientName="detailData.clientName"
    :detailClient="detailData"
  />

  <PopupChangeRate
    v-model="showModalChangeRate"
    :clientName="detailData.clientName"
    :detailClient="detailData"
    :is-edit="true"
  />

  <ModalChangeInsurance
    v-show="isUpdateInsurance"
    v-model="form"
    :clientId="detailData.id"
    :clientName="detailData.clientName"
    :error="error"
    @onClosePopup="closeChangeInsurance"
    @onSuccessEdit="getDetailClientManagementV2"
  />
</template>

<script lang="ts">
import downloadFile from "@/app/infrastructures/misc/common-library/DownloadFile";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import {
  formatDateNormal,
  parsingErrorResponse
} from "@/app/infrastructures/misc/Utils";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { DetailClientManagement } from "@/domain/entities/ClientManagement";
import { Options, prop, Vue } from "vue-class-component";
import PopupRenewRate from "../../../global-components/popup-renew-rate.vue";
import PopupChangeRate from "../../../global-components/popup-change-rate.vue";
import { FlagsPermissionClient } from "@/feature-flags/flags-permission-client";
import ModalChangeInsurance from "../../../global-components/modal-change-insurance.vue";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";
import { ClientController } from "@/app/ui/controllers/ClientController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
class Props {
  detailData = prop<DetailClientManagement>({
    default: new DetailClientManagement(),
    required: true,
    type: Object
  });
}

@Options({
  components: {
    PopupRenewRate,
    ModalChangeInsurance,
    PopupChangeRate,
  }
})
export default class RenewalCardCard extends Vue.with(Props) {
  letterCodeModal = false;
  isUpdateInsurance = false;

  form = {
    insurance: "",
    customRates: ""
  };

  error = {
    insurance: false,
    customRates: false
  };

  get renewalCustomRate() {
    return this.detailData.clientRenewalRate;
  }

  get isEmpty() {
    return !this.renewalCustomRate.clientCustomRateId;
  }

  showModalRenewRate = false;
  onShowPopupRenewRate() {
    this.showModalRenewRate = !this.showModalRenewRate;
  }

  showModalChangeRate = false;
  onShowPopupChangeRate() {
    this.showModalChangeRate = !this.showModalChangeRate;
  }



  get status() {
    return this.renewalCustomRate.clientStatusCustomRate;
  }

  get isRequested() {
    return this.status.toLowerCase() == "requested";
  }

  get isApproved() {
    return this.status.toLowerCase() == "approved";
  }

  get isRejected() {
    return this.status.toLowerCase() == "rejected";
  }

  get isExpired() {
    return this.status.toLowerCase() == "expired";
  }

  get isUploading() {
    return this.status.toLowerCase() == "uploading";
  }

  get priceType() {
    return this.detailData.clientRenewalRate.clientRatePriceType;
  }

  get priceTypeRenewRates() {
    if (this.priceType.toLowerCase() === "retail") {
      return "Harga Retail";
    } else if (
      this.priceType.toLowerCase() === "normal" ||
      this.priceType.toLowerCase() === "normal_custom_3lc"
    ) {
      return "Harga Normal";
    } else if (
      this.priceType.toLowerCase() === "combination" ||
      this.priceType.toLowerCase() === "combination_custom_3lc"
    ) {
      return "Harga Kombinasi";
    } else if (
      this.priceType.toLowerCase() === "custom_client" ||
      this.priceType.toLowerCase() === "custom_client_retail_district"
    ) {
      return "Harga Khusus";
    } else if (this.priceType.toLowerCase().includes("legacy")) {
      return this.priceTypeLegacyRenewRates;
    } else {
      return "Harga retail";
    }
  }

  get priceTypeLegacyRenewRates() {
    if (
      this.detailData?.clientRenewalRate?.clientVersionBaseRate &&
      this.detailData?.clientRenewalRate?.clientVersionCustomRate
    ) {
      return "mix";
    }
    if (
      !this.detailData?.clientRenewalRate?.clientVersionBaseRate &&
      this.detailData?.clientRenewalRate?.clientVersionCustomRate
    ) {
      return "custom";
    }
    return "basic";
  }

  get statusRenewalCaptions() {
    if (this.isRejected) {
      return this.detailData.clientRenewalRate.clientStatusUpdatedReason;
    }

    return "";
  }

  get statusRenewalUpdateAt() {
    return formatDate(this.detailData.clientRenewalRate.clientStatusUpdatedAt);
  }

  get statusRenewalUpdatedBy() {
    return this.detailData.clientRenewalRate.clientStatusUpdatedBy;
  }

  get renewalRatePeriod() {
    return this.formateRatePeriod(
      this.detailData.clientRenewalRate.clientRateversionStartDate,
      this.detailData.clientRenewalRate.clientRateVersionEndDate
    );
  }

  get renewalCustomRateValue() {
    const isCustomRate = this.detailData.clientRenewalRate.clientRatePriceType
      .split("-")[0]
      .includes("custom");
    if (this.detailData.clientIsCustomRate || isCustomRate) {
      return this.detailData.clientRenewalRate.clientVersionCustomRate || "-";
    }

    return "-";
  }

  get renewalRate() {
    return this.detailData.clientRenewalRate.clientVersionBaseRate || "-";
  }

  get lcOptions() {
    return this.detailData.clientRenewalRate.clientRateVersionCustom3lc
      ? this.detailData.clientRenewalRate.clientRateVersionCustom3lc.split(",")
      : [];
  }

  get isCustomRate() {
    return (
      this.detailData.clientRenewalRate.clientRatePriceType.split("_")[0] ===
      "custom"
    );
  }

  get isCustomRateFile() {
    return this.detailData.clientRenewalRate.clientFileCustomRate || (this.detailData.clientIsCustomRate && this.detailData.clientCurrentRate.clientRatePriceType.toLowerCase() === "legacy");
  }

  get isErrorCustomRateFile() {
    return (
      this.detailData.clientRenewalRate.clientErrorFileCustomRate &&
      this.detailData.clientRenewalRate.clientErrorNameCustomRate !==
        "error_log_.csv"
    );
  }

  // download file
  download(url: string, fileName: string): void {
    const newFileName = fileName
      .split(".")
      .slice(0, -1)
      .join(".");
    const fileExt = fileName.split(".").pop();

    downloadFile(url, newFileName, `.${fileExt}`).catch((error: any) => {
      MainAppController.showErrorMessage(
        parsingErrorResponse(error, "Download file gagal!!")
      );
    });
  }

  formateRatePeriod(start: string, end: string) {
    const isSameMonthYear =
      formatDateNormal(start, "MMMM-YYYY") ===
      formatDateNormal(end, "MMMM-YYYY");

    return `${formatDateNormal(
      start,
      isSameMonthYear ? "DD" : "DD MMMM YYYY"
    )} - ${formatDateNormal(end, "DD MMMM YYYY")}`;
  }

  get insuranceRateCalculation() {
    const insuranceValuePercentage = this.detailData.clientRenewalRate.clientRateInsuranceValuePercentage
      .toString()
      .replace(".", ",");
    switch (
      this.detailData.clientRenewalRate.clientRateInsuranceType.toLowerCase()
    ) {
      case "":
        return "Retail (Tiering)";
      case "bundling":
        return "Bundling(No Insurance Fee)";
      case "custom":
        return "Custom Rates " + insuranceValuePercentage + "%";
      default:
        return "-";
    }
  }

  get ableToRenewRatesByFlags() {
    return FlagsPermissionClient.permission_client_management_renew_rate.isEnabled();
  }

  get ableToUpdateLiveRateByFlags() {
    return FlagsPermissionClient.permission_client_management_update_live_rate.isEnabled();
  }

  get showButtonChangeInsurance() {
    const allowedStatuses = [
      "active",
      "pending",
      "requested",
      "nearly_expired"
    ];
    return allowedStatuses.includes(
      this.detailData.clientCurrentRate.clientStatusCustomRate
    );
  }
  changeInsurance() {
    this.isUpdateInsurance = true;
  }
  get decideDisableChangeInsuranceButton() {
    return (
      this.detailData.clientLiveRate.clientStatusCustomRate.toLowerCase() ===
        "uploading" || "requested"
    );
  }
  get showButtonChangeRate() {
    const allowedRacePriceType = [
      "custom_client",
      "custom_client_retail_district",
      "combination",
      "combination_custom_3lc"
    ];
    const allowedStatuses = ["active", "nearly_expired"];
    return (
      allowedStatuses.includes(
        this.detailData.clientCurrentRate.clientStatusCustomRate
      ) &&
      allowedRacePriceType.includes(
        this.detailData.clientCurrentRate.clientRatePriceType
      )
    );
  }
  get decideDisableChangeRateButton() {
    return (
      this.detailData.clientLiveRate.clientStatusCustomRate.toLowerCase()  ===
        "uploading" || "requested"
    );
  }
  closeChangeInsurance() {
    this.isUpdateInsurance = false;
  }
  getDetailClientManagementV2() {
    ClientManagementController.getDetailV2(this.detailData.id);
  }

  get ratesRetryUploadConfig() {
    return FlagsPermissionClient.rates_retry_upload_enabled.isEnabled()
  }

  onOpenRetryConfirmationUploadRate() {
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        image: "badge-confirmation-general",
        title: "Lanjutkan proses ulang data?",
        message: "Harga yang Anda upload akan diproses lagi dan updatenya tetap dilanjutkan.",
        onSubmit: this.retryUploadClientRate,
        onClose: MainAppController.closeMessageModal,
        textSuccess: "Ya, lanjutkan",
        textCancel: "Batalkan",
        customWidth: "417px",
        customButton: "w-full",
        customParentButton: "w-full",
        customWrapperButton: "w-full px-8",
      })
    );
  }

  get rateVersionUpdatedAt() {
    return formatDate(this.detailData.clientRenewalRate?.clientRateUpdatedAt);
  }

  get validationRetryButton() {
    if (!this.detailData.clientRenewalRate?.clientRateUpdatedAt) {
      return false
    }
    const now = new Date();
    const versionUpdateAt = new Date(this.detailData.clientRenewalRate?.clientRateUpdatedAt);
    const versionUpdateAtPlusOneHour = new Date(versionUpdateAt.getTime() + 60 * 60 * 1000);
    return now.getTime() < versionUpdateAtPlusOneHour.getTime();
  }

  async retryUploadClientRate() {
    MainAppController.closeMessageModal();
    const resp = await ClientController.retryUploadClientRate({
      clientId: this.detailData.id,
      rateVersionId: this.detailData.clientRenewalRate?.clientCustomRateId || 0
    });
    if (resp) {
      this.getDetailClientManagementV2()
    }
  }
}
</script>
<style>
.dialog.renewal-rate-3lc {
  width: 480px;
}
</style>
