<template>
  <section class="bg-white border border-gray-lp-1400 rounded-xl p-3 text-xs text-gray-lp-300">
    <section class="flex flex-row items-center gap-2">
      <img class="w-5 h-5" src="@/app/ui/assets/svg/ics_o_clipboard.svg" alt="clipboard">
      <h1 class="font-semibold">{{ getTranslationText("title") }}</h1>
    </section>

    <section class="py-3">
      <DataWrapper class="text-xs" :label="getTranslationText('CIPLLabel')" :optional="!isOtherCommodityRequired" :isDefault="false"/>
      <table class="border border-gray-lp-2100 rounded-md border-separate w-full">
        <thead>
          <tr class="text-left">
            <th class="ml-3 mr-6 py-2 font-semibold w-7 border-b border-gray-lp-2100">No</th>
            <th class="mr-6 py-2 font-semibold border-b border-gray-lp-2100" style="width: 519px;">{{ getTranslationText("itemDetailCIPLHeadingText") }}</th>
            <th class="mr-6 py-2 font-semibold border-b border-gray-lp-2100" style="width: 100px;">{{ getTranslationText("quantityCIPLHeadingText") }}</th>
            <th class="mr-6 py-2 font-semibold border-b border-gray-lp-2100" style="width: 190px;">{{ getTranslationText("itemPriceCIPLHeadingText") }}</th>
            <th class="py-2 font-semibold border-b border-gray-lp-2100" style="width: 73px;"></th>
          </tr>
        </thead>
          <tr v-for="(cipl, index) of listCommodityCIPL" :key="cipl.id" class="list-complete-item">
            <td
              class="pl-3 pr-6"
              :class="decideBorderBottomTableColumn(index)"
            >
              <div class="mt-4">
                {{ index + 1 }}
              </div>
            </td>
            <td class="pr-6" :class="decideBorderBottomTableColumn(index)">
              <SelectSearch
                v-if="!!error.listCommodityCIPLDocInternational[index]"
                :ref="`inputCommodity${index}`"
                :id="`select_search_komoditas_${id}`"
                class="mt-1.5"
                :options="commodities"
                :isLoading="isLoadingCommodity"
                keyName="name"
                keyValue="code"
                :placeholder="getTranslationText('commodityPlaceholder')"
                v-model="cipl.commodity"
                :isShowErrorIndicator="!!decideShowError(error.listCommodityCIPLDocInternational[index][0], cipl.indexCommodity)"
                :errorCaption="decideShowError(error.listCommodityCIPLDocInternational[index][0], cipl.indexCommodity)"
                maxHeight="270px"
                useInfiniteScroll
                idInput="commodity-booking"
                autoUpDown
                isViewAll
                :serverSide="false"
                @clickViewAll="clickViewAll(index)"
                @scrolled="fetchCommodityListInfiniteScroll"
                @change="changeCommodities($event, index)"
                @focus="onFocusCommodityList(index, cipl.indexCommodity)"
                @filter="handleInputCommodity($event, index)"
                @update:modelValue="validateCIPLCommodity(index)"
                :isDisabled="getRuleTFtzCiplDisabled || getRuleTInterCiplDisabled"
                :disabledBackground="getRuleTFtzCiplDisabled || getRuleTInterCiplDisabled"
                :notClearValue="true"
              >
                <template v-slot:custom-option="{ item }">
                  <div class="w-full flex flex-row justify-between items-center">
                    <div>
                      {{ item.name }}
                    </div>
                    <div class="flex flex-row ml-1">
                      <span
                        v-if="item.isQuarantine"
                        class="bg-yellow-lp-200 rounded text-center text-yellow-lp-100 font-medium text-xs px-1"
                      >
                        K
                      </span>
                      <span
                        v-if="item.isDangerousGoods"
                        class="ml-1 bg-red-lp-600 rounded text-center text-red-lp-1600 font-medium text-xs px-1"
                      >
                        DG
                      </span>
                    </div>
                  </div>
                </template>
                <template v-slot:selected-info="{ selected }">
                  <div class="flex flex-row ml-1">
                    <span
                      v-if="selected && selected.isQuarantine"
                      class="bg-yellow-lp-200 rounded text-center text-yellow-lp-100 font-medium text-xs px-1"
                    >
                      K
                    </span>
                    <span
                      v-if="selected && selected.isDangerousGoods"
                      class="ml-1 bg-red-lp-600 rounded text-center text-red-lp-1600 font-medium text-xs px-1"
                    >
                      DG
                    </span>
                  </div>
                </template>
              </SelectSearch>
            </td>
            <td id="cipl-quantity-wrapper" class="pr-6" :class="decideBorderBottomTableColumn(index)">
              <lp-input
                v-if="!!error.listCommodityCIPLDocInternational[index]"
                id="cipl-quantity"
                class="cipl-quantity"
                :format="formatCIPLQuantityNomorOnly"
                v-model="cipl.quantity"
                placeholder="0"
                :error="!!decideShowError(error.listCommodityCIPLDocInternational[index][1], cipl.indexQuantity)"
                :error-caption="decideShowError(error.listCommodityCIPLDocInternational[index][1], cipl.indexQuantity)"
                @focus="updateFIeldIndex(cipl.indexQuantity)"
                @update:modelValue="validateCIPLQuantity(index)"
                :disabled="getRuleTFtzCiplDisabled || getRuleTInterCiplDisabled"
                :disableBackground="getRuleTFtzCiplDisabled || getRuleTInterCiplDisabled"
              />
            </td>
            <td id="cipl-goods-price-wrapper" class="pr-6" :class="decideBorderBottomTableColumn(index)">
              <lp-input
                v-if="!!error.listCommodityCIPLDocInternational[index]"
                id="cipl-goods-price"
                class="cipl-goods-price"
                placeholder="0"
                v-model="cipl.goodsPrice"
                :format="formatCIPLGoodsPrice"
                :prefix="isEditSttMY ? 'RM' : getTranslationText('goodsPricePrefix')"
                :error="!!decideShowError(error.listCommodityCIPLDocInternational[index][2], cipl.indexGoodsPrice)"
                :error-caption="decideShowError(error.listCommodityCIPLDocInternational[index][2], cipl.indexGoodsPrice)"
                @focus="updateFIeldIndex(cipl.indexGoodsPrice)"
                @keydown.space.prevent
                @update:modelValue="validateCIPLGoodsPrice(index)"
                :disabled="getRuleTFtzCiplDisabled || getRuleTInterCiplDisabled"
                :disableBackground="getRuleTFtzCiplDisabled || getRuleTInterCiplDisabled"
              />
            </td>
            <td class="pr-6" :class="decideBorderBottomTableColumn(index)">
              <button v-show="listCommodityCIPL.length > 1  && !getRuleTFtzCiplDisabled && !getRuleTInterCiplDisabled" class="text-red-lp-100 font-semibold flex flex-row gap-2 items-center mt-4" @click="() => onDeleteCIPL(index)">
                <img src="@/app/ui/assets/svg/delete.svg" alt="plus" style="width: 18px; height: 18px;">
                {{ getTranslationText("deleteCIPLBtnText") }}
              </button>
            </td>
          </tr>
          <tr v-if="listCommodityCIPL.length < MAX_CIPL && !getRuleTFtzCiplDisabled && !getRuleTInterCiplDisabled">
            <td class="px-3 py-1.5 border-t border-gray-lp-2100" colspan="5">
              <button class="text-red-lp-100 font-semibold flex flex-row gap-2 items-center" @click="onAddCIPL">
                <img class="w-5 h-5" src="@/app/ui/assets/svg/plus-active.svg" alt="plus">
                {{ getTranslationText("addCIPLBtnText") }}
              </button>
            </td>
          </tr>
      </table>
    </section>
    <section class="flex flex-row gap-3">
      <section class="w-1/2 flex flex-col gap-3">
        <DataWrapper class="text-xs" :label="getTranslationText('emailLabel')" id="doc-international-input-wrapper" :optional="!isEmailRequred">
          <LpInput
            id="doc-international-input"
            class="w-full"
            :placeholder="getTranslationText('emailPlaceholder')"
            v-model="modelValue.email"
            :maxLength="100"
            :error="!!decideShowError(error.emailDocInternational, indexEmail)"
            :error-caption="decideShowError(error.emailDocInternational, indexEmail)"
            @focus="updateFIeldIndex(indexEmail)"
            @update:modelValue="validateEmail"
            :disabled="getRuleTFtzEmailDisabled || getRuleTInterEmailDisabled"
            :disableBackground="getRuleTFtzEmailDisabled || getRuleTInterEmailDisabled"
          />
        </DataWrapper>
        <DataWrapper class="text-xs" :label="getTranslationText('idNumberLabel')" id="doc-international-input-wrapper" :optional="!isIdentityNumberRequired">
          <LpInput
            id="doc-international-input"
            class="w-full"
            v-model="modelValue.idNumber"
            :format="isFtz ? formatNomorOnly : formatCIPLQuantity"
            :placeholder="getTranslationText('idNumberPlaceholder')"
            :maxLength="100"
            :error="!!decideShowError(error.idNumberDocInternational, indexIdNumber)"
            :errorCaption="decideShowError(error.idNumberDocInternational, indexIdNumber)"
            @focus="updateFIeldIndex(indexIdNumber)"
            @update:modelValue="validateIdNumber"
            :disabled="getRuleTFtzIdentityNoDisabled || getRuleTInterIdentityNoDisabled"
            :disableBackground="getRuleTFtzIdentityNoDisabled || getRuleTInterIdentityNoDisabled"
          />
        </DataWrapper>
        <DataWrapper class="text-xs" :label="getTranslationText('taxNumberLabel')" id="doc-international-input-wrapper" :optional="!isTaxNumberRequired">
          <LpInput
            id="doc-international-input"
            class="w-full"
            v-model="modelValue.taxNumber"
            :placeholder="getTranslationText('taxNumberPlaceholder')"
            :maxLength="isFtz ? 16 : 100"
            :format="isFtz ? formatNomorOnly : formatCIPLQuantity"
            :minLength="isFtz ? 15 : 1"
            :error="!!decideShowError(error.taxNumberDocInternational, indexTaxNumber)"
            :errorCaption="decideShowError(error.taxNumberDocInternational, indexTaxNumber)"
            @focus="updateFIeldIndex(indexTaxNumber)"
            @update:modelValue="validateTaxNumber"
            :disabled="getRuleTFtzTaxNoDisabled || getRuleTInterTaxNoDisabled"
            :disableBackground="getRuleTFtzTaxNoDisabled || getRuleTInterTaxNoDisabled"
          />
        </DataWrapper>
        <DataWrapper v-if="isFtz" class="text-xs" :label="getTranslationText('shipmentStatusLabel')" id="doc-international-input-wrapper" optional>
          <CustomDropdown
            id="doc-international-input"
            v-model="modelValue.shipmentStatus"
            :isDisabled="getRuleTFtzShipmentStatusDisabled"
            :disableBackground="getRuleTFtzShipmentStatusDisabled"
            :options="accountIsNonForeign ? shipmentStatusOptions : shipmentStatusInterpackOptions"
            :placeholder="getTranslationText('shipmentStatusPlaceholder')"
            :selectedItem="modelValue.shipmentStatus"
            @click="updateFIeldIndex(indexShipmentStatus)"
          />
        </DataWrapper>
      </section>
      <section id="supporting-document-wrapper" class="rounded-lg border border-gray-lp-1400 p-3 w-1/2 flex flex-col" style="">
        <div class="flex flex-row items-center justify-between">
          <DataWrapper class="text-xs" :label="getTranslationText('supportingDocumentLabel')" id="doc-international-input-wrapper" :optional="isFtz" :isDefault="false" />
          <div class="text-gray-lp-600">{{ getTranslationText("supportingDocumentSpec") }}</div>
        </div>
        <div class="flex flex-row items-end justify-between">
          <UploadImageTiny
            id="doc-international-upload-img"
            :class="{'supporting-document-error-box': !!decideShowError(error.idImageDocInternational, indexImageIdUrl)}"
            :title="getTranslationText('supportingDocumentIdLabel')"
            accept="image/jpg, image/jpeg, image/png"
            v-model="modelValue.imageIdUrl"
            :defaultImage="imageIdUrl"
            :optional="!isIdentityImageRequired"
            :maxSize="5"
            :showErrorMessage="false"
            @error="validateImageId"
            @click="updateFIeldIndex(indexImageIdUrl)"
            @update:modelValue="validateImageId"
            @upload="onUploadIdImage"
            @remove="onRemoveImage(imageIdUrlTemp)"
            :disabled="getRuleTFtzImageEmailDisabled || getRuleTInterImageEmailDisabled"
          />
          <UploadImageTiny
            id="doc-international-upload-img"
            :class="{'supporting-document-error-box': !!decideShowError(error.taxImageDocInternational, indexImageIdUrl)}"
            :title="getTranslationText('supportingDocumentTaxLabel')"
            accept="image/jpg, image/jpeg, image/png"
            v-model="modelValue.imageTaxUrl"
            :defaultImage="imageTaxUrl"
            :optional="!isTaxImageRequired"
            :maxSize="5"
            :showErrorMessage="false"
            @error="validateImageTax"
            @click="updateFIeldIndex(indexImageTaxUrl)"
            @update:modelValue="validateImageTax"
            @upload="onUploadTaxImage"
            @remove="onRemoveImage(imageTaxUrlTemp)"
            :disabled="getRuleTFtzImageTaxNoDisabled || getRuleTInterImageTaxNoDisabled"
          />
          <UploadImageTiny
            id="doc-international-upload-img"
            :class="{'supporting-document-error-box': !!decideShowError(error.packageBeforePackingImageDocInternational, indexImageBeforePackingUrl)}"
            :title="getTranslationText('supportingDocumentBeforePackingLabel')"
            accept="image/jpg, image/jpeg, image/png"
            v-model="modelValue.imageBeforePackingUrl"
            :defaultImage="iamgeBeforePackingUrl"
            :optional="!isBeforeAndAfterPackingImageRequired"
            :maxSize="5"
            :showErrorMessage="false"
            @error="validateImageBeforePacking"
            @click="updateFIeldIndex(indexImageBeforePackingUrl)"
            @update:modelValue="validateImageBeforePacking"
            @upload="onUploadBeforePackingImage"
            @remove="onRemoveImage(imageBeforePackingUrlTemp)"
            :disabled="getRuleTFtzImageBeforePackingDisabled || getRuleTInterImageBeforePackingDisabled"
          />
          <UploadImageTiny
            id="doc-international-upload-img"
            :class="{'supporting-document-error-box': !!decideShowError(error.packageAfterPackingImageDocInternational, indexImageAfterPackingUrl)}"
            :title="getTranslationText('supportingDocumentAfterPackingLabel')"
            accept="image/jpg, image/jpeg, image/png"
            v-model="modelValue.imageAfterPackingUrl"
            :defaultImage="imageAfterPackingUrl"
            :optional="!isBeforeAndAfterPackingImageRequired"
            :maxSize="5"
            :showErrorMessage="false"
            @error="validateImageAfterPacking"
            @click="updateFIeldIndex(indexImageAfterPackingUrl)"
            @update:modelValue="validateImageAfterPacking"
            @upload="onUploadAfterPackingImage"
            @remove="onRemoveImage(imageAfterPackingUrlTemp)"
            :disabled="getRuleTFtzImageAfterPackingDisabled || getRuleTInterImageAfterPackingDisabled"
          />
        </div>
        <div v-if="!!supportingDocumentErrorMessage" class="flex flex-row items-center gap-2">
          <img
            src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
            class="w-4.5 max-w-none"
            alt="exclamation tiangle red"
          />
          <div class="text-sm text-red-lp-1200">
            {{$t(supportingDocumentErrorMessage)}}
          </div>
        </div>
      </section>
    </section>
  </section>
  <ModalAllCommodity
    v-if="isModalViewAll"
    @close="clickViewAll"
    @change="onChooseCommodity"
  />
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import { Commodity } from '@/domain/entities/Commodity';
import { AccountController } from '@/app/ui/controllers/AccountController';
import { debounce } from 'lodash';
import { RequestListCommodity } from '@/data/payload/api/CommodityApiRequest';
import { CommodityController } from '@/app/ui/controllers/CommodityController';
import { CommodityData } from '@/domain/entities/BulkBooking';
import ModalAllCommodity from "../../comodity/modal-all-commodity.vue";
import { DocInternationalModelValueType, CommodityCIPL, ErrorBookingV3 } from '@/domain/entities/CreateBookingV3';
import { parseZodError } from '../../../utils';
import { emailSchema, idNumberSchema, taxNumberSchema, itemDetailSchema, quantitySchema, goodsPriceSchema, imageSchema } from './validation';
import { RequestInternationalDocumentDetail } from '@/domain/entities/InternationalDocument';
import { MainAppController } from '@/app/ui/controllers/MainAppController';
import { BookingController } from '@/app/ui/controllers/BookingController';
import { DeleteHydraFileRequest, UploadHydraFileRequest } from '@/data/payload/api/BookingRequest';
import { SttAdjustmentRule } from "@/domain/entities/ShipmentBooking";
import { UploadMultiple, OptionsClass } from '@/domain/entities/MainApp';
import { formatInputMoney, formatInputMoneyWithDecimal, formatInputNumberOnly, formatInputNumberOnlyV2, maskBankAccountName, numberOnly } from '@/app/infrastructures/misc/Utils';
import { ConfigValidationForm } from "@/domain/entities/CreateBookingV3";
import { formatInputNoDecimal } from "@/app/infrastructures/misc/common-library/FormatInputNoDecimal";

class Props {
  modelValue = prop<DocInternationalModelValueType>({
    required: true,
    default: () => new DocInternationalModelValueType()
  });
  id = prop<string>({
    required: true,
    default: "international-document"
  });
  originCityId = prop<number>({
    required: true,
    default: 0
  });
  destinationCityId = prop<number>({
    required: true,
    default: 0
  });
  isFtz = prop<boolean>({
    required: true,
    default: false
  });
  indexListCommodityCIPL = prop<number>({
    required: true
  });
  indexEmail = prop<number>({
    required: true
  });
  indexTaxNumber = prop<number>({
    required: true
  });
  indexShipmentStatus = prop<number>({
    required: true
  });
  indexIdNumber = prop<number>({
    required: true
  });
  indexImageBeforePackingUrl = prop<number>({
    required: true
  });
  indexImageAfterPackingUrl = prop<number>({
    required: true
  });
  indexImageIdUrl = prop<number>({
    required: true
  });
  indexImageTaxUrl = prop<number>({
    required: true
  });
  currentIndex = prop<number>({
    required: true
  });
  error = prop<ErrorBookingV3>({
    type: Object,
    required: true
  });
  internationalDocumentDetailData = prop<RequestInternationalDocumentDetail>({
    type: Object,
    required: true,
    default: () => new RequestInternationalDocumentDetail()
  });
  configFtzCipl = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configFtzIdentityNo = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configFtzTaxNo = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configFtzEmail = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configFtzImageTaxNo = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configFtzImageEmail = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configFtzImageBeforePacking = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configFtzImageAfterPacking = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configFtzShipmentStatus = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configInterCipl = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configInterEmail = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configInterIdentityNo = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configInterTaxNo = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configInterImageAfterPacking = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configInterImageBeforePacking = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configInterImageTaxNo = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configInterImageEmail = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  isEditSttMY = prop<boolean>({
    default: false
  });
};

@Options({
  components: {
    Commodity,
    ModalAllCommodity
  },
  watch: {
    currentIndex: {
      handler(index = 0) {
        this.updateFIeldIndex(index);
      },
      deep: true
    },
    "internationalDocumentDetailData": {
      handler() {
        this.resetErrorChangeDest();
      }
    },
    "listCommodityCIPL.length": {
      handler(length: number) {
        if (!length) this.onAddCIPL(true)
      }
    }
  }
})
export default class DocInternational extends Vue.with(Props) {
  dataListCommodities: Commodity[] = [];
  errorCommodity = false;
  isCommodityNotFound = false;
  isModalViewAll = false;
  isFocused = false;
  selectedCIPLIndex = 0;
  MAX_CIPL = 15;
  imageIdUrlTemp = "";
  imageTaxUrlTemp = "";
  imageAfterPackingUrlTemp = "";
  imageBeforePackingUrlTemp = "";


  async mounted() {
    if (!this.listCommodityCIPL.length) {
      this.onAddCIPL(true);
    } else {
      this.error.listCommodityCIPLDocInternational = [];
      this.listCommodityCIPL.forEach(() => {
        this.error.listCommodityCIPLDocInternational.push(["", "", ""]);
      });
    }

    this.initShipmentStatus();

    if (!this.isFtz) this.$emit("fetch-config");
  }

  get getRuleTFtzCiplDisabled() {
    return this.configFtzCipl.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get getRuleTFtzIdentityNoDisabled() {
    return this.configFtzIdentityNo.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get getRuleTFtzTaxNoDisabled() {
    return this.configFtzTaxNo.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get getRuleTFtzEmailDisabled() {
    return this.configFtzEmail.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get getRuleTFtzImageTaxNoDisabled() {
    return this.configFtzImageTaxNo.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get getRuleTFtzImageEmailDisabled() {
    return this.configFtzImageEmail.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get getRuleTFtzImageBeforePackingDisabled() {
    return this.configFtzImageBeforePacking.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get getRuleTFtzImageAfterPackingDisabled() {
    return this.configFtzImageAfterPacking.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get getRuleTFtzShipmentStatusDisabled() {
    return this.configFtzShipmentStatus.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get getRuleTInterCiplDisabled() {
    return this.configInterCipl.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get getRuleTInterIdentityNoDisabled() {
    return this.configInterIdentityNo.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get getRuleTInterTaxNoDisabled() {
    return this.configInterTaxNo.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get getRuleTInterEmailDisabled() {
    return this.configInterEmail.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get getRuleTInterImageTaxNoDisabled() {
    return this.configInterImageTaxNo.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get getRuleTInterImageEmailDisabled() {
    return this.configInterImageEmail.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get getRuleTInterImageBeforePackingDisabled() {
    return this.configInterImageBeforePacking.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get getRuleTInterImageAfterPackingDisabled() {
    return this.configInterImageAfterPacking.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get listCommodityCIPL() {
    return this.modelValue.listCommodityCIPL || [];
  }

  set listCommodityCIPL(val: CommodityCIPL[]) {
    this.$emit("update:modelValue.listCommodityCIPL", val)
  }

  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
  }

  get commodities() {
    return this.dataListCommodities.map((item) => {
      return {
        id: item.commodity_id,
        name: this.accountIsNonForeign
          ? item.commodity_name
          : item.commodity_name_en,
        code: item.commodity_code,
        status: item.commodity_status,
        isDangerousGoods: item.isDangerousGoods,
        isQuarantine: item.isQuarantine,
        hsCode: item.hs_code,
        nameId: item.commodity_name,
        nameEn: item.commodity_name_en
      };
    });
  }

  get supportingDocumentErrorMessage() {
    const message = [
      this.indexImageIdUrl <= this.currentIndex ? this.error.idImageDocInternational : "",
      this.indexImageTaxUrl <= this.currentIndex ? this.error.taxImageDocInternational : "",
      this.indexImageAfterPackingUrl <= this.currentIndex ? this.error.packageAfterPackingImageDocInternational : "",
      this.indexImageBeforePackingUrl <= this.currentIndex ? this.error.packageBeforePackingImageDocInternational : ""
    ]

    return message.filter(msg => !!msg)[0];
  }

  get shipmentStatusOptions(){
    return [
      new OptionsClass({ name: "Ecommerce", value: "ecommerce" }),
      new OptionsClass({ name: "Produk lokal / Batam", value: "batam" }),
      new OptionsClass({ name: "Eks luar Batam / transit", value: "transit" }),
      new OptionsClass({ name: "Salah kirim / return", value: "return" }),
      new OptionsClass({ name: "Personal effect", value: "personal-effect" })
    ]
  }

  get shipmentStatusInterpackOptions() {
    return [
      new OptionsClass({ name: "Select shipment status", value: "" }),
      new OptionsClass({ name: "Retail", value: "retail" }),
      new OptionsClass({ name: "Diplomatic Pouch", value: "diplomatic-pouch" }),
      new OptionsClass({ name: "Personal Effect", value: "personal-effect" }),
      new OptionsClass({ name: "Marketplace", value: "ecommerce" })
    ];
  }

  get isOtherCommodityRequired() {
    if (this.isFtz) return true;
    return this.internationalDocumentDetailData.commodity;
  }

  get isEmailRequred() {
    return !this.isFtz && this.internationalDocumentDetailData.email;
  }

  get isIdentityNumberRequired() {
    return !this.isFtz && this.internationalDocumentDetailData.idcIsIdentityNumber;
  }

  get isTaxNumberRequired() {
    return !this.isFtz && this.internationalDocumentDetailData.idcIsTaxIdentificationNumber;
  }

  get isIdentityImageRequired() {
    return !this.isFtz && this.internationalDocumentDetailData.ktp;
  }

  get isTaxImageRequired() {
    return !this.isFtz && this.internationalDocumentDetailData.npwp;
  }

  get isBeforeAndAfterPackingImageRequired() {
    this.modelValue.imageAfterPackingUrl
    this.modelValue.imageBeforePackingUrl
    this.modelValue.imageIdUrl
    this.modelValue.imageTaxUrl
    return !this.isFtz && this.internationalDocumentDetailData.afterPacking;
  }

  get imageAfterPackingUrl() {
    if (typeof this.modelValue.imageAfterPackingUrl === "string")
      return this.modelValue.imageAfterPackingUrl;
    return "";
  }

  get iamgeBeforePackingUrl() {
    if (typeof this.modelValue.imageBeforePackingUrl === "string")
      return this.modelValue.imageBeforePackingUrl;
    return "";
  }

  get imageIdUrl() {
    if (typeof this.modelValue.imageIdUrl === "string")
      return this.modelValue.imageIdUrl;
    return "";
  }

  get imageTaxUrl() {
    if (typeof this.modelValue.imageTaxUrl === "string")
      return this.modelValue.imageTaxUrl;
    return "";
  }

  formatCIPLGoodsPrice(value = 0) {
    return this.accountIsNonForeign
      ? formatInputMoney(value.toString().replace(/[\D]+/g, ""))
      : formatInputMoneyWithDecimal(value);
  }

  getTranslationText(translationKey = "") {
    if (this.isFtz) {
      return this.$t("bookingV3.docInternational."+translationKey+"FTZ")
    }

    return this.$t("bookingV3.docInternational."+translationKey)
  }

  handleInputCommodity(searchValue = "", fieldIndex = 0) {
    if (searchValue) {
      this.listCommodityCIPL[fieldIndex].commodity = new CommodityData({
        name: searchValue,
        code: searchValue
      })
      this.listCommodityCIPL[fieldIndex].name = searchValue;
      this.validateCIPLCommodity(fieldIndex);
    }

    this.fetchCommodityList(searchValue);
  }

  fetchCommodityList = debounce(async (searchValue = "", fieldIndex = 0) => {
    const commodities = await CommodityController.getCommodityList(
      new RequestListCommodity({
        search: searchValue,
        page: 1,
        limit: 20,
        commodityStatus: "active"
      })
    );
    this.dataListCommodities = commodities.data;
  }, 250);
  async fetchCommodityListInfiniteScroll(search = "") {
    CommodityController.commodities.pagination.page++;
    const commodities = await CommodityController.getCommodityList(
      new RequestListCommodity({
        search,
        page: CommodityController.commodities.pagination.page,
        limit: 20,
        commodityStatus: "active"
      })
    );
    this.dataListCommodities.push(...commodities.data);
  }
  changeCommodities(commodityValue: CommodityData, fieldIndex = 0) {
    this.errorCommodity = !this.listCommodityCIPL[fieldIndex].commodity;
    this.isCommodityNotFound = false;
    this.listCommodityCIPL[fieldIndex].name = commodityValue.name || "";
  }

  onFocusCommodityList(parentIndexField = 0) {
    this.isFocused = true;
    if (!this.listCommodityCIPL[parentIndexField].commodity?.id) {
      this.getCommodityList();
    }
  }

  async getCommodityList() {
    this.dataListCommodities = await this.getCommodities({ limit: 20 });
  }

  async getCommodities(options: {
    limit: number;
    isRecommendedOnly?: boolean;
    page?: number;
    commodityStatus?: string;
  }) {
    const commodities = await CommodityController.getCommodityList(
      new RequestListCommodity({
        page: options.page || 1,
        limit: options.limit,
        commodityStatus: options.commodityStatus || "active",
        ...(options.isRecommendedOnly && {
          isRecommendedOnly: options.isRecommendedOnly
        })
      })
    );
    return commodities.data;
  }

  async onAddCIPL(isInitial = false) {
    if (this.listCommodityCIPL.length >= this.MAX_CIPL) return;

    let lastIndex = 0;
    if (this.listCommodityCIPL.length) {
      lastIndex = this.listCommodityCIPL[this.listCommodityCIPL.length-1].indexGoodsPrice-this.indexListCommodityCIPL;
      lastIndex = Number(lastIndex.toFixed(3))
    }
    this.error.listCommodityCIPLDocInternational.push(["", "", ""]);
    this.listCommodityCIPL.push({
      id: new Date().getTime(),
      indexCommodity: this.indexListCommodityCIPL+(lastIndex+0.01),
      indexQuantity: this.indexListCommodityCIPL+(lastIndex+0.02),
      indexGoodsPrice: this.indexListCommodityCIPL+(lastIndex+0.03),
      commodity: new CommodityData({
        name: "",
        code: ""
      }),
      name: "",
      quantity: "",
      goodsPrice: ""
    })

    if (isInitial) return;
    await this.$nextTick();
    (this.$refs[
      `inputCommodity${this.listCommodityCIPL.length - 1}`
    ] as any).$refs.selectSearch.focus();
  }

  onDeleteCIPL(index = 0) {
    if (!this.getRuleTFtzCiplDisabled) {
      this.listCommodityCIPL.splice(index, 1);
      this.error.listCommodityCIPLDocInternational.splice(index, 1);
    }
  }

  clickViewAll(index = 0) {
    if (this.getRuleTFtzCiplDisabled || this.getRuleTInterCiplDisabled) return
    this.selectedCIPLIndex = index;
    this.isModalViewAll = !this.isModalViewAll;
  }
  onChooseCommodity(val: Commodity) {
    const commodityName = this.accountIsNonForeign
        ? val.commodity_name
        : val.commodity_name_en || " ";
    this.listCommodityCIPL[this.selectedCIPLIndex].commodity = {
      id: val.commodity_id,
      name: commodityName,
      code: val.commodity_code,
      status: val.commodity_status,
      isDangerousGoods: val.isDangerousGoods,
      isQuarantine: val.isQuarantine,
      hsCode: val.hs_code,
      nameId: val.commodity_name,
      nameEn: val.commodity_name_en
    } as any;
    this.listCommodityCIPL[this.selectedCIPLIndex].name = commodityName;
    this.validateCIPLCommodity(this.selectedCIPLIndex);
    this.selectedCIPLIndex = 0;
  }

  decideBorderBottomTableColumn(index  = 0) {
    return this.listCommodityCIPL.length > 1 && index == 0 || index > 0 && index !== this.listCommodityCIPL.length - 1 ? 'border-b border-gray-lp-2100' : '';
  }

  async updateFIeldIndex(index = 0) {
    if (index > this.currentIndex && index !== this.currentIndex) {
      this.$emit("update:currentIndex", index);
    }

    await this.$nextTick();

    const validationObj = {
      [this.indexEmail]: this.validateEmail,
      [this.indexIdNumber]: this.validateIdNumber,
      [this.indexTaxNumber]: this.validateTaxNumber,
      [this.indexImageIdUrl]: this.validateImageId,
      [this.indexImageTaxUrl]: this.validateImageTax,
      [this.indexImageBeforePackingUrl]: this.validateImageBeforePacking,
      [this.indexImageAfterPackingUrl]: this.validateImageAfterPacking
    }

    for (let i = 0; i < index; i++) {
      if (validationObj[i]) {
        validationObj[i]()
      }
    }

    const ciplFieldIndex = this.listCommodityCIPL.findIndex(cipl => cipl.indexCommodity === index || cipl.indexGoodsPrice === index || cipl.indexQuantity === index);

    for (let i = 0; i < ciplFieldIndex+1; i++) {
      this.validateCIPLCommodity(i, index)
      this.validateCIPLQuantity(i, index)
      this.validateCIPLGoodsPrice(i, index)
    }

    this.handleTriggerErrorCIPL(index, ciplFieldIndex)
  }

  handleTriggerErrorCIPL(index = 0, ciplFieldIndex: number) {
    if (ciplFieldIndex !== -1) return;
    if (this.indexListCommodityCIPL < index) {
      for (let i = 0; i < this.listCommodityCIPL.length; i++) {
        this.validateCIPLCommodity(i)
        this.validateCIPLQuantity(i)
        this.validateCIPLGoodsPrice(i)
      }
    }
  }

  resetErrorChangeDest() {
    this.error.emailDocInternational = "";
    this.error.idNumberDocInternational = "";
    this.error.taxNumberDocInternational = "";
    this.error.idImageDocInternational = "";
    this.error.taxImageDocInternational = "";
    this.error.packageBeforePackingImageDocInternational = "";
    this.error.packageAfterPackingImageDocInternational = "";
    this.error.listCommodityCIPLDocInternational.forEach((_, index) => {
      this.error.listCommodityCIPLDocInternational[index] = ["", "", ""];
    });
  }

  validateEmail() {
    const message = parseZodError(emailSchema(this.isEmailRequred, this.isFtz, this.modelValue.email), this.modelValue.email);
    this.error.emailDocInternational = message;
  }

  validateIdNumber() {
    const message = parseZodError(idNumberSchema(this.isIdentityNumberRequired), this.modelValue.idNumber);
    this.error.idNumberDocInternational = message;
  }

  validateTaxNumber() {
    const maxSize = this.isFtz ? 16 : 100
    const minSize = this.isFtz ? 15 : 1
    const message = parseZodError(taxNumberSchema(this.isTaxNumberRequired, this.isFtz, this.modelValue.taxNumber, maxSize, minSize), this.modelValue.taxNumber);
    this.error.taxNumberDocInternational = message;
  }
  async validateCIPLCommodity(index = 0, fieldIndex = -1) {
    if (!this.isOtherCommodityRequired) return;
    if (this.$nextTick) await this.$nextTick();
    if (this.modelValue.listCommodityCIPL[index].indexCommodity === fieldIndex) return;
    if (!this.error.listCommodityCIPLDocInternational[index]) return;
    const commodityMessage = parseZodError(itemDetailSchema, this.modelValue.listCommodityCIPL[index].name || "");
    this.error.listCommodityCIPLDocInternational[index][0] = commodityMessage
  }

  validateCIPLQuantity(index = 0, fieldIndex = -1) {
    if (!this.isOtherCommodityRequired) return;
    if (this.modelValue.listCommodityCIPL[index].indexQuantity === fieldIndex) return;
    if (!this.error.listCommodityCIPLDocInternational[index]) return;
    const quantityMessage = parseZodError(quantitySchema, this.modelValue.listCommodityCIPL[index].quantity);
    this.error.listCommodityCIPLDocInternational[index][1] = quantityMessage;
  }

  validateCIPLGoodsPrice(index = 0, fieldIndex = -1) {
    if (!this.isOtherCommodityRequired) return;
    if (this.modelValue.listCommodityCIPL[index].indexGoodsPrice === fieldIndex) return;
    if (!this.error.listCommodityCIPLDocInternational[index]) return;
    const goodsPriceMessage = parseZodError(goodsPriceSchema, this.modelValue.listCommodityCIPL[index].goodsPrice);
    this.error.listCommodityCIPLDocInternational[index][2] = goodsPriceMessage;
  }

  validateImageId(file: any = null) {
    const image: any = this.modelValue.imageIdUrl || file;
    const message = parseZodError(imageSchema(this.isIdentityImageRequired, image), image);
    this.error.idImageDocInternational = message;
    if (message.includes("5 MB")) this.modelValue.imageIdUrl = "";;
  }

  validateImageTax(file: any = null) {
    const image: any = this.modelValue.imageTaxUrl || file;
    const message = parseZodError(imageSchema(this.isTaxImageRequired, image), image);
    this.error.taxImageDocInternational = message;
    if (message.includes("5 MB")) this.modelValue.imageTaxUrl = "";;
  }

  validateImageBeforePacking(file: any = null) {
    const image: any = this.modelValue.imageBeforePackingUrl || file;
    const message = parseZodError(imageSchema(this.isBeforeAndAfterPackingImageRequired, image), image);
    this.error.packageBeforePackingImageDocInternational = message;
    if (message.includes("5 MB")) this.modelValue.imageBeforePackingUrl = "";;
  }

  validateImageAfterPacking(file: any = null) {
    const image: any = this.modelValue.imageAfterPackingUrl || file;
    const message = parseZodError(imageSchema(this.isBeforeAndAfterPackingImageRequired, image), image);
    this.error.packageAfterPackingImageDocInternational = message;
    if (message.includes("5 MB")) this.modelValue.imageAfterPackingUrl = "";;
  }

  decideShowError(errorMessage = "", fieldIndex = 0) {
    if (fieldIndex <= this.currentIndex) return errorMessage;
    return "";
  }

  async uploadImageToHydra(uploadData: UploadMultiple) {
    MainAppController.showLoading()
    try {
      const fileLink = await BookingController.uploadHydraFile(new UploadHydraFileRequest({
        attachFile: uploadData.file,
        folderPath: "/stt"
      }))

      return fileLink;
    } finally {
      MainAppController.closeLoading()
    }
  }

  async onUploadIdImage(uploadData: UploadMultiple) {
    if (!uploadData.file) return;
    try {
      const fileLink = await this.uploadImageToHydra(uploadData);
      this.modelValue.imageIdUrl = fileLink.data;
      this.imageIdUrlTemp = this.modelValue.imageIdUrl;
    } catch(err) {
      this.error.idImageDocInternational = "Error Upload KTP Image"
    }
  }

  async onUploadTaxImage(uploadData: UploadMultiple) {
    if (!uploadData.file) return;
    try {
      const fileLink = await this.uploadImageToHydra(uploadData);
      this.modelValue.imageTaxUrl = fileLink.data;
      this.imageTaxUrlTemp = this.modelValue.imageTaxUrl;
    } catch(err) {
      this.error.taxImageDocInternational = "Error Upload Tax Image"
    }
  }

  async onUploadBeforePackingImage(uploadData: UploadMultiple) {
    if (!uploadData.file) return;
    try {
      const fileLink = await this.uploadImageToHydra(uploadData);
      this.modelValue.imageBeforePackingUrl = fileLink.data;
      this.imageBeforePackingUrlTemp = this.modelValue.imageBeforePackingUrl;
    } catch(err) {
      this.error.packageBeforePackingImageDocInternational = "Error Upload Before Packing Image"
    }
  }

  async onUploadAfterPackingImage(uploadData: UploadMultiple) {
    if (!uploadData.file) return;
    try {
      const fileLink = await this.uploadImageToHydra(uploadData);
      this.modelValue.imageAfterPackingUrl = fileLink.data;
      this.imageAfterPackingUrlTemp = this.modelValue.imageAfterPackingUrl;
    } catch(err) {
      this.error.packageAfterPackingImageDocInternational = "Error Upload After Packing Image"
    }
  }

  formatCIPLQuantity(value: string) {
    const noDecimal = formatInputNoDecimal(String(value));
    return noDecimal;
  }

  formatCIPLQuantityNomorOnly(value: string) {
    const noDecimal = formatInputNumberOnly(String(value));
    return noDecimal;
  }

  formatNomorOnly(value: string) {
    const noDecimal = formatInputNumberOnlyV2(String(value));
    return noDecimal;
  }
  async onRemoveImage(value = "") {
    const payload = new DeleteHydraFileRequest({
      attachFiles: [value]
    });
    await BookingController.deleteHydraFile(payload);
  }

  initShipmentStatus() {
    if (
      this.modelValue.shipmentStatus &&
      typeof this.modelValue.shipmentStatus === "string"
    ) {
      const option = this.shipmentStatusOptions.find(
        (sts) => sts.value === (this.modelValue.shipmentStatus as any)
      );
      this.modelValue.shipmentStatus = option as any;
    }
  }
}
</script>

<style scoped>
::v-deep(#cipl-goods-price) {
  max-width: 180px;
}

td {
  vertical-align: top;
}

::v-deep #dropdown-input-commodity-booking > div.text-red-lp-100.text-12px.xxl\:text-14px.pl-1.py-2.flex.gap-x-2 {
  padding-left: 0px;
}

::v-deep #dropdown-content,
::v-deep #dropdown-input-commodity-booking > div.w-full.border.rounded-md.border-gray-lp-400.text-black-lp-300.py-2\.5 > div > div > div.text-14px.text-red-lp-100.cursor-pointer.whitespace-nowrap.pl-2 {
  font-weight: 500;
}
</style>
<style>
.list-move {
	transition: 0.5s
}

.list-enter-active, .list-leave-active {
	transition: all 0.5s
}

.list-leave-active {
	transition: all 0.2s
}

.list-enter-from, .list-leave-to {
	opacity: 0;
	transform: translateX(100%);
}

#doc-international-input {
  margin: 0px;
  margin-top: 4px;
  height: 36px;
}

#doc-international-upload-img {
  margin: 0px;
  margin-top: 4px;
}

#doc-international-upload-img > div {
  border: 0px;
  box-shadow: none;
  padding: 0px;

  @apply flex flex-col;
}

#doc-international-upload-img > div > div.flex.justify-center.cursor-pointer.items-center.text-12px.border-2.border-dashed.rounded-lg.my-2.p-8.border-gray-lp-400 {
  margin: 0px;
  width: 104px;
  height: 104px;
  margin-bottom: 10px;
}

#doc-international-upload-img > div > div.text-center.pb-1.text-14px {
  width: 104px;
  font-size: 12px;
}

#doc-international-upload-img > div > div.relative.flex.my-3 {
  margin: 0px;
}

#doc-international-upload-img > div > div.relative.flex.my-3 > img {
  width: 104px;
  height: 104px;
  margin-bottom: 10px;
}

#doc-international-input-wrapper > div > div.font-semibold.flex.flex-row.items-center {
  font-size: 12px;
}

#doc-international-input-wrapper > div > div.text-red-lp-100.text-12px.xxl\:text-14px.flex.pl-1.gap-x-2 {
  margin-top: 4px;
  padding: 0px;
  align-items: center;
}

#cipl-quantity-wrapper > div.text-red-lp-100.text-12px.xxl\:text-14px.flex.pl-1.gap-x-2,
#cipl-goods-price-wrapper > div.text-red-lp-100.text-12px.xxl\:text-14px.flex.pl-1.gap-x-2 {
  @apply pl-0 text-xs;
}

#doc-international-input-wrapper > div > div.inline-block.relative.w-full.flex.flex-row > div.pointer-events-none.absolute.inset-y-0.right-0.flex.items-center.px-2.text-gray-700,
#cipl-quantity-wrapper > div.inline-block.relative.w-full.flex.flex-row > div.pointer-events-none.absolute.inset-y-0.right-0.flex.items-center.px-2.text-gray-700,
#cipl-goods-price-wrapper > div.inline-block.relative.w-full.flex.flex-row > div.pointer-events-none.absolute.inset-y-0.right-0.flex.items-center.px-2.text-gray-700 {
  @apply hidden;
}

#doc-international-upload-img > div > div.relative.flex.my-3 > div {
  left: 40px;
  top: 40px;
}

#cipl-quantity {
  width: 100px;
}
#doc-international-upload-img.supporting-document-error-box > div > div.flex.justify-center.cursor-pointer.items-center.text-12px.border-2.border-dashed.rounded-lg.my-2.p-8.border-gray-lp-400 {
  border-color: #ED1D24;
}

#supporting-document-wrapper {
  max-width: 497px;
  max-height: max-content;
}

#supporting-document-wrapper:has(.supporting-document-error-box) {
  max-height: max-content;
}

#doc-international-input > div.bg-white.rounded.cursor-pointer.text-black-lp-300.border-gray-lp-400.flex.items-center.border.leading-tight.px-3.py-2.xxl\:py-2\.5.font-normal.truncate.h-full > span {
  @apply text-sm;
}

#doc-international-input > div.select.w-full.bg-white.border.border-gray-lp-400.pr-1.pl-4.py-1.z-50.flex-row.border-t-0.rounded-b.absolute.flex > div > div {
  @apply text-xs text-black-lp-200 px-4 h-6;

  margin-top: 4px;
  margin-bottom: 4px;
}

#doc-international-input > div.select.w-full.bg-white.border.border-gray-lp-400.pr-1.pl-4.py-1.z-50.flex-row.border-t-0.rounded-b.absolute.flex > div,
#doc-international-input > div.select.w-full.bg-white.border.border-gray-lp-400.pr-1.pl-4.py-1.z-50.flex-row.border-t-0.rounded-b.absolute.flex {
  @apply p-0 gap-0;
}
#doc-international-input > div.select.w-full.bg-white.border.border-gray-lp-400.pr-1.pl-4.py-1.z-50.flex-row.border-t-0.rounded-b.absolute.flex > div > div:hover {
  @apply bg-gray-100;
}

#doc-international-input {
  @apply text-sm;
}
</style>
