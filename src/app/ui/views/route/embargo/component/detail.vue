<template>
  <PageDetailLazyLoad v-if="isLoading" :onBack="goBack" />
  <div v-else class="h-full">
    <div
      class="py-4 flex flex-row justify-start items-center border-b border-gray-lp-400"
    >
      <img
        src="@/app/ui/assets/svg/arrow-left.svg"
        @click="goBack"
        class="w-5 mr-3 cursor-pointer"
        alt="back"
      />
      <div class="font-semibold text-20px mr-4 text-black-lp-200">
        {{ detailData.embargo_name }}
      </div>
    </div>

    <!-- Handle Error -->
    <ErrorMessage
      v-if="isError"
      :errorType="errorCause"
      :onTryAgain="getDetail"
    />

    <!-- Is No Error -->
    <div v-else class="flex flex-row py-6 h-full">
      <div class="w-2/3 px-4 text-12px xxl:text-14px overflow-y-auto pb-20">
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            ID Embargo
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            {{ detailData.embargo_id }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Nama Embargo
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal capitalize"
          >
            {{ detailData.embargo_name }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Kota Asal
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal flex flex-row"
          >
            <div v-for="(item, index) in detailData.origin_detail" :key="index">
              <div class="rounded px-2 py-0 bg-gray-lp-200 mr-2">
                {{ item.code }}
              </div>
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Destinasi
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal flex flex-row"
          >
            <div
              v-for="(item, index) in detailData.destination_detail"
              :key="index"
            >
              <div class="rounded px-2 py-0 bg-gray-lp-200 mr-2">
                {{ item.code }}
              </div>
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Tipe Pengiriman
          </div>
          <div
            v-if="detailData.service_type"
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal flex flex-row"
          >
            <div
              v-for="(item, index) in detailData.service_type.split(',')"
              :key="index"
            >
              <div class="rounded px-2 py-0 bg-gray-lp-200 mr-2 uppercase">
                {{ item }}
              </div>
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Produk Pengiriman
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal flex flex-row"
          >
            <div
              v-for="(item, index) in detailData.product_type.split(',')"
              :key="index"
            >
              <div class="rounded px-2 py-0 bg-gray-lp-200 mr-2">
                {{ item }}
              </div>
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Komoditas Pengiriman
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal flex flex-row"
          >
            <div
              v-for="(item, index) in detailData.commodity_type_detail"
              :key="index"
            >
              <div class="rounded px-2 py-0 bg-gray-lp-200 mr-2">
                {{ item.commodity_code }}
              </div>
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Berat Maksimal
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal capitalize"
          >
            {{ detailData.max_weight }} Kg
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Dimulai Dari
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal capitalize"
          >
            {{ formatDate(detailData.start_date_time) }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Sampai
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal capitalize"
          >
            {{ formatDate(detailData.end_date_time) }}
          </div>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Status Embargo
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    detailData.status.toLowerCase() === 'active'
                      ? 'bg-green-lp-300'
                      : detailData.status.toLowerCase() === 'expired'
                      ? 'bg-red-lp-600'
                      : 'bg-yellow-lp-200'
                  } ${
                    detailData.status.toLowerCase() === 'active'
                      ? 'text-green-lp-200'
                      : detailData.status.toLowerCase() === 'expired'
                      ? 'text-red-lp-500'
                      : 'text-yellow-lp-100'
                  }`
                "
              >
                <span class="capitalize">
                  {{
                    detailData.status.toLowerCase() === "pending"
                      ? "Upcoming"
                      : detailData.status.toLowerCase() === "expired"
                      ? "Inactive"
                      : "Active"
                  }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Tanggal Dibuat
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            {{ formatDate(detailData.created_at) }}
          </div>
          <div class="text-gray-lp-500">{{ detailData.created_by }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Terakhir Diubah
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            {{ formatDate(detailData.updated_at || detailData.created_at) }}
          </div>
          <div class="text-gray-lp-500">
            {{ detailData.updated_by || detailData.created_by }}
          </div>
        </div>
        <div v-if="isEditAble" class="py-3 inline-flex">
          <button-fill
            v-show="detailData.status.toLowerCase() !== 'expired'"
            @click="
              detailData.status.toLowerCase() === 'active'
                ? onStop()
                : goEdit(id)
            "
            :title="
              detailData.status.toLowerCase() === 'active'
                ? 'Hentikan Embargo'
                : 'Edit'
            "
            class="px-8 bg-red-lp-300 mr-2"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import {
  checkRolePermission,
  formatDate
} from "@/app/infrastructures/misc/Utils";

import { EmbargoController } from "@/app/ui/controllers/EmbargoController";
import { EmbargoDetail } from "@/domain/entities/Embargo";
import { ROUTE_EMBARGO } from "@/app/infrastructures/misc/RolePermission";

@Options({
  components: {},
  computed: {
    isEditAble() {
      return checkRolePermission(ROUTE_EMBARGO.EDIT);
    }
  }
})
export default class Detail extends Vue {
  goBack() {
    this.$router.push(`/network/embargo`);
  }

  goEdit(id: number) {
    this.$router.push(`/network/embargo/${id}/edit`);
  }

  onStop() {
    EmbargoController._onStop(this.id);
  }

  // Loading
  get isLoading() {
    return EmbargoController.isLoading;
  }

  // Get Detail Data
  created() {
    this.getDetail();
  }

  get id() {
    return Number(this.$route.params.id);
  }

  getDetail() {
    EmbargoController._onGetDetail(this.id);
  }

  get detailData(): EmbargoDetail {
    return EmbargoController.embargoDetailData;
  }

  // Format Date
  formatDate(date: string) {
    return formatDate(date);
  }

  // Handle Error
  get isError() {
    return EmbargoController.isError;
  }
  get errorCause() {
    return EmbargoController.errorCause;
  }
}
</script>
