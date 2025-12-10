<template>
  <DetailLayout
    :onBack="goBack"
    :loading="isLoading"
    :error="isError"
    :errorType="errorCause"
    :onTryAgain="fetchDetail"
    :title="
      `${detailGoodsTax.goodsTaxOriginCityName} - ${detailGoodsTax.goodsTaxCommodityName}`
    "
  >
    <template v-if="!isLoading" #data>
      <div class="text-12px xxl:text-14px text-black-lp-300">
        <div class="font-semibold">ID Pajak Barang</div>
        <div class="my-1 font-normal">
          {{ detailGoodsTax.id }}
        </div>
      </div>
      <div class="text-12px xxl:text-14px text-black-lp-300">
        <div class="font-semibold">Kota Asal</div>
        <div class="my-1 font-normal">
          {{ detailGoodsTax.goodsTaxOriginCityName?.replace(/,/gi, ", ") }}
        </div>
      </div>
      <div class="text-12px xxl:text-14px text-black-lp-300">
        <div class="font-semibold">Komoditas</div>
        <div
          v-if="detailGoodsTax.goodsTaxCommodityName !== ''"
          class="
            my-1
            text-gray-lp-300
            px-2
            inline-flex
            capitalize
            bg-gray-lp-200
            rounded
          "
        >
          {{ detailGoodsTax.goodsTaxCommodityName }}
        </div>
        <div class="my-1 text-black-lp-300" v-else>-</div>
      </div>
      <div class="w-full">
        <div class="font-semibold text-black-lp-300 mb-2 flex flex-row">
          Deminimus
          <div class="ml-1 relative">
            <img
              @mouseenter="onOpenDeminimus(true)"
              @mouseleave="onOpenDeminimus(false)"
              :src="
                isOpenDeminimus
                  ? require('@/app/ui/assets/svg/info-red.svg')
                  : require('@/app/ui/assets/svg/info.svg')
              "
              alt=""
            />
            <Tooltip
              v-show="isOpenDeminimus"
              title="Deminimus"
              message="Batas minimum harga barang (Deminimus) saat ini adalah 3 $ per barang."
              footer=""
              :isArrowBottom="false"
              style="width: 300px; margin-left: 2.6em; margin-top: -2.6em"
            />
          </div>
        </div>
        <div class="my-1 font-normal text-12px xxl:text-14px text-black-lp-300">
          {{ detailGoodsTax.goodsTaxDeminimus }} $
        </div>
      </div>
      <div class="w-full">
        <div class="font-semibold text-black-lp-300 mb-2 flex flex-row">
          Biaya Masuk
          <div class="ml-1 relative">
            <img
              @mouseenter="onOpenBiayaMasuk(true)"
              @mouseleave="onOpenBiayaMasuk(false)"
              :src="
                isOpenBiayaMasuk
                  ? require('@/app/ui/assets/svg/info-red.svg')
                  : require('@/app/ui/assets/svg/info.svg')
              "
              alt=""
            />
            <Tooltip
              v-show="isOpenBiayaMasuk"
              title="Biaya Masuk"
              message="Tarif Biaya Masuk (BM) akan dikenakan untuk barang dengan nilai Deminimus lebih dari 3 $ sebesar 7,5% kecuali 4 komoditi (Tas, Sepatu, Produk Tekstil) akan dikenakan sebesar 15% - 20%, 25% - 30%, dan 15% - 25%."
              footer=""
              :isArrowBottom="false"
              style="width: 300px; margin-left: 2.6em; margin-top: -2.6em"
            />
          </div>
        </div>
        <div class="my-1 font-normal text-12px xxl:text-14px text-black-lp-300">
          {{ detailGoodsTax.goodsTaxCoverCharge }} %
        </div>
      </div>
      <div class="flex flex-row">
        <div class="w-1/3">
          <div class="font-semibold text-black-lp-300 mb-2 flex flex-row">
            PPN
            <div class="ml-1 relative">
              <img
                @mouseenter="onOpenPPN(true)"
                @mouseleave="onOpenPPN(false)"
                :src="
                  isOpenPPN
                    ? require('@/app/ui/assets/svg/info-red.svg')
                    : require('@/app/ui/assets/svg/info.svg')
                "
                alt=""
              />
              <Tooltip
                v-show="isOpenPPN"
                title="PPN"
                message="Besaran Pajak Pertambahan Nilai (PPN) adalah 10%."
                footer=""
                :isArrowBottom="false"
                style="width: 300px; margin-left: 2.6em; margin-top: -2.6em"
              />
            </div>
          </div>
          <div
            class="my-1 font-normal text-12px xxl:text-14px text-black-lp-300"
          >
            {{ detailGoodsTax.goodsTaxPPN }} %
          </div>
        </div>
        <div class="w-full">
          <div class="font-semibold text-black-lp-300 mb-2 flex flex-row">
            PPH
            <div class="ml-1 relative">
              <img
                @mouseenter="onOpenPPH(true)"
                @mouseleave="onOpenPPH(false)"
                :src="
                  isOpenPPH
                    ? require('@/app/ui/assets/svg/info-red.svg')
                    : require('@/app/ui/assets/svg/info.svg')
                "
                alt=""
              />
              <Tooltip
                v-show="isOpenPPH"
                title="PPH"
                message="Tarif Pajak Penghasilan (PPh) akan dikenakan sebesar 7,5% - 10% untuk barang dengan nilai Deminimus lebih dari 3$."
                footer=""
                :isArrowBottom="false"
                style="width: 300px; margin-left: 2.6em; margin-top: -2.6em"
              />
            </div>
          </div>
          <div
            class="my-1 font-normal text-12px xxl:text-14px text-black-lp-300"
          >
            {{ detailGoodsTax.goodsTaxPPH }} %
          </div>
        </div>
      </div>
      <div
        class="flex flex-col text-12px xxl:text-14px border-b border-gray-lp-400"
      />
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">Periode Pajak</div>
        <div class="text-gray-lp-500 text-12px mt-2">
          Pajak Barang akan berlaku sesuai dengan tanggal periode yang sudah
          dipilih.
        </div>
      </div>
      <div class="flex flex-row">
        <div class="text-12px xxl:text-14px text-black-lp-300 w-1/3">
          <div class="font-semibold">Dimulai Dari</div>
          <div class="my-1 font-normal">
            {{ formatDateWithoutTime(detailGoodsTax.goodsTaxStartDate) }}
          </div>
        </div>
        <div class="text-12px xxl:text-14px text-black-lp-300 w-full">
          <div class="font-semibold">Sampai</div>
          <div class="my-1 font-normal">
            {{ formatDateWithoutTime(detailGoodsTax.goodsTaxEndDate) }}
          </div>
        </div>
      </div>
    </template>
    <template #sub-data>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">Status Pajak Barang</div>
        <div class="my-1 font-normal">
          <div class="flex">
            <div
              class="rounded-full px-2 py-0 font-medium"
              :class="styleStatus"
            >
              <span class="capitalize">
                {{ status }}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">Tanggal Dibuat</div>
        <div class="my-1 font-normal">
          {{ formatDate(detailGoodsTax.goodsTaxCreatedAt) }}
        </div>
        <div class="text-gray-lp-500">
          {{ detailGoodsTax.goodsTaxCreatedName }}
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">Terakhir Diubah</div>
        <div class="my-1 font-normal">
          {{
            detailGoodsTax.goodsTaxUpdatedAt === "0001-01-01T00:00:00Z" ||
            detailGoodsTax.goodsTaxUpdatedAt === "" ||
            detailGoodsTax.goodsTaxUpdatedAt === null
              ? formatDate(detailGoodsTax.goodsTaxCreatedAt)
              : formatDate(detailGoodsTax.goodsTaxUpdatedAt)
          }}
        </div>
        <div class="text-gray-lp-500">
          {{
            detailGoodsTax.goodsTaxUpdatedAt === "0001-01-01T00:00:00Z" ||
            detailGoodsTax.goodsTaxUpdatedAt === "" ||
            detailGoodsTax.goodsTaxUpdatedAt === null
              ? detailGoodsTax.goodsTaxCreatedName
              : detailGoodsTax.goodsTaxUpdatedName
          }}
        </div>
      </div>
      <div class="inline-flex">
        <button-fill
          v-if="isEditAble && status !== 'expired'"
          title="Edit"
          @click="goEdit()"
          class="px-8 bg-red-lp-300"
        />
      </div>
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import {
  checkRolePermission,
  dateToDateString,
  dateToTime
} from "@/app/infrastructures/misc/Utils";
import { PRICING_GOODS_TAX } from "@/app/infrastructures/misc/RolePermission";
import { GoodsTaxController } from "@/app/ui/controllers/GoodsTaxController";

@Options({
  components: {
    DetailLayout,
    Tooltip
  },
  computed: {
    isEditAble() {
      return checkRolePermission(PRICING_GOODS_TAX.EDIT);
    }
  }
})
export default class Detail extends Vue {
  mounted() {
    this.fetchDetail();
  }

  formatDate(date: string) {
    return `${dateToDateString(new Date(date))}, ${dateToTime(new Date(date))}`;
  }

  formatDateWithoutTime(date: string) {
    return `${dateToDateString(new Date(date))}`;
  }

  get detailGoodsTax() {
    return GoodsTaxController.goodsTax;
  }

  get isLoading() {
    return GoodsTaxController.isLoading;
  }

  get isError() {
    return GoodsTaxController.isError;
  }

  get errorCause() {
    return GoodsTaxController.errorCause;
  }

  get status() {
    switch (this.detailGoodsTax.goodsTaxStatus.toLowerCase()) {
      case "inactive":
        return "expired";
      case "pending":
        return "pending";
      case "active":
        return "active";
      default: {
        return "active";
      }
    }
  }

  get styleStatus() {
    switch (this.detailGoodsTax.goodsTaxStatus.toLowerCase()) {
      case "inactive":
        return "bg-red-lp-600 text-red-lp-500 font-medium";
      case "pending":
        return "text-yellow-lp-100 font-medium bg-yellow-lp-200 font-medium";
      case "active":
        return "bg-green-lp-300 text-green-lp-200 font-medium";
      default: {
        return "bg-green-lp-300 text-green-lp-200 font-medium";
      }
    }
  }

  fetchDetail() {
    GoodsTaxController.getGoodsTaxDetail(Number(this.$route.params.id));
  }

  goBack() {
    this.$router.push("/tarif/goods-tax");
  }

  goEdit() {
    this.$router.push(`/tarif/goods-tax/${this.$route.params.id}/edit`);
  }

  // Tooltip
  isOpenDeminimus = false;
  isOpenBiayaMasuk = false;
  isOpenPPH = false;
  isOpenPPN = false;

  onOpenDeminimus(value: boolean) {
    this.isOpenDeminimus = value;
  }
  onOpenBiayaMasuk(value: boolean) {
    this.isOpenBiayaMasuk = value;
  }
  onOpenPPH(value: boolean) {
    this.isOpenPPH = value;
  }
  onOpenPPN(value: boolean) {
    this.isOpenPPN = value;
  }
}
</script>
