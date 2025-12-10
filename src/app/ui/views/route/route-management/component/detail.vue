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
        {{ detailData.route_name }}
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
      <div
        class="w-2/3 px-4 text-12px xxl:text-14px overflow-y-auto grid grid-cols-2 gap-8"
      >
        <div class="col-span-2">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            ID Rute
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            {{ detailData.id }}
          </div>
        </div>
        <div class="col-span-2">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Nama Rute
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal capitalize"
          >
            {{ detailData.route_name }}
          </div>
        </div>
        <div class="col-span-2">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Kode Rute
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal capitalize"
          >
            {{ detailData.route_code }}
          </div>
        </div>
        <div>
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Lokasi Asal
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal capitalize"
          >
            {{ detailData.origin_location }}
          </div>
        </div>
        <div>
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Lokasi Tujuan
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal capitalize"
          >
            {{ detailData.destination }}
          </div>
        </div>
        <div>
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Jumlah Rute
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal capitalize"
          >
            {{ detailData.route_count_option }} Opsi
          </div>
        </div>
        <div>
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Tipe Rute
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal flex"
          >
            <div class="rounded px-2 py-0 bg-gray-lp-200">
              {{ typeRoute(detailData.route_type) }}
            </div>
          </div>
        </div>
        <div
          v-if="
            detailData.route_type === 'city-city' &&
              detailData.slaCityToCity.length
          "
          class="col-span-2 border-t border-gray-lp-400 pt-8 pb-4"
        >
          <div class="font-semibold text-black-lp-300 text-20px">
            Informasi SLA
          </div>
          <TableV2
            class="w-full"
            :columns="columns"
            :data="detailData.slaCityToCity"
            :loading="isLoading"
            :borderTop="false"
            :borderBottom="false"
            hidePagination
            isNoPaddingBottom
          />
        </div>
        <div class="col-span-2 pb-20">
          <RouteOptions />
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Status Route
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    detailData.route_status.toLowerCase() === 'active'
                      ? 'bg-green-lp-300'
                      : 'bg-red-lp-600'
                  } ${
                    detailData.route_status.toLowerCase() === 'active'
                      ? 'text-green-lp-200'
                      : 'text-red-lp-500'
                  }`
                "
              >
                <span class="capitalize">
                  {{ detailData.route_status.toLowerCase() }}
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
            Tanggal Diubah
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
        <div class="py-3 inline-flex">
          <button-fill
            v-if="isEditAble"
            @click="() => goEdit(id)"
            title="Edit"
            class="px-8 bg-red-lp-300"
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
  dateToDateString,
  dateToTime,
  ellipsisString,
  firstCapitalize
} from "@/app/infrastructures/misc/Utils";

import { RouteController } from "@/app/ui/controllers/RouteController";
import { ROUTE_ROUTE_MANAGEMENT } from "@/app/infrastructures/misc/RolePermission";
import RouteOptions from "./route-options.vue";
import { SlaCityToCity } from "@/domain/entities/Route";

@Options({
  components: {
    RouteOptions
  },
  computed: {
    id() {
      return this.$route.params.id;
    },
    isEditAble() {
      return checkRolePermission(ROUTE_ROUTE_MANAGEMENT.EDIT);
    }
  }
})
export default class Detail extends Vue {
  goBack() {
    this.$router.push(`/network/route-management`);
  }

  goEdit(id: number) {
    this.$router.push(`/network/route-management/${id}/edit`);
  }

  // Loading
  get isLoading() {
    return RouteController.isLoading;
  }

  // Get Detail Data
  created() {
    this.getDetail();
  }

  get id() {
    return Number(this.$route.params.id);
  }

  getDetail() {
    RouteController._onGetDetail(this.id);
  }

  get detailData(): any {
    return RouteController.routeDetailData;
  }

  // Ellipsis String
  ellipsisString(text: string) {
    return ellipsisString(text, 50);
  }

  // Type Route Format
  typeRoute(text: string) {
    return text
      ? `${firstCapitalize(text.split("-")[0])} to ${firstCapitalize(
          text.split("-")[1]
        )}`
      : "";
  }

  // Format Date
  formatDate(date: string) {
    return `${dateToDateString(new Date(date))}, ${dateToTime(
      new Date(date)
    )} WIB`;
  }

  // Handle Error
  get isError() {
    return RouteController.isError;
  }
  get errorCause() {
    return RouteController.errorCause;
  }

  // sla city to city
  get columns() {
    return [
      {
        name: "Produk",
        styleHead: "w-2/4 text-left whitespace-no-wrap align-top",
        render: (item: SlaCityToCity) => {
          return `<div class="overflow-ellipsis text-left">${item.productName}</div>`;
        }
      },
      {
        name: "Minimum SLA",
        styleHead: "w-1/4 text-left whitespace-no-wrap align-top",
        render: (item: SlaCityToCity) => {
          return `<div class="overflow-ellipsis text-left">${item.minSla}</div>`;
        }
      },
      {
        name: "Maximum SLA",
        styleHead: "w-1/4 text-left whitespace-no-wrap align-top",
        render: (item: SlaCityToCity) => {
          return `<div class="overflow-ellipsis text-left">${item.maxSla}</div>`;
        }
      }
    ];
  }
}
</script>
