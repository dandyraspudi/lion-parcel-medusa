<template>
  <!-- Topup Approval -->
  <ModalV2
    title="Detail Top Up"
    :onClose="onClose"
    :showFooter="
      detailData.tumStatus === 'verified' && permissionCheck && !isError
    "
  >
    <template #content>
      <ErrorMessage v-if="!isLoading && isError" :errorType="errorCause" />
      <div v-else class="w-full">
        <div class="flex gap-y-6 flex-row flex-wrap py-6">
          <DataWrapper class="w-1/2" label="ID" :value="detailData.tumId" />
          <DataWrapper
            class="w-1/2"
            label="Genesis Transaksi ID"
            :value="detailData.genesisTransactionId"
          />
          <DataWrapper
            class="w-1/2"
            label="Nama Partner"
            :value="detailData.tumActorName"
          />
          <DataWrapper class="w-1/2" label="Status">
            <div class="flex capitalize mt-1">
              <div :class="onChipStatus(detailData.tumStatus)">
                {{ detailData.tumStatus }}
              </div>
            </div>
          </DataWrapper>
          <DataWrapper
            class="w-1/2"
            label="Jumlah Permintaan"
            :value="formatPriceRP(detailData.tumAmount)"
          />
          <DataWrapper
            class="w-1/2"
            label="Jumlah Terverifikasi"
            :value="
              detailData.tumVerifiedAmount
                ? formatPriceRP(detailData.tumVerifiedAmount)
                : '-'
            "
          />
          <DataWrapper
            class="w-full"
            label="Jumlah Disetujui"
            :value="
              detailData.tumApprovedAmount &&
              detailData.tumStatus !== 'verified'
                ? formatPriceRP(detailData.tumApprovedAmount)
                : '-'
            "
          />
          <DataWrapper
            class="w-full"
            label="Alasan Penolakan"
            :value="detailData.tumRejectReason"
          />
        </div>
        <div class="py-3">
          <hr />
        </div>

        <div class="flex gap-y-6 flex-row flex-wrap py-6">
          <Title class="w-1/2 pb-1" label="Detail Rekening Pengirim" />
          <Title class="w-1/2 pb-1" label="Detail Rekening Penerima" />
          <DataWrapper
            class="w-1/2"
            label="Nama Bank"
            :value="detailData.tumSenderBankName"
          />
          <DataWrapper
            class="w-1/2"
            label="Nama Bank"
            :value="detailData.tumRecepientBankName"
          />
          <DataWrapper
            class="w-1/2"
            label="Nama Rekening"
            :value="detailData.tumSenderBankAccountName"
          />
          <DataWrapper
            class="w-1/2"
            label="Nama Rekening"
            :value="detailData.tumRecepientBankAccountName"
          />
          <DataWrapper
            class="w-1/2"
            label="No. Rekening"
            :value="detailData.tumSenderBankAccountNumber"
          />
          <DataWrapper
            class="w-1/2"
            label="No. Rekening"
            :value="detailData.tumRecepientBankAccountNumber"
          />
        </div>
        <div class="py-3 pr-6">
          <hr />
        </div>

        <div class="flex gap-y-6 flex-row flex-wrap py-6">
          <DataWrapper class="w-1/2" label="Tanggal Transaksi">
            <div class="flex flex-col">
              <div class="overflow-ellipsis text-left">
                {{ formatDateWithoutTime(detailData.tumCreatedAt) }}
                <div class="truncate text-gray-lp-600 w-32">
                  {{ detailData.tumCreatedName }}
                </div>
              </div>
            </div>
          </DataWrapper>
          <DataWrapper class="w-1/2" label="Tanggal Verifikasi">
            <div class="flex flex-col">
              <div class="overflow-ellipsis text-left">
                {{ formatDateWithoutTime(detailData.tumVerificationAt) }}
                <div class="truncate text-gray-lp-600 w-32">
                  {{ detailData.tumVerificationName }}
                </div>
              </div>
            </div>
          </DataWrapper>
          <DataWrapper class="w-full" label="Tanggal Persetujuan">
            <div v-if="detailData.status !== 'verified'" class="flex flex-col">
              <div class="overflow-ellipsis text-left">
                {{ formatDateWithoutTime(detailData.tumApprovalAt) }}
                <div class="truncate text-gray-lp-600 w-32">
                  {{ detailData.tumApprovalName }}
                </div>
              </div>
            </div>
          </DataWrapper>
          <div class="w-full">
            <div class="flex flex-row justify-between items-center py-2">
              <div class="text-12px xxl:text-14px font-semibold">
                Bukti Transfer
              </div>
              <div
                v-if="!isFilePdf"
                @click="onDownload"
                class="text-12px flex flex-row items-center space-x-2 text-red-lp-100 cursor-pointer"
              >
                <p>Download</p>
                <img
                  src="@/app/ui/assets/svg/download-new.svg"
                  class="w-4"
                  alt="download"
                />
              </div>
            </div>
            <div
              class="w-full mt-2 flex justify-center border-2 border-dashed border-gray-lp-400 rounded-md"
            >
              <img
                v-if="!isFilePdf"
                :src="detailData.tumFileOfProof"
                class="h-64"
                alt=""
              />
              <DownloadAttachment
                v-else
                :name="fileName"
                :url="detailData.tumFileOfProof"
                :maxLength="45"
              />
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Footer -->
    <template #footer>
      <div class="flex flex-row justify-end space-x-4">
        <lp-button
          title="Reject"
          outline
          textColor="red-lp-500"
          @click="onReject"
        />
        <lp-button title="Approve" textColor="white" @click="onApprove" />
      </div>
    </template>
  </ModalV2>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Vue, Options } from "vue-class-component";
import {
  formatDateWithoutTime,
  formatPriceRP,
  fileExtensionFromUrl,
  fileNameFromUrl,
  downloadFile
} from "@/app/infrastructures/misc/Utils";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import UploadImage from "@/app/ui/components/upload-image/index.vue";
import { TopupApprovalController } from "@/app/ui/controllers/TopupApprovalController";
import { TopupApprovalData } from "@/domain/entities/TopupApproval";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { ROLE_ADMIN_FINANCE } from "@/app/infrastructures/misc/RolePermission";

@Options({
  components: {
    Title,
    UploadImage
  }
})
export default class Detail extends Vue {
  onChipStatus(status: string) {
    let chip = "";
    switch (status) {
      case "pending":
        chip =
          "bg-gray-lp-200 text-black-lp-300 rounded-full px-2 text-12px xxl:text-14px";
        break;
      case "verified":
        chip =
          "bg-yellow-lp-200 text-yellow-lp-100 rounded-full px-2 text-12px xxl:text-14px";
        break;
      case "verification rejected":
      case "rejected":
        chip =
          "bg-red-lp-600 text-red-lp-500 rounded-full px-2 text-12px xxl:text-14px";
        break;
      case "approved":
        chip =
          "bg-green-lp-300 text-green-lp-200 rounded-full px-2 text-12px xxl:text-14px";
        break;
      default:
        break;
    }
    return chip;
  }

  formatPriceRP(value: number) {
    return formatPriceRP(value);
  }
  formatDateWithoutTime(date: string) {
    return formatDateWithoutTime(date);
  }

  get fileName() {
    return fileNameFromUrl(this.detailData.tumFileOfProof);
  }

  get isFilePdf() {
    return fileExtensionFromUrl(this.detailData.tumFileOfProof).includes("pdf");
  }

  onClose() {
    TopupApprovalController.setShowDetail(false);
  }
  get detailData(): TopupApprovalData {
    return TopupApprovalController.detailData;
  }

  get isError() {
    return TopupApprovalController.isErrorDetail;
  }

  get errorCause() {
    return TopupApprovalController.errorCauseDetail;
  }

  get isLoading() {
    return TopupApprovalController.isLoadingDetail;
  }

  onApprove() {
    TopupApprovalController.setShowTopupApprovalForm(true);
    TopupApprovalController.setShowDetail(false);
  }
  onReject() {
    TopupApprovalController.setShowTopupRejectionForm(true);
    TopupApprovalController.setShowDetail(false);
  }

  get permissionCheck(): boolean {
    const role = AccountController.accountData.role_type;
    return (
      role === ROLE_ADMIN_FINANCE.ADMIN_FINANCE ||
      role === ROLE_ADMIN_FINANCE.ADMIN_FINANCE_APPROVAL
    );
  }

  onDownload() {
    const url = this.detailData.tumFileOfProof;
    downloadFile(url, fileNameFromUrl(url), fileExtensionFromUrl(url));
  }
}
</script>
<style scoped>
#pickup-manifest ::v-deep(.icon-chevron-up img) {
  filter: brightness(0);
  width: 18px;
}
#pickup-manifest ::v-deep(.icon-chevron-down img) {
  transform: rotate(180deg);
}
</style>
<style>
.pickup-manifest-group-options .p-overlaypanel-content {
  padding: 0 !important;
}
.pickup-manifest-group-options .p-overlaypanel-content div {
  padding-left: 30px !important;
  padding-right: 30px !important;
  padding-top: 2px !important;
  padding-bottom: 2px !important;
  width: 190px;
}
</style>
