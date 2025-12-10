<template>
  <Dialog
    v-model="visible"
    :header="false"
    persistent
    customBody="p-0"
    showOverflow
    customHeight="calc(80vh / var(--viewport-scale)) !important"
    contentId="modal-shipment-v3-parent"
  >
    <template #header>
      <div
        class="font-semibold text-xl text-black-lp-100 border-b border-gray-lp-1300 w-full py-2.5 px-8 font-montserrat flex items-center justify-between"
      >
        <Skeleton
          v-if="stateCondition.loadingForm"
          width="35%"
          height="1.8rem"
        />
        <span v-else>
          {{ shipmentDetail.shipmentId || shipmentDetail.shipmentAlgoId }}
        </span>

        <Icons
          name="close"
          class="w-5 cursor-pointer"
          @click="() => (visible = false)"
        />
      </div>
    </template>

    <div
      :key="selectedIndex"
      class="flex flex-col gap-y-2 px-4 py-1.5 bg-gray-lp-700 font-montserrat overflow-auto"
      style="width: calc(80vw / var(--viewport-scale)) !important"
    >
      <SkeletonModalShipmentV3 v-if="stateCondition.loadingForm" />
      <template v-else>
        <SttManualReference
          id="edit-booking-retail-stt-manual"
          v-model="form"
          v-model:currentIndex="currentIndex"
          v-model:error="errors"
          :sttNoRefExternalIndex="1"
          isSttAdjustClient
          :isDO="shipmentDetail.isDO"
          :configManualStt="configRule.manualSttNo"
          :configRefExternal="configRule.sttNoRefExternal"
        />

        <DetailSender
          v-model="form"
          v-model:currentIndex="currentIndex"
          v-model:errors="errors"
          :senderNameIndex="2"
          :senderPhoneIndex="3"
          :senderAddressIndex="4"
          :saveSenderIndex="5"
          :configName="configRule.senderName"
          :configPhone="configRule.senderPhone"
          :configSaveAddress="configRule.senderSave"
          :configAddress="configRule.senderAddress"
          :configRule="configRule"
          :checkFraud="checkFraudSenderPhone"
          :isPhoneCodeSet="true"
        />

        <DetailReceiver
          id="booking-receiver-section"
          v-model="form"
          v-model:postalCodeDestination="form.postalCodeDestination"
          v-model:currentIndex="currentIndex"
          v-model:errors="errors"
          :listKGs="form.pieces"
          :recipientNameIndex="6"
          :recipientPhoneIndex="7"
          :recipientAddressIndex="8"
          :recipientDistrictIndex="9"
          :recipientPostalCodeIndex="10"
          :saveReceiverIndex="11"
          :configName="configRule.recipientName"
          :configPhone="configRule.recipientPhone"
          :configAddress="configRule.recipientAddress"
          :configDistrict="configRule.recipientDistrict"
          :configPostalCode="configRule.recipientPostalCode"
          :configSaveAddress="configRule.recipientSave"
          :isEditForm="true"
          :isErrorEmbargo="isErrorEmbargoDestination"
          :isBookingShipment="true"
          :isPhoneCodeSet="true"
          @select-district="() => getUpsellingAndTarif(this)"
        />

        <GoodsNames v-if="displayGoodsName" :goodsNames="goodsName" />

        <div class="flex flex-row w-full gap-2 ">
          <CommoditySection
            id="input_commodity_create_shipment"
            v-model="form"
            v-model:currentIndex="currentIndex"
            v-model:error="errors"
            :commodityIndex="12"
            :configCommodity="configRule.commodity"
            :isEditForm="true"
            @select-commodity="() => getUpsellingAndTarif(this)"
          />

          <DeliveryService
            id="booking-delivery-service-section"
            id-non-cod="button_non_cod_create_shipment"
            id-cod="button_cod_create_shipment"
            id-dfod="button_dfod_create_shipment"
            v-model="form.serviceType"
            @update:modelValue="onUpdateServiceType"
            v-model:woodpacking="form.woodpacking"
            v-model:currentIndex="currentIndex"
            v-model:error="errors"
            :serviceTypeIndex="13"
            :originDistrictDetailCode="originDistrictDetail.cityCode"
            :destination="form.destinationCity"
            :isLimited="phoneFraudData.limited"
            :isBlacklist="phoneFraudData.blacklist"
            :disabled="disabled.serviceType"
            :configDeliveryService="configRule.serviceType"
            isEdit
            :hideWoodpacking="true"
          />
        </div>

        <div class="flex flex-row gap-2">
          <DetailKoli
            v-model:form="form"
            v-model:pieces="form.pieces"
            v-model:currentIndex="currentIndex"
            v-model:error="errors"
            :listCodActive="masterData.codActiveConfig"
            :listDfodActive="masterData.dfodActiveConfig"
            :maxPieces="maxPieces"
            :insuranceData="masterData.insuranceConfig"
            :hwsMinimumData="hwsMinimumData"
            :goodsPriceIndex="14"
            :codAmountIndex="15"
            :insuranceIndex="16"
            :pieceIndex="17"
            :configGoodsPrice="configRule.goodsPrice"
            :configInsurance="configRule.insurance"
            :configCodAmount="configRule.codAmount"
            :configGrossWeight="configRule.grossWeight"
            :configDimension="configRule.dimension"
            :configAdjustPieceAdd="configRule.adjustPiece"
            :configAdjustPieceRemove="configRule.adjustPiece"
            :disabledWeight="disabled.adjustmentWeight"
            :disabledDimension="disabled.adjustmentWeight"
            @updateEstimationPrice="() => getUpsellingAndTarif(this)"
            @updateGrossWeight="() => getUpsellingAndTarif(this)"
            :isShipment="isShipment"
            :dataRuleShipmentBooking="dataRuleShipmentBooking"
            :eligibleEditSize="isCustomerPrefixEligibleEditSize"
            :isBookingShipment="true"
            :formType="
              isCustomerAppsPrefix || validationPrefix(['T'])
                ? 'manual'
                : 'client'
            "
            bookingType="shipment"
            :totalChargeableWeight="bookingSummary.totalChargeableWeight"
          />

          <InsuranceBanner type="insurance-retail" />
        </div>

        <SectionUploadPhotoForWeightAdjusment
          v-if="!adjustmentWeightNotAllowed"
          title="Upload bukti foto untuk ubah berat"
          :marginBottom="false"
          :defaultOpened="false"
          v-model:showViewAdjustment="stateCondition.openAdjustmentWeight"
          v-model="form.adjustmentWeightAttachments"
          @onUploadImage="onUploadAdjustmentWeight"
          @onDeleteImage="onRemoveAdjustmentWeight"
          @showViewAdjustment="
            stateCondition.openAdjustmentWeight = !stateCondition.openAdjustmentWeight
          "
          :watermark="form.shipmentId"
        />

        <div class="flex flex-row gap-2">
          <DeliveryType
            :key="stateCondition.loadingUpselling"
            class="w-full"
            fullHeight
            v-model:currentIndex="currentIndex"
            v-model="form.productName"
            :isErrorUpselling="!!errors.upselling"
            :productIndex="35"
            :listProduct="productList"
            :isLoadingUpselling="stateCondition.loadingUpselling"
            :upsellingData="masterData.upsellingList"
            :configProductType="configRule.productType"
            :configTariff="configRule.tariff"
            @retry="getUpselling"
            :isCustomerApps="isCustomerAppsPrefix"
            :formType="isCustomerAppsPrefix ? 'manual' : 'client'"
            :isBookingRetail="false"
            :isErrorEstimation="errorEstimation"
            @setProduct="getEstimationPrice"
          />
          <InsuranceBanner type="shipment" />
        </div>
      </template>
    </div>

    <template #main-footer>
      <div
        v-if="stateCondition.loadingForm"
        class="p-3 flex items-center gap-x-4 justify-between"
      >
        <div class="flex items-center gap-x-4 flex-grow">
          <Skeleton width="15%" height="2.5rem" />
          <Skeleton width="12%" height="2.5rem" />
          <Skeleton width="15%" height="2.5rem" />
        </div>

        <Skeleton width="10%" height="2.5rem" class="flex-none" />
      </div>

      <SectionFooterBookingV3
        v-else
        id="modal-shipment-v3-footer"
        :formType="isCustomerAppsPrefix ? 'manual' : 'client'"
        class="w-full font-montserrat"
        v-model:paymentMethod="form.checkoutPaymentMethod"
        :payload="{}"
        :estimationPrice="masterData.tarifEstimation"
        :totalPiece="form.pieces.length"
        :totalGrossWeight="bookingSummary.totalGrossWeight"
        :totalDimensionWeight="bookingSummary.totalVolumeWeight"
        :totalVolumeWeight="bookingSummary.totalVolumeWeight"
        :chargeableWeight="bookingSummary.totalChargeableWeight"
        :isCampaign="false"
        :goodsValue="form.estimationPrice"
        :isErrorEstimation="errors.estimationPrice"
        :isLoadingEstimation="stateCondition.loadingEstimationPrice"
        :isCodRetailApplied="form.isCOD || form.isDFOD"
        :formCheckTariff="form"
        :isValid="!disabled.submit"
        :isDisabled="disabled.submit"
        idTariff="id-tariff-booking-v3"
        :adjustmentRuleTariff="configRule.tariff"
        :configShowPayment="false"
        :isButtonSubmit="isLastShipment"
        @submit="processShipmentId"
        @refresh="getEstimationPrice"
        :isCustomerApps="isCustomerAppsPrefix"
      >
        <template #footer-right>
          <LpButton
            v-if="data.length && selectedIndex < data.length - 1"
            id="button_skip_booking_create_shipment"
            title="Lewati booking"
            textColor="red-lp-100"
            color="red-lp-100"
            outline
            @click="onSkipBooking"
          />

          <div
            v-if="data.length && selectedIndex < data.length - 1"
            class="text-black-lp-300 text-sm font-medium ml-4"
          >
            {{ selectedIndex + 1 }}/{{ data.length }}
          </div>

          <LpButton
            v-if="data.length && selectedIndex < data.length - 1"
            title="Booking"
            textColor="white"
            @click="processShipmentId"
            :disabled="disabled.submit"
          >
            <template #suffix>
              <div
                class="bg-white w-4 h-4 rounded-full flex items-center justify-center"
              >
                <Icons
                  name="arrow-up"
                  class="w-2"
                  :class="{
                    'text-gray-lp-600': disabled.submit,
                    'text-red-lp-100': !disabled.submit
                  }"
                  style="transform: rotate(90deg);"
                />
              </div>
            </template>
          </LpButton>
        </template>
      </SectionFooterBookingV3>
    </template>
  </Dialog>

  <Modal
    v-if="stateCondition.confirmClose"
    :onSubmit="onCloseForm"
    :onClose="() => (stateCondition.confirmClose = false)"
    title="Yakin ingin keluar?"
    message="Perubahan data booking tidak akan tersimpan."
    image="badge-warning-lg"
    textSuccess="Keluar"
    textCancel="Tetap disini"
  />

  <Modal
    v-if="stateCondition.successProcess"
    :onSubmit="onCloseSuccessProcess"
    :onClose="() => (stateCondition.successProcess = false)"
    title="Pembuatan Booking Baru Berhasil !"
    :message="stateCondition.successProcessMessage"
    image="image-modal-success"
    textSuccess="OK"
  >
    <template #custom>
      <Card
        v-if="masterData.discount.isDiscount"
        :isShadow="false"
        class="mt-3"
      >
        <h2 class="text-14px pt-5 text-black-lp-300 font-bold">
          Total Pembayaran
        </h2>
        <div class="flex items-center justify-center py-3">
          <div class="text-gray-lp-600 line-through text-14px mr-3">
            {{ formatPrice(masterData.discount.totalTariff) }}
          </div>
          <div class="text-red-lp-100 font-bold text-18px">
            {{ formatPrice(masterData.discount.totalAfterDiscount) }}
          </div>
        </div>
      </Card>
    </template>
  </Modal>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Options, prop, Vue } from "vue-class-component";
import {
  AddressType,
  BookingMasterData,
  BookingV3,
  ConfigValidationForm,
  ErrorBookingV3,
  FraudStatus,
  PosterProduct,
  ShipmentIdTable
} from "@/domain/entities/CreateBookingV3";
import {
  SttAdjustment,
  SttAdjustmentRule,
  SttPiecesV2
} from "@/domain/entities/ShipmentBooking";
import SttManualReference from "../stt-manual-reference/index.vue";
import DetailSender from "../detail-sender/index.vue";
import DetailReceiver from "../detail-receiver/index.vue";
import CommoditySection from "../comodity/index.vue";
import DeliveryService from "../delivery-service/index.vue";
import DetailKoli from "../detail-koli/index.vue";
import InsuranceBanner from "../banner-product-type/index.vue";
import DeliveryType from "../delivery-type/product/index.vue";
import SectionUploadPhotoForWeightAdjusment from "@/app/ui/components/section-upload-photo-for-weight-adjustment/index.vue";
import SectionFooterBookingV3 from "../footer/index.vue";
import {
  ComodityProductPoster,
  PayloadPosterProduct,
  PiecesPosterProduct,
  PosterProduct as PosterProductBooking,
  ShipmentId,
  ShipmentIdSTT
} from "@/domain/entities/Booking";
import {
  ApiRequestList,
  StateCondition,
  OptionsClass,
  UploadMultiple,
  ErrorMessageEntities
} from "@/domain/entities/MainApp";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { BookingController } from "@/app/ui/controllers/BookingController";
import {
  CLIENT_ERROR,
  formatInputMoney,
  formatPrice,
  INTERNAL_SERVER_ERROR,
  INTERNET_ERROR,
  parsingErrorResponse,
  SPECIAL_ERROR
} from "@/app/infrastructures/misc/Utils";
import { ProductController } from "@/app/ui/controllers/ProductController";
import { ProductConfigurationRuleRequestParams } from "@/data/payload/api/ProductApiRequest";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { HeavyWeightSurchargeController } from "@/app/ui/controllers/HeavyWeightSurchargeController";
import {
  maxKg,
  prefixDisableDimension,
  prefixDisableDimensionC1,
  SHIPMENT_ID_FAVOURITE,
  volumeWeightForProduct
} from "../../../booking-utils";
import { DistrictData, ZipCodeEntities } from "@/domain/entities/Location";
import {
  DeleteHydraFileRequest,
  GetEstimationPrice,
  PiecesApiRequest,
  SubmitPosterProductApiRequest,
  UploadHydraFileRequest
} from "@/data/payload/api/BookingRequest";
import { DimensionPieces } from "@/data/payload/api/CargoApiRequest";
import { ClientData } from "@/domain/entities/BulkBooking";
import { CodConfigurationController } from "@/app/ui/controllers/CodConfigurationController";
import { DetailCodConfigurationRetail } from "@/domain/entities/CodConfiguration";
import { FlagsPermissionBooking } from "@/feature-flags/flag-booking";
import { InsuranceController } from "@/app/ui/controllers/InsuranceController";
import { HeavyWeightSurchargeDetailMinimum } from "@/domain/entities/HeavyWeightSurcharge";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { flags } from "@/feature-flags";
import { isEligibleForMaxVolumeWeightDiscount } from "@/app/infrastructures/misc/common-library/IsEligibleForMaxVolumeWeightDiscount";
import { FlagsFeatureShipmentC1 } from "@/feature-flags/flags-shipment-c1";
import SkeletonModalShipmentV3 from "./components/skeleton-modal-shipment-v3.vue";
import {
  AddShipmentBookingV2,
  ShipmentSttDetail
} from "@/data/payload/api/ShipmentBookingRequest";
import { ERROR_SPESIFICATION } from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { debounce } from "lodash";
import { Pagination } from "@/domain/entities/Pagination";
import GoodsNames from "../goods-names/index.vue";
import { ResponseShipmentBooking } from "@/domain/entities/Booking";
import {
  isCustomerApps,
  isCustomerEligibleEditSize
} from "@/app/ui/views/track-delivery/delivery-tab/modules";
import { CreateBookingV3Controller } from "@/app/ui/controllers/CreateBookingV3Controller";
import { getRoundedChargeableWeightByRules } from '@/app/infrastructures/misc/common-library/getRoundedChargeableWeightByRules';
import { codePhoneCountry } from '../../../../bulk-booking-v2/list-bulk-booking-utils';

class Props {
  modelValue = prop<boolean>({
    default: false,
    type: Boolean,
    required: true
  });
  data = prop<ShipmentIdTable[]>({
    default: () => [],
    type: Array
  });
  selectedIndex = prop<number>({
    default: 0,
    type: Number
  });
  isAddAddress = prop<boolean>({
    default: false,
    type: Boolean
  });
  isShipment = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  name: "ModalShipmentV3",
  components: {
    SttManualReference,
    DetailSender,
    DetailReceiver,
    CommoditySection,
    DeliveryService,
    DetailKoli,
    InsuranceBanner,
    DeliveryType,
    SectionUploadPhotoForWeightAdjusment,
    SectionFooterBookingV3,
    SkeletonModalShipmentV3,
    GoodsNames
  },
  watch: {
    modelValue(value: boolean) {
      if (value) {
        this.$emit("update:selectedIndex", 0);
        this.initShipmentForm();
        return;
      }

      this.onResetForm();
    }
  }
})
export default class ModalShipmentV3 extends Vue.with(Props) {
  get visible() {
    return this.modelValue;
  }
  set visible(val: boolean) {
    if (!val) {
      this.stateCondition.confirmClose = true;
      return;
    }

    this.$emit("update:modelValue", val);
  }
  onCloseForm() {
    this.$emit("update:modelValue", false);
    this.stateCondition.confirmClose = false;
  }

  dataRuleShipmentBooking = new ResponseShipmentBooking();
  async getFieldShipmentBookingRule() {
    this.dataRuleShipmentBooking = await BookingController.getFieldShipmentBooking(
      this.data[this.selectedIndex].shipmentId
    );
  }

  currentIndex = 0;
  form = new BookingV3();
  stateCondition = new StateCondition();
  errors = new ErrorBookingV3();
  masterData = new BookingMasterData();
  configRule = new SttAdjustment();

  get shipmentDetail(): ShipmentIdTable {
    // ⚠️ This getter returns the original shipment data based on the selected index.
    // ✅ DO NOT mutate or directly consume this data in components or business logic.
    // ✅ If you need to use or update this data, always work with `this.form` instead,
    // ✅ since all user-driven or programmatic mutations are tracked in `form`.
    return this.data[this.selectedIndex];
  }
  get referenceExternal(): string {
    const { dataRaw, shipmentBookingId, STT } = this.shipmentDetail;

    if (this.isCourierRecommendation) return dataRaw.ticket_code;
    if (shipmentBookingId.startsWith("TSLP")) return shipmentBookingId;
    if (STT?.sttNoRefExternal) return STT?.sttNoRefExternal;
    return "";
  }

  get renderPieces(): SttPiecesV2[] {
    const { shipmentGoodDetail } = this.shipmentDetail;

    const normalizeDimension = (value = 10): number => value;
    const formatVolumeWeight = (volume: number): string => {
      const [intPart, decimalPart] = volume
        .toString()
        .replace(".", ",")
        .split(",");
      const secondValue = decimalPart ? "," + decimalPart.slice(0, 3) : "";
      return intPart + secondValue;
    };

    if (!shipmentGoodDetail.length) {
      const length = normalizeDimension(10);
      const width = normalizeDimension(10);
      const height = normalizeDimension(10);

      const volumeWeight = (length * width * height) / this.division;

      return [
        new SttPiecesV2({
          grossWeight: "0",
          dimension: new DimensionPieces({
            length,
            width,
            height
          }),
          volumeWeight,
          convertVolumeWeight: formatVolumeWeight(volumeWeight),
          isDimensionDisabled: this.disabled.dimension
        })
      ];
    }

    return shipmentGoodDetail.map((item) => {
      const length = normalizeDimension(item.shipment_goods_length);
      const width = normalizeDimension(item.shipment_goods_width);
      const height = normalizeDimension(item.shipment_goods_height);

      const volumeWeight = (length * width * height) / this.division;

      return new SttPiecesV2({
        grossWeight: String(item.shipment_goods_weight),
        dimension: new DimensionPieces({ length, width, height }),
        volumeWeight,
        convertVolumeWeight: formatVolumeWeight(volumeWeight),
        warningHwsSingle:
          this.minimumHeavyWeightSurcharge.minimumExist &&
          shipmentGoodDetail.length === 1 &&
          item.shipment_goods_weight >=
            this.minimumHeavyWeightSurcharge.heavyWeightMinimum,
        errorHws:
          this.minimumHeavyWeightSurcharge.minimumExist &&
          shipmentGoodDetail.length > 1 &&
          item.shipment_goods_weight >=
            this.minimumHeavyWeightSurcharge.heavyWeightMinimum,
        isDimensionDisabled: this.disabled.dimension
      });
    });
  }

  get isShipmentFavorite(): boolean {
    return this.validationPrefix(["AP", "AS"]);
  }
  get isShipmentMp(): boolean {
    const flags = FlagsPermissionBooking.permission_shipment_booking_mp.getValue();
    return Boolean(flags && new RegExp(flags).test(this.form.shipmentId));
  }
  get configDisableC1() {
    return (
      !prefixDisableDimensionC1(
        String(AccountController.accountData.account_id)
      ) && this.validationPrefix(["C1", "C2"])
    );
  }

  setForm() {
    const d = this.shipmentDetail;

    const normalizedPostalCode = new DistrictData({
      name:
        d.postalCodeDestination && typeof d.postalCodeDestination === "object"
          ? d.postalCodeDestination.id
          : d.postalCodeDestination
    });

    const insuranceType = /basic/i.test(d.shipmentInsurance) ? "basic" : "free";

    const commodity = new OptionsClass({
      id: d.shipmentCommodityId,
      name: d.shipmentCommodityName as string,
      value: d.shipmentCommodityCode as string,
      code: d.shipmentCommodityCode as string
    });

    const addressType = d.sttRecipientAddressType || AddressType.rumah;
    const addressReceiverType = new OptionsClass({
      name: addressType,
      value: addressType
    });

    const adjustmentWeightAttachments = new Array(
      flags.flag_max_photo_for_weight_adjustment.getValue()
    ).fill("");

    this.form = new BookingV3({
      clientName: new ClientData({ clientId: d.shipmentSttClientId }),
      shipmentId: d.shipmentAlgoId,
      referenceExternal: this.referenceExternal,
      sender: d.shipmentSenderName,
      phoneCodeSender: d.shipmentSenderPhoneCode,
      phoneSender: d.shipmentSenderPhone,
      addressSender: d.shipmentSenderAddress,
      receiver: d.shipmentRecipientName,
      phoneCodeReceiver: d.shipmentRecipientPhoneCode,
      phoneReceiver: d.shipmentRecipientPhone,
      addressReceiver: d.shipmentRecipientAddress,
      postalCodeDestination: normalizedPostalCode,
      addressReceiverType,
      commodity,
      productName: d.shipmentProduct,
      estimationPrice: formatInputMoney(d.shipmentGoodsPriceEstimation || ""),
      codAmount: formatInputMoney(d.codAmount),
      insurance: insuranceType,
      isCOD: d.shipmentIsCod,
      isDFOD: d.shipmentIsDfod,
      sttNextCommodity: d.nextCommodity,
      woodpacking: d.shipmentIsWoodpacking,
      pieces: this.renderPieces,
      adjustmentWeightAttachments,
      sttIsCod: d.shipmentIsCod,
      sttIsDfod: d.shipmentIsDfod
    });

    this.form.phoneFlagSender =
      codePhoneCountry(d.shipmentSenderPhoneCode+d.shipmentSenderPhone).flag;
    this.form.phoneFlagReceiver =
      codePhoneCountry(d.shipmentRecipientPhoneCode+d.shipmentRecipientPhone).flag;

    this.setConfigRule();
  }

  validationPrefix(prefix: string[]): boolean {
    return prefix.some((e) => this.shipmentDetail.shipmentAlgoId.startsWith(e));
  }

  get originDistrictDetail() {
    return LocationController.districtDetail;
  }
  get destinationCity(): DistrictData {
    const { destinationCity } = this.form;
    return destinationCity instanceof DistrictData
      ? new DistrictData(destinationCity)
      : new DistrictData();
  }
  get postalCodeDestination() {
    const { postalCodeDestination } = this.form;
    return postalCodeDestination instanceof DistrictData
      ? postalCodeDestination
      : new DistrictData();
  }
  get commodity() {
    const { commodity } = this.form;

    return typeof commodity === "object"
      ? new ComodityProductPoster({
          commodityId: commodity.id,
          commodityName: commodity.name,
          commodityCode: commodity.code
        })
      : new ComodityProductPoster();
  }

  get displayGoodsName(): boolean {
    return this.validationPrefix(["T1", "B1", "B2", "TKP"]);
  }
  get goodsName(): string {
    return this.shipmentDetail.shipmentGoodDetail
      .map((item) => item["shipment_goods_name"])
      .join(", ");
  }

  get checkFraudSenderPhone(): boolean {
    return this.validationPrefix(["ARA", "ARB", "AP", "AS"]);
  }

  get isCourierRecommendation(): boolean {
    return !!this.shipmentDetail?.dataRaw?.ticket_code;
  }
  get isVendorNinja(): boolean {
    return ShipmentBookingController.isVendorNinja;
  }
  get isProductSameday(): boolean {
    return (
      BookingController.isSameDayProduct &&
      /sameday/i.test(this.form.productName)
    );
  }

  get isCustomerAppsPrefix(): boolean {
    return isCustomerApps(
      this.form.shipmentId
    );
  }

  get isCustomerPrefixEligibleEditSize(): boolean {
    return isCustomerEligibleEditSize(
      this.form.shipmentId
    );
  }

  isDisabled(value: string | number | boolean) {
    return new SttAdjustmentRule({
      rule: value
        ? ConfigValidationForm.NON_EDITABLE
        : ConfigValidationForm.EDITABLE
    });
  }
  setConfigRule() {
    const { isDO } = this.shipmentDetail;
    const {
      shipmentId,
      sender,
      phoneSender,
      addressSender,
      receiver,
      phoneReceiver,
      addressReceiver,
      isCOD,
      productName,
      estimationPrice,
      codAmount
    } = this.form;

    const showTariff =
      this.validationPrefix(["AP", "AS", "ARA", "ARB"]) ||
      this.isCustomerAppsPrefix ||
      (this.validationPrefix(["C1", "C2"]) && isCOD);

    this.configRule = new SttAdjustment({
      shipmentId: this.isDisabled(shipmentId),
      manualSttNo: this.isDisabled(!this.isShipmentFavorite),
      sttNoRefExternal: this.isDisabled(
        this.isShipmentFavorite ? false : !isDO
      ),
      senderName: this.isDisabled(sender),
      senderPhone: this.isDisabled(phoneSender),
      senderAddress: this.isDisabled(addressSender),
      recipientName: this.isDisabled(receiver),
      recipientPhone: this.isDisabled(phoneReceiver),
      recipientAddress: this.isDisabled(addressReceiver),
      recipientDistrict: this.isDisabled(this.destinationCity.name),
      recipientPostalCode: this.isDisabled(this.postalCodeDestination.name),
      commodity: this.isDisabled(false),
      goodsPrice: this.isDisabled(!this.isShipmentFavorite && estimationPrice),
      codAmount: this.isDisabled(!this.isShipmentFavorite || codAmount),
      insurance: this.isDisabled(this.disabled.insurance),
      grossWeight: this.isDisabled(this.disabled.grossWeight),
      dimension: this.isDisabled(this.disabled.dimension),
      adjustPiece: this.isDisabled(this.disabled.addPiece),
      productType: this.isDisabled(productName),
      tariff: new SttAdjustmentRule({
        rule: showTariff
          ? ConfigValidationForm.SHOW
          : ConfigValidationForm.NON_SHOW
      })
    });
  }

  onResetForm() {
    this.currentIndex = 0;
    this.form = new BookingV3();
    this.stateCondition = new StateCondition();
    this.errors = new ErrorBookingV3();
    this.masterData = new BookingMasterData();
    this.configRule = new SttAdjustment();
  }
  onCloseSuccessProcess() {
    if (this.data.length && this.selectedIndex < this.data.length - 1) {
      this.onSkipBooking();
      return;
    }

    this.onCloseForm();
  }

  async initShipmentForm() {
    this.stateCondition = new StateCondition({
      loadingForm: true,
      openAdjustmentWeight: false
    });

    this.setForm();
    await AccountController.checkAccountLocation();
    await this.getDetailDistrict();
    await this.getCodConfig();
    await this.getHwsConfig();
    await this.getProductConfig();
    await this.getFieldShipmentBookingRule();

    // wait for valid form
    await this.getInsuranceConfig();
    await this.getUpselling();

    if (!this.disabled.submit) {
      await this.getEstimationPrice();
    }

    this.stateCondition.loadingForm = false;
  }

  async getDetailDistrict() {
    const { shipmentDestinationDistrict } = this.shipmentDetail;

    LocationController.setZipCodeData(
      new ZipCodeEntities(new Pagination(1, 20), [])
    );

    if (!shipmentDestinationDistrict?.code) {
      LocationController.setEmptyDestinationDistrict();
      return;
    }

    await LocationController.getDetailDistrictByDistrictCode({
      districtCode: shipmentDestinationDistrict.code
    });

    const districtDetail = LocationController.destinationDistrict;

    this.form.destinationCity = new DistrictData(districtDetail);

    const zipCodeList = districtDetail.destinationListZipCode
      .filter((item) => item)
      .map(
        (item: any) =>
          new DistrictData({
            id: item,
            name: item
          })
      );
    LocationController.setZipCodeData(
      new ZipCodeEntities(new Pagination(1, 20), zipCodeList)
    );

    this.setConfigRule();
    return;
  }

  get division() {
    return volumeWeightForProduct(this.form.productName);
  }
  get minimumHeavyWeightSurcharge() {
    return HeavyWeightSurchargeController.heavyWeightMinimum;
  }

  get isClient() {
    const { isPosAccount, isInternalAccount } = AccountController.accountData;
    return (
      this.form.clientName.clientName && (isPosAccount || isInternalAccount)
    );
  }

  getUpsellingAndTarif = debounce(async (_this = this) => {
    await _this.getUpselling();
    await _this.getEstimationPrice();
  }, 500).bind(this);

  async getUpselling() {
    if (!this.destinationCity.id) return;
    if (!this.isShipmentFavorite) {
      this.form.productName =
        this.form.productName || this.shipmentDetail.shipmentProduct;
      this.masterData.upsellingList = [
          new PosterProduct({
            productType: this.form.productName
          })
        ]
      return
    }

    try {
      this.stateCondition.loadingUpselling = true;

      const f = this.form;

      const res: PosterProductBooking[] = await BookingController.postToGetPosterProduct(
        new SubmitPosterProductApiRequest({
          payload: new PayloadPosterProduct({
            originId: this.originDistrictDetail.code,
            destinationId: this.destinationCity.code,
            commodity: { data: this.commodity },
            commodityId: this.commodity.commodityId || 499,
            isCod: f.isCOD || f.isDFOD,
            isDfod: f.isDFOD,
            codAmount: parseFloat(
              f.codAmount.replace(/[.]/g, "").replace(",", ".")
            ),
            goodsPrice: parseFloat(
              f.estimationPrice.replace(/[.]/g, "").replace(",", ".")
            ),
            pieces: this.form.pieces?.map((piece: SttPiecesV2) => {
              const {
                width,
                length,
                height
              } = piece.dimension as DimensionPieces;

              return new PiecesPosterProduct({
                pieceWidth: Number(width),
                pieceLength: Number(length),
                pieceHeight: Number(height),
                pieceGrossWeight: !piece.grossWeight
                  ? 1
                  : Number(piece.grossWeight.toString().replace(",", "."))
              });
            }),
            accountType: "client",
            accountRefId: 2311,
            isBookingPuposes: false,
            insuranceType: f.insurance,
            isWoodpacking: f.woodpacking
          })
        })
      );

      this.masterData.upsellingList = res.map(
        (product: PosterProductBooking) =>
          new PosterProduct({
            productType: product.name,
            estimateSla: product.sla,
            totalTariffAfterDiscount: product.total_tariff_after_discount,
            commissionRate: product.commission_rate,
            bookingCommission: product.booking_commission,
            isEmbargo: product.is_embargo,
            shippingCost: product.shipping_cost
          })
      );
      // this.form.productName =
      //   f.productName || this.shipmentDetail.shipmentProduct;
      if (!this.masterData.upsellingList.length) return;
      const sortedProducts = [...this.productList].map(
        productType => this.masterData.upsellingList.find(
          product => product.productType.toLowerCase() === productType.toLowerCase()
        )
      ).filter(product => product);
      const haveValue = sortedProducts.some((product: any) => product.productType.toUpperCase() === this.form.productName);
      if (!haveValue) {
       this.form.productName = (sortedProducts[0] as any).productType.toUpperCase();
      }
    } catch (err) {
      this.onErrorGetUpselling(err);
    } finally {
      this.stateCondition.loadingUpselling = false;
    }
  }
  onErrorGetUpselling(err: any) {
    const type = parsingErrorResponse(err).type;
    if (type !== INTERNAL_SERVER_ERROR) return;

    this.errors.upselling = type;
    this.masterData.upsellingList = [];
    this.form.productName = "";
  }
  get isErrorEmbargoDestination(): boolean {
    return [
      this.masterData.upsellingList.length,
      this.masterData.upsellingList.every((item) => item.isEmbargo),
      this.form.destinationCity
    ].every(Boolean);
  }
  get productList() {
    const productData = this.masterData.productList
    if (this.shipmentDetail.shipmentProduct && !productData.includes(this.shipmentDetail.shipmentProduct)) {
      productData.push(this.shipmentDetail.shipmentProduct);
    }
    return productData.filter(
      (product) => !["ONEPACK", "VIPPACK"].includes(product.toUpperCase())
    );
  }

  async getCodConfig() {
    const res = await CodConfigurationController.getList(
      new ApiRequestList({
        page: 1,
        limit: 20
      })
    );

    const ccoNameByPrefix = this.validationPrefix(["T"])
      ? "COD TOKOPEDIA MP"
      : this.isCustomerAppsPrefix
      ? "COD CA RETAIL"
      : "";

    this.masterData.codActiveConfig = new DetailCodConfigurationRetail(
      res.data.find(
        (config: DetailCodConfigurationRetail) =>
          config.ccoName === ccoNameByPrefix
      )
    );

    const ccoDFODNameByPrefix = this.isCustomerAppsPrefix ? "DFOD CA" : "";

    this.masterData.dfodActiveConfig = new DetailCodConfigurationRetail(
      res.data.find(
        (config: DetailCodConfigurationRetail) =>
          config.ccoName === ccoDFODNameByPrefix
      )
    );
  }

  async getHwsConfig() {
    this.masterData.hwsConfig = await HeavyWeightSurchargeController.getDetailHeavyWeightSurcharge(
      { id: 1 }
    );
  }
  get hwsMinimumData() {
    const { productName } = this.form;

    const hws = this.masterData.hwsConfig.configurableHeavyWeight;
    if (!hws) return new HeavyWeightSurchargeDetailMinimum();

    const isActive =
      this.masterData.hwsConfig.configurablePriceStatus.toLowerCase() ===
      "active";
    const isEnabled = FlagsPermissionBooking.hws_configuration.isEnabled();

    const productIncluded = hws.heavy_weight_surcharge_product_include.product_types.includes(
      productName.toUpperCase()
    );

    const isExcludedCommodity = hws.heavy_weight_surcharge_commodity_exclude.commodities.some(
      ({ commodity_code, commodity_name }: any) =>
        commodity_code === this.commodity.commodityCode ||
        commodity_name === this.commodity.commodityName
    );

    const shouldSetMinimum =
      isActive && isEnabled && productIncluded && !isExcludedCommodity;

    return shouldSetMinimum
      ? new HeavyWeightSurchargeDetailMinimum({
          heavyWeightMinimum:
            hws.heavy_weight_surcharge_additional_cost.additional_costs[0]
              ?.weight_min,
          minimumExist: true
        })
      : new HeavyWeightSurchargeDetailMinimum();
  }

  async getProductConfig() {
    this.masterData.productConfig = await ProductController.fetchProductConfigurationRule(
      new ProductConfigurationRuleRequestParams({
        page: 1,
        isNoLimit: true
      })
    );
  }

  async getInsuranceConfig() {
    const { estimationPrice, insurance } = this.form;

    if (!estimationPrice) return;

    this.masterData.insuranceConfig = await InsuranceController.getInsurance(
      new ApiRequestList({
        isPagination: true,
        typeInsurance: insurance,
        goodsPrice: estimationPrice.replaceAll(".", ""),
        country: AccountController.accountData.countryCode,
        accountType: "client",
        accountRefId: 2311
      })
    );
  }

  async onUploadAdjustmentWeight(params: UploadMultiple) {
    if (!params.file) return;

    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    try {
      const fileLink = await BookingController.uploadHydraFile(
        new UploadHydraFileRequest({
          attachFile: params.file,
          folderPath: "stt/"
        })
      );
      this.form.adjustmentWeightAttachments[params.index] = fileLink.data;
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, this.$t("bookingShipment.error.uploadPhoto"))
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  async onRemoveAdjustmentWeight(index: number) {
    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    try {
      const res = await BookingController.deleteHydraFile(
        new DeleteHydraFileRequest({
          attachFiles: [this.form.adjustmentWeightAttachments[index]]
        })
      );
      const statusDel = res.data[this.form.adjustmentWeightAttachments[index]];

      if (statusDel) {
        this.form.adjustmentWeightAttachments[index] = "";
      }
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, "Gagal menghapus Foto ke storage!")
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  errorEstimation = ""

  async getEstimationPrice() {
    const {
      productName,
      insurance,
      woodpacking,
      pieces,
      isCOD,
      isDFOD,
      codAmount,
      estimationPrice,
      shipmentId
    } = this.form;

    if (!this.destinationCity.id || !productName) return;
    if (!this.isCustomerAppsPrefix) return;

    try {
      this.stateCondition.loadingEstimationPrice = true;
      this.errors.estimationPrice = false;
      this.errorEstimation = "";
      this.masterData.tarifEstimation = await BookingController.getEstimationPriceForNewBooking(
        new GetEstimationPrice({
          originId: this.originDistrictDetail.code,
          destinationId: this.destinationCity.code,
          commodityId: this.commodity.commodityId,
          productType: productName,
          accountType: "client",
          accountRefId: 2311,
          insuranceType: insurance,
          isWoodpacking: woodpacking,
          isHaveTaxId: false,
          pieces: pieces.map((piece: SttPiecesV2) => {
            const {
              width,
              length,
              height
            } = piece.dimension as DimensionPieces;

            return new PiecesPosterProduct({
              pieceLength: length,
              pieceWidth: width,
              pieceHeight: height,
              pieceGrossWeight: Number(
                piece.grossWeight.toString().replace(",", ".")
              )
            });
          }) as [],
          isCod: isCOD,
          isDfod: isDFOD,
          codHandling: "",
          codAmount: Number((codAmount || estimationPrice).replace(/\./g, "")),
          goodsPrice: Number(estimationPrice.replace(/\./g, "")),
          isDisablePromo: false,
          promoAppliedTo: "shipment",
          isPad: false,
          shipmentPrefix: this.estimationShipmentPrefix(shipmentId),
          hideError: false,
          discountFavoritePercentage: 0
        })
      );
    } catch (err) {
      this.errors.estimationPrice = parsingErrorResponse(err).type;
      const message = err.response ? err.response.data.message.id as string : ""
      if (err.response?.status === 422 && (message.includes("COD") || message.includes("DFOD"))) {
        this.errorEstimation = message;
      }
    } finally {
      this.stateCondition.loadingEstimationPrice = false;
    }
  }

  onUpdateServiceType(type: "non-cod" | "cod" | "dfod") {
    this.form.isCOD = type === "cod" || type === "dfod";
    this.form.isDFOD = type === "dfod";

    this.getUpsellingAndTarif(this);
  }

  get adjustmentWeightNotAllowed(): boolean {
    const prefixAllowed = ["AP", "AS"];
    const { shipmentId, referenceExternal } = this.form;
    const prefixShipment = this.isCourierRecommendation
      ? referenceExternal
      : shipmentId;
    const prefixAllowedValidate = prefixAllowed.some((item) =>
      prefixShipment.startsWith(item)
    );
    return prefixAllowedValidate;
  }

  get phoneFraudData() {
    const { status, isBlacklist } = BookingController.phoneCheckerData;

    return {
      limited:
        status === FraudStatus.LIMITED &&
        FlagsPermissionBooking.disable_cod_dfod_for_limited_number.isEnabled(),
      blacklist: isBlacklist
    };
  }

  get bookingSummary() {
    const { productName } = this.form;

    // Converts number strings with comma to float
    const parseNumber = (value: string): number =>
      Number(value?.replace(",", "."));

    // Rounds weight based on fractional threshold (e.g., 0.31 rule)
    const roundWeightByFractionRule = (
      threshold = 0.31,
      weight = 0
    ): number => {
      const fraction = weight % 1;
      return Number(fraction.toFixed(2)) >= threshold
        ? Math.ceil(weight)
        : Math.floor(weight);
    };

    // Step 1: Calculate weights
    const totalGrossWeight = parseFloat(
      this.form.pieces
        .reduce((sum, item: any) => sum + parseNumber(item.grossWeight), 0)
        .toFixed(2)
    );

    const totalVolumeWeight = parseFloat(
      this.form.pieces
        .reduce(
          (sum, item: any) => sum + parseNumber(item.convertVolumeWeight),
          0
        )
        .toFixed(2)
    );

    const maxWeight = Math.max(totalGrossWeight, totalVolumeWeight);

    // Step 2: Retrieve rule and eligibility
    const productRule = this.masterData.productConfig.data.find(
      (rule) => rule.product.toLowerCase() === productName?.toLowerCase()
    );
    const roundingThreshold = productRule?.parameter ?? 0.31;

    const isEligibleForDiscount = isEligibleForMaxVolumeWeightDiscount({
      productType: productName,
      volumeWeight: totalVolumeWeight
    });

    // Step 3: Determine which weight to round
    let baseWeightToRound = maxWeight;

    if (productName) {
      baseWeightToRound = isEligibleForDiscount ? totalGrossWeight : maxWeight;
    }

    const totalChargeableWeight = getRoundedChargeableWeightByRules({
      chargeableWeight: baseWeightToRound,
      productType: productName.toUpperCase(),
      rule: roundingThreshold
    })

    return {
      totalGrossWeight,
      totalVolumeWeight,
      totalChargeableWeight
    };
  }

  get disabled() {
    const e = this.errors;

    // get updated for save sender or receiver
    this.configRule = new SttAdjustment({
      ...this.configRule,
      senderSave: this.isDisabled(
        this.isShipmentFavorite
          ? false
          : [e.sender, e.phoneCodeSender, e.phoneSender, e.addressSender].some(
              (hasError) => hasError
            )
      ),
      recipientSave: this.isDisabled(
        this.isShipmentFavorite
          ? false
          : [
              e.receiver,
              e.phoneCodeReceiver,
              e.phoneReceiver,
              e.addressReceiver,
              !this.destinationCity.code,
              !this.postalCodeDestination.name
            ].some((hasError) => hasError)
      )
    });

    const insuranceDisabled = [
      !this.isShipmentFavorite && !this.isCourierRecommendation,
      this.isShipmentMp,
      this.validationPrefix(["C1", "C2"]),
      this.isProductSameday
    ].some(Boolean);

    return {
      ...this.disabledPiece,
      insurance: insuranceDisabled,
      serviceType: !this.isShipmentFavorite,
      submit: !this.validForm
    };
  }

  get disabledPiece() {
    const { STT } = this.shipmentDetail;
    const { pieces, adjustmentWeightAttachments, shipmentId } = this.form;

    const adjustmentWeight =
      this.validationPrefix([
        "T1",
        "TKLP",
        "TKP",
        "C1",
        "C2",
        "AD",
        "ACA",
        "ACB",
        "AO",
        "AI",
        "ARA",
        "ARB",
        "AG",
        "B1",
        "B2"
      ]) && adjustmentWeightAttachments.filter(Boolean).length < 2;

    // disabled for piece list gross weight and volume weight
    const isPrefixDisableDimension = prefixDisableDimension(shipmentId);
    const disabledPieceDetail =
      isPrefixDisableDimension &&
      [
        STT?.sttId,
        this.isShipmentMp,
        this.configDisableC1,
        adjustmentWeight,
        this.isProductSameday
      ].some(Boolean);

    if (!disabledPieceDetail) {
      this.configRule.grossWeight = this.isDisabled(false);
      this.configRule.dimension = this.isDisabled(false);
    }

    // disabled for add pieces
    let disabledAddPiece = false;
    if (!this.isProductSameday) {
      const sumWeight = (key: string) =>
        pieces.reduce((total, p) => total + Number(p[key]), 0);

      const overMaxWeight = ["grossWeight", "volumeWeight"].some(
        (type) => sumWeight(type) > maxKg
      );
      const greatherMaxPiece = pieces.length > 15;

      disabledAddPiece = [
        this.isVendorNinja,
        overMaxWeight,
        !this.isShipmentMp,
        !this.configDisableC1,
        greatherMaxPiece
      ].some(Boolean);
    }

    return {
      grossWeight: disabledPieceDetail,
      dimension: disabledPieceDetail || isPrefixDisableDimension,
      addPiece: disabledAddPiece,
      adjustmentWeight
    };
  }

  get validForm(): boolean {
    const { isDO, shipmentGoodsStatus } = this.shipmentDetail;
    const f = this.form;
    const e = this.errors;
    const { blacklist, limited } = this.phoneFraudData;

    const fraudCheck =
      !this.validationPrefix(["ARA", "ARB"]) ||
      [blacklist, limited].every((v) => !v);

    const normalizePrice = Number(
      f.estimationPrice.replace(/\./g, "").replace(",", ".")
    );

    return [
      // Destination
      this.destinationCity.cityCode,
      this.destinationCity.code,

      // Sender & Receiver
      !e.sender,
      !e.phoneCodeSender,
      !e.phoneSender,
      !e.addressSender,
      !e.receiver,
      !e.phoneCodeReceiver,
      !e.phoneReceiver,
      !e.addressReceiver,
      fraudCheck,

      // Product & Insurance
      f.productName,
      this.commodity.commodityCode,
      f.insurance,
      normalizePrice > 0,

      // Weights & Limits
      this.validPieces,
      !CreateBookingV3Controller.errorChWeightMaxGapShipmentMp,

      // Special rules
      !isDO || f.referenceExternal,
      !this.isCourierRecommendation || shipmentGoodsStatus,

      // Services
      this.validCod,
      this.validDfod
    ].every(Boolean);
  }

  get validPieces() {
    const { pieces } = this.form;

    const filledPieces = pieces.every((p: SttPiecesV2) => {
      const { width, length, height } = p.dimension;

      return [
        parseFloat(p.grossWeight.replace(/\./g, "").replace(",", ".")),
        [width, length, height].every(Boolean),
        p.volumeWeight,
        !p.errorHws,
        !p.warningHwsSingle
      ].every(Boolean);
    });

    return [
      pieces.length,
      filledPieces,
      !this.isVendorNinja || pieces.length === 1,
      this.bookingSummary.totalVolumeWeight <= maxKg
    ].every((valid) => valid);
  }
  get validCod() {
    const { codActiveConfig } = this.masterData;
    const { estimationPrice, sttIsCod, insurance } = this.form;
    if (!sttIsCod) return true;

    const normalizePrice = Number(
      estimationPrice.replace(/\./g, "").replace(",", ".")
    );
    return [
      !codActiveConfig.ccoMinPrice ||
        normalizePrice >= codActiveConfig.ccoMinPrice,
      !codActiveConfig.ccoMaxPrice ||
        normalizePrice <= codActiveConfig.ccoMaxPrice,
      !codActiveConfig.ccoIsInsurance || insurance === "free"
    ].every(Boolean);
  }

  get validDfod() {
    const { dfodActiveConfig } = this.masterData;
    const { productName, insurance, estimationPrice, sttIsDfod } = this.form;
    if (!sttIsDfod) return true;

    const normalizePrice = Number(
      estimationPrice.replace(/\./g, "").replace(",", ".")
    );
    const productIncluded =
      dfodActiveConfig.ccoStatus !== "active" ||
      dfodActiveConfig.ccoProductType
        .toUpperCase()
        .includes(productName.toUpperCase());

    return [
      !dfodActiveConfig.ccoMinPrice ||
        normalizePrice >= dfodActiveConfig.ccoMinPrice,
      !dfodActiveConfig.ccoMaxPrice ||
        normalizePrice <= dfodActiveConfig.ccoMaxPrice,
      !dfodActiveConfig.ccoIsInsurance || insurance === "free",
      this.destinationCity.isCod === "yes",
      productIncluded
    ].every(Boolean);
  }

  get payload(): AddShipmentBookingV2 {
    const { shipmentPacketId, shipmentGoodDetail } = this.shipmentDetail;
    const f = this.form;

    return new AddShipmentBookingV2({
      shipmentPackageId: this.validationPrefix(["TKP"]) ? 0 : shipmentPacketId,
      goodsNames: shipmentGoodDetail.map((item) => item["shipment_goods_name"]),
      sttWeightAttachFiles: f.adjustmentWeightAttachments.filter((key) => key),
      stt: new ShipmentSttDetail({
        ...this.shipmentSttDetailPayload,
        sttNo: f.sttNo,
        sttNoRefExternal: f.referenceExternal,
        sttProductType: f.productName,
        sttOriginCityId: this.originDistrictDetail.cityCode,
        sttOriginDistrictId: this.originDistrictDetail.code,
        sttDestinationCityId: this.destinationCity.cityCode,
        sttDestinationDistrictId: this.destinationCity.code,
        sttSenderName: f.sender,
        sttSenderPhone: (f.phoneCodeSender + f.phoneSender).replace(/\+/g, ""),
        sttSenderAddress: f.addressSender,
        sttIsSaveSender: f.isSaveSender,
        sttRecipientName: f.receiver,
        sttRecipientPhone: (f.phoneCodeReceiver + f.phoneReceiver).replace(
          /\+/g,
          ""
        ),
        sttRecipientAddress: f.addressReceiver,
        sttIsSaveReceiver: f.isSaveReceiver,
        sttAttachFiles: f.adjustmentWeightAttachments.filter((key) => key),
        sttClientSttId: f.clientName.clientId
      }),
      saveCustomerSender: f.isSaveSender,
      saveCustomerRecipient: f.isSaveReceiver,
      otherShipperTicketCode: this.shipmentDetail.dataRaw?.other_shipper_ticket_code,
      sttClient: f.clientName.clientId,
    });
  }

  get shipmentSttDetailPayload(): ShipmentSttDetail {
    const s = this.shipmentDetail;
    const f = this.form;

    const shipmentC1Cod =
      f.shipmentId.startsWith(
        FlagsFeatureShipmentC1.feature_shipment_c1.getValue()
      ) && s.shipmentIsCod;

    return new ShipmentSttDetail({
      sttCommodityCode:
        this.commodity.commodityCode ||
        (!this.validationPrefix(["T1", "B1", "B2", "TKLP"]) ? "GEN" : ""),
      sttInsuranceType: f.insurance,
      sttGoodsStatus: s.shipmentGoodsStatus,
      sttGoodsEstimatePrice: +f.estimationPrice.replace(/[.]/g, ""),
      sttTaxNumber: s.shipmentNpwpNumber,
      sttIsWoodpacking: f.woodpacking,
      sttIsCod: f.isCOD,
      sttIsDfod: f.isDFOD,
      sttCodAmount:
        f.isDFOD || f.serviceType === "non-cod"
          ? 0
          : +f.codAmount.toString().replace(/[.]/g, ""),
      sttCodFee: +s.codFee.toString().replace(/[.]/g, ""),
      sttPieces: f.pieces.map((piece: SttPiecesV2) => {
        const { width, length, height } = piece.dimension as DimensionPieces;

        return new PiecesApiRequest({
          sttPieceGrossWeight: parseFloat(
            Number(String(piece.grossWeight).replace(",", ".")).toFixed(3)
          ),
          sttPieceWidth: width,
          sttPieceLength: length,
          sttPieceHeight: height,
          sttPieceVolumeWeight: parseFloat(
            Number(piece.volumeWeight).toFixed(3)
          )
        });
      }),
      sttIsDo: s.isDO,
      isMixpack: false,
      sttShipmentId: s.shipmentAlgoId,
      sttPiecePerPack: Number(s.piecePerPack || 0),
      sttNextCommodity: s.nextCommodity,
      postalCodeDestination: String(this.postalCodeDestination.name),
      codHandling: shipmentC1Cod ? s.shipmentCodHandling : "",
      discountFavoritePercentage: this.validationPrefix(SHIPMENT_ID_FAVOURITE)
        ? s.discountFavoritePercentage
        : 0,
      sttRecipientAddressType: f.addressReceiverType.value
    });
  }

  get isLastShipment(): boolean {
    return Boolean(
      this.data.length && this.selectedIndex === this.data.length - 1
    );
  }
  onSkipBooking() {
    if (this.isLastShipment) {
      this.onCloseForm();
      return;
    }

    this.onResetForm();
    this.$emit("skip");
    this.$emit("update:selectedIndex", this.selectedIndex + 1);

    this.$nextTick(() => {
      this.initShipmentForm();
    });
  }

  async processShipmentId(type = "") {
    let newPayload: AddShipmentBookingV2 = new AddShipmentBookingV2();
    if (this.payload.stt.sttNoRefExternal.startsWith("TKP")) {
      const clientIdCourrierRecommendationConfig = FlagsMedusa.client_id_courrier_recommendation_config.getValue();
      newPayload = new AddShipmentBookingV2({
        ...this.payload,
        sttClient: Number(clientIdCourrierRecommendationConfig)
      });
    } else {
      newPayload = this.payload;
    }

    const goodsDetail = newPayload.stt.sttPieces.map((item) => {
      return {
        shipment_goods_weight: item.sttPieceGrossWeight,
        shipment_goods_length: item.sttPieceLength,
        shipment_goods_width: item.sttPieceWidth,
        shipment_goods_height: item.sttPieceHeight
      };
    });

    const shipmentTable = new ShipmentIdTable({
      ...this.shipmentDetail,
      shipmentAlgoId: newPayload.stt.sttShipmentId,
      shipmentProduct: newPayload.stt.sttProductType,
      shipmentRecipientName: newPayload.stt.sttRecipientName,
      shipmentDestinationDistrict: this.destinationCity,
      shipmentGoodDetail: goodsDetail
    });

    const shipmentData = this.isAddAddress
      ? this.mapPayloadToShipmentIdTable(newPayload, goodsDetail)
      : shipmentTable;
    this.$emit(
      "bookingShipment",
      newPayload,
      shipmentData,
      type,
      this.isAddAddress
    );
  }

  onSuccessProcees() {
    this.onResetForm();
    this.initShipmentForm();

    this.$nextTick(() => {
      this.scrollToTop();
    });
  }

  onErrorProcess(err: any) {
    const response = err.response;
    const errorResponse = parsingErrorResponse(err, "", this.processShipmentId);
    const resetGuardSubmit = () =>
      BookingController.setGuardBookingSubmit(false);

    if ([INTERNET_ERROR, INTERNAL_SERVER_ERROR].includes(errorResponse.type)) {
      resetGuardSubmit();
      MainAppController.showErrorMessage(errorResponse);
      return;
    }

    const messageEn = response?.data?.message?.en || "";
    const checkError = ERROR_SPESIFICATION(messageEn);
    const isTKPAlreadyBooked = messageEn.includes(
      "external reference number is already in use"
    );

    this.handleSpecificErrorCases(
      checkError,
      response.data.message.id,
      isTKPAlreadyBooked,
      resetGuardSubmit
    );
  }
  handleSpecificErrorCases(
    checkError: any,
    messageId: string,
    isTKPAlreadyBooked: boolean,
    resetGuardSubmit: () => void
  ) {
    if (ShipmentBookingController.showModalDetailBookingShipment) {
      resetGuardSubmit();
      this.dispatchErrorMessage(checkError, messageId);
      return;
    }

    if (!isTKPAlreadyBooked) {
      resetGuardSubmit();
      ShipmentBookingController.setShowModalDetailBookingShipment(true);
      return;
    }

    this.dispatchErrorMessage(checkError, messageId);
    ShipmentBookingController.setErrorDestination(
      checkError?.errorDestination || false
    );
    ShipmentBookingController.setErrorEmbargo(
      checkError?.isErrorEmbargo || false
    );
    resetGuardSubmit();

    return false;
  }
  dispatchErrorMessage(checkError: any, messageId: string) {
    MainAppController.showErrorMessage(
      new ErrorMessageEntities({
        title: checkError.statusError
          ? checkError.headerError
          : "Booking Gagal !",
        message: checkError.statusError ? checkError.errorMsg : messageId,
        type: checkError.statusError ? SPECIAL_ERROR : CLIENT_ERROR,
        onClose: () => {
          dataLayer("shipment_booking_button_clicked", {}, [
            "timestamp",
            "userType",
            "userId"
          ]);
          MainAppController.closeErrorMessage();
        }
      })
    );
  }

  mapPayloadToShipmentIdTable(
    payload: AddShipmentBookingV2,
    goodsDetail: any[]
  ) {
    return new ShipmentIdTable({
      shipmentId: payload.stt.sttShipmentId,
      shipmentAlgoId: payload.stt.sttShipmentId,
      shipmentProduct: payload.stt.sttProductType,
      shipmentDestinationCity: this.destinationCity,
      shipmentDestinationDistrict: this.destinationCity,
      shipmentSenderName: this.form.sender,
      shipmentSenderAddress: this.form.addressSender,
      shipmentSenderPhone: this.form.phoneSender,
      shipmentSenderPhoneCode: this.form.phoneCodeSender,
      shipmentSenderPhoneFlag: this.form.phoneFlagSender,
      shipmentRecipientName: this.form.receiver,
      shipmentRecipientAddress: this.form.addressReceiver,
      shipmentRecipientPhone: this.form.phoneReceiver,
      shipmentRecipientPhoneCode: this.form.phoneCodeReceiver,
      shipmentRecipientPhoneFlag: this.form.phoneFlagReceiver,
      shipmentCommodityId: this.form.commodity.id,
      shipmentCommodityCode: payload.stt.sttCommodityCode,
      shipmentCommodityName: this.form.commodity.name,
      shipmentGoodsStatus: payload.stt.sttGoodsStatus,
      shipmentInsurance: payload.stt.sttInsuranceType,
      shipmentGoodsPriceEstimation: payload.stt.sttGoodsEstimatePrice,
      shipmentNpwpNumber: payload.stt.sttTaxNumber,
      shipmentGoodDetail: goodsDetail,
      shipmentIsCod: payload.stt.sttIsCod,
      shipmentIsDfod: payload.stt.sttIsDfod,
      shipmentCodHandling: payload.stt.codHandling,
      shipmentIsWoodpacking: payload.stt.sttIsWoodpacking,
      shipmentPacketId: payload.shipmentPackageId,
      shipmentChargeableWeight: this.bookingSummary.totalChargeableWeight,
      isDO: payload.stt.sttIsDo,
      piecePerPack: payload.stt.sttPiecePerPack,
      nextCommodity: payload.stt.sttNextCommodity,
      codAmount: payload.stt.sttCodAmount,
      codFee: payload.stt.sttCodFee,
      postalCodeDestination: payload.stt.postalCodeDestination
    });
  }

  scrollToTop() {
    const el = document.getElementById("modal-shipment-v3-parent");
    if (!el) {
      return;
    }
    el.scroll({
      top: 0,
      behavior: "smooth"
    });
  }

  estimationShipmentPrefix(shipmentId: string) {
    const prefixList = ["AP", "AS", "ARA", "ARB"];
    const findPrefix = prefixList.find((item: string) =>
      shipmentId.toUpperCase()?.startsWith(item)
    );
    return findPrefix ?? "";
  }

  formatPrice = formatPrice;

  get maxPieces() {
    return this.form.isVendorNinjaDestination ? 1 : this.masterData.maxPieces;
  }
}
</script>
