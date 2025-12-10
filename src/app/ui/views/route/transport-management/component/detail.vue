<template>
  <PageDetailLazyLoad v-if="isLoading" :onBack="goBack" />
  <template v-else>
    <div
      class="
        py-4
        flex flex-row
        justify-start
        items-center
        border-b border-gray-lp-400
      "
    >
      <img
        src="@/app/ui/assets/svg/arrow-left.svg"
        @click="goBack"
        class="w-5 mr-3 cursor-pointer"
        alt="arrow-left"
      />
      <div class="font-semibold text-20px mr-4 text-black-lp-200">
        {{ dataDetail.transportCode }}
      </div>
    </div>
    <ErrorMessage
      v-if="isError"
      :errorType="errorCause"
      :onTryAgain="fetchTransportData"
    />
    <div v-else class="flex flex-row py-6 h-full">
      <div
        class="w-2/3 px-4 text-12px xxl:text-14px overflow-y-auto pb-20 space-y-6"
      >
        <div>
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            ID Transportasi
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            {{ dataDetail.id }}
          </div>
        </div>
        <div>
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Kode Transportasi
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            {{ dataDetail.transportCode }}
          </div>
        </div>
        <div>
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Tipe Transportasi
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal flex flex-row"
          >
            <div class="rounded capitalize px-2 py-0 bg-gray-lp-200 mr-2">
              {{ dataDetail.transportType }}
            </div>
          </div>
        </div>
        <div>
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Nama Vendor
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            {{ dataDetail.vendorName }}
          </div>
        </div>
        <div>
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Kode Vendor
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            {{ dataDetail.vendorCode }}
          </div>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Status Transportasi
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    dataDetail.status.toLowerCase() === 'active'
                      ? 'bg-green-lp-300'
                      : 'bg-red-lp-600'
                  } ${
                    dataDetail.status.toLowerCase() === 'active'
                      ? 'text-green-lp-200'
                      : 'text-red-lp-500'
                  }`
                "
              >
                <span class="capitalize">
                  {{ dataDetail.status.toLowerCase() }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Tanggal Dibuat
          </div>
          <!-- {{dataDetail}} -->
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            {{ createdAt }}
          </div>
          <div class="text-gray-lp-500">{{ dataDetail.createdBy }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Tanggal Diubah
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            {{ updatedAt }}
          </div>
          <div class="text-gray-lp-500">{{ dataDetail.updatedBy }}</div>
        </div>
        <div class="py-3 inline-flex">
          <button-fill
            v-if="isEditAble"
            title="Ubah"
            @click="goEdit($route.params.id)"
            class="px-8 bg-red-lp-300"
          />
        </div>
      </div>
    </div>
  </template>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import {
  checkRolePermission,
  dateToDateString,
  dateToTime
} from "@/app/infrastructures/misc/Utils";

import { TransportController } from "@/app/ui/controllers/TransportController";
import { ROUTE_TRANSPORT } from "@/app/infrastructures/misc/RolePermission";

@Options({
  components: {},
  computed: {
    createdAt() {
      return `${dateToDateString(
        new Date(this.dataDetail.createdAt)
      )}, ${dateToTime(new Date(this.dataDetail.createdAt))} WIB`;
    },
    updatedAt() {
      return `${dateToDateString(
        new Date(this.dataDetail.updatedAt)
      )}, ${dateToTime(new Date(this.dataDetail.updatedAt))} WIB`;
    },
    isEditAble() {
      return checkRolePermission(ROUTE_TRANSPORT.EDIT);
    }
  }
})
export default class Detail extends Vue {
  mounted() {
    this.fetchTransportData();
  }

  fetchTransportData() {
    this.getDetailTransportData(this.$route.params.id);
  }

  //Loading
  get isLoading() {
    return TransportController.isLoadingDetail;
  }

  //Error
  get isError() {
    return TransportController.isError;
  }

  //Error Cause
  get errorCause() {
    return TransportController.isErrorCause;
  }

  getDetailTransportData(id: any) {
    return TransportController.getTransportDetail({ id });
  }

  get dataDetail() {
    return TransportController.transportDetail;
  }

  goBack() {
    this.$router.push("/network/transport-management/");
  }

  goEdit(id: string) {
    this.$router.push(`/network/transport-management/${id}/edit`);
  }
}
</script>
