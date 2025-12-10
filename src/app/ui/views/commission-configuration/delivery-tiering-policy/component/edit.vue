<template>
  <detail-layout
    :onBack="goBack"
    :loading="isLoading"
    :error="isError"
    :errorType="errorCause"
    :onTryAgain="fetchDetailData"
    title="Ubah DTPOL"
    :fullPage="true"
    :vertical-separator="false"
  >
    <template #top-right>
      <div class="inline-flex">
        <lp-button
          text-color="white"
          customClass="w-full py-2.5"
          title="Simpan"
          @click="onSaveForm"
          :disabled="!isFormValid"
        />
      </div>
    </template>
    <template #data>
      <div class="flex flex-col w-2/3 gap-8 text-black-lp-300">
        <div class="flex flex-col gap-6 pl-5 pr-32">
          <data-wrapper label="Produk">
            <lp-input v-model="detailData.product" :disabled="true" />
          </data-wrapper>
          <data-wrapper label="Deskripsi" :optional="true">
            <lp-input
              v-model="detailData.description"
              type="textarea"
              textAreaRows="6"
              :showMaxLength="true"
              maxLength="500"
              placeholder="Lorem ipsum"
            />
          </data-wrapper>
        </div>
        <hr />
        <p class="ml-5 text-20px font-semibold">Parameter Perhitungan Komisi</p>
        <div class="ml-5 grid grid-cols-7 gap-x-16 gap-y-6 pr-32">
          <div class="text-12px xxl:text-14px w-full font-semibold text-center">
            Tier
          </div>
          <div class="text-12px xxl:text-14px w-full col-span-2 font-semibold">
            Publish Rate
          </div>
          <div class="text-12px xxl:text-14px w-full col-span-2 font-semibold">
            Shipping Surcharge
          </div>
          <div class="text-12px xxl:text-14px w-full col-span-2 font-semibold">
            Nilai Barang COD
          </div>
          <hr class="col-span-7 border-gray-lp-400" />
          <template
            v-for="(fields, index) in detailData.commissions"
            :key="fields"
          >
            <div
              class="flex justify-center content-center items-center text-12px xxl:text-14px w-full h-full"
            >
              <div class="h-4">{{ detailData.commissions[index].tier }}</div>
            </div>
            <div class="w-full col-span-2">
              <lp-input
                :format="formatDecimal"
                v-model="detailData.commissions[index].publishRateCommission"
                suffix="%"
                :error="commissionCalculationError[index].publishRateCommission"
                :errorIcon="false"
                errorCaption="Maks. 100"
              />
            </div>
            <div class="w-full col-span-2">
              <lp-input
                :format="formatDecimal"
                v-model="
                  detailData.commissions[index].shippingSurchargeCommission
                "
                suffix="%"
                :error="
                  commissionCalculationError[index].shippingSurchargeCommission
                "
                :errorIcon="false"
                errorCaption="Maks. 100"
              />
            </div>
            <div class="w-full col-span-2">
              <lp-input
                :format="formatDecimal"
                v-model="detailData.commissions[index].codCommission"
                suffix="%"
                :error="commissionCalculationError[index].codCommission"
                :errorIcon="false"
                errorCaption="Maks. 100"
              />
            </div>
            <hr class="col-span-7 border-gray-lp-400" />
          </template>
        </div>
      </div>
    </template>
  </detail-layout>

  <!-- Save data -->
  <Modal
    v-if="saveConfirmation"
    :onSubmit="saveEdit"
    :onClose="closeSaveConfirmation"
    title="Konfirmasi Perubahan"
    :message="
      `Anda yakin ingin menyimpan perubahan detail DTPOL pada produk “${detailData.product}” ?`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Modal Success -->
  <Modal
    v-if="successSave"
    :onSubmit="closeSuccessSave"
    title="Perubahan Berhasil !"
    :message="
      `Detail DTPOL pada produk “${detailData.product}” berhasil diubah.`
    "
    image="image-modal-success"
    textSuccess="OK"
    class="px-8"
  />

  <!-- Close when changed -->
  <Modal
    v-show="leavePageConfirmation"
    :on-submit="onLeavePage"
    :on-close="onCloseLeavePage"
    title="Yakin Keluar Halaman ?"
    message="Anda belum selesai mengisi form. Permintaan tidak akan diproses jika Anda keluar dari halaman ini."
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
    class="px-8"
  />
</template>
<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { DeliveryTieringPolicyController } from "@/app/ui/controllers/DeliveryTieringPolicyController";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import {
  formatDecimal,
  commaDecimalToDecimal
} from "@/app/infrastructures/misc/Utils";
import {
  DeliveryTieringPolicyCommissions,
  EditDeliveryTieringPolicy
} from "@/data/payload/api/DeliveryTieringPolicyApiRequest";

@Options({
  components: {
    DetailLayout
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (this.answerLeavingPage) {
      next();
    } else {
      this.leavePageConfirmation = true;
      this.nextPath = to.path;
      next(false);
    }
  }
})
export default class EditDeliveryTieringPolicyPage extends Vue {
  mounted() {
    this.fetchDetailData();
  }

  fetchDetailData() {
    DeliveryTieringPolicyController.getDetail(this.dtpolId);
  }

  get detailData() {
    return DeliveryTieringPolicyController.editDetailData;
  }

  get dtpolId() {
    return parseInt(`${this.$route.params.id}`);
  }

  get isFormValid() {
    return (
      this.detailData.description &&
      !this.detailData.commissions.find(item => {
        return (
          !`${item.publishRateCommission}` ||
          !`${item.shippingSurchargeCommission}` ||
          !`${item.codCommission}`
        );
      }) &&
      !this.commissionCalculationError.find(item => {
        return (
          item.publishRateCommission ||
          item.shippingSurchargeCommission ||
          item.codCommission
        );
      })
    );
  }

  get payload() {
    return {
      ...this.detailData,
      commissions: this.detailData.commissions.map(item => ({
        ...item,
        publishRateCommission: commaDecimalToDecimal(
          `${item.publishRateCommission}`
        ),
        shippingSurchargeCommission: commaDecimalToDecimal(
          `${item.shippingSurchargeCommission}`
        ),
        codCommission: commaDecimalToDecimal(`${item.codCommission}`)
      }))
    };
  }

  get commissionCalculationError() {
    return this.payload.commissions.map(item => ({
      publishRateCommission: item.publishRateCommission > 100,
      shippingSurchargeCommission: item.shippingSurchargeCommission > 100,
      codCommission: item.codCommission > 100
    }));
  }

  formatDecimal(val: string) {
    return formatDecimal(val);
  }

  get isLoading() {
    return DeliveryTieringPolicyController.isLoading;
  }

  get isError() {
    return DeliveryTieringPolicyController.isError;
  }

  get errorCause() {
    return DeliveryTieringPolicyController.errorCause;
  }

  leavePageConfirmation = false;
  saveConfirmation = false;
  get successSave() {
    return DeliveryTieringPolicyController.isSuccessEdit;
  }
  nextPath = "";
  answerLeavingPage = false;
  onLeavePage() {
    this.leavePageConfirmation = false;
    this.answerLeavingPage = true;
    this.$router.push(this.nextPath);
  }
  closeSaveConfirmation() {
    this.saveConfirmation = false;
  }
  closeSuccessSave() {
    DeliveryTieringPolicyController.setSuccessEdit(false);
    this.answerLeavingPage = true;
    this.goBack();
  }

  onCloseLeavePage() {
    this.leavePageConfirmation = false;
  }

  onSaveForm() {
    if (!this.isFormValid) {
      return;
    }
    this.saveConfirmation = true;
  }

  saveEdit() {
    this.saveConfirmation = false;
    DeliveryTieringPolicyController.editDtpol(
      new EditDeliveryTieringPolicy(
        this.payload.id,
        this.payload.description,
        this.payload.commissions.map(
          item =>
            new DeliveryTieringPolicyCommissions(
              item.tier,
              item.publishRateCommission,
              item.shippingSurchargeCommission,
              item.codCommission
            )
        )
      )
    );
  }

  goBack() {
    this.$router.push(
      `/tarif/commission-configuration/delivery-tiering-policy/${this.dtpolId}`
    );
  }
}
</script>
