<template>
  <DetailLayout
    :onBack="goBack"
    :title="titlePage"
    full-page
    custom-class="px-0"
    :vertical-separator="false"
    v-model:leave-page-confirmation="leavePageConfirmation"
    @leave-page="onLeavePage"
    :loading="isLoading"
    :error="!!errorCause"
    :errorType="errorCause"
    :onTryAgain="fetchDetail"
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
      <Title label="Detail Promo" />
      <div class="grid grid-cols-2 gap-x-6 w-8/12 space-y-3">
        <DataWrapper
          v-if="!isFormTypeAdd"
          class="col-span-2"
          label="Promo ID"
          asterisk
        >
          <lp-input
            v-model="form.promoId"
            placeholder="promo ID"
            disabled
            disableBackground
          />
        </DataWrapper>
        <DataWrapper class="col-span-2" label="Nama Promo" asterisk>
          <lp-input
            v-model="form.promoName"
            placeholder="Masukkan nama promo"
            :disabled="formDisabled('promoName')"
            :disableBackground="formDisabled('promoName')"
          />
        </DataWrapper>
        <DataWrapper class="col-span-2" label="Kota Asal" asterisk>
          <div class="my-1.5">
            <MultipleSelectSearch
              modal-title="Kota Asal Terpilih"
              option-name="kota"
              @focus="fetchCity"
              @filter="filterCity"
              :options="cityOptions"
              v-model="form.originCities"
              keyName="name"
              keyValue="value"
              placeholder="Ketik atau pilih alamat asal"
              :isLoading="isLoadingCity"
              showReset
              able-to-delete-in-modal
              :isDisabled="formDisabled('originCities')"
              :disableBackground="formDisabled('originCities')"
            />
          </div>
        </DataWrapper>
        <DataWrapper class="col-span-2" label="Kota Tujuan" asterisk>
          <div class="my-1.5">
            <MultipleSelectSearch
              modal-title="Kota Tujuan Terpilih"
              option-name="kota"
              @focus="fetchCity"
              @filter="filterCity"
              :options="cityOptions"
              v-model="form.destinationCities"
              keyName="name"
              keyValue="value"
              placeholder="Ketik atau pilih alamat tujuan"
              :isLoading="isLoadingCity"
              showReset
              able-to-delete-in-modal
              :isDisabled="formDisabled('destinationCities')"
              :disableBackground="formDisabled('destinationCities')"
            />
          </div>
        </DataWrapper>
        <DataWrapper class="col-span-2" label="Produk Pengiriman" asterisk>
          <CustomDropdown
            :options="listProductDelivery"
            v-model:selectedItem="form.products"
            :modelValue="form.products"
            placeholder="Pilih produk"
            class="my-1.5"
            :expandUpwards="true"
            :disableBackground="formDisabled('products')"
            :isDisabled="formDisabled('products')"
          />
        </DataWrapper>
        <DataWrapper class="col-span-2" label="Berat Acuan" asterisk>
          <CustomDropdown
            :options="listReferenceWeight"
            v-model:selectedItem="form.referenceWeight"
            :modelValue="form.referenceWeight"
            placeholder="Pilih berat acuan"
            class="my-1.5"
            :expandUpwards="true"
            :isDisabled="formDisabled('referenceWeight')"
            :disableBackground="formDisabled('referenceWeight')"
          >
          </CustomDropdown>
        </DataWrapper>
        <DataWrapper label="Berat Minimal" asterisk>
          <LpInput
            v-model="form.minimumWeight"
            :format="formatInputFloat"
            placeholder="Masukkan berat minimal"
            suffix="Kg"
            :disabled="formDisabled('minimumWeight')"
            :disableBackground="formDisabled('minimumWeight')"
            :error="minimumWeightValidity.error"
            :errorCaption="minimumWeightValidity.errorCaption"
            @change="changeMinimumWeightValidity"
          />
        </DataWrapper>
        <DataWrapper label="Berat Maksimal" asterisk>
          <LpInput
            v-model="form.maximumWeight"
            :format="formatInputFloat"
            placeholder="Masukkan berat maksimal"
            :error="maximumWeightValidity.error || weightValidity.error"
            :errorCaption="maximumWeightValidity.errorCaption || weightValidity.errorCaption"
            @change="changeMaximumWeightValidity"
            suffix="Kg"
            :disabled="formDisabled('maximumWeight')"
            :disableBackground="formDisabled('maximumWeight')"
          />
        </DataWrapper>
        <DataWrapper label="Tanggal Mulai" asterisk>
          <DatePickerV2
            v-bind="propsStartDate"
            class="my-1.5"
            :modelValue="form.startDate"
            @selected="onSelectStartDate"
            :disabled="formDisabled('startDate')"
          />
        </DataWrapper>
        <DataWrapper label="Tanggal Berakhir" asterisk>
          <DatePickerV2
            v-bind="propsEndDate"
            class="my-1.5"
            :modelValue="form.endDate"
            @selected="onSelectEndDate"
          />
        </DataWrapper>
        <DataWrapper class="col-span-2" label="Jenis Promo" asterisk>
          <CustomDropdown
            :options="listOfPromoUnique"
            v-model:selectedItem="form.promoUnique"
            :modelValue="form.promoUnique"
            placeholder="Pilih tipe promo"
            class="my-1.5"
            :expandUpwards="true"
            :isDisabled="form.statusPromo !== 'pending' && !isFormTypeAdd"
            :disableBackground="form.statusPromo !== 'pending' && !isFormTypeAdd"
          >
          </CustomDropdown>
        </DataWrapper>
      </div>
      <div class="py-3">
        <hr />
      </div>
      <Title label="Aturan Diskon" />
      <div class="grid grid-cols-2 gap-x-6 w-8/12 space-y-3">
        <DataWrapper class="col-span-2" label="Tipe Promo Diskon" asterisk>
          <CustomDropdown
            :options="listPromoType"
            v-model:selectedItem="form.promoType"
            placeholder="Pilih tipe promo diskon"
            class="my-1.5"
            isDisabled
            disableBackground
            @select="onSelectPromoType"
          >
          </CustomDropdown>
        </DataWrapper>
        <template v-if="isFormPromoTypeIsPercentage">
          <DataWrapper label="Persentase Diskon" asterisk>
            <LpInput
              v-model="form.promoAmount"
              :format="formatInputNumberOnly"
              placeholder="Masukkan jumlah promo"
              v-bind="discountValidity"
              suffix="%"
              :disabled="formDisabled('promoAmount')"
              :disableBackground="formDisabled('promoAmount')"
            />
          </DataWrapper>
          <DataWrapper label="Maksimum Diskon" optional>
            <LpInput
              v-model="form.maximumDiscount"
              :format="formatInputNumberAbleZero"
              placeholder="Jumlah maksimum prormo"
              suffix="IDR"
              :disabled="formDisabled('maximumDiscount')"
              :disableBackground="formDisabled('maximumDiscount')"
            />
          </DataWrapper>
          <DataWrapper class="col-span-2" label="Kalkulasi Parameter" asterisk>
            <CustomDropdown
              :options="listPromoQuantifier"
              v-model:selectedItem="form.promoQuantifier"
              placeholder="Pilih Tipe"
              class="my-1.5"
              :isDisabled="formDisabled('promoQuantifier')"
              :disableBackground="formDisabled('promoQuantifier')"
              :expandUpwards="true"
            >
            </CustomDropdown>
          </DataWrapper>
        </template>
        <template v-if="isFormPromoTypeIsFlat">
          <DataWrapper label="Potongan Harga" asterisk>
            <LpInput
              v-model="form.promoAmount"
              :format="formatInputNumberOnly"
              placeholder="Masukkan besaran potongan harga"
              prefix="IDR"
              :disabled="formDisabled('maximumWeight')"
              :disableBackground="formDisabled('maximumWeight')"
            />
          </DataWrapper>
          <DataWrapper label="Minimal Ongkos Kirim" optional>
            <LpInput
              v-model="form.minimumTransaction"
              :format="formatInputNumberAbleZero"
              placeholder="Jumlah minimal ongkos kirim"
              prefix="IDR"
              :disabled="formDisabled('minimumTransaction')"
              :disableBackground="formDisabled('minimumTransaction')"
            />
          </DataWrapper>
        </template>
        <DataWrapper
          class="col-span-2"
          label="Digunakan Untuk"
          id="checkbox-applied-to"
          asterisk
        >
          <NestedCheckbox 
            class="mt-4"
            :parent="parentShipmentCheckbox"
            :childItems="childShipmentCheckbox"
            @parentUpdated="onCheckAllShipment"
            @childUpdated="onCheckShipment"
          />
          <CheckboxV2
            label="Retail"
            class="mt-4 mb-10"
            :textSize="14"
            keyName="appliedToRetail"
            :value="form.appliedToRetail"
            :disabled="formDisabled('appliedToRetail')"
            @update:value="onUpdateAppliedToRetail"
          />
        </DataWrapper>
      </div>
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities, NestedCheckboxItem, OptionsClass } from "@/domain/entities/MainApp";
import { LocationController } from "@/app/ui/controllers/LocationController";
import debounce from "lodash/debounce";
import parseInputFloatToFloat from "@/app/infrastructures/misc/common-library/ParseInputFloatToFloat";
import formatInputNumberOnly from "@/app/infrastructures/misc/common-library/FormatInputNumberOnly";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { SubmitPromoConfigurationApiRequest } from "@/data/payload/api/PromoConfigurationApiRequest";
import { PromoConfigurationController } from "@/app/ui/controllers/PromoConfigurationController";
import formatInputDecimal from "@/app/infrastructures/misc/common-library/FormatInputDecimal";
import { flags } from "@/feature-flags";
import { FlagsPromoDiscount } from "@/feature-flags/flags-promo-discount";
import { ProductController } from "@/app/ui/controllers/ProductController";
import { ProductData } from "@/domain/entities/Product";

@Options({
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
export default class PromoConfigurationForm extends Vue {
  async mounted() {
    await this.getProductDelivery();
    this.initFormPromoConfiguration();
  }

  initFormPromoConfiguration() {
    if (!this.isFormTypeAdd) {
      this.fetchDetail();
    }
  }

  listProductDelivery: OptionsClass[] = [];
  async getProductDelivery() {
    const responseProduct = await ProductController.getProductList({
      page: 1,
      limit: 99,
      search: "",
      status: "active",
      productCode: "",
    });
    
    this.listProductDelivery = responseProduct.data.map((item: ProductData) => {
      return {
        name: item.name,
        value: item.name
      }
    });
  }
  // detail
  isLoading = false;
  errorCause = "";
  async fetchDetail() {
    this.errorCause = "";
    this.isLoading = true;
    try {
      const detailPromoConfig = await PromoConfigurationController.getDetailPromoConfiguration(
        Number(this.$route.params.id)
      );
      this.form = new SubmitPromoConfigurationApiRequest({
        promoId: detailPromoConfig.promoConfigurationId,
        promoName: detailPromoConfig.promoConfigurationName,
        promoType: this.listPromoType.find(
          (item: OptionsClass) =>
            item.value === detailPromoConfig.promoConfigurationDiscountType
        ),
        promoQuantifier: this.listPromoQuantifier.find(
          (item: OptionsClass) =>
            item.value ===
            detailPromoConfig.promoConfigurationParameterCalculation
        ),
        statusPromo: detailPromoConfig.promoConfigurationStatus,
        startDate: new Date(detailPromoConfig.promoConfigurationStartDate),
        startDateFromDetail: new Date(
          detailPromoConfig.promoConfigurationStartDate
        ),
        endDate: new Date(detailPromoConfig.promoConfigurationEndDate),
        promoAmount: detailPromoConfig.promoConfigurationPromoDiscount.toString(),
        maximumDiscount: detailPromoConfig.promoConfigurationMaximalPromo.toLocaleString(
          "id"
        ),
        products:
          this.listProductDelivery.find(
            (item: OptionsClass) =>
              item.value ===
              detailPromoConfig.promoConfigurationProductType.split(",")[0]
          ) ||
          new OptionsClass({
            name: detailPromoConfig.promoConfigurationProductType,
            value: detailPromoConfig.promoConfigurationProductType
          }),
        minimumWeight: Number(detailPromoConfig.promoConfigurationMinimalGrossWeight),
        maximumWeight: Number(detailPromoConfig.promoConfigurationMaximalGrossWeight),
        originCities: this.detailPromoConfigSpliting(detailPromoConfig.promoConfigurationOrigin),
        destinationCities: this.detailPromoConfigSpliting(detailPromoConfig.promoConfigurationDestination),
        appliedToRetail: detailPromoConfig.promoConfigurationAppliedList.includes('retail'),
        appliedToShipment: detailPromoConfig.promoConfigurationShipmentOption.filter((shipment) => shipment.value).map((shipment) => shipment.name),
        referenceWeight: this.listReferenceWeight.find((referenceWeight) => referenceWeight.value === detailPromoConfig.pdcPromoReferenceWeight),
        promoUnique: this.listOfPromoUnique.find((item: OptionsClass) => item.value === detailPromoConfig.promoConfigurationType),
      });
    } catch (err) {
      this.errorCause = parsingErrorResponse(err).type;
    } finally {
      this.isLoading = false;
    }
  }

  detailPromoConfigSpliting(detailPromoConfig: any) {
    return detailPromoConfig.split(",")
      .map((city: any) => {
        const parsedCity = city.split(" - ");
        const cityCode = parsedCity[0];
        const cityName = this.convertCityPayload(parsedCity, cityCode);
        return {
          name: cityName,
          value: cityCode
        };
      })
  }

  convertCityPayload(parsedCity: Array<any>, cityCode: string) {
    if (parsedCity[0] === "ALL") {
      return "Semua";
    } else {
      const parsedCityNew = parsedCity[1] ? ` - ${parsedCity[1]}` : "";
      return `${cityCode}${parsedCityNew}`;
    }
  }

  get titlePage() {
    return this.$route.meta.title;
  }
  get isFormTypeAdd() {
    return this.$route.meta.formType === "add";
  }

  // route logic
  leavePageConfirmation = false;
  saveConfirmation = false;
  nextPath = "";
  answerLeavingPage = false;
  goBack() {
    let path = "/tarif/promo-configuration";
    if (!this.isFormTypeAdd) {
      path += `/${this.$route.params.id}`;
    }
    this.$router.push(path);
  }
  onLeavePage() {
    this.answerLeavingPage = true;
    this.$router.push(this.nextPath);
  }
  onCloseSuccess() {
    MainAppController.closeMessageModal();
    this.answerLeavingPage = true;
    this.goBack();
  }

  // city
  fetchCity(search: string) {
    LocationController.getCityList({
      search: search,
      status: "active",
      page: 1,
      limit: 10
    });
  }
  filterCity = debounce((search: string) => {
    if (search.length > 2 || !search) this.fetchCity(search);
  }, 250);
  get cityOptions() {
    return [
      {
        name: "Semua",
        value: "ALL"
      },
      ...LocationController.cityData.cityData.map(e => ({
        id: e.id,
        name: `${e.code} - ${e.name}`,
        value: `${e.code}`
      }))
    ];
  }
  get isLoadingCity() {
    return LocationController.isLoading;
  }

  // date
  get propsStartDate() {
    return {
      minDate: this.$moment()
        .add(1, "day")
        .toDate()
    };
  }
  get propsEndDate() {
    return {
      disabled: !this.form.startDate || this.formDisabled("endDate"),
      minDate:
        this.form.startDate ||
        this.$moment()
          .add(1, "day")
          .toDate()
    };
  }
  onSelectStartDate(value: Date) {
    this.form.startDate = value;
    if (this.form.startDate > this.form.endDate) {
      this.form.endDate = "";
    }
  }
  onSelectEndDate(value: Date) {
    this.form.endDate = value;
  }

  // promo type
  get listPromoType() {
    return [
      {
        name: "Percentage",
        value: "percentage"
      },
      {
        name: "Flat",
        value: "flat"
      }
    ];
  }
  onSelectPromoType() {
    this.form.promoAmount = "";
    this.form.maximumDiscount = "";
    this.form.minimumTransaction = "";
  }

  // quantifier promo
  get listPromoQuantifier() {
    return [
      {
        name: "Total Tariff",
        value: "total_tariff"
      },
      {
        name: "Publish Rate",
        value: "publish_rate"
      },
      {
        name: "Publish Rate + Shipping Surcharge",
        value: "publish_rate,shipping_surcharge"
      },
      {
        name:
          "Publish Rate + Shipping Surcharge + Origin Forward Rate + Destination Forward Rate",
        value:
          "publish_rate,shipping_surcharge,origin_forward_rate,destination_forward_rate"
      }
    ];
  }

  get disableReferenceWeightAndAppliedTo() {
    return FlagsPromoDiscount.disable_reference_weight_and_applied_to.isEnabled()
  }

  // reference weight
  get listReferenceWeight() {
    return [
      new OptionsClass({
        name: "Gross Weight",
        value: "gross_weight",
      }),
      new OptionsClass({
        name: "Volume Weight",
        value: "volume_weight",
      }),
      new OptionsClass({
        name: "Chargeable Weight",
        value: "chargeable_weight",
      }),
    ];
  }

  // shipment list apllied for
  get shipmentList() {
    return flags.feature_pdc_list_shipment.getValue().split(",");
  }

  get parentShipmentCheckbox() {
    const isAllShipmentChecked = this.shipmentList.every((shipment) => this.form.appliedToShipment.includes(shipment))
    return new NestedCheckboxItem({
      label: "Shipment :",
      textSize: 14,
      keyName: "shipment",
      disabled: this.formDisabled("appliedToShipment"),
      value: isAllShipmentChecked
    });
  }

  get childShipmentCheckbox() {
    return this.shipmentList.map(
      (shipment: string) =>
        new NestedCheckboxItem({
          label: shipment,
          textSize: 14,
          keyName: shipment,
          disabled: this.formDisabled("appliedToShipment"),
          value: this.form.appliedToShipment.includes(shipment)
        })
    );
  }

  onCheckAllShipment(isChecked: boolean) {
    this.form.appliedToShipment = isChecked ? [...this.shipmentList] : [];
  }

  onCheckShipment(shipment: NestedCheckboxItem) {
    const indexOfShipment = this.form.appliedToShipment.indexOf(
      shipment.keyName
    );
    indexOfShipment >= 0
      ? this.form.appliedToShipment.splice(indexOfShipment, 1)
      : this.form.appliedToShipment.push(shipment.keyName);
  }

  onUpdateAppliedToRetail(value: boolean) {
    this.form.appliedToRetail = value;
  }
  // form
  form = new SubmitPromoConfigurationApiRequest({
    promoType: new OptionsClass(this.listPromoType[0]),
    appliedToRetail: this.disableReferenceWeightAndAppliedTo,
    referenceWeight: this.disableReferenceWeightAndAppliedTo
      ? this.listReferenceWeight[0]
      : new OptionsClass(),
  });
  get formMinimumWeight() {
    return Number(this.form.minimumWeight);
  }
  get formMaximumWeight() {
    return Number(this.form.maximumWeight);
  }
  get formPromoAmount() {
    return parseInputFloatToFloat(this.form.promoAmount);
  }
  get isFormPromoTypeIsPercentage() {
    return this.form.promoType.value === this.listPromoType[0].value;
  }
  get isFormPromoTypeIsFlat() {
    return this.form.promoType.value === this.listPromoType[1].value;
  }

  // form validation
  formatInputFloat(value: string) {
   return formatInputDecimal(value);
  }
  formatInputNumberOnly(value: string) {
    return formatInputNumberOnly(value);
  }
  formatInputNumberAbleZero(value: string) {
    return formatInputNumberOnly(value, true);
  }
  get discountValidity() {
    return {
      error: this.formPromoAmount > 100,
      errorCaption: "Diskon tidak boleh melebihi 100%"
    };
  }
  get weightValidity() {
    if (this.formMinimumWeight > this.formMaximumWeight) {
      return {
        error: true,
        errorCaption: "Berat Maksimal harus lebih besar dari Berat Minimal"
      };
    }
    return this.maximumWeightValidity;
  }
  maximumWeightValidity = {
    error: false,
    errorCaption: ""
  }
  changeMaximumWeightValidity(val: any) {
    this.maximumWeightValidity.error = val <= 0;
    this.maximumWeightValidity.errorCaption = val <= 0 ? "Berat Maksimal tidak boleh 0" : "";
  }
  minimumWeightValidity = {
    error: false,
    errorCaption: ""
  };
  changeMinimumWeightValidity(val: any) {
    this.minimumWeightValidity.error = val <= 0;
    this.minimumWeightValidity.errorCaption = "Berat Minimal tidak boleh 0";
  }
  get isFormPromoTypePercentageValid() {
    return this.isFormPromoTypeIsPercentage
      ? !!this.form.promoAmount &&
          !this.discountValidity.error &&
          !!this.form.promoQuantifier.value
      : true;
  }
  get isFormPromoTypeFlatValid() {
    return this.isFormPromoTypeIsFlat ? !!this.form.promoAmount : true;
  }
  get isFormValid() {
    return (
      !!this.form.promoName &&
      !!this.form.originCities.length &&
      !!this.form.destinationCities.length &&
      !!this.form.products.value &&
      !!this.formMinimumWeight &&
      !!this.formMaximumWeight &&
      !this.weightValidity.error &&
      !this.maximumWeightValidity.error &&
      !!this.form.startDate &&
      !!this.form.endDate &&
      !!this.form.promoType.value &&
      !!this.form.promoUnique.value &&
      this.isFormPromoTypePercentageValid &&
      this.isFormPromoTypeFlatValid &&
      !!this.form.referenceWeight &&
      (this.form.appliedToRetail || !!this.form.appliedToShipment.length)
    );
  }
  async onSaveForm() {
    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    try {
      if (this.isFormTypeAdd) {
        await PromoConfigurationController.createPromoConfiguration(this.form);
      } else {
        await PromoConfigurationController.editPromoConfiguration(this.form);
      }
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          title: this.isFormTypeAdd
            ? "Pembuatan Promo Baru Berhasil !"
            : "Perubahan Promo Berhasil !",
          textSuccess: "OK",
          onSubmit: () => this.onCloseSuccess(),
          image: "image-modal-success"
        })
      );
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(
          error,
          `${!this.isFormTypeAdd ? "Perubahan" : "Pembuatan"} Promo Gagal!`,
          () => this.onSaveForm()
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  // logic disabled form by status
  formDisabled(key: string) {
    if (
      (key === "appliedToRetail" ||
        key === "appliedToShipment" ||
        key === "referenceWeight") &&
      this.disableReferenceWeightAndAppliedTo
    ) {
      return this.disableReferenceWeightAndAppliedTo;
    }
    if (this.isFormTypeAdd) {
      return false
    };
    if (this.form.statusPromo === "pending") {
      return false;
    } else {
      return key !== "endDate";
    }
  }

  get listOfPromoUnique() {
    return [{
      name: "Tactical",
      value: "tactical",
    }, {
      name: "Campaign",
      value: "campaign",
    }];
  }
}
</script>

<style>
#checkbox-applied-to .p-checkbox-disabled .p-highlight {
  background-color: #A7A8AA !important;
  border-color: #A7A8AA !important;
}
#checkbox-applied-to .p-checkbox-disabled .p-checkbox-box:not(.p-highlight) {
  background-color: #A7A8AA !important;
  border-color: #E0E0E0 !important;
}
</style>
