<template>
  <Dialog
    :modelValue="isShowRequestTopupManualDetail"
    :persistent="true"
    :title="`ID: ${detailData?.tumId}`"
    class="topup-manual-detail"
    @update:modelValue="
      () => {
        showModalRequestTopupManualDetail(false);
      }
    "
  >
    <div
      v-if="isError && !isLoading"
      style="width: 700px;"
      class="relative pt-6 edit-body overflow-y-auto"
    >
      <error-message :errorType="errorCause" :onTryAgain="getDetail" />
    </div>
    <div
      v-else-if="isLoading"
      style="width: 700px;"
      class="relative pt-6 edit-body overflow-y-auto"
    >
      <div class="grid grid-cols-2 gap-x-24 gap-y-8 text-black-lp-300">
        <div class="flex flex-col gap-y-2">
          <skeleton width="50%" />
          <skeleton />
        </div>
        <div class="flex flex-col gap-y-2">
          <skeleton width="50%" />
          <skeleton />
        </div>
        <div class="flex flex-col gap-y-2">
          <skeleton width="50%" />
          <skeleton />
        </div>
        <div class="flex flex-col gap-y-2">
          <skeleton width="50%" />
          <skeleton />
        </div>
        <div class="flex flex-col gap-y-2 col-span-2">
          <skeleton width="20%" />
          <skeleton />
          <skeleton width="50%" />
        </div>
        <hr class="col-span-2" />
        <div class="flex flex-col gap-y-2">
          <skeleton width="50%" />
          <skeleton />
        </div>
        <div class="flex flex-col gap-y-2">
          <skeleton width="50%" />
          <skeleton />
        </div>
        <div class="flex flex-col gap-y-2">
          <skeleton width="50%" />
          <skeleton />
        </div>
        <div class="flex flex-col gap-y-2">
          <skeleton width="50%" />
          <skeleton />
        </div>
        <div class="flex flex-col gap-y-2">
          <skeleton width="50%" />
          <skeleton />
        </div>
        <div class="flex flex-col gap-y-2">
          <skeleton width="50%" />
          <skeleton />
        </div>
      </div>
    </div>
    <div
      v-else
      style="width: 700px;"
      class="relative pt-6 edit-body overflow-y-auto"
    >
      <div class="grid grid-cols-2 gap-x-24 gap-y-8 text-black-lp-300">
        <data-wrapper label="ID">
          <div class="mt-2">{{ detailData?.tumId }}</div>
        </data-wrapper>
        <data-wrapper label="Genesis Transaksi ID">
          <div class="mt-2 w-full break-all">
            {{ detailData.tumlGenesisTransactionId }}
          </div>
        </data-wrapper>
        <data-wrapper label="Jumlah Permintaan">
          <div class="mt-2">{{ formatPrice(detailData.tumAmount) }}</div>
        </data-wrapper>
        <data-wrapper label="Status">
          <div class="mt-2">
            <span
              class="px-2 rounded-full font-medium capitalize"
              :class="
                `${
                  detailData.tumStatus.toLowerCase() === 'pending'
                    ? 'bg-gray-lp-200 text-black-lp-300'
                    : detailData.tumStatus.toLowerCase() === 'verified'
                    ? 'bg-yellow-lp-200 text-yellow-lp-100'
                    : detailData.tumStatus.toLowerCase() === 'approved'
                    ? 'bg-green-lp-300 text-green-lp-200'
                    : 'bg-red-lp-600 text-red-lp-500'
                }`
              "
              >{{ detailData.tumStatus.replace("_", " ") }}</span
            >
          </div>
        </data-wrapper>
        <data-wrapper label="Alasan Penolakan" class="col-span-2">
          <div class="mt-2">{{ detailData.tumRejectReason || "-" }}</div>
        </data-wrapper>
        <hr class="col-span-2" />
        <p class="text-16px font-semibold">Detail Rekening Pengirim</p>
        <p class="text-16px font-semibold">Detail Rekening Penerima</p>
        <data-wrapper label="Nama Bank">
          <div class="mt-2">{{ detailData.tumSenderBankName }}</div>
        </data-wrapper>
        <data-wrapper label="Nama Bank">
          <div class="mt-2">{{ detailData.tumRecepientBankName }}</div>
        </data-wrapper>
        <data-wrapper label="Nama Rekening">
          <div class="mt-2">{{ detailData.tumSenderBankAccountName }}</div>
        </data-wrapper>
        <data-wrapper label="Nama Rekening">
          <div class="mt-2">{{ detailData.tumRecepientBankAccountName }}</div>
        </data-wrapper>
        <data-wrapper label="No. Rekening">
          <div class="mt-2">{{ detailData.tumSenderBankAccountNumber }}</div>
        </data-wrapper>
        <data-wrapper label="No. Rekening">
          <div class="mt-2">{{ detailData.tumRecepientBankAccountNumber }}</div>
        </data-wrapper>
        <hr class="col-span-2" />
        <data-wrapper label="Tanggal Transaksi">
          <div class="mt-2 flex flex-col">
            {{ formatDate(detailData.tumCreatedAt)
            }}<span class="text-gray-lp-500">{{
              detailData.tumCreatedName
            }}</span>
          </div>
        </data-wrapper>
        <data-wrapper label="Tanggal Diverifikasi">
          <div class="mt-2 flex flex-col">
            {{
              detailData.tumVerificationAt
                ? formatDate(detailData.tumVerificationAt)
                : "-"
            }}<span class="text-gray-lp-500">{{
              detailData.tumVerificationAt ? detailData.tumVerificationName : ""
            }}</span>
          </div>
        </data-wrapper>
      </div>
      <div class="grid grid-cols-2 gap-x-24 gap-y-8 my-8 text-black-lp-300">
        <data-wrapper label="Tanggal Disetujui">
          <div class="mt-2 flex flex-col">
            {{
              detailData.tumApprovalAt
                ? formatDate(detailData.tumApprovalAt)
                : "-"
            }}<span class="text-gray-lp-500">{{
              detailData.tumApprovalAt ? detailData.tumApprovalName : ""
            }}</span>
          </div>
        </data-wrapper>
      </div>
      <div class="flex flex-col">
        <div
          class="flex flex-row justify-between text-black-lp-300 text-12px xxl:text-14px"
        >
          <p class="font-semibold">Bukti transfer</p>
          <div
            class="flex flex-row gap-2 items-center cursor-pointer"
            @click="() => downloadFile(detailData.tumFileOfProof)"
            v-if="!isFilePdf"
          >
            Download
            <img
              :src="require('@/app/ui/assets/svg/download.svg')"
              alt="download"
              class="w-6 max-w-none"
            />
          </div>
        </div>
        <div
          v-if="!isFilePdf"
          class="mt-2 flex flex-row justify-center border border-gray-lp-400 border-dashed rounded-md"
        >
          <img
            :src="detailData.tumFileOfProof"
            class="w-377px max-w-none"
            alt="attachment"
          />
        </div>
        <div v-else class="mt-2">
          <DownloadAttachment
            :name="fileName"
            :url="detailData.tumFileOfProof"
            :maxLength="45"
          />
        </div>
      </div>
    </div>
  </Dialog>
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import formatPrice from "@/app/infrastructures/misc/common-library/FormatPrice";
import getFormattedDate from "@/app/infrastructures/misc/common-library/GetFormattedDate";
import downloadFile from "@/app/infrastructures/misc/common-library/DownloadFile";
import fileNameFromUrl from "@/app/infrastructures/misc/common-library/FileNameFromUrl";
import fileExtensionFromUrl from "@/app/infrastructures/misc/common-library/FileExtensionFromUrl";

@Options({
  components: {}
})
export default class ModalDetailTopupManual extends Vue {
  created() {
    this.getDetail();
  }

  getDetail() {
    BalanceController.getDetailTopupManual();
  }

  get isShowRequestTopupManualDetail() {
    return BalanceController.isShowRequestTopupManualDetail;
  }
  showModalRequestTopupManualDetail(val: boolean) {
    BalanceController.setShowRequestTopupManualDetail(val);
    BalanceController.setShowTopupTransactionHistory(!val);
  }
  get detailData() {
    return BalanceController.requestTopupManualDetail;
  }
  get isLoading() {
    return BalanceController.isLoadingDetail;
  }
  get isError() {
    return BalanceController.isErrorDetail;
  }
  get errorCause() {
    return BalanceController.errorCauseDetail;
  }
  formatPrice(val: number) {
    return formatPrice(val);
  }
  formatDate(date: any) {
    date = getFormattedDate(new Date(date))?.split(" ");
    date?.splice(3, 1);
    return date?.join(" ");
  }
  get fileName() {
    return `${fileNameFromUrl(
      this.detailData.tumFileOfProof
    )}${fileExtensionFromUrl(this.detailData.tumFileOfProof)}`;
  }
  get isFilePdf() {
    return fileExtensionFromUrl(this.detailData.tumFileOfProof)?.includes(
      "pdf"
    );
  }
  downloadFile(url: string) {
    downloadFile(url, fileNameFromUrl(url), fileExtensionFromUrl(url));
  }
}
</script>
<style scoped>
.topup-manual-detail > ::v-deep(div) {
  height: auto !important;
}
.topup-manual-detail > ::v-deep(div > div:last-child) {
  height: auto !important;
}
input:disabled {
  background-color: white;
  color: #9e9e9e;
}
.edit-body {
  max-height: 80vh;
}
</style>
