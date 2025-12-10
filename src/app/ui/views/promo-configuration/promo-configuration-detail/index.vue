<template>
  <DetailLayout
    scrollSidebar
    customClass="px-0"
    :onBack="goBack"
    :title="detailPromoConfiguration.promoConfigurationName"
    :loading="isLoading"
    :error="!!errorCause"
    :errorType="errorCause"
    :onTryAgain="fetchDetail"
  >
    <template #data>
      <div class="space-y-6">
        <Title label="Detail Promo" />
        <DataWrapper
          label="Promo ID"
          :value="detailPromoConfiguration.promoConfigurationId"
        />
        <DataWrapper
          label="Nama Promo"
          :value="detailPromoConfiguration.promoConfigurationName"
        />
        <div class="flex gap-y-6 flex-row flex-wrap">
          <DataWrapper
            class="w-6/12"
            label="Kota Asal"
            :value="
              detailPromoConfiguration.promoConfigurationOrigin === 'ALL'
                ? 'Semua'
                : detailPromoConfiguration.promoConfigurationOrigin
            "
          />
          <DataWrapper
            class="w-6/12"
            label="Kota Tujuan"
            :value="
              detailPromoConfiguration.promoConfigurationDestination === 'ALL'
                ? 'Semua'
                : detailPromoConfiguration.promoConfigurationDestination
            "
          />
        </div>
        <DataWrapper
          label="Produk Pengiriman"
          :value="detailPromoConfiguration.promoConfigurationProductType"
        />
        <DataWrapper
          label="Berat Acuan"
          :value="detailPromoConfiguration.pdcPromoReferenceWeight"
        />
        <div class="flex gap-y-6 flex-row flex-wrap">
          <DataWrapper
            class="w-6/12"
            label="Berat Minimal"
            :value="
              detailPromoConfiguration.promoConfigurationMinimalGrossWeight +
                'Kg'
            "
          />
          <DataWrapper
            class="w-6/12"
            label="Berat Maksimal"
            :value="
              detailPromoConfiguration.promoConfigurationMaximalGrossWeight +
                'Kg'
            "
          />
        </div>
        <div class="flex gap-y-6 flex-row flex-wrap">
          <DataWrapper
            class="w-6/12"
            label="Tanggal Mulai"
            :value="
              formatDate(detailPromoConfiguration.promoConfigurationStartDate)
            "
          />
          <DataWrapper
            class="w-6/12"
            label="Tanggal Berakhir"
            :value="
              formatDate(detailPromoConfiguration.promoConfigurationEndDate)
            "
          />
        </div>
        <DataWrapper
          label="Jenis Promo"
          :value="startCase(detailPromoConfiguration.promoConfigurationType)"
        />
      </div>
      <div class="py-3">
        <hr />
      </div>
      <div class="space-y-6">
        <Title label="Aturan Diskon" />
        <DataWrapper
          label="Tipe Promo Diskon"
          :value="
            firstCapitalize(
              detailPromoConfiguration.promoConfigurationDiscountType
            )
          "
        />
        <div class="flex gap-y-6 flex-row flex-wrap">
          <DataWrapper
            class="w-6/12"
            label="Persentase Diskon"
            :value="
              detailPromoConfiguration.promoConfigurationPromoDiscount + '%'
            "
          />
          <DataWrapper
            class="w-6/12"
            label="Maksimum Diskon"
            :value="
              'IDR ' + detailPromoConfiguration.promoConfigurationMaximalPromo
            "
          />
        </div>
        <div class="flex gap-y-6 flex-row flex-wrap">
          <DataWrapper
            class="w-6/12"
            label="Kalkulasi Parameter"
            :value="
              promoQuantifier(
                detailPromoConfiguration.promoConfigurationParameterCalculation
              )
            "
          />
        </div>
        <div class="flex flex-col gap-2">
          <div class="font-semibold flex flex-row items-center">
            Digunakan untuk
          </div>
          <CheckboxV2
              label="Shipment :"
              :textSize="14"
              keyName="CODDeliveryPartnerAdd"
              className="p-field-checkbox-grey"
              labelWeight="normal"
              :value="detailPromoConfiguration.promoConfigurationAppliedList.includes('shipment') ?  true : false"
          />
          <div class="grid grid-cols-2 gap-2 w-4/12">
            <div
              v-for="(shipment, index) in shipmentList"
              :key="index.toString()" 
              class="pl-10">
              <CheckboxV2
                  :label="shipment.keyName"
                  :textSize="14"
                  keyName="CODDeliveryPartnerAdd"
                  className="p-field-checkbox-grey"
                  labelWeight="normal"
                  :value="shipment.value"
                  :disabled="shipment.disabled"
              />
            </div>
          </div>
        </div>
        <CheckboxV2
            label="Retail"
            :textSize="14"
            class="mt-4 pb-10"
            keyName="CODDeliveryPartnerAdd"
            className="p-field-checkbox-grey"
            labelWeight="normal"
            :value="detailPromoConfiguration.promoConfigurationAppliedList.includes('retail') ?  true : false"
        />
      </div>
    </template>
    <template #sub-data>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">Status Terkini</div>
        <div class="my-1 font-normal">
          <div class="flex">
            <div
              class="rounded-full px-2 text-12px xxl:text-14px font-medium"
              :class="
                onChipStatus(detailPromoConfiguration.promoConfigurationStatus)
                  ?.style
              "
            >
              {{
                onChipStatus(detailPromoConfiguration.promoConfigurationStatus)
                  ?.value
              }}
            </div>
          </div>
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">Tanggal Dibuat</div>
        <div class="my-1 font-normal">
          {{ formatDate(detailPromoConfiguration.promoConfigurationCreatedAt) }}
        </div>
        <div class="text-gray-lp-500">
          {{ detailPromoConfiguration.promoConfigurationCreatedName }}
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">Tanggal Diubah</div>
        <div class="my-1 font-normal">
          {{ formatDate(detailPromoConfiguration.promoConfigurationUpdatedAt) }}
        </div>
        <div class="text-gray-lp-500">
          {{ detailPromoConfiguration.promoConfigurationUpdatedName }}
        </div>
      </div>
      <div class="inline-flex flex-col">
        <button-fill
          v-if="isShowEditButton && isEditAble"
          title="Ubah Promo"
          @click="goToEdit"
          class="px-4 mb-6"
        />
        <button-outline
          v-if="isShowDuplicateButton && isDuplicateAble"
          title="Duplicate"
          @click="() => {}"
          class="px-4"
        />
        <!-- TODO: Hide for now, show later -->
        <!-- <button-outline
          v-if="isShowCancelButton && isCancelAble"
          title="Batalkan"
          @click="() => {}"
          class="px-4"
        /> -->
      </div>
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import formatDateWithoutTime from "@/app/infrastructures/misc/common-library/FormatDateWithoutTime";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import firstCapitalize from "@/app/infrastructures/misc/common-library/FirstCapitalize";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import { PromoConfiguration } from "@/domain/entities/PromoConfiguration";
import { PromoConfigurationController } from "@/app/ui/controllers/PromoConfigurationController";
import { PROMO_CONFIGURATION } from "@/app/infrastructures/misc/RolePermission";
import { flags } from "@/feature-flags";
import { NestedCheckboxItem } from "@/domain/entities/MainApp";
import startCase from "lodash/startCase";

@Options({
  components: {
    DetailLayout
  },
  computed: {}
})
export default class DetailPromo extends Vue {
  mounted() {
    this.fetchDetail();
  }

  get id(): string {
    return this.$route.params.id.toString();
  }

  goBack() {
    this.$router.push("/tarif/promo-configuration");
  }

  goToEdit() {
    this.$router.push(`/tarif/promo-configuration/edit/${this.id}`);
  }

  goToAddDuplicate() {
    this.$router.push(`/tarif/promo-configuration/add`);
  }

  onChipStatus(status: string) {
    switch (status) {
      case "expired":
        return {
          style: "bg-red-lp-600 text-red-lp-300",
          value: "Expired"
        };
      case "active":
        return {
          style: "bg-green-lp-300 text-green-lp-400",
          value: "Active"
        };
      case "pending":
        return {
          style: "bg-yellow-lp-200 text-yellow-lp-100",
          value: "Pending"
        };
      case "canceled":
        return {
          style: "bg-gray-lp-200 text-black-lp-300",
          value: "Dibatalkan"
        };
      case "nearly-expired":
        return {
          style: "bg-yellow-lp-500 text-white",
          value: "Nearly Expired"
        };
      default:
        break;
    }
  }

  promoQuantifier(promo: string) {
    switch (promo) {
      case "total_tariff":
        return "Total Tariff";
      case "publish_rate":
        return "Publish Rate";
      case "publish_rate,shipping_surcharge":
        return "Publish Rate + Shipping Surcharge";
      case "publish_rate,shipping_surcharge,origin_forward_rate,destination_forward_rate":
        return "Publish Rate + Shipping Surcharge + Origin Forward Rate + Destination Forward Rate";
      default:
        break;
    }
  }

  formatDate(date: any) {
    return formatDateWithoutTime(date);
  }

  firstCapitalize(text: string) {
    return firstCapitalize(text);
  }

  get isShowEditButton() {
    return (
      this.detailPromoConfiguration.promoConfigurationStatus === "active" ||
      this.detailPromoConfiguration.promoConfigurationStatus === "pending" ||
      this.detailPromoConfiguration.promoConfigurationStatus ===
        "nearly-expired"
    );
  }

  get isShowDuplicateButton() {
    return this.detailPromoConfiguration.promoConfigurationStatus !== "pending";
  }

  get isShowCancelButton() {
    return this.detailPromoConfiguration.promoConfigurationStatus === "pending";
  }

  // data detail
  isLoading = false;
  errorCause = "";
  detailPromoConfiguration = new PromoConfiguration();
  async fetchDetail() {
    this.errorCause = "";
    this.isLoading = true;
    try {
      this.detailPromoConfiguration = await PromoConfigurationController.getDetailPromoConfiguration(
        Number(this.id)
      );
    } catch (err) {
      this.errorCause = parsingErrorResponse(err).type;
    } finally {
      this.isLoading = false;
    }
  }

  get isEditAble() {
    return checkRolePermission(PROMO_CONFIGURATION.EDIT);
  }
  get isDuplicateAble() {
    return checkRolePermission(PROMO_CONFIGURATION.DUPLICATE);
  }
  get isCancelAble() {
    return checkRolePermission(PROMO_CONFIGURATION.CANCEL);
  }

  get shipmentOptions() {
    // const listData = this.detailPromoConfiguration.pdcShipmentOption.map((item: any) => item);
    const pdcShipmentOption = flags.feature_pdc_list_shipment.getValue().split(",");
    return pdcShipmentOption;
  }

  get shipmentList() {
    // const listData = this.detailPromoConfiguration.pdcShipmentOption.map((item: any) => item);
    const shipmentTrue = [] as any;
    this.detailPromoConfiguration.promoConfigurationShipmentOption.map((item) => {
      if(item.value === true) {
        shipmentTrue.push(item.name)
      }
    });

    return this.shipmentOptions.map(
      (shipment: any) =>
        new NestedCheckboxItem({
          label: shipment,
          textSize: 14,
          keyName: shipment,
          disabled: true,
          value: shipmentTrue.includes(shipment)
        })
    );
  }

  startCase(value: string) {
    return  startCase(value);
  }
}
</script>
