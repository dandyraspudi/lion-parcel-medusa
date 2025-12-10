<template>
  <div style="width: 40rem; max-height: 60vh;">
    <top-up-verification-detail-lazy-load v-if="loading" />
    <template v-else>
      <error-message v-if="error" :error-type="errorCause" />
      <template v-else>
        <div class="grid grid-cols-2 gap-6">
          <data-wrapper label="ID" :value="detail.id" />
          <data-wrapper
            label="ID Transaksi Genesis"
            :value="detail.genesisTransactionId"
          />
          <data-wrapper label="Nama Partner" :value="detail.actorName" />
          <data-wrapper label="Status">
            <chips
              v-if="detail.status"
              class="my-1 capitalize"
              rounded
              v-bind="chipsStatusStyle"
              :label="detail.status.replace('_', ' ')"
            />
          </data-wrapper>
          <data-wrapper
            label="Jumlah Permintaan"
            :value="formatPrice(detail.amount)"
          />
          <data-wrapper
            label="Jumlah Terverifikasi"
            :value="detail.amountVerified"
          />
          <data-wrapper
            label="Alasan Penolakan"
            :value="detail.reasonRejected"
          />
        </div>
        <div class="py-6">
          <hr />
        </div>
        <div class="grid grid-cols-2 gap-6">
          <Title class="text-16px" label="Detail Rekening Pengirim" />
          <Title class="text-16px" label="Detail Rekening Penerima" />
          <data-wrapper
            label="Nama Bank Pengirim"
            :value="detail.senderBankName"
          />
          <data-wrapper
            label="Nama Bank Penerima"
            :value="detail.recipientBankName"
          />
          <data-wrapper
            label="Nama Rekening Pengirim"
            :value="detail.senderBankAccountName"
          />
          <data-wrapper
            label="Nama Rekening Penerima"
            :value="detail.recipientBankAccountName"
          />
          <data-wrapper
            label="No. Rekening Pengirim"
            :value="detail.senderBankAccountNumber"
          />
          <data-wrapper
            label="No. Rekening Penerima"
            :value="detail.recipientBankAccountNumber"
          />
        </div>
        <div class="py-6">
          <hr />
        </div>
        <div class="grid grid-cols-2 gap-6">
          <data-wrapper
            label="Tanggal Transaksi"
            :value="formatDate(detail.createdAt)"
            :caption="detail.createdBy"
          />
          <data-wrapper
            label="Tanggal Diverifikasi"
            :value="formatDate(detail.verifiedAt)"
            :caption="detail.verifiedBy"
          />
        </div>
        <data-wrapper class="py-6" label="Bukti Transfer">
          <template #label>
            <div class="flex items-center justify-between">
              <div class="font-semibold">
                Bukti Transfer
              </div>
              <div
                @click="() => downloadFile(detail.fileOfProof)"
                v-if="detail.fileOfProof"
                class="flex text-12px items-center gap-x-2 cursor-pointer text-red-lp-400"
              >
                Download
                <img
                  :src="require('@/app/ui/assets/svg/download-new.svg')"
                  alt="download"
                  class="w-4 max-w-none"
                />
              </div>
            </div>
          </template>
          <div
            v-if="detail.fileOfProof"
            class="border border-dashed rounded my-2"
          >
            <img
              class="mx-auto"
              style="height: 13rem; width: auto"
              :src="detail.fileOfProof"
              alt=""
            />
          </div>
        </data-wrapper>
      </template>
    </template>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import TopUpVerificationDetailLazyLoad from "@/app/ui/views/finance/topup-verification/topup-verification-detail/topup-verification-detail-lazy-load.vue";
import { TopUpVerificationController } from "@/app/ui/controllers/TopUpVerificationController";
import {
  formatPrice,
  formatDateWithoutTime,
  fileNameFromUrl,
  fileExtensionFromUrl,
  downloadFile
} from "@/app/infrastructures/misc/Utils";

@Options({
  components: {
    TopUpVerificationDetailLazyLoad,
    Title
  },
  props: {
    id: {
      default: ""
    }
  }
})
export default class TopUpVerificationDetailPage extends Vue {
  props: any = this.$props;
  mounted() {
    TopUpVerificationController.fetchTopUpVerificationDetail({
      id: this.props.id
    });
  }
  get loading() {
    return TopUpVerificationController.isLoading;
  }
  get error() {
    return TopUpVerificationController.isError;
  }
  get errorCause() {
    return TopUpVerificationController.errorCause;
  }
  get detail() {
    return TopUpVerificationController.topUpVerificationDetail;
  }
  get chipsStatusStyle() {
    const sameValue =  {
      textColor: "red-lp-500",
      color: "red-lp-600"
    };

    switch (this.detail.status) {
      case "approved":
        return {
          textColor: "green-lp-200",
          color: "green-lp-300"
        };
      case "rejected":
        return sameValue;
      case "verified":
        return {
          textColor: "yellow-lp-100",
          color: "yellow-lp-200"
        };
      case "verification_rejected":
        return sameValue;
      default:
        return {
          textColor: "black-lp-400",
          color: "gray-lp-200"
        };
    }
  }
  formatPrice(val: any) {
    return formatPrice(val);
  }
  formatDate(val: any) {
    if (val) {
      return formatDateWithoutTime(val);
    }
    return "";
  }

  downloadFile(url: string) {
    downloadFile(url, fileNameFromUrl(url), fileExtensionFromUrl(url));
  }
}
</script>
