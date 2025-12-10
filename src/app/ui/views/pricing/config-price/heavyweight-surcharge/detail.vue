<template>
  <Dialog title="Pengecualian Commodity" v-model="modelDialog">
    <div class="max-w-2xl">
      <div class="font-normal flex flex-wrap gap-3">
        <div
          class="flex-col"
          v-for="(commodity, index) in commodityExclude"
          :key="index"
        >
          <Chips :label="commodity.commodity_name" />
        </div>
      </div>
    </div>
  </Dialog>
  <Dialog title="Pengecualian Produk" v-model="modelDialogProduct">
    <div class="max-w-2xl">
      <div class="font-normal flex flex-wrap gap-3">
        <div
          class="flex-col"
          v-for="(product, index) in productInclude"
          :key="index"
        >
          <Chips :label="product" />
        </div>
      </div>
    </div>
  </Dialog>
  <DetailLayout
    :onBack="goBack"
    :loading="isLoading"
    :error="isError"
    :errorType="errorCause"
    :onTryAgain="fetchDetail"
    title="Heavyweight Surcharge"
  >
    <template v-if="!isLoading" #data>
      <div class="text-black-lp-300 text-12px xxl:text-14px">
        <div class="font-semibold">
          ID Konfigurable
        </div>
        <div class="my-1 font-normal">
          {{ dataDetail.id }}
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px">
        <div class="font-semibold">
          Nama Konfigurasi Biaya
        </div>
        <div class="my-1 font-normal">
          {{ dataDetail.configurablePriceName }}
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px">
        <div class="font-semibold">
          Deskripsi
        </div>
        <div class="my-1 font-normal w-8/12 capitalize">
          {{ configurableHeavyWeight.heavy_weight_surcharge_description }}
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px">
        <div class="font-semibold">
          Jenis Pengiriman
        </div>
        <div class="my-3 font-normal flex flex-wrap w-10/12 gap-3">
          <div v-if="!productInclude?.length">
            -
          </div>
          <div
            v-else
            class="flex-col"
            v-for="(product, index) in productInclude?.slice(0, 10)"
            :key="index"
          >
            <Chips :label="product" />
          </div>
        </div>
        <div
          @click="modelDialogProduct = true"
          v-if="productInclude?.length > 10"
          class="text-red-lp-100 font-medium cursor-pointer mb-4"
        >
          Lihat Semua
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px">
        <div class="font-semibold">
          Jenis Barang yang Dikecualikan
        </div>
        <div class="my-3 font-normal flex flex-wrap w-10/12 gap-3">
          <div v-if="commodityExclude?.length === 0">
            -
          </div>
          <div
            v-else
            class="flex-col"
            v-for="(commodity, index) in commodityExclude?.slice(0, 10)"
            :key="index"
          >
            <Chips :label="commodity.commodity_name" />
          </div>
        </div>
        <div
          @click="modelDialog = true"
          v-if="commodityExclude?.length > 10"
          class="text-red-lp-100 font-medium cursor-pointer mb-4"
        >
          Lihat Semua
        </div>
      </div>
      <DataWrapper label="Tipe Heavyweight Surcharge">
        <div class="my-1 font-normal w-8/12 capitalize">
          {{ dataDetail.heavyweightSurchargeType }}
        </div>
      </DataWrapper>
      <hr />
      <div class="text-xl text-black-lp-300 font-semibold">
        Daftar Biaya Tambahan
      </div>
      <TableV1 :columns="columns" :data="additionalCosts" />
    </template>
    <template #sub-data>
      <div class="text-black-lp-300 text-12px xxl:text-14px">
        <div class="font-semibold">
          Status Configurable Price
        </div>
        <div class="my-1 font-normal">
          <div class="flex">
            <div
              :class="
                `rounded-full px-2 py-0 font-medium ${
                  configurableHeavyWeight.heavy_weight_surcharge_status.toLowerCase() ===
                  'active'
                    ? 'bg-green-lp-300'
                    : 'bg-red-lp-600'
                } ${
                  configurableHeavyWeight.heavy_weight_surcharge_status.toLowerCase() ===
                  'active'
                    ? 'text-green-lp-200'
                    : 'text-red-lp-500'
                }`
              "
            >
              <span class="capitalize">
                {{
                  configurableHeavyWeight.heavy_weight_surcharge_status.toLowerCase()
                }}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px">
        <div class="font-semibold">
          Tanggal Dibuat
        </div>
        <div class="my-1 font-normal">
          {{ createdAt }}
        </div>
        <div class="text-gray-lp-500">
          {{ dataDetail.configurablePriceCreatedBy }}
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px">
        <div class="font-semibold">
          Terakhir Diubah
        </div>
        <div class="my-1 font-normal">
          {{ updatedAt }}
        </div>
        <div class="text-gray-lp-500">
          {{ dataDetail.configurablePriceUpdatedBy }}
        </div>
      </div>
      <div class="inline-flex">
        <button-fill
          v-if="isEditAble"
          title="Ubah"
          @click="goEdit()"
          class="px-8 bg-red-lp-300"
        />
      </div>
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import TableV1 from "@/app/ui/components/table/index.vue";
import {
  checkRolePermission,
  formatDate,
  formatPriceIDR
} from "@/app/infrastructures/misc/Utils";
import { PRICING_CONFIGURABLE_PRICE } from "@/app/infrastructures/misc/RolePermission";
import { HeavyWeightSurchargeController } from "@/app/ui/controllers/HeavyWeightSurchargeController";

@Options({
  components: {
    DetailLayout,
    TableV1
  }
})
export default class Detail extends Vue {
  get createdAt() {
    return formatDate(this.dataDetail.configurablePriceCreatedAt);
  }
  get updatedAt() {
    return formatDate(this.dataDetail.configurablePriceUpdatedAt);
  }
  get isEditAble() {
    return checkRolePermission(PRICING_CONFIGURABLE_PRICE.EDIT);
  }

  mounted() {
    this.fetchDetail();
  }

  // misc variable
  modelDialog = false;
  modelDialogProduct = false;
  get columns() {
    const columns = [
      {
        name: "Berat Min.",
        key: "minWeight",
        styleHead: "w-1/20 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<span class='flex text-black-lp-300'>${item.weight_min} Kg</span>`;
        }
      },
      {
        name: "Berat Maks.",
        key: "maxWeight",
        styleHead: "w-1/20 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class='flex text-black-lp-300'>${item.weight_max} Kg</div>`;
        }
      },
      {
        name: "Biaya Tambahan",
        key: "additionalCostPercentage",
        styleHead: "w-1/20 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class='flex text-black-lp-300'>${item.additional_cost_percentage}%</div>`;
        }
      },
      {
        name: "Objek Biaya Tambahan",
        key: "objectAdditionalCosts",
        styleHead: "w-1/20 text-left whitespace-no-wrap",
        render: (item: any) => {
          let stringHtml =
            "<div class='text-black-lp-300 capitalize mr-2 flex flex-wrap gap-2'>";
          for (const index in item.object_additional_costs) {
            stringHtml += `<div class='rounded px-2 py-0 bg-gray-lp-200'>${item.object_additional_costs[index].name}</div>`;
          }
          stringHtml += "</div>";
          return stringHtml;
        }
      }
    ];
    if (this.dataDetail.heavyweightSurchargeType === "flat") {
      columns.splice(2, 2, {
        name: "Biaya Tambahan",
        key: "additionalCostPercentage",
        styleHead: "w-1/20 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class='flex text-black-lp-300'>${formatPriceIDR(
            item.additional_cost_flat
          )}</div>`;
        }
      });
    }
    return columns;
  }

  // logic detail
  fetchDetail() {
    this.getDetailHeavyWeightSurcharge(this.$route.params.id);
  }
  //Loading
  get isLoading() {
    return HeavyWeightSurchargeController.isLoadingDetail;
  }
  //Error
  get isError() {
    return HeavyWeightSurchargeController.isError;
  }
  //Error Cause
  get errorCause() {
    return HeavyWeightSurchargeController.isErrorCause;
  }
  getDetailHeavyWeightSurcharge(id: any) {
    return HeavyWeightSurchargeController.getDetailHeavyWeightSurcharge({ id });
  }
  get dataDetail() {
    return HeavyWeightSurchargeController.heavyWeightSurchargeDetail;
  }
  get configurableHeavyWeight(): any {
    return this.dataDetail.configurableHeavyWeight;
  }
  get commodityExclude() {
    if (this.configurableHeavyWeight) {
      return this.configurableHeavyWeight
        .heavy_weight_surcharge_commodity_exclude?.commodities;
    }
    return [];
  }
  get productExclude() {
    if (this.configurableHeavyWeight) {
      return (
        this.configurableHeavyWeight.heavy_weight_surcharge_product_exclude
          ?.product_types || []
      );
    }
    return [];
  }
  get productInclude() {
    if (this.configurableHeavyWeight) {
      return (
        this.configurableHeavyWeight.heavy_weight_surcharge_product_include
          ?.product_types || []
      );
    }
    return [];
  }
  get additionalCosts() {
    if (this.configurableHeavyWeight) {
      return this.configurableHeavyWeight.heavy_weight_surcharge_additional_cost
        ?.additional_costs;
    }
    return [];
  }

  // route navigatiion
  goBack() {
    this.$router.push("/tarif/configurable-price");
  }
  goEdit() {
    this.$router.push(
      `/tarif/configurable-price/heavyweight/${this.$route.params.id}/edit`
    );
  }
}
</script>
