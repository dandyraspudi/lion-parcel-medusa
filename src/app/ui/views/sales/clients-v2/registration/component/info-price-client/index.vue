<template>
  <Dialog
    title="3LC Origin"
    v-model="modelDialog"
    showOverflow
    customHeight="300px"
  >
    <div class="flex">
      <div class="font-normal flex flex-col gap-3">
        <div
          v-for="(origin, index) in lcOptions"
          :key="index"
          style="min-width: 500px"
        >
          <div>{{ origin }}</div>
        </div>
      </div>
    </div>
  </Dialog>

  <ModalChangeInsurance
    v-show="isUpdateInsurance"
    v-model="form"
    :clientId="detailData.id"
    :clientName="detailData.clientName"
    :error="error"
    @onClosePopup="closeChangeInsurance"
    @onSuccessEdit="getDetailClientRegistrationV2"
  />

  <!-- update rate confirmation -->
  <Modal
    v-show="isUpdateRateConfirmation"
    :onSubmit="confirmUpdateRateConfirmation"
    :onClose="closeUpdateRateConfirmation"
    title="Ubah harga klien induk?"
    message="Harga yang sedang diajukan akan diganti sesuai kebutuhan yang baru."
    image="badge-confirmation-general"
    textSuccess="Ya, ubah"
    textCancel="Kembali"
    class="px-8"
  />
  <ModalV2
    v-if="updateRateDialog"
    width="w-10/12"
    title="Ubah harga klien induk"
    :showFooter="true"
    :onClose="
      () => {
        updateRateDialog = false;
        onResetForm();
      }
    "
  >
    <template #content>
      <PriceTypeForm
        v-model="form"
        v-model:error="error"
        :customPriceOption="customPriceOption"
      />
    </template>
    <template #footer>
      <div class="flex flex-row justify-end">
        <LpButton
          title="Simpan"
          textColor="white"
          :disabled="!isValidUpdateRate"
          @click="submitUpdateRate"
        />
      </div>
    </template>
  </ModalV2>

  <!-- perubahan harga -->
  <ModalV2
    v-if="updatePrice"
    width="w-5/12"
    title="Perubahan Harga"
    :showFooter="false"
    :onClose="
      () => {
        updatePrice = false;
      }
    "
  >
    <template #content>
      <div class="border border-1 rounded-lg flex flex-col gap-3">
        <div class="px-4 pt-3 pb-2 flex items-center justify-between" style="border-bottom: 1px solid #E6E6E6;">
          <div>
            <span class="font-semibold text-sm text-black-lp-300">
              {{formattedDate(detailClientLiveRate.clientRateCreatedAt)}}
            </span>
          </div>
          <div class="bg-blue-lp-200 rounded-2xl" style="padding: 2px 8px;">
            <span class="text-blue-lp-300">Perpanjang</span>
          </div>
        </div>
        <div class="mx-4 grid grid-cols-2 gap-3">
          <div>
            <label>
              Diajukan oleh
            </label>
            <div class="font-semibold">
              {{detailClientLiveRate.clientRateCreatedBy || "-"}}
            </div>
          </div>
          <div>
            <label>
              Tanggal pengajuan
            </label>
            <div class="font-semibold">
              {{formatDate(detailClientLiveRate.clientRateCreatedAt)}}
            </div>
          </div>
          <div>
            <label>
              Tanggal aktif
            </label>
            <div class="font-semibold">
              {{formatDate(detailClientLiveRate.clientRateActiveDate)}}
            </div>
          </div>
        </div>
        <div class="mx-4 mb-4 bg-gray-lp-1000 rounded-lg p-4 grid grid-cols-2 gap-3">
          <div>
            <label>
              Tipe kustomisasi harga
            </label>
            <div class="font-semibold">
              {{
                customPriceRate
              }}
            </div>
          </div>
          <div>
            <label>
              Harga
            </label>
            <div class="font-semibold flex items-center gap-1">
              {{ detailClientLiveRate.clientFileNameCustomRate ? elipsisText(detailClientLiveRate.clientFileNameCustomRate) : "-" }}
              <img
                v-if="detailClientLiveRate.clientFileCustomRate"
                class="w-4 h-4"
                src="@/app/ui/assets/svg/download-new.svg"
                @click="downloadExcel(detailClientLiveRate.clientFileCustomRate)"
              />
            </div>
          </div>
          <div>
            <label>
              Asuransi
            </label>
            <div class="font-semibold">
              {{detailClientLiveRate.clientRateInsuranceType}} {{detailClientLiveRate.clientRateInsuranceValuePercentage}}%
            </div>
          </div>
          <div>
            <label>
              Diskon
            </label>
            <div class="font-semibold">
              {{detailClientLiveRate.clientDiscountBaseRate}}%
            </div>
          </div>
          <div>
            <label>
              3LC
            </label>
            <div class="font-semibold">
              {{detailClientLiveRate.clientRateVersionCustom3lc ? detailClientLiveRate.clientRateVersionCustom3lc : "All 3LCs"}}
            </div>
          </div>
        </div>
      </div>
    </template>
  </ModalV2>
  <div
    class="flex flex-col px-0 bg-lp-white border border-gray-lp-1300"
    style="border-radius: 25px 25px 12px 12px"
  >
    <div
      class="relative flex flex-col py-8 px-6 overflow-hidden"
      :style="`border-radius: 25px; background-color: ${bannerColor};`"
    >
      <img
        class="absolute bottom-0 right-0 opacity-25 size-full"
        src="@/app/ui/assets/svg/bg-dot-pattern-long.svg"
      />
      <div class="flex flex-row space-x-2">
        <div
          class="rounded-md bg-white"
          style="min-width: 6px; min-height: 1px"
        ></div>
        <Icons name="icon-money-fill" />
        <div
          class="flex-grow text-xl text-left content-center text-white pr-8 font-semibold"
        >
          Harga saat ini
        </div>
        <div
          v-if="isClientFreeze"
          class="px-10 rounded-2xl content-center font-bold"
          :style="
            `max-height: 28px; min-height: 28px; color: #B82025; background-color: #F8E9E9;`
          "
        >
          Freeze
        </div>
        <div
          v-else
          class="px-10 rounded-2xl content-center font-bold"
          :style="
            `max-height: 28px; min-height: 28px; color: ${statusTextColor}; background-color: ${statusBgColor};`
          "
        >
          {{ statusString }}
        </div>
      </div>
    </div>
    <div class="flex flex-col px-6 py-3 gap-y-2">
      <div
        class="flex gap-y-2"
        :class="
          clientStatus === 'waiting' || clientStatus === 'requested'
            ? 'flex-row gap-6 justify-between'
            : 'flex-col'
        "
      >
      <!-- confirmation approval update rates -->
        <ConfirmationApprovalUpdateRates
         v-if="isRequestedApproval"
          approvalType="renewal"
           :clientType="isParent ? 'induk' : 'cabang'"
          :id="detailData.clientLiveRate.clientCustomRateId"
          :clientName="detailData.clientName"
          :errorMessage="errorMessage"
          @success-reject="fetchDetail"
          @success-approve="fetchDetail"
        />
        <div v-if="isClientLiveRate" class="flex flex-row items-center gap-2 w-full">
          <div class="w-full flex justify-between p-3 items-center rounded-md bg-gray-lp-1500 font-semibold content-center">
            <div class="flex flex-row gap-x-1 items-center">
              <div class="content-center">
                <Icons :name="`${mapStatusRate.icon}`" :color="`${mapStatusRate.iconColor}`" width="25px" height="25px" />
              </div>
              <div>
                {{ mapStatusRate.title }}
              </div>
            </div>
            <div class="flex flex-end">
              <span @click="changePrice()" :class="`font-semibold ${mapStatusRate.classStatusRate} py-1 px-3 rounded-full`">
                {{mapStatusRate.btnStatusRate}}
              </span>
            </div>
          </div>
        </div>
        <div class="flex flex-row items-center gap-2 w-full">
          <div
            class="w-full flex flex-row gap-x-1 p-3 items-center rounded-md bg-gray-lp-1500 font-semibold content-center"
          >
            <div class="content-center">
              <Icons
                v-if="clientStatus === 'requested' || clientStatus === 'waiting'"
                name="warning-circle-fill"
              />
              <Icons
                v-else-if="!!rejectReasonMessage && rejectReasonMessage !== '-'"
                name="close-circle-fill"
              />
              <Icons v-else name="check-green-fill" />
            </div>
            <div v-if="!!rejectReasonMessage && rejectReasonMessage !== '-'">
              {{ rejectReasonMessage || "-" }}
            </div>
            <template v-else>
              <div
                v-if="clientStatus === 'waiting' || clientStatus === 'requested'"
                class="w-full"
              >
                Pastikan informasi harga telah sesuai!
              </div>
              <div v-else>
                Permintaan klien berhasil diterima. Harga, berat, & asuransi sudah
                memenuhi syarat.
              </div>
            </template>
          </div>
          <div v-if="isErrorFile" class="flex">
            <lp-button
              @click="downloadErrorFile"
              customClass="h-full"
              title="Download file gagal"
              iconLeft="download-gray"
              iconColor="red-lp-300"
              textColor="red-lp-300"
              color="red-lp-300"
              outline
            />
          </div>
        </div>
        <div class="flex flex-row gap-x-2">
          <div
            v-if="clientStatus !== 'waiting' && clientStatus !== 'requested'"
            class="relative flex flex-grow flex-row gap-x-2 p-2 rounded-xl bg-gray-lp-1200 overflow-hidden"
          >
            <div class="flex-grow content-center">
              <span class="font-semibold"
                >Tanggal
                {{ clientStatus === "rejected" ? "ditolak" : "diterima" }}:
              </span>
              <span class="text-gray-lp-800">{{ clientStatusUpdatedAt }}</span>
            </div>
            <div
              class="flex flex-row gap-x-1 p-2 bg-purple-lp-100 rounded-xl z-10"
            >
              <span class="text-gray-lp-600 text-xs"
                >{{
                  clientStatus === "rejected" ? "Ditolak" : "Diterima"
                }}
                oleh</span
              >
              <Icons name="icon-profile-fill" style="width: 16px; height: 16px" />
              <span class="text-xs font-semibold text-gray-lp-300">
                {{ clientCurrentRate?.clientStatusUpdatedBy || "-" }}
              </span>
            </div>
            <img
              class="absolute top-0 bottom-0 right-0 h-full"
              src="@/app/ui/assets/svg/bg-client-circle-long.svg"
            />
          </div>
          <div v-if="showButtonChangeInsurance" class="flex">
            <lp-button
              @click="changeInsurance"
              customClass="h-full"
              title="Ubah Asuransi"
              textColor="white"
              color="red-lp-300"
              small
            />
          </div>
          <div v-if="showUbahHargaButton" class="flex">
            <lp-button
              @click="updateRate"
              customClass="h-full"
              title="Ubah harga"
              textColor="white"
              color="red-lp-300"
              small
            />
          </div>
          <div v-if="clientIsCustomRate" class="flex">
            <lp-button
              @click="downloadCustomRateFile"
              customClass="h-full"
              title="File lampiran"
              iconLeft="download-new"
              iconColor="red-lp-300"
              textColor="red-lp-300"
              color="red-lp-300"
              outline
              small
            />
          </div>
        </div>
      </div>
      <div 
        v-if="detailData.clientCurrentRate?.clientStatusCustomRate === 'uploading' && ratesRetryUploadConfig"
        class="w-full flex flex-row border border-gray-lp-1300 rounded-xl px-6 py-3 items-center"
      >
        <div class="w-full flex flex-row gap-x-2">
        <div class="flex-shrink-0 font-semibold text-20px text-black self-center">Update harga</div>
        <div class="border-r border-gray-lp-200"/>
        <div class="w-full flex flex-row gap-x-1">
          <Icons name="reload" class="w-5 text-gray-lp-600" />
          <div class="font-semibold text-14px text-gray-lp-600 self-center">Terakhir diproses {{ rateVersionUpdatedAt }}</div>
        </div>
        </div>
        <lp-button
          class="ml-4"
          @click="onOpenRetryConfirmationUploadRate"
          title="Coba lagi"
          textColor="white"
          color="red-lp-300"
          :disabled="validationRetryButton"
        />
      </div>
    </div>
    <hr style="border-top: 1px solid #ebecf0" />
    <div class="p-6">
      <div class="grid grid-cols-3 gap-4 text-sm">
        <DataWrapper
          :fontSize="14"
          label="Periode harga"
          :value="periodeHarga"
          customStyleValue="text-sm my-1 break-words"
        />
        <DataWrapper
          :fontSize="14"
          label="Tipe kustomisasi harga"
          :value="tipeKostumisasiHarga"
          customStyleValue="text-sm my-1 break-words"
        />
        <DataWrapper
          :fontSize="14"
          label="Harga khusus"
          :value="hargaKhusus"
          customStyleValue="text-sm my-1 break-words"
        />
        <DataWrapper
          :fontSize="14"
          label="Harga"
          :value="detailData.clientCurrentRate.clientVersionBaseRate"
          customStyleValue="text-sm my-1 break-words"
        />
        <DataWrapper
          :fontSize="14"
          label="Perhitungan berat"
          value="Chargeable Weight (Pembulatan aktif)"
          customStyleValue="text-sm my-1 break-words"
        />
        <DataWrapper
          :fontSize="14"
          label="Perhitungan asuransi"
          :value="perhitunganAsuransi"
          customStyleValue="text-sm my-1 break-words"
        />
        <DataWrapper
          :fontSize="14"
          label="3LC Origin"
          customStyleValue="text-sm my-1 break-words"
        >
          <div v-if="isPriceTypeCustom" class="text-sm">
            -
          </div>
          <div v-else-if="lcOptions.length" class="flex flex-row gap-x-2">
            <div>{{ lcOptions.length }}</div>
            <div>
              <lp-button
                title="Lihat Semua"
                flat
                compact
                customClass="text-red-lp-100"
                iconLeft="eye"
                :iconV2="true"
                sizeIcon="15px"
                color="transparent"
                :textSize="5"
                @click="showAll"
              />
            </div>
          </div>
          <div v-else class="text-sm my-1">
            All 3LCs
          </div>
        </DataWrapper>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import { ClientRegistrationDetail } from "@/domain/entities/ClientRegistration";
import ConfirmationApprovalUpdateRates  from "../../../global-components/confirmation-approval-update-rates.vue";
import {
  formatDate,
  formatDateNormal,
  parsingErrorResponse
} from "@/app/infrastructures/misc/Utils";
import {
  fileExtensionFromUrl,
  fileNameFromUrl
} from "@/app/infrastructures/misc/Utils";
import PriceTypeForm from "../../../global-components/price-type-form.vue";
import { EditClientRegistrationApiRequestV2 } from "@/data/payload/api/ClientRegistrationApiRequest";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import { ModalMessageEntities, OptionsClass } from "@/domain/entities/MainApp";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";
import { DetailClientManagement } from "@/domain/entities/ClientManagement";
import downloadFile from "@/app/infrastructures/misc/common-library/DownloadFile";
import ModalChangeInsurance from "../../../global-components/modal-change-insurance.vue";
import { FlagsPermissionClient } from "@/feature-flags/flags-permission-client";
import { ClientController } from "@/app/ui/controllers/ClientController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import moment from "moment";
import { configDates } from "@/app/infrastructures/misc/common-library/modules/Date";
import { BeneficiaryAccountController } from "@/app/ui/controllers/BeneficiaryAccountController";

class Props {
  isManagement = prop<boolean>({
    type: Boolean,
    required: false,
    default: false
  });
}

@Options({
  components: {
    PriceTypeForm,
    ModalChangeInsurance,
    ConfirmationApprovalUpdateRates
  }
})
export default class InfoDetailClient extends Vue.with(Props) {
  modelDialog = false;
  isUpdateRateConfirmation = false;
  isUpdateInsurance = false;
  updateRateDialog = false;
  updatePrice = false;

  form = {
    isCustomRate: "retail",
    isInsurance: false,
    insurance: "",
    customRates: "",
    priceRateStartDate: "",
    priceRateEndDate: "",
    originCities: [] as OptionsClass[],
    discount: "",
    versionName: "",
    archiveFile: "" as any,
    retailBasedDistrict: false,
    versionBasic: "" as any
  };

  error = {
    isCustomRate: false,
    isInsurance: false,
    insurance: false,
    customRates: false,
    priceRateStartDate: false,
    priceRateEndDate: false,
    originCities: false,
    discount: false,
    versionName: false,
    archiveFile: false,
    retailBasedDistrict: false,
    versionBasic: false
  };

  customPriceOption = [
    {
      disabled: false,
      label: "Harga retail",
      description: "Harga akan mengikuti harga retail",
      value: "retail"
    },
    {
      disabled: false,
      label: "Harga normal",
      description: "Harga akan mengikat selama periode harga yang ditentukan.",
      value: "normal"
    },
    {
      disabled: false,
      label: "Harga khusus",
      description:
        "Harga akan mengikuti harga kecamatan/kota yang Anda upload.",
      value: "khusus"
    },
    {
      disabled: false,
      label: "Harga kombinasi",
      description:
        "Harga akan mengikuti harga kecamatan/kota yang Anda upload & harga retail.",
      value: "kombinasi"
    }
  ];

  downloadExcel(fileDownload: string) {
    const link = document.createElement('a');
    link.href = fileDownload;
    link.download = ''; // biar browser tahu ini untuk diunduh
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  formatDate(date: string) {
    return date ? moment(date).format("DD MMMM YYYY") : "-";
  }

  formattedDate(date: string) {
    if (!date) return "-";
  
    const timezone =
      AccountController.accountData.account_type_detail.partnerLocation?.city
        ?.timezone;
    const utcOffset = timezone.replace("GMT+", "+0").replace(":", "");
    const tzName = configDates(timezone)["id"];
  
    const formatDate = moment(date)
      .utcOffset(utcOffset)
      .format("DD MMM YYYY, HH.mm");
  
    return `${formatDate} ${tzName}`;
  };

  get detailData() {
    if (this.isManagement) {
      return ClientManagementController.detailClientManagement;
    }

    return ClientRegistrationController.clientRegistrationDetail;
  }

  get clientStatusUpdatedAt() {
    return formatDate(this.detailData.clientStatusUpdatedAt);
  }

  get clientCurrentRate() {
    return this.detailData?.clientCurrentRate;
  }

  get clientStatus() {
    return (
      this.detailData?.clientCurrentRate?.clientStatusCustomRate.toLowerCase() ||
      ""
    );
  }

  get detailClientLiveRate() {
    return this.detailData?.clientLiveRate;
  }
  get isClientLiveRate() {
    return !!this.detailClientLiveRate.clientCustomRateId;
  }

  get clientLiveRateStatus() {
    return this.detailClientLiveRate?.clientStatusCustomRate.toLowerCase() || ""
  }

  get updatedByUsername() {
    return this.detailClientLiveRate?.clientStatusUpdatedBy;
  }
  get totalDataProcess() {
    return this.detailClientLiveRate?.totalDataProcessed;
  }
  get totalData() {
    return this.detailClientLiveRate?.totalData;
  }

  get customPriceRate() {
    if (this.detailClientLiveRate.clientRatePriceType === "custom_client" || this.detailClientLiveRate.clientRatePriceType === "custom_client_retail_district") {
      return "Harga khusus"
    } else if (this.detailClientLiveRate.clientRatePriceType === "custom_client" || this.detailClientLiveRate.clientRatePriceType === "custom_client_retail_district") {
      return "Harga kombinasi"
    } else {
      return "-"
    }
  }

  get mapStatusRate() {
    let data = {
      classStatusRate: "",
      btnStatusRate: "",
      title: "",
      icon: "",
      iconColor: ""
    }
    if (this.clientLiveRateStatus === "uploading" || this.clientLiveRateStatus === "requested") {
      data = {
        classStatusRate: "text-red-lp-100 cursor-pointer",
        btnStatusRate: "Lihat Perubahan Harga",
        title: this.clientLiveRateStatus === "requested" ? "Menunggu persetujuan perubahan harga" : "File perubahan harga sedang di upload",
        icon: "clock-v4",
        iconColor: "#F09035"
      }
    } else if ((this.clientLiveRateStatus === "failed" && !this.updatedByUsername) || (this.clientLiveRateStatus === "failed" && this.updatedByUsername) || this.clientLiveRateStatus === "rejected") {
      data = {
        classStatusRate: "text-red-lp-500 bg-pink-lp-200",
        btnStatusRate: "Gagal",
        title:
          this.clientLiveRateStatus === "failed" && !this.updatedByUsername
            ? "Perubahan harga custom rates gagal diupdate oleh system"
            : this.clientLiveRateStatus === "rejected"
            ? "Perubahan harga custom rates tidak disetujui"
            : "File perubahan harga gagal di upload",
        icon: "close-circle-fill",
        iconColor: ""
      }
    } else if (this.clientLiveRateStatus === "pending") {
      data = {
        classStatusRate: "text-gray-lp-300 bg-gray-lp-400",
        btnStatusRate: "Pending",
        title: "Perubahan harga diterima",
        icon: "check-green-fill",
        iconColor: ""
      }
    } else if (this.clientLiveRateStatus === "partially") {
      data = {
        classStatusRate: "text-yellow-lp-100 bg-yellow-lp-400",
        btnStatusRate: `Aktif ${this.totalDataProcess}/${this.totalData}`,
        title: "Perubahan harga diterima sebagian",
        icon: "check-green-fill",
        iconColor: "#F09035"
      }
    } else if (this.clientLiveRateStatus === "active") {
      data = {
        classStatusRate: "text-green-lp-200 bg-green-lp-1200",
        btnStatusRate: "Aktif",
        title: "Perubahan harga diterima",
        icon: "check-green-fill",
        iconColor: ""
      }
    }

    return data;
  }

  changePrice() {
    if (this.clientLiveRateStatus === "uploading" || this.clientLiveRateStatus === "requested") {
      this.updatePrice = true;
    }
  }

  get periodeHarga() {
    if (this.isManagement) {
      const detailData = this.detailData as DetailClientManagement;
      return this.formateRatePeriod(
        detailData.clientCurrentRate.clientRateversionStartDate,
        detailData.clientCurrentRate.clientRateVersionEndDate
      );
    }

    return this.formateRatePeriod(
      (this.detailData as ClientRegistrationDetail).clientCurrentRate
        .clientRateVersionStartDate,
      (this.detailData as ClientRegistrationDetail).clientCurrentRate
        .clientRateVersionEndate
    );
  }

  get clientIsCustomRate() {
    return (
      (this.priceType.split("_")[0] === "custom" ||
        this.priceType.split("_")[0] === "combination") &&
      !!this.detailData.clientCurrentRate.clientFileCustomRate
    ) || (this.detailData.clientIsCustomRate && this.detailData.clientCurrentRate.clientRatePriceType.toLowerCase() === "legacy");
  }

  get isErrorFile() {
    return (
      this.detailData.clientCurrentRate.clientErrorFileCustomRate &&
      this.detailData.clientCurrentRate.clientErrorNameCustomRate !==
        "error_log_.csv"
    );
  }

  get priceType() {
    return this.detailData?.clientCurrentRate.clientRatePriceType || "";
  }

  get priceTypeRenewRates() {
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

  get tipeKostumisasiHarga() {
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
      return this.priceTypeRenewRates;
    } else {
      return "Harga retail";
    }
  }

  get hargaKhusus() {
    if (
      this.priceType.toLowerCase() === "custom_client" ||
      this.priceType.toLowerCase() === "custom_client_retail_district"
    ) {
      return this.detailData?.clientCurrentRate.clientVersionCustomRate || "-";
    }
    return "-";
  }

  get statusString() {
    switch (this.clientStatus.toLowerCase()) {
      case "waiting":
      case "requested":
        return "Menunggu";
      case "rejected":
        return "Ditolak";
      case "active":
        return "Aktif";
      case "nearly-expired":
      case "nearly_expired":
        return "Nearly Expired";
      case "expired":
        return "Expired";
      case "pending":
        return "Pending";
      case "uploading":
        return `upload ${this.uploadDataProcesed}`;
      default:
        return "-";
    }
  }

  get statusBgColor() {
    switch (this.clientStatus.toLowerCase()) {
      case "waiting":
      case "requested":
      case "uploading":
        return "#FEFAE8";
      case "rejected":
        return "#F8E9E9";
      case "active":
      case "pending":
      case "nearly-expired":
      case "nearly_expired":
      case "expired":
        return "#EBF8FF";
      default:
        return "#AEAEAE";
    }
  }

  get statusTextColor() {
    switch (this.clientStatus.toLowerCase()) {
      case "waiting":
      case "requested":
      case "uploading":
        return "#F09035";
      case "rejected":
        return "#B82025";
      case "pending":
      case "active":
      case "nearly-expired":
      case "nearly_expired":
      case "expired":
        return "#006644";
      default:
        return "-";
    }
  }

  get bannerColor() {
    switch (this.clientStatus.toLowerCase()) {
      case "waiting":
      case "requested":
      case "rejected":
      case "active":
      case "uploading":
        return "#006644";
      case "nearly-expired":
      case "nearly_expired":
        return "#FAB713";
      case "expired":
        return "#CA0000";
      default:
        return "#78787A";
    }
  }

  get showUbahHargaButton() {
    switch (this.clientStatus.toLowerCase()) {
      case "requested":
      case "waiting":
      case "rejected":
      case "uploading":
        return true;
      default:
        return false;
    }
  }

  get showButtonChangeInsurance() {
    return (
      this.clientStatus.toLowerCase() === "requested" &&
      this.detailData.clientType === "Client Induk"
    );
  }

  get shouldShow3LCOrigin() {
    const isNormal = this.priceType.toLowerCase().includes("normal");
    const isCombination = this.priceType.toLowerCase().includes("combination");
    return isNormal || isCombination;
  }

  get perhitunganAsuransi() {
    const insuranceValuePercentage = this.detailData.clientCurrentRate.clientRateInsuranceValuePercentage
      .toString()
      .replace(".", ",");
    switch (
      this.detailData.clientCurrentRate.clientRateInsuranceType.toLowerCase()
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

  elipsisText(text: string) {
    return text.length > 30
      ? `${text.substr(0, 30)}...`
      : text;
  }

  downloadAttachment() {
    const url = this.detailData?.clientCurrentRate.clientFileCustomRate || "";
    downloadFile(url, fileNameFromUrl(url), fileExtensionFromUrl(url));
  }

  // download file
  downloadCustomRateFile(): void {
    const currentRateData = this.isManagement
      ? ClientManagementController.detailClientManagement.clientCurrentRate
      : ClientRegistrationController.clientRegistrationDetail.clientCurrentRate;
    const url = currentRateData.clientFileCustomRate;
    const fileName = currentRateData.clientFileNameCustomRate;

    const newFileName = fileName
      .split(".")
      .slice(0, -1)
      .join(".");
    const fileExt = fileName.split(".").pop();
    downloadFile(url, newFileName, `.${fileExt}`);
  }

  downloadErrorFile(): void {
    const currentRateData = this.isManagement
      ? ClientManagementController.detailClientManagement.clientCurrentRate
      : ClientRegistrationController.clientRegistrationDetail.clientCurrentRate;
    const url = currentRateData.clientErrorFileCustomRate;
    const fileName = currentRateData.clientErrorNameCustomRate;

    const newFileName = fileName
      .split(".")
      .slice(0, -1)
      .join(".");
    const fileExt = fileName.split(".").pop();

    downloadFile(url, newFileName, `.${fileExt}`).catch((error: any) => {
      MainAppController.showErrorMessage(
        parsingErrorResponse(error, "Download file gagal!!!")
      );
    });
  }

  showAll() {
    this.modelDialog = true;
  }

  updateRate() {
    this.isUpdateRateConfirmation = true;
  }

  confirmUpdateRateConfirmation() {
    this.isUpdateRateConfirmation = false;
    this.updateRateDialog = true;
  }

  closeUpdateRateConfirmation() {
    this.isUpdateRateConfirmation = false;
  }

  changeInsurance() {
    this.isUpdateInsurance = true;
  }

  closeChangeInsurance() {
    this.isUpdateInsurance = false;
  }

  getDetailClientRegistrationV2() {
    ClientRegistrationController.getDetailV2(this.detailData.id);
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

  // get Price Type
  get priceTypeVal() {
    let priceTypeVal = "";
    const lowerCustomRate = this.form.isCustomRate.toLowerCase();
    if (lowerCustomRate === "retail") priceTypeVal = "retail";
    if (
      lowerCustomRate === "normal" &&
      this.form.originCities[0].value === "All"
    )
      priceTypeVal = "normal";
    if (
      lowerCustomRate === "normal" &&
      this.form.originCities[0].value !== "All"
    )
      priceTypeVal = "normal_custom_3lc";
    if (lowerCustomRate === "khusus" && !this.form.retailBasedDistrict)
      priceTypeVal = "custom_client";
    if (lowerCustomRate === "khusus" && this.form.retailBasedDistrict)
      priceTypeVal = "custom_client_retail_district";
    if (
      lowerCustomRate === "kombinasi" &&
      this.form.originCities[0].value === "All"
    )
      priceTypeVal = "combination";
    if (
      lowerCustomRate === "kombinasi" &&
      this.form.originCities[0].value !== "All"
    )
      priceTypeVal = "combination_custom_3lc";
    return priceTypeVal;
  }

  get isValidUpdateRate() {
    let result = false;
    if (this.form.isCustomRate === "retail") {
      if (
        !this.form.isInsurance ||
        (this.form.isInsurance &&
          this.form.insurance &&
          !this.error.customRates)
      )
        result = true;
    }
    if (this.form.isCustomRate === "normal") {
      if (
        (this.form.versionBasic &&
          this.form.originCities.length &&
          this.form.discount &&
          !this.error.discount &&
          !this.form.isInsurance) ||
        (this.form.versionBasic &&
          this.form.originCities.length &&
          this.form.discount &&
          !this.error.discount &&
          this.form.isInsurance &&
          this.form.insurance &&
          !this.error.customRates)
      )
        result = true;
    }
    if (this.form.isCustomRate === "khusus") {
      if (
        (this.form.versionName &&
          this.form.archiveFile.name &&
          !this.form.isInsurance) ||
        (this.form.versionName &&
          this.form.archiveFile.name &&
          this.form.isInsurance &&
          this.form.insurance &&
          !this.error.customRates)
      )
        result = true;
    }
    if (this.form.isCustomRate === "kombinasi") {
      if (
        (this.form.versionName &&
          this.form.versionBasic &&
          this.form.originCities.length &&
          this.form.discount &&
          !this.error.discount &&
          this.form.archiveFile.name &&
          !this.form.isInsurance) ||
        (this.form.versionName &&
          this.form.versionBasic &&
          this.form.originCities.length &&
          this.form.discount &&
          !this.error.discount &&
          this.form.archiveFile.name &&
          this.form.isInsurance &&
          this.form.insurance &&
          !this.error.customRates)
      )
        result = true;
    }
    return (
      result && !this.error.priceRateStartDate && !this.error.priceRateEndDate
    );
  }

  get isBasicRateBool() {
    return this.form.isCustomRate === "normal";
  }
  get isMixRateBool() {
    return this.form.isCustomRate === "kombinasi";
  }
  get isCustomRateBool() {
    return this.form.isCustomRate === "khusus";
  }

  get priceStartDate() {
    const startDate = new Date(this.detailData.clientBilling.startDate);
    startDate.setDate(startDate.getDate() + 1);
    return startDate;
  }

  async submitUpdateRate() {
    const detailData = this.detailData as ClientRegistrationDetail;
    const renewalRate: any = this.form;
    const payload = new EditClientRegistrationApiRequestV2({
      id: this.detailData.id,
      companyName: this.detailData.clientName,
      email: this.detailData.clientEmail,
      phone: `62${this.detailData.clientPhone}`,
      address: this.detailData.clientAddress,
      districtCode: this.detailData.clientDistrict?.code,
      taxNumber: this.detailData.clientTaxNumber,
      versionBasic:
        typeof this.form.versionBasic === "object"
          ? this.form.versionBasic.rateVersionName
          : this.form.versionBasic,
      isCustomRate: this.isMixRateBool,
      discount: this.form.discount,
      priceRateStartDate: formatDateNormal(
        this.form.isCustomRate === "retail"
          ? this.priceStartDate
          : this.form.priceRateStartDate,
        "YYYY-MM-DD"
      ),
      priceRateEndDate: formatDateNormal(
        this.form.isCustomRate === "retail"
          ? this.detailData.clientBilling.endDate
          : this.form.priceRateEndDate,
        "YYYY-MM-DD"
      ),
      versionName: renewalRate.versionName,
      archiveFile:
        typeof renewalRate.archiveFile === "object"
          ? renewalRate.archiveFile
          : "",
      isUpdateCustom:
        typeof renewalRate.archiveFile === "object" ? true : false,
      clientType:
        this.detailData.clientType === "Client Induk" ? "parent" : "branch",
      category: this.detailData.clientCategory,
      bankName: detailData.clientBankLabel,
      bankAccountName: detailData.clientBankName,
      bankAccountNumber: detailData.clientBankNumber,
      bankAccountEmail: detailData.clientBankEmail,
      bankAccountLabel: detailData.clientBankLabel,
      contactName: detailData.clientContact.clientContactName,
      contactJobTitle: detailData.clientContact.clientContactJobTitle,
      contactEmail: detailData.clientContact.clientContactEmail,
      contactPhone: `62${detailData.clientContact.clientContactPhone}`,
      posId: detailData.clientPartner.clientPartnerId,
      posCommission: detailData.clientPartner.clientPartnerCommissionAmount,
      posQuantifier: detailData.clientPartner.clientPartnerQuantifierCommission,
      isDo: this.detailData.clientIsDo,
      isCod: this.detailData.clientIsCod,
      clientBranchCodReturnReceiverName: this.detailData.clientCodReject
        .clientCodName,
      clientBranchCodReturnReceiverPhone: this.detailData.clientCodReject
        .clientCodPhone,
      clientBranchCodReturnReceiverAddress: this.detailData.clientCodReject
        .clientCodAddress,
      clientBranchCodReturnReceiverCityCode: this.detailData.clientCodReject
        .clientCodDistrict.cityCode,
      clientBranchCodReturnReceiverDistrictCode: this.detailData.clientCodReject
        .clientCodDistrict.code,
      clientBranchCodFee: Number(
        this.detailData.clientCodReject.clientCodCommission
      ),
      isCustomRateOnly: this.isCustomRateBool,
      billingEmail: this.detailData.clientBilling.email.join(","),
      billingPaymentPeriod: this.detailData.clientBilling.timeRangePayment,
      priceType: this.priceTypeVal,
      taxpayerAddress: this.detailData.clientTax.taxPayerAddress,
      taxpayerName: this.detailData.clientTax.taxPayerAddress,
      billingScheduleSo: this.detailData.clientBilling.billingSchedule,
      billingWaNumber: this.detailData.clientBilling.noWhatsApp,
      companySize: this.detailData.clientCompanySize,
      contractEndDate: formatDateNormal(
        this.detailData.clientBilling.endDate,
        "YYYY-MM-DD"
      ),
      contractStartDate: formatDateNormal(
        this.detailData.clientBilling.startDate,
        "YYYY-MM-DD"
      ),
      insuranceType: this.form.isInsurance
        ? this.form.insurance === "custom-rates"
          ? "custom"
          : "bundling"
        : "",
      letterCodeOrigin: this.form.originCities.length
        ? this.form.originCities
            .filter((opt: OptionsClass) => opt.name !== "Semua 3LC")
            .map((opt: OptionsClass) => opt.name)
            .join(",")
        : "",
      vaBankAccountName: this.detailData.bankSettlement.accountName,
      vaBankEmail: this.detailData.bankSettlement.email,
      vaBankLabel: this.detailData.bankSettlement.bankLabel,
      vaBankName: this.detailData.bankSettlement.bankName,
      vaBankNumber: this.detailData.bankSettlement.accountNo,
      insurancePercentage: this.form.isInsurance ? this.insurancePercentage : ""
    });

    MainAppController.showLoading();
    await ClientRegistrationController.editClientRegistrationV2(payload)
      .then(() => {
        this.updateRateDialog = false;
        MainAppController.setSnackbarMessage(
          `Perubahan harga klien induk “${this.detailData.clientName}” berhasil!`
        );
        MainAppController.setSnackbarTimeout(2000);
        MainAppController.setSnackbar(true);
        ClientRegistrationController.getDetailV2(this.detailData.id);
        this.onResetForm();
      })
      .catch(err => {
        MainAppController.showErrorMessage(
          parsingErrorResponse(
            err,
            `Perubahan harga klien induk “${this.detailData.clientName}” gagal!`
          )
        );
      })
      .finally(() => {
        MainAppController.closeLoading();
      });
  }

  get insurancePercentage() {
    return this.form.isInsurance && this.form.insurance === "custom-rates"
      ? Number(Number("0." + this.form.customRates).toFixed(2))
      : 0;
  }

  get lcOptions() {
    return this.detailData.rateVersionCustom3lc
      ? this.detailData.rateVersionCustom3lc.split(",")
      : [];
  }

  get rejectReasonMessage() {
    return (
      this.detailData.clientStatusUpdatedReason ||
      this.detailData.clientCurrentRate.clientStatusUpdatedReason
    );
  }

  get isPriceTypeCustom() {
    return (
      this.priceType.toLowerCase() === "custom_client" ||
      this.priceType.toLowerCase() === "custom_client_retail_district"
    );
  }

  get uploadDataProcesed() {
    return `${this.detailData.dataProcessedCurrent}/${this.detailData.totalDataCurrent}`;
  }

  onResetForm() {
    this.form = {
      archiveFile: "",
      customRates: "",
      discount: "",
      insurance: "",
      isCustomRate: "retail",
      isInsurance: false,
      originCities: [],
      priceRateEndDate: "",
      priceRateStartDate: "",
      retailBasedDistrict: false,
      versionBasic: "",
      versionName: ""
    };
  }

  get isClientFreeze() {
    return this.detailData.clientFreeze;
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
    return formatDate(this.detailData.clientCurrentRate?.clientRateUpdatedAt);
  }

  get validationRetryButton() {
    if (!this.detailData.clientCurrentRate?.clientRateUpdatedAt) {
      return false
    }
    const now = new Date();
    const versionUpdateAt = new Date(this.detailData.clientCurrentRate?.clientRateUpdatedAt);
    const versionUpdateAtPlusOneHour = new Date(versionUpdateAt.getTime() + 60 * 60 * 1000);
    return now.getTime() < versionUpdateAtPlusOneHour.getTime();
  }

  async retryUploadClientRate() {
    MainAppController.closeMessageModal();
    const resp = await ClientController.retryUploadClientRate({
      clientId: this.detailData.id,
      rateVersionId: this.detailData.clientCurrentRate?.clientCustomRateId || 0
    });
    if (resp) {
      this.getDetailClientRegistrationV2()
    }
  }
   get isRequestedApproval() {
    return (
      this.detailData.clientLiveRate.clientStatusCustomRate.toLowerCase() ===
      "requested"
    );
  }
   get isParent() {
    return this.detailData.clientParentId === 0;
  }
  get id() {
    return this.$route.params.id;
  }
  async fetchDetail() {
    await ClientManagementController.getDetailV2(Number(this.id));

    if (this.detailData.clientParentId === 0) {
      BeneficiaryAccountController.getBeneficiaryAccList({
        page: 1,
        limit: 1,
        bankAccType: "beneficiary",
        actortype: "client",
        actorId: this.detailData.id
      });
    }
  }
}
</script>
