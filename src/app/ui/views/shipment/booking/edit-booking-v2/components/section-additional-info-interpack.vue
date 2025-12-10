<template>
  <div>
    <Title
      fontSize="20"
      :label="$t('bookingShipment.column.additionalInformation')"
      fontColor="text-gray-lp-300"
      hint="(Khusus INTERPACK)"
    />

    <div class="grid grid-cols-2 gap-x-4 mt-6">
      <DataWrapper
        label="Detail Komoditas"
        :tooltipTitle="$t('bookingShipment.tooltip.detailCommodity')"
        :tooltipDescription="$t('bookingShipment.tooltip.detailCommodityMsg')"
        :fontSize="14"
        :optional="!internationalDocumentDetail.commodity"
      >
        <lp-input
          id="text_area_detail_komoditas_interpack_edit_booking"
          type="textarea"
          v-model="modelValue.sttCommodityDetail"
          :placeholder="$t('bookingShipment.placeholder.commodityDetails')"
          :format="replaceNewLine"
          :maxLength="1000"
          :showMaxLength="true"
          textAreaRows="8"
          @change="validateCommodity"
          :error="internationalDocumentDetail.commodity && error.commodity"
          :errorCaption="$t('bookingShipment.error.detailCommodity')"
          @focus="setFieldIndex(indexErrorCommodity)"
          :disabled="disabledFields[0]"
          :disableBackground="disabledFields[0]"
        />
      </DataWrapper>

      <div class="flex flex-col gap-y-4">
        <DataWrapper
          label="Email"
          :fontSize="14"
          tooltipTitle=" "
          tooltipDescription=" "
          :optional="!internationalDocumentDetail.email"
        >
          <LpInput
            id="input_email_interpack_edit_booking"
            type="email"
            placeholder="Contoh: nama@email.com"
            v-model="modelValue.sttRecipientEmail"
            :error="!!errorEmail"
            :errorCaption="errorEmail"
            @change="inputEmail"
            :disabled="disabledFields[1]"
          />
        </DataWrapper>

        <DataWrapper
          :label="$t('bookingShipment.column.sttIdentityNumber')"
          :fontSize="14"
          :optional="!internationalDocumentDetail.idcIsIdentityNumber"
        >
          <LpInput
            id="input_nomor_id_penerima_interpack_edit_booking"
            :placeholder="$t('bookingShipment.placeholder.sttIdentityNumber')"
            v-model="modelValue.sttIdentityNumber"
            :error="!!errorSttIdentityNumber"
            :errorCaption="errorSttIdentityNumber"
            @change="inputSttIdentityNumber"
            :disabled="disabledFields[2]"
            :maxLength="100"
            alphanumeric
          />
        </DataWrapper>

        <DataWrapper
          :label="$t('bookingShipment.column.sttInterTaxNumber')"
          :fontSize="14"
          :optional="!internationalDocumentDetail.idcIsTaxIdentificationNumber"
        >
          <LpInput
            id="input_nomor_tax_id_penerima_interpack_edit_booking"
            :placeholder="$t('bookingShipment.placeholder.sttInterTaxNumber')"
            v-model="modelValue.sttInterTaxNumber"
            :error="!!errorSttInterTaxNumber"
            :errorCaption="errorSttInterTaxNumber"
            @change="inputSttInterTaxNumber"
            :disabled="disabledFields[3]"
            :maxLength="100"
            alphanumeric
          />
        </DataWrapper>
      </div>
    </div>
    <div class="w-full mt-2">
      <DataWrapper label="Foto Pendukung" :fontSize="14">
        <div class="grid grid-cols-3 gap-x-2 mt-2">
          <card class="p-4">
            <DataWrapper
              :fontSize="14"
              :optional="!internationalDocumentDetail.afterPacking"
              :class="
                disabledFields[4] && disabledFields[5]
                  ? 'opacity-50 cursor-not-allowed'
                  : ''
              "
            >
              <template #label>
                <div class="text-left font-semibold">
                  Foto sebelum & sesudah paket packing

                  <span
                    v-if="!internationalDocumentDetail.afterPacking"
                    class="text-gray-lp-500 font-normal"
                  >
                    ({{ $t("optional") }})
                  </span>
                </div>
              </template>

              <div class="flex flex-row items-center">
                <div class="flex flex-row items-center gap-x-4 pb-2">
                  <div v-for="(photo, index) in proofPhotos" :key="index">
                    <UploadImageTiny
                      v-if="index < 2"
                      :id="
                        !index
                          ? 'input_file_foto_sebelum_interpack_edit_booking'
                          : 'input_file_foto_sesudah_interpack_edit_booking'
                      "
                      widthImage="w-full"
                      accept="image/jpg, image/jpeg"
                      :title="photo"
                      v-model:modelValue="attachmentImage[index]"
                      :defaultImage="storageImages[index]"
                      :maxSize="5"
                      :multipleIndex="index"
                      :disabled="disabledFields[!index ? 4 : 5]"
                      @upload="upload($event, !index ? 4 : 5)"
                      @remove="remove(!index ? 0 : 1, !index ? 4 : 5)"
                      :class="
                        disabledFields[!index ? 4 : 5]
                          ? 'opacity-50 cursor-not-allowed'
                          : ''
                      "
                    />
                  </div>
                </div>
              </div>
            </DataWrapper>
          </card>
          <card class="p-4">
            <DataWrapper
              label="Foto KTP"
              :fontSize="14"
              :optional="!internationalDocumentDetail.ktp"
              :class="disabledFields[6] ? 'opacity-50 cursor-not-allowed' : ''"
            >
              <div class="w-full">
                <UploadImageTiny
                  id="input_file_foto_id_penerima_interpack_edit_booking"
                  accept="image/jpg, image/jpeg"
                  :title="proofPhotos[2]"
                  v-model:modelValue="attachmentImage[2]"
                  :defaultImage="storageImages[2]"
                  :maxSize="5"
                  :multipleIndex="2"
                  :disabled="disabledFields[6]"
                  @upload="upload($event, 6)"
                  @remove="remove(2, 6)"
                />
              </div>
            </DataWrapper>
          </card>
          <card class="p-4">
            <DataWrapper
              label="Foto NPWP"
              :fontSize="14"
              :optional="!internationalDocumentDetail.npwp"
              :class="disabledFields[7] ? 'opacity-50 cursor-not-allowed' : ''"
            >
              <div class="w-full">
                <UploadImageTiny
                  id="input_file_foto_tax_id_penerima_interpack_edit_booking"
                  accept="image/jpg, image/jpeg"
                  :title="proofPhotos[3]"
                  v-model:modelValue="attachmentImage[3]"
                  :defaultImage="storageImages[3]"
                  :maxSize="5"
                  :multipleIndex="3"
                  :disabled="disabledFields[7]"
                  @upload="upload($event, 7)"
                  @remove="remove(3, 7)"
                />
              </div>
            </DataWrapper>
          </card>
        </div>
        <!-- <div
          v-if="isErrorFile"
          class="text-red-lp-100 text-14px xxl:text-16px flex mt-2 pl-1 gap-x-2"
        >
          <img
            v-if="isErrorFile"
            src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
            class="w-4.5 max-w-none"
            alt="exclamation triangle red"
          />
          Foto pendukung wajib diupload.
        </div> -->
      </DataWrapper>
    </div>
    <!-- section additional info interpack -->
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import {
  parsingErrorResponse,
  removeNewLineWhitespace,
} from "@/app/infrastructures/misc/Utils";
import { BookingController } from "@/app/ui/controllers/BookingController";
import {
  DeleteHydraFileRequest,
  UploadHydraFileRequest,
} from "@/data/payload/api/BookingRequest";
import { UploadMultiple } from "@/domain/entities/MainApp";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { InternationalDocumentController } from "@/app/ui/controllers/InternationalDocumentController";
import { RequestInternationalDocumentDetail } from "@/domain/entities/InternationalDocument";

class Props {
  modelValue = prop<any>({
    required: true,
  });
  error = prop<any>({
    required: true,
  });
  errorCommodity = prop<boolean>({
    default: false,
    type: Boolean,
  });
  errorPhoto = prop<boolean>({
    default: false,
    type: Boolean,
  });
  commodity = prop<string>({
    default: "",
    type: String,
  });
  photos = prop<string[]>({
    default: [],
    type: Array,
  });
  currentIndexError = prop<number>({
    default: 0,
    type: Number,
  });
  indexErrorCommodity = prop<number>({
    default: 0,
    type: Number,
  });
  indexErrorPhoto = prop<number>({
    default: 0,
    type: Number,
  });
  limitError = prop<number>({
    default: 0,
    type: Number,
  });
}
@Options({
  emits: [
    "update:modelValue",
    "update:error",
    "updateCommodity",
    "updateFiles",
    "setFieldIndex",
  ],
  components: {
    // call your component here
  },
})
export default class SectionAdditionalInfoInterpack extends Vue.with(Props) {
  async mounted() {
    // this.$emit("update:error", {
    //   ...this.error,
    //   files: this.isErrorFile,
    // });
    await this.getInternationalDocumentDetail();

  }

  async getInternationalDocumentDetail() {
    try {
      await InternationalDocumentController.getInternationalDocumentDetail({
        origin: this.modelValue?.sttOriginCity, // id kota asal dari detail
        dest: this.modelValue?.sttDestinationCity // id kota tujuan dari detail
      });
    } finally {
      this.validateEmail(this.modelValue.sttRecipientEmail);
      this.validationSttIdentityNumber(this.modelValue.sttIdentityNumber);
      this.validationSttInterTaxNumber(this.modelValue.sttInterTaxNumber);
      this.updateFiles();
    }
  }

  get internationalDocumentDetail(): RequestInternationalDocumentDetail {
    return InternationalDocumentController.internationalDocumentDetail;
  }

  isDirtySttIdentityNumber = false;
  inputSttIdentityNumber(value: string) {
    this.isDirtySttIdentityNumber = true;
    this.validationSttIdentityNumber(value);
  }
  validationSttIdentityNumber(value: string) {
    this.error.sttIdentityNumber =
      (this.internationalDocumentDetail.idcIsIdentityNumber && !value) ||
      value?.length > 100;

    this.$emit("update:error", {
      ...this.error,
      sttIdentityNumber: this.error.sttIdentityNumber
    });
  }
  isDirtySttInterTaxNumber = false;
  inputSttInterTaxNumber(value: string) {
    this.isDirtySttInterTaxNumber = true;
    this.validationSttInterTaxNumber(value);
  }
  validationSttInterTaxNumber(value: string) {
    this.error.sttInterTaxNumber =
      (this.internationalDocumentDetail.idcIsTaxIdentificationNumber &&
        !value) ||
      value?.length > 100;

    this.$emit("update:error", {
      ...this.error,
      sttInterTaxNumber: this.error.sttInterTaxNumber
    });
  }

  get errorSttIdentityNumber() {
    const required =
      this.internationalDocumentDetail.idcIsIdentityNumber &&
      !this.modelValue.sttIdentityNumber &&
      this.isDirtySttIdentityNumber;

    if (required) {
      return this.$t("bookingShipment.error.sttIdentityNumberRequired");
    }

    if (this.modelValue.sttIdentityNumber?.length > 100) {
      return this.$t("bookingShipment.error.sttIdentityNumberMaxLength");
    }

    return "";
  }
  get errorSttInterTaxNumber() {
    const required =
      this.internationalDocumentDetail.idcIsTaxIdentificationNumber &&
      !this.modelValue.sttInterTaxNumber &&
      this.isDirtySttInterTaxNumber;

    if (required) {
      return this.$t("bookingShipment.error.sttInterTaxNumberRequired");
    }

    if (this.modelValue.sttInterTaxNumber?.length > 100) {
      return this.$t("bookingShipment.error.sttInterTaxNumberMaxLength");
    }

    return "";
  }

  replaceNewLine(value: string) {
    return removeNewLineWhitespace(value, " ");
  }
  setFieldIndex(index: number) {
    this.$emit("setFieldIndex", index);
  }

  get errorEmail() {
    const required =
      this.internationalDocumentDetail.email &&
      !this.modelValue.sttRecipientEmail &&
      this.isDirtyEmail;
    if (required) {
      return this.$t("bookingShipment.error.additionalInfoEmailRequired");
    }

    if (this.modelValue.sttRecipientEmail && this.error.email) {
      return this.$t("bookingShipment.error.additionalInfoEmailFormat");
    }

    return "";
  }
  isDirtyEmail = false;
  inputEmail(value: string) {
    this.isDirtyEmail = true;
    this.validateEmail(value);
  }
  validateEmail(value: string) {
    this.error.email =
      (this.internationalDocumentDetail.email || value) &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    this.$emit("update:error", {
      ...this.error,
      email: this.error.email
    });
  }

  validateCommodity(value: string) {
    this.error.commodity = !value;
    this.$emit("update:error", {
      ...this.error,
      commodity: this.error.commodity,
    });
  }

  attachmentImage: any = [];
  seedImages = new Array(4).fill("");
  storageImages: any = this.seedImages.map(
    (item: string, index: number) => this.photos[index]
  );

  disabledFields = [
    !!this.modelValue.sttCommodityDetail ||
      (this.internationalDocumentDetail.commodity &&
        !!this.modelValue.sttCommodityDetail),
    !!this.modelValue.sttRecipientEmail ||
      (this.internationalDocumentDetail.email &&
        !!this.modelValue.sttRecipientEmail),
    !!this.modelValue.sttIdentityNumber ||
      (this.internationalDocumentDetail.idcIsIdentityNumber &&
        !!this.modelValue.sttIdentityNumber),
    !!this.modelValue.sttInterTaxNumber ||
      (this.internationalDocumentDetail.idcIsTaxIdentificationNumber &&
        !!this.modelValue.sttInterTaxNumber),
    !!this.storageImages?.[0] ||
      (this.internationalDocumentDetail.afterPacking &&
        !!this.storageImages?.[0]),
    !!this.storageImages?.[1] ||
      (this.internationalDocumentDetail.afterPacking &&
        !!this.storageImages?.[1]),
    !!this.storageImages?.[2] ||
      (this.internationalDocumentDetail.ktp && !!this.storageImages?.[2]),
    !!this.storageImages?.[3] ||
      (this.internationalDocumentDetail.npwp && !!this.storageImages?.[3])
  ];

  isError = false;
  errorMessage = "";

  async upload(params: UploadMultiple, index: number) {
    if (this.disabledFields[index]) return;

    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    this.setFieldIndex(this.indexErrorPhoto);
    this.isError = false;
    this.errorMessage = "";
    try {
      if (params.file) {
        const fileLink = await BookingController.uploadHydraFile(
          new UploadHydraFileRequest({
            attachFile: params.file,
            folderPath: "stt/",
          })
        );
        this.storageImages[params.index] = fileLink.data;
        this.updateFiles();
      }
    } catch (err) {
      this.isError = true;
      this.errorMessage = this.$t("bookingShipment.error.uploadPhoto", {
        value: params.index + 1,
      });
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, this.$t("bookingShipment.error.uploadPhoto"))
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  get proofPhotos() {
    return [
      "Paket sebelum packing",
      "Paket sesudah packing",
      "<br/>KTP",
      "<br/>NPWP",
    ];
  }

  async remove(index: number, disabledIndex: number) {
    if (this.disabledFields[disabledIndex]) return;

    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    this.isError = false;
    this.errorMessage = "";
    try {
      const del = await BookingController.deleteHydraFile(
        new DeleteHydraFileRequest({
          attachFiles: [this.storageImages[index]],
        })
      );
      const statusDel = del.data[this.storageImages[index]];
      statusDel ? this.deleteFiles(index) : this.erroMessageDelete(index);
    } catch (err) {
      this.erroMessageDelete(index);
    } finally {
      MainAppController.closeLoading();
    }
  }

  updateFiles() {
    this.$emit("update:modelValue", {
      ...this.modelValue,
      sttAttachFiles: [this.storageImages[0], this.storageImages[1]],
      sttKtpImage: this.storageImages[2],
      sttTaxImage: this.storageImages[3]
    });
    this.$emit("update:error", {
      ...this.error,
      files: this.isErrorFile,
    });
  }

  get isErrorFile(): boolean {
    const { afterPacking, ktp, npwp } = this.internationalDocumentDetail;
    return [afterPacking, afterPacking, ktp, npwp].some(
      (required, index) => required && !this.storageImages[index]
    );
  }

  deleteFiles(index: number) {
    this.storageImages[index] = "";
    this.updateFiles();
  }

  erroMessageDelete(index: number) {
    this.deleteFiles(index);
  }
}
</script>
