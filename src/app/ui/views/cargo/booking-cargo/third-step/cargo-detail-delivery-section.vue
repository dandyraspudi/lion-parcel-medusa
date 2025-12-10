<template>
  <Title :label="$t('Detail Pengiriman')" />
  <div class="grid gap-x-5 gap-y-6 grid-cols-2 w-3/4">
    <template v-if="isCargoPlaneManual">
      <template v-if="isValidAwb">
        <DataWrapper
          :label="$t('Kota asal')"
          :value="
            `${formBooking.originCityCode} - ${formBooking.originCityName}`
          "
        />
        <DataWrapper
          :label="$t('Kota tujuan')"
          :value="
            `${formBooking.destinationCityCode} - ${formBooking.destinationCityName}`
          "
        />

        <div
          v-if="formBooking.awbTracking?.length"
          class="col-span-2 flex flex-col gap-y-2"
        >
          <Title :label="$t('Detail Pengiriman')" :fontSize="14" />

          <div
            class="rounded-2xl border border-gray-lp-1600 divide-y divide-gray-lp-1600 text-black-lp-300"
          >
            <div class="grid grid-cols-4 p-3 gap-x-8">
              <Title :label="$t('Nomor penerbangan')" :fontSize="12" />
              <Title :label="$t('Tanggal keberangkatan')" :fontSize="12" />
              <Title
                :label="$t('Estimasi keberangkatan/\u200Bkedatangan')"
                :fontSize="12"
                class="break-words"
              />
              <Title :label="$t('Rute')" :fontSize="12" />
            </div>

            <div
              v-for="item in formBooking.awbTracking"
              :key="item.flightNumber"
              class="grid grid-cols-4 p-3 gap-x-8"
            >
              <Title :label="item.flightNumber" :fontSize="12" bold="normal" />
              <Title :label="item.flightDate" :fontSize="12" bold="normal" />
              <Title
                :label="`${item.etd} / ${item.eta}`"
                :fontSize="12"
                bold="normal"
              />
              <Title
                :label="`${item.origin} - ${item.destination}`"
                :fontSize="12"
                bold="normal"
              />
            </div>
          </div>
        </div>

        <DataWrapper
          :label="$t('Bandara asal')"
          :value="formBooking.airportOrigin.name"
        />
        <DataWrapper
          :label="$t('Bandara tujuan')"
          :value="formBooking.airportDestination.name"
        />
      </template>

      <DataWrapper v-if="!isValidAwb" :label="$t('No. Penerbangan')" asterisk>
        <LpInput
          @change="onChangeVehicleNumber"
          v-model="formBooking.vehicleNumber"
          :placeholder="$t('Masukan nomor penerbangan')"
        />
      </DataWrapper>
      <DataWrapper
        label="Komoditas kargo"
        :value="formBooking.cargoCommodityName"
      />

      <DataWrapper
        label="Produk kargo"
        :asterisk="!isValidAwb"
        :value="formBooking.cargoProduct"
      >
        <Select
          v-if="!isValidAwb"
          :onOpenSelect="onOpenSelectCargoProduct"
          :onCloseSelect="onCloseSelectCargoProduct"
          :isOpenMenu="isOpenSelectCargoProduct"
          :value="formBooking.cargoProduct"
          :onChooseSelect="onSelectCargoProduct"
          :dataSelect="listProductCargo"
          customClass="w-full"
          class="w-full whitespace-no-wrap my-2 z-10"
        />
      </DataWrapper>
      <DataWrapper v-if="!isValidAwb" label="Nature of Goods (NOG)" optional>
        <LpInput
          @change="onChangeNog"
          v-model="formBooking.nog"
          :placeholder="$t('Masukan NOG')"
        />
      </DataWrapper>

      <DataWrapper
        :label="$t('Total berat kotor kargo aktual')"
        :value="`${convertDecimal(formBooking.actualTotalCargoGrossWeight)} kg`"
      />
      <DataWrapper
        :label="$t('Total berat volume kargo aktual')"
        :value="
          `${convertDecimal(formBooking.actualTotalCargoVolumeWeight)} kg`
        "
      />
    </template>
    <template v-else>
      <DataWrapper
        v-if="isProcessFromRTC"
        label="Komoditas Kargo"
        :class="`${isCargoPlaneAuto ? '' : 'col-span-2'} pr-6`"
        asterisk
      >
        <CustomDropdown
          class="my-1.5 w-1/2"
          placeholder="Pilih komoditas"
          :options="commodityOptions"
          @select="onSelectCommodity"
          :selectedItem="commodityItem"
          isCustomWidth
        />
      </DataWrapper>
      <DataWrapper
        v-else
        :label="$t('Komoditas Kargo')"
        :class="`${isCargoPlaneAuto ? '' : 'col-span-2'}`"
        :value="formBooking.cargoCommodityName"
      />

      <DataWrapper v-if="isCargoPlaneAuto" label="SHC" :value="shcValue" />

      <template v-if="isCargoTruck">
        <DataWrapper :label="$t('Produk Kargo')" asterisk>
          <Select
            :onOpenSelect="onOpenSelectCargoProduct"
            :onCloseSelect="onCloseSelectCargoProduct"
            :isOpenMenu="isOpenSelectCargoProduct"
            :value="formBooking.cargoProduct"
            :onChooseSelect="onSelectCargoProduct"
            :dataSelect="listProductCargo"
            customClass="w-full"
            class="w-full whitespace-no-wrap my-2 z-10"
          />
        </DataWrapper>
        <DataWrapper :label="$t('No. Seri Kendaraan')" asterisk>
          <LpInput
            @change="onChangeVehicleNumber"
            v-model="formBooking.vehicleNumber"
            :placeholder="$t('Masukan No. seri kendaraan')"
          />
        </DataWrapper>
        <DataWrapper :label="$t('Bukti Foto perubahan berat')">
          <div v-if="photoProof.length">
            <div class="flex flex-row gap-2 overflow-x-auto">
              <button
                v-for="(photo, index) in photoProof"
                :key="index"
                class="relative flex flex-col p-1 items-center justify-center rounded-xl bg-gray-lp-1000"
                style="width: 40px; height: 40px;"
              >
                <img
                  :src="photo"
                  class="h-full w-full object-cover rounded"
                  alt="result-image"
                />
              </button>
            </div>
          </div>
          <div v-else>
            -
          </div>
        </DataWrapper>
      </template>
      <template v-if="isProcessFromRTC">
        <DataWrapper label="Dimensi" suffix="P x L x T" asterisk>
          <InputDimension
            class="my-1.5"
            v-model:length="formBooking.actualDimension.length"
            v-model:width="formBooking.actualDimension.width"
            v-model:height="formBooking.actualDimension.height"
            :withIcon="false"
            :error="isErrorInputStepThree.dimension"
            :errorCaption="'Dimensi wajib diisi'"
            @input="calculationVolumeWeight"
            @change="onChangeDimension"
          />
        </DataWrapper>
        <DataWrapper label="Total Berat Volume Kargo Aktual" asterisk>
          <lp-input
            @change="onChangeTotalCargoVolumeWeight"
            v-model="formBooking.actualTotalCargoVolumeWeight"
            :isErrorIconInput="false"
            :isErrorIconCaption="false"
            suffix="Kg"
            :error="isErrorInputStepThree.volumeWeight"
            errorCaption="Total berat volume kargo aktual wajib diisi"
            :format="formatFloat"
            @blur="(e) => formatValue(e, 'volumeWeight')"
          />
        </DataWrapper>
      </template>
      <template v-else>
        <!-- <DataWrapper
          :label="$t('Total Berat Kotor Kargo Aktual')"
          :value="
            `${convertDecimal(formBooking.actualTotalCargoGrossWeight)} Kg`
          "
        />
        <DataWrapper :label="$t('Total Berat Volume Kargo Aktual')">
          <p class="my-1 font-normal break-words">
            {{
              `${convertDecimal(formBooking.actualTotalCargoVolumeWeight)} Kg`
            }}
          </p>
          <div
            v-show="showInfoDividerCargo && formBooking.cargoType === 'plane'"
            class="flex flex-row items-center self-center py-2 px-4 rounded-lg gap-x-3 my-2"
            style="background: #5E9AF8;"
          >
            <img
              src="@/app/ui/assets/svg/info-square.svg"
              class="w-4"
              alt="info-square"
            />
            <p class="text-white whitespace-normal text-12px">
              Nilai berat volume kargo pesawat dibagi 5.000.
            </p>
            <img
              @click="showInfoDividerCargo = !showInfoDividerCargo"
              src="@/app/ui/assets/svg/close-white.svg"
              class="w-3 cursor-pointer"
              alt="close-white"
            />
          </div>
        </DataWrapper> -->
      </template>
      <template v-if="isCargoTrain || isCargoShip">
        <DataWrapper :label="$t('No. Kargo')" asterisk>
          <LpInput
            @change="onChangeCargoNumber"
            v-model="formBooking.cargoNumber"
            :placeholder="$t('Masukan No. kargo')"
          />
        </DataWrapper>
        <DataWrapper :label="$t('No. Seri Kendaraan')" asterisk>
          <LpInput
            @change="onChangeVehicleNumber"
            v-model="formBooking.vehicleNumber"
            :placeholder="$t('Masukan No. seri kendaraan')"
          />
        </DataWrapper>
        <DataWrapper :label="$t('Produk Kargo')" asterisk>
          <Select
            :onOpenSelect="onOpenSelectCargoProduct"
            :onCloseSelect="onCloseSelectCargoProduct"
            :isOpenMenu="isOpenSelectCargoProduct"
            :value="formBooking.cargoProduct"
            :onChooseSelect="onSelectCargoProduct"
            :dataSelect="listProductCargo"
            class="w-full whitespace-no-wrap my-2 z-10"
          />
        </DataWrapper>
        <DataWrapper :label="$t('Bukti Foto perubahan berat')">
          <div v-if="photoProof.length">
            <div class="flex flex-row gap-2 overflow-x-auto">
              <button
                v-for="(photo, index) in photoProof"
                :key="index"
                class="relative flex flex-col p-1 items-center justify-center rounded-xl bg-gray-lp-1000"
                style="width: 40px; height: 40px;"
              >
                <img
                  :src="photo"
                  class="h-full w-full object-cover rounded"
                  alt="result-image"
                />
              </button>
            </div>
          </div>
          <div v-else>
            -
          </div>
        </DataWrapper>
      </template>
      <template v-if="isProcessFromRTC">
        <DataWrapper label="Total Berat Kotor Kargo Aktual" asterisk>
          <lp-input
            @change="onChangeTotalCargoGrossWeight"
            :error="isErrorInputStepThree.grossWeight"
            :isErrorIconInput="false"
            :isErrorIconCaption="false"
            errorCaption="Total berat kotor kargo aktual wajib diiisi"
            v-model="formBooking.actualTotalCargoGrossWeight"
            suffix="Kg"
            :format="formatFloat"
            @blur="(e) => formatValue(e, 'grossWeight')"
          />
        </DataWrapper>
        <div class="flex flex-row justify-between">
          <DataWrapper label="Total Koli Aktual" asterisk class="w-3/5">
            <lp-input
              @change="onChangeTotalColi"
              :error="
                isErrorInputStepThree.totalPieces ||
                  isErrorDiffPiecesActualThanDimensionPieces
              "
              :isErrorIconInput="false"
              :isErrorIconCaption="isErrorDiffPiecesActualThanDimensionPieces"
              :errorCaption="
                isErrorDiffPiecesActualThanDimensionPieces
                  ? 'Total STT Berubah, sesuaikan dimensi koli'
                  : 'Total koli aktual wajib diisi'
              "
              v-model="formBooking.actualTotalSTTPieces"
              :format="formatNumberOnly"
            />
          </DataWrapper>
          <div class="pt-6" v-show="!showButtonDimension">
            <lp-button
              @click="() => showPopupDimensionPieces(true)"
              title="Dimensi Koli"
              outline
              textColor="red-lp-100"
              iconLeft="icon-edit-dash"
            />
          </div>
        </div>
      </template>
      <DataWrapper
        v-if="isCargoPlaneAuto"
        :label="$t('No. Penerbangan')"
        :value="vehicleNumber"
        asterisk
      >
        <LpInput
          @change="onChangeVehicleNumber"
          v-if="errorAwb"
          v-model="formBooking.vehicleNumber"
          :placeholder="$t('Masukan nomor penerbangan')"
        />
      </DataWrapper>
    </template>
  </div>
  <div v-if="isShowPopupDimensionPieces">
    <PopupDetailKoli :formDetailPieces="formDetailPieces" />
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { CargoController } from "@/app/ui/controllers/CargoController";
import convertDecimalWithComma from "@/app/infrastructures/misc/common-library/ConvertDecimalWithComma";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { NGenController } from "@/app/ui/controllers/NGenController";
import { FlightDetail } from "@/domain/entities/NGen";
import numberOnly from "@/app/infrastructures/misc/common-library/NumberOnly";
import { OptionsClass } from "@/domain/entities/MainApp";
import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";
import { DimensionData } from "@/domain/entities/Cargo";
import PopupDetailKoli from "../components/popup-detail-koli.vue";
import { flags } from "@/feature-flags";
import formatInputDecimalOnly2Digits from "@/app/infrastructures/misc/common-library/formatInputDecimalOnly2Digits";
import { checkValueOnBlurInput } from "@/app/infrastructures/misc/Utils";

@Options({
  components: { PopupDetailKoli }
})
export default class CargoDetailDeliverySection extends Vue {
  mounted() {
    this.getCargoProductList();
    if (this.flowBooking === "rtc-process" && this.cargoInputForm.id == 0) {
      CargoController.calculationVolumeWeight(this.totalPieces);
    }
  }

  showInfoDividerCargo = true;

  get isErrorInputStepThree() {
    return CargoController.isErrorInputStepThree;
  }

  get flowBooking() {
    return ReadyToCargoController.flowBooking;
  }

  formatNumberOnly(value: string) {
    return numberOnly(value);
  }

  formatFloat(value: string) {
    return formatInputDecimalOnly2Digits(value);
  }

  formatValue(value: string, type: string) {
    if (checkValueOnBlurInput(value) === "withoutComma") {
      const newValue = Number(value)
        .toFixed(2)
        .replace(".", ",");
      if (type === "grossWeight") {
        this.formBooking.actualTotalCargoGrossWeight = newValue;
      } else {
        this.formBooking.actualTotalCargoVolumeWeight = newValue;
      }
    } else if (checkValueOnBlurInput(value) === "oneValueAfterComma") {
      if (type === "grossWeight") {
        this.formBooking.actualTotalCargoGrossWeight = value + "0";
      } else {
        this.formBooking.actualTotalCargoVolumeWeight = value + "0";
      }
    } else if (checkValueOnBlurInput(value) === "minimumValue") {
      const newValueMinimum = value.split(",")[0];
      if (type === "grossWeight") {
        this.formBooking.actualTotalCargoGrossWeight = newValueMinimum + ",10";
      } else {
        this.formBooking.actualTotalCargoVolumeWeight = newValueMinimum + ",10";
      }
    }
  }

  convertDecimal(value: string | number) {
    if (typeof value === "string")
      return convertDecimalWithComma(Number(value.replace(",", ".")), 2);
    return convertDecimalWithComma(value, 2);
  }

  get dataProfile() {
    return AccountController.accountData;
  }

  get detailDistrict() {
    return LocationController.districtDetail;
  }

  get cargoInputForm() {
    return CargoController.cargoInputForm;
  }

  get partnerName() {
    return this.dataProfile.account_type_detail.company_name;
  }

  get typeUser() {
    return this.dataProfile.normalizedTypeUser;
  }

  get formBooking() {
    return CargoController.form;
  }

  get isProcessFromRTC() {
    return ReadyToCargoController.flowBooking === "rtc-process";
  }

  get sttResultFinal() {
    CargoController.setSTTResultFinal(CargoController.groupedSTTResultFinal);
    return CargoController.groupedSTTResultFinal;
  }

  get commodityOptions(): OptionsClass[] {
    return CargoController.commodityOptions;
  }

  get commodityItem() {
    return CargoController.commodityItem;
  }

  onChangeCargoNumber(value: string) {
    CargoController.setUpdateFromBookingCargoNumber(value);
  }

  onChangeVehicleNumber(value: string) {
    CargoController.setOnChangeVehicleNumber(value);
  }

  onChangeNog(value: string) {
    CargoController.setOnChangeNog(value);
  }

  onChangeDimension(value: DimensionData) {
    CargoController.setOnChangeDimension(value);
  }

  onChangeTotalCargoVolumeWeight(value: number) {
    CargoController.setOnChangeTotalCargoVolumeWeight(value);
  }

  onChangeTotalCargoGrossWeight(value: number) {
    CargoController.setOnChangeTotalActualGrossWeight(value);
  }

  onChangeTotalColi(value: number) {
    CargoController.setOnChangeTotalColi(value);
  }

  onSelectCommodity(val: any) {
    if (val.value === this.commodityItem.value) {
      CargoController.setCommodityItem({
        value: "",
        name: ""
      });
      this.formBooking.cargoCommodityName = "";
      this.formBooking.cargoCommodityCode = "";
      return;
    }
    CargoController.setCommodityItem(val);
    this.formBooking.cargoCommodityName = val.name;
    this.formBooking.cargoCommodityCode = val.value;
    const comodity = new OptionsClass({
      name: val.name,
      value: val.value
    });
    this.setCargoComodity(comodity);
  }

  setCargoComodity(value: OptionsClass) {
    CargoController.setCargoComodity(value);
  }

  // cargo product
  cargoProduct = "";

  getCargoProductList() {
    CargoController.getCargoProductList({
      status: "active"
    });
  }

  isOpenSelectCargoProduct = false;

  get listProductCargo() {
    const defaultChoices: any = [
      {
        name: this.$t("Pilih Produk"),
        value: "",
        status: ""
      }
    ];
    const cargos = CargoController.cargoProductList.data.map((e: any) => ({
      name: e.cargoProductTypeCode,
      value: e.cargoProductTypeCode,
      status: e.cargoProductTypeStatus
    }));

    return defaultChoices.concat(cargos);
  }

  calculationVolumeWeight() {
    CargoController.calculationVolumeWeight(this.totalPieces);
  }

  get totalPieces() {
    return CargoController.totalSttPieces;
  }

  onOpenSelectCargoProduct() {
    this.isOpenSelectCargoProduct = true;
  }

  onCloseSelectCargoProduct() {
    this.isOpenSelectCargoProduct = false;
  }

  onSelectCargoProduct(_: string, value: string) {
    this.onCloseSelectCargoProduct();
    CargoController.setOnSelectCargoProduct(value);
  }

  get isCargoTrain() {
    return this.formBooking.cargoType === "train";
  }

  get isCargoShip() {
    return this.formBooking.cargoType === "ship";
  }

  get isCargoTruck() {
    return this.formBooking.cargoType === "truck";
  }

  get isCargoPlaneManual() {
    return (
      this.formBooking.cargoType === "plane" &&
      this.formBooking.cargoTypeStatus !== "auto"
    );
  }

  get isCargoPlaneAuto() {
    return (
      this.formBooking.cargoType === "plane" &&
      this.formBooking.cargoTypeStatus === "auto"
    );
  }

  get errorAwb() {
    return NGenController.errorAwb;
  }

  get flightsData() {
    return CargoController.form.flightsData;
  }

  get vehicleNumber() {
    if (this.formBooking.vehicleNumber && !this.isCargoPlaneAuto) {
      return this.formBooking.vehicleNumber;
    }
    return this.isCargoPlaneManual
      ? this.formBooking.vehicleNumber
      : this.flightsData
          .map((item: FlightDetail) => {
            return item.FlightNo;
          })
          .join(", ");
  }
  get isHaveBeenSubmitDetailPieces() {
    return CargoController.isHaveBeenSubmitDetailPieces;
  }

  showPopupDimensionPieces(val: boolean) {
    CargoController.setShowPopupDimensionPieces(val);
    if (!this.isHaveBeenSubmitDetailPieces) {
      CargoController.formDetailPieces.totalPieces = this.formBooking.actualTotalSTTPieces;
    }
  }

  get isShowPopupDimensionPieces() {
    return CargoController.showPopupDimensionPieces;
  }

  get formDetailPieces() {
    return CargoController.formDetailPieces;
  }

  get isErrorDiffPiecesActualThanDimensionPieces() {
    if (this.showButtonDimension) {
      return false;
    }
    return CargoController.isErrorDiffPiecesActualThanDimensionPieces;
  }
  get showButtonDimension() {
    return flags.feature_hide_dimension_koli.isEnabled();
  }
  get shcValue() {
    return this.formBooking.shcCode && this.formBooking.shcName
      ? `${this.formBooking.shcCode} - ${this.formBooking.shcName}`
      : "-";
  }

  get isValidAwb() {
    const { isValidAwb, isValidOriginOrDestination } = this.formBooking;
    return isValidAwb && isValidOriginOrDestination;
  }
  
  get photoProof() {
    return this.formBooking.photoProof.filter((item) => item !== "");
  }
}
</script>
