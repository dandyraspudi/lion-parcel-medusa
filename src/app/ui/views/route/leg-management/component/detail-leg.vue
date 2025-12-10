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
        alt="arrowLeft"
      />
      <div class="font-semibold text-20px mr-4 text-black-lp-200">
        {{
          dataDetail.legName.length > 50
            ? `${dataDetail.legName.substr(0, 50)}...`
            : dataDetail.legName
        }}
      </div>
    </div>
    <ErrorMessage
      v-if="isError"
      :errorType="errorCause"
      :onTryAgain="fetchDetailLeg"
    />
    <div v-else class="flex flex-row py-6 h-full">
      <div class="w-2/3 px-4 text-12px xxl:text-14px pb-20 overflow-y-auto">
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">ID Leg</div>
          <div class="my-1 text-black-lp-300">{{ dataDetail.id }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Nama Leg</div>
          <div class="my-1 text-black-lp-300 capitalize w-2/3">
            {{ dataDetail.legName }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Leg Code</div>
          <div class="my-1 text-black-lp-300 capitalize">
            {{ dataDetail.legCode }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Lokasi Awal</div>
          <div class="my-1 text-black-lp-300 capitalize">
            {{ dataDetail.legOrigin }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Destinasi</div>
          <div class="my-1 text-black-lp-300 capitalize">
            {{ dataDetail.legDestination }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Tipe Leg</div>
          <div
            class="my-1 text-gray-lp-300 px-2 inline-flex bg-gray-lp-200 rounded"
          >
            {{ dataDetail.legType }}
          </div>
        </div>
        <div class="border-t">
          <div class="pt-6 pb-3">
            <div class="font-semibold text-black-lp-300">Vendor</div>
            <div class="my-1 text-black-lp-300">
              {{ dataDetail.vendorName }}
            </div>
          </div>
          <div class="py-3">
            <div class="font-semibold text-black-lp-300">Transport Moda</div>
            <div
              class="my-1 text-gray-lp-300 px-2 inline-flex bg-gray-lp-200 rounded"
            >
              {{ dataDetail.transport }}
            </div>
          </div>
          <div class="flex flex-row space-x-20">
            <div class="py-3">
              <div class="font-semibold text-black-lp-300">
                Estimasi SLA Min.
              </div>
              <div class="my-1 text-black-lp-300 capitalize">
                {{ dataDetail.minSla }} Jam
              </div>
            </div>
            <div class="py-3">
              <div class="font-semibold text-black-lp-300">
                Estimasi SLA Max.
              </div>
              <div class="my-1 text-black-lp-300 capitalize">
                {{ dataDetail.maxSla }} Jam
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Status Leg</div>
          <div class="my-1 text-black-lp-300">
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
          <div class="font-semibold text-black-lp-300">Tanggal Dibuat</div>
          <div class="my-1 text-black-lp-300">{{ createdAt }}</div>
          <div class="text-gray-lp-500">{{ createdBy }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Terakhir Diubah</div>
          <div class="my-1 text-black-lp-300">{{ updatedAt }}</div>
          <div class="text-gray-lp-500">{{ updatedBy }}</div>
        </div>
        <div class="py-3 inline-flex">
          <button-fill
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

import { LegController } from "@/app/ui/controllers/LegController";
import {
  checkRolePermission,
  formatDate
} from "@/app/infrastructures/misc/Utils";
import { ROUTE_LEG } from "@/app/infrastructures/misc/RolePermission";

@Options({
  components: {}
})
export default class DetailLeg extends Vue {
  async created() {
    this.fetchDetailLeg();
  }

  fetchDetailLeg() {
    this.getDetailLeg(this.$route.params.id);
  }

  getDetailLeg(id: any) {
    LegController.getLegDetail({ id });
  }

  get id() {
    return this.$route.params.id;
  }
  get isEditAble() {
    return checkRolePermission(ROUTE_LEG.EDIT);
  }

  createdAt = "";
  createdBy = "";
  updatedAt = "";
  updatedBy = "";

  get dataDetail() {
    const detail = LegController.legDetail;
    this.createdAt = formatDate(detail.createdAt);
    this.createdBy = detail.createdName;
    this.updatedAt =
      detail.updatedAt === "0001-01-01T00:00:00Z"
        ? formatDate(detail.createdAt)
        : formatDate(detail.updatedAt);
    this.updatedBy = detail.updatedName;
    return detail;
  }

  goBack() {
    this.$router.push(`/network/leg-management`);
  }

  item = {
    status: "Inactive"
  };

  // Loading
  get isLoading() {
    return LegController.isLoadingDetail;
  }

  goEdit(id: string) {
    this.$router.push(`/network/leg-management/${id}/edit`);
  }

  //Error
  get isError() {
    return LegController.isError;
  }

  //Error Cause
  get errorCause() {
    return LegController.isErrorCause;
  }
}
</script>
