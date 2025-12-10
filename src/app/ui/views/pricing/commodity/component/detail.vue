<template>
  <DetailLayout
    :title="
      `${detailCommodity.commodity_name} - ${detailCommodity.commodity_code}`
    "
    :onBack="goBack"
    :errorCause="errorCause"
    :error="!!errorCause"
    :loading="isLoading"
    :onTryAgain="fetchDetailCommodity"
  >
    <template #data>
      <div class="flex flex-col gap-6">
        <div class="flex flex-row gap-6">
          <DataWrapper
            class="flex-1"
            label="ID Komoditas"
            :fontSize="14"
            :value="detailCommodity.commodity_id"
          />
          <DataWrapper
            class="flex-1"
            label="Kode Komoditas"
            :fontSize="14"
            :value="detailCommodity.commodity_code"
          />
        </div>
        <div class="flex flex-row gap-6">
          <DataWrapper
            class="flex-1"
            label="Nama Komoditas"
            :fontSize="14"
            :value="detailCommodity.commodity_name"
          />
          <DataWrapper
            class="flex-1"
            label="Commodity Name"
            :fontSize="14"
            :value="detailCommodity.commodity_name_en"
          />
        </div>
        <div class="flex flex-row gap-6">
          <DataWrapper
            class="flex-1"
            label="Deskripsi"
            :fontSize="14"
            :value="detailCommodity.description"
          />
        </div>
        <div class="flex flex-row gap-6">
          <DataWrapper
            class="flex-1"
            label="Komoditas eCargo"
            :fontSize="14"
            :value="detailCommodity.commodity_group"
          />
          <DataWrapper
            class="flex-1"
            label="Tipe Layanan"
            :fontSize="14"
            :value="detailCommodity.commodity_service_type"
          />
        </div>
        <div class="flex flex-row gap-6">
          <DataWrapper
            class="flex-1"
            label="Harmonized system code"
            :fontSize="14"
            :value="detailCommodity.hs_code"
          />
          <DataWrapper
            class="flex-1"
            label="Min. harga barang"
            :fontSize="14"
            :value="formatPrice(detailCommodity.commodity_min_price)"
          />
        </div>
        <div class="flex flex-row gap-6">
          <DataWrapper
            class="flex-1"
            label="Dangerous Goods"
            :fontSize="14"
            :value="detailCommodity.isDangerousGoods ? 'Ya' : 'Tidak'"
          />
          <DataWrapper
            class="flex-1"
            label="Dokumen surcharge"
            :fontSize="14"
            :value="
              detailCommodity.commodity_document_surcharge === 'yes'
                ? 'Ya'
                : 'Tidak'
            "
          />
        </div>
        <div class="flex flex-row gap-6">
          <DataWrapper
            class="flex-1"
            label="Surcharge"
            :fontSize="14"
            :value="
              detailCommodity.commodity_surcharge_applicable === 'yes'
                ? 'Ya'
                : 'Tidak'
            "
          />
        </div>
      </div>
    </template>
    <template #sub-data>
      <div class="flex flex-col gap-6">
        <DataWrapper label="Status Komoditas" :fontSize="14">
          <ChipsV2 class="my-2" :label="detailCommodity.commodity_status" />
        </DataWrapper>
        <DataWrapper
          label="Tanggal dibuat"
          :value="formatDate(detailCommodity.created_at)"
        />
        <DataWrapper
          label="Terakhir diperbarui"
          :value="formatDate(detailCommodity.updated_at)"
          :caption="detailCommodity.updated_by"
        />
        <LpButton
          v-if="isEditAble"
          title="Ubah"
          @click="goEdit"
          custom-class="w-36"
          textColor="white"
        />
      </div>
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { CommodityController } from "@/app/ui/controllers/CommodityController";
import {
  dateToDateString,
  dateToTime,
  checkRolePermission,
  formatPrice
} from "@/app/infrastructures/misc/Utils";
import { PRICING_COMMODITY } from "@/app/infrastructures/misc/RolePermission";

@Options({
  components: {},
  computed: {
    isEditAble() {
      return checkRolePermission(PRICING_COMMODITY.EDIT);
    }
  }
})
export default class Detail extends Vue {
  formatPrice = formatPrice
  mounted() {
    this.getDetailCommodity(this.$route.params.id);
  }

  getDetailCommodity(id: any) {
    return CommodityController.getCommodityDetail({ id });
  }

  fetchDetailCommodity() {
    this.getDetailCommodity(this.$route.params.id);
  }

  get isLoading() {
    return CommodityController.isLoadingDetail;
  }

  get detailCommodity() {
    return CommodityController.commodity;
  }

  get minimumPriceView() {
    return CommodityController.minimumPriceView;
  }

  get isError() {
    return CommodityController.isError;
  }

  get errorCause() {
    return CommodityController.errorCause;
  }

  formatDate(date: string) {
    return `${dateToDateString(new Date(date))}, ${dateToTime(
      new Date(date)
    )} WIB`;
  }

  goBack() {
    this.$router.push("/master-data/commodity");
  }
  goEdit() {
    this.$router.push(`/master-data/commodity/${this.$route.params.id}/edit`);
  }
}
</script>
