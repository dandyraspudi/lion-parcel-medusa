<template>
  <DetailLayout
    fullPage
    :verticalSeparator="false"
    customClass="px-0"
    :onBack="goBack"
    :title="getTitle"
    :loading="isLoading"
    :error="isError"
    :errorType="errorCause"
    :onTryAgain="getDetail"
  >
    <template #data>
      <card class="px-5 pb-5 w-600px relative">
        <div class="grid grid-cols-6 gap-6 py-6">
          <DataWrapper
            label="No. STT"
            class="col-span-6"
            :value="shipmentDetail.sttNo"
          />
          <DataWrapper
            label="Email"
            class="col-span-3"
            value="claim@thelionparcel.com"
          />
          <DataWrapper
            label="No. Handphone"
            class="col-span-3"
            :value="numberPhone"
          />
          <DataWrapper
            label="Pihak yang mengajukan klaim"
            class="col-span-3 py-2"
            asterisk
          >
            <div class="py-2">
              <CustomDropdown
                v-model:isExpand="isOpenClaimer"
                :options="claimerData"
                @select="onSelectClaimer"
                placeholder="Pilih klaimer"
                :selectedItem="claimer"
                isDisabled
              />
            </div>
          </DataWrapper>
          <DataWrapper label="Tipe Klaim" class="col-span-3 py-2" asterisk>
            <div class="py-2">
              <CustomDropdown
                v-model:isExpand="isOpenTypeClaimer"
                :options="claimerTypeData"
                @select="onSelectClaimerType"
                placeholder="Pilih tipe klaim"
                :selectedItem="claimerType"
              />
            </div>
          </DataWrapper>
        </div>
        <div
          v-show="
            claimerType.value === 'LOST' || claimerType.value === 'DAMAGED'
          "
        >
          <DataWrapper
            v-for="(doc, index) in docs"
            :key="index"
            :label="doc.title"
            class="col-span-3 mb-5"
            :asterisk="index < 3"
            :optional="index === 3"
          >
            <UploadImageWide
              :title="doc.caption"
              caption="Format .png. jpg. jpeg 2MB"
              buttonCaption="Ubah Foto"
              isWarning
              :warningCaption="doc.warning"
              :maxSize="2"
              v-model:modelValue="documentModel[index]"
            />
          </DataWrapper>
        </div>
        <DataWrapper
          v-show="claimerType.value === 'DAMAGED'"
          label="Foto Barang"
          class="col-span-3 mb-5"
          asterisk
        >
          <div class=" grid grid-cols-4 gap-1">
            <div v-for="(photo, index) in packagePhotos" :key="index">
              <UploadImageTiny
                :title="photo"
                v-model:modelValue="picModel[index]"
                :maxSize="2"
              />
            </div>
          </div>
          <p class="text-12px text-gray-lp-600 mt-3">
            Upload foto barang dengan 6 sisi (Sisi kanan, kiri, atas, bawah,
            depan, belakang)
          </p>
        </DataWrapper>
        <div class="mb-10 relative">
          <CheckboxV2
            v-show="isShowAgreement"
            :value="isComplete"
            ref="defaultCheck"
            @update:value="onComplete"
            label="Data yang dikirim sudah sesuai? Pastikan data yang Anda kirim telah benar dan megikuti syarat & ketentuan klaim"
            labelWeight="normal"
            class="col-span-6"
          />
          <div v-show="isComplete" class="col-span-6 space-y-3 mt-5">
            <Captcha
              v-model:modelValue="captcha"
              @resetCaptcha="resetCaptcha"
            />
            <div class="w-full flex flex-row items-start gap-x-3">
              <div class="max-w-max py-5">
                <span class="text-14px font-semibold">Captcha</span>
              </div>
              <div class="w-full flex flex-col">
                <div class="w-2/5">
                  <lp-input
                    v-model="captchaInput"
                    @change="checkCaptcha"
                  ></lp-input>
                </div>
                <div
                  v-show="isErrorCaptcha"
                  class="
                    w-full
                    text-red-lp-100 text-12px
                    xxl:text-14px
                    flex flex-row
                    gap-x-2
                  "
                >
                  <img
                    src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
                    class="w-4.5 max-w-none"
                    alt="exclamation tiangle red"
                  />
                  <span>
                    Kode yang anda masukkan salah. Muat ulang atau masukkan kode
                    kembali
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="flex justify-end">
          <LpButton
            title="Ajukan Klaim"
            textColor="white"
            :disabled="isDisabledClaim"
            @click="onClaim"
          />
        </div>
      </card>
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import Loading from "@/app/ui/components/loading/index.vue";
import convertPhoneNumber from "@/app/infrastructures/misc/common-library/ConvertPhoneNumber";
import { ClaimController } from "@/app/ui/controllers/ClaimController";
import { CreateClaimRequest } from "@/data/payload/api/ClaimRequest";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { claimerData, claimerTypeData, docs, packagePhotos } from "./data";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";
import { SttDetailRequest } from '@/data/payload/api/BookingRequest';

@Options({
  components: {
    DetailLayout,
    Title,
    Loading
  }
})
export default class Claim extends Vue {
  get getTitle() {
    return "Ajukan Klaim";
  }

  created() {
    this.getDetail();
    if (this.type === "paket-kiriman-anda") {
      this.claimer = {
        name: "Pengirim",
        value: "sender"
      };
    } else {
      this.claimer = {
        name: "Penerima",
        value: "receiver"
      };
    }
  }

  documentModel = ["", "", "", ""];
  picModel = ["", "", "", "", "", ""];

  get id(): number {
    return Number(this.$route.params.id);
  }

  getDetail() {
    ShipmentBookingController.getBookingDetailByStt(
      new SttDetailRequest({
        id: this.id,
        isAuth: true,
        sttNo: String(this.$route.query?.sttNo || "")
      })
    );
  }

  get isLoading() {
    return ShipmentBookingController.isLoading;
  }

  get isError() {
    return ShipmentBookingController.isError;
  }

  get errorCause() {
    return ShipmentBookingController.isErrorCause;
  }

  get shipmentDetail() {
    return ShipmentBookingController.shipmentBookingDetail;
  }

  goBack() {
    this.$router.push(`/lacak-pengiriman/${this.track}`);
  }

  get type() {
    return this.$route.query.type;
  }

  get track() {
    return this.$route.query.track;
  }

  get numberPhone() {
    const result =
      this.type === "paket-kiriman-anda"
        ? this.shipmentDetail.sttSenderPhone
        : this.shipmentDetail.sttRecipientPhone;
    return convertPhoneNumber(result);
  }

  // make a claim
  isOpenClaimer = false;
  claimer: any = null;
  claimerData = claimerData;
  onSelectClaimer(value: any) {
    this.claimer = value;
  }

  isOpenTypeClaimer = false;
  claimerType: any = "";
  get claimerTypeData() {
    if (this.track === "pengiriman-aktif") {
      return [claimerTypeData[1], claimerTypeData[2]];
    }

    return claimerTypeData;
  }

  refs = this.$refs;
  onSelectClaimerType(claim: any) {
    this.claimerType = claim;
    if (claim.value === "DAMAGED") {
      this.docs = docs.filter((item: any) => item.title !== "Foto Barang");
    } else {
      this.docs = docs;
    }

    this.isComplete = false;
    const check: any = this.refs.defaultCheck;
    this.captchaInput = "";
    check.setDefault();
    this.documentModel = ["", "", "", ""];
    this.picModel = ["", "", "", "", "", ""];
  }

  isComplete = false;
  onComplete() {
    this.isComplete = !this.isComplete;
  }

  get isDisabledClaim() {
    let validateLost;
    if (this.claimerType.value === "LOST") {
      validateLost =
        !this.documentModel[0] ||
        !this.documentModel[1] ||
        !this.documentModel[2];
    }

    let validateDamage;
    if (this.claimerType.value === "DAMAGED") {
      validateDamage =
        !this.documentModel[0] ||
        !this.documentModel[1] ||
        !this.documentModel[2] ||
        !this.picModel[0] ||
        !this.picModel[1] ||
        !this.picModel[2] ||
        !this.picModel[3] ||
        !this.picModel[4] ||
        !this.picModel[5];
    }

    return (
      !this.claimer ||
      !this.claimer?.value ||
      !this.isComplete ||
      !this.captchaInput ||
      this.isErrorCaptcha ||
      validateLost ||
      validateDamage
    );
  }

  docs = docs;
  async onClaim() {
    MainAppController.showLoading();
    await ClaimController.createClaim(
      new CreateClaimRequest({
        packageId: this.shipmentDetail.sttNo,
        customerEmail: "claim@thelionparcel.com",
        claimType: this.claimerType.value,
        customerPhoneNumber: this.numberPhone,
        claimerType: this.claimer?.name,
        bankAccountImage: this.documentModel[0],
        ktpImage: this.documentModel[1],
        invoiceImage: this.documentModel[2],
        packageImage1:
          this.claimerType.value === "LOST"
            ? this.documentModel[3]
            : this.picModel[0],
        packageImage2:
          this.claimerType.value === "DAMAGED" ? this.picModel[1] : "",
        packageImage3:
          this.claimerType.value === "DAMAGED" ? this.picModel[2] : "",
        packageImage4:
          this.claimerType.value === "DAMAGED" ? this.picModel[3] : "",
        packageImage5:
          this.claimerType.value === "DAMAGED" ? this.picModel[4] : "",
        packageImage6:
          this.claimerType.value === "DAMAGED" ? this.picModel[5] : ""
      })
    )
      .then(() => {
        MainAppController.showMessageModal(
          new ModalMessageEntities({
            title: "Pengajuan Klaim Berhasil !",
            message:
              "Jika ingin melacak status klaim, bisa anda cek di menu klaim",
            textSuccess: "OK",
            image: "image-modal-success",
            onSubmit: () => this.closeModal()
          })
        );
      })
      .catch((err: any) => {
        MainAppController.showErrorMessage(
          parsingErrorResponse(err, "Pengajuan Klaim Gagal !")
        );
      })
      .finally(() => {
        MainAppController.closeLoading();
      });

    dataLayer("sender_ajukan_klaim_submit", {}, [
      "userId",
      "userType",
      "timestamp"
    ]);
  }

  closeModal() {
    this.goBack();
    MainAppController.closeMessageModal();
  }

  packagePhotos = packagePhotos;

  captcha = "";
  captchaInput = "";
  isErrorCaptcha = false;

  checkCaptcha(value: string) {
    if (value !== this.captcha) {
      this.isErrorCaptcha = true;
    } else {
      this.isErrorCaptcha = false;
    }
  }

  resetCaptcha(value: string) {
    this.captcha = value;
    this.captchaInput = value;
    this.isErrorCaptcha = false;
  }

  get isShowAgreement() {
    return this.claimerType.value;
  }
}
</script>
