<template>
  <PageDetailLazyLoad v-if="isLoading === true" :onBack="goBack" />
  <div v-else class="h-full overflow-y-auto">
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
        {{ dataDetail.name }} - {{ dataDetail.code }}
      </div>
    </div>
    <div
      v-show="isLoading"
      class="w-full h-full justify-center items-center flex flex-col mx-auto py-20 text-12px xxl:text-14px overflow-hidden border-t border-gray-lp-200"
    >
      <div class="loader-list rounded-full border-2 border-t-2 h-20 w-20" />
    </div>
    <ErrorMessage
      v-if="isError"
      :errorType="errorCause"
      :onTryAgain="fetchDistrictData"
    />
    <div v-else class="flex flex-row py-6 overflow-y-auto">
      <div class="w-2/3 px-4 text-12px xxl:text-14px grid grid-cols-2 gap-8">
        <div>
          <div class="font-semibold text-black-lp-300">Kecamatan ID</div>
          <div class="my-1 text-black-lp-300">{{ dataDetail.id }}</div>
        </div>
        <div>
          <div class="font-semibold text-black-lp-300">Kode kecamatan</div>
          <div class="my-1 text-black-lp-300">{{ dataDetail.code }}</div>
        </div>
        <div>
          <div class="font-semibold text-black-lp-300">Kode ursa</div>
          <div
            class="my-1 text-gray-lp-300 inline-flex font-medium"
            :class="
              `${
                dataDetail.ursaCode === '-' ? '' : 'bg-gray-lp-200 rounded px-2'
              }`
            "
          >
            {{ dataDetail.ursaCode }}
          </div>
        </div>
        <div>
          <div class="font-semibold text-black-lp-300">Nama kecamatan</div>
          <div class="my-1 text-black-lp-300">{{ dataDetail.name }}</div>
        </div>
        <div>
          <div class="font-semibold text-black-lp-300">Tipe area</div>
          <div class="my-1 text-black-lp-300">{{ dataDetail.areaType }}</div>
        </div>
        <div class="w-68">
          <div class="font-bold text-black-lp-300">Kode pos</div>
          <div
            v-for="(zip, index) of dataDetail.destinationListZipCode"
            :key="index"
            class="my-1 text-gray-lp-300 px-2 inline-flex bg-gray-lp-200 rounded mr-2 font-medium"
          >
            {{ zip }}
          </div>
          <div v-if="!dataDetail.destinationListZipCode.length" class="my-1 text-gray-lp-300 inline-flex font-medium">
            -
          </div>
          <!-- <div class="my-1 text-black-lp-300">
            {{
              dataDetail.destinationZipCode
                ? dataDetail.destinationZipCode
                : `-`
            }}
          </div> -->
        </div>
        <!-- <div>
          <div class="font-bold text-black-lp-300">Kode Pos Asal</div>
          <div class="my-1 text-black-lp-300">
            {{ dataDetail.originZipCode ? dataDetail.originZipCode : `-` }}
          </div>
        </div> -->
        <div>
          <div class="font-semibold text-black-lp-300">Kota</div>
          <div class="my-1 text-black-lp-300">{{ dataDetail.cityName }}</div>
        </div>
        <div>
          <div class="font-semibold text-black-lp-300">Kode kota</div>
          <div
            class="my-1 text-gray-lp-300 px-2 inline-flex bg-gray-lp-200 rounded font-medium"
          >
            {{ dataDetail.cityCode }}
          </div>
        </div>
        <div>
          <div class="font-semibold text-black-lp-300">Kota asal min SLA</div>
          <div class="my-1 text-black-lp-300">
            {{ dataDetail.minSlaOrigin }}
          </div>
        </div>
        <div>
          <div class="font-semibold text-black-lp-300">Kota asal maks SLA</div>
          <div class="my-1 text-black-lp-300">
            {{ dataDetail.maxSlaOrigin }}
          </div>
        </div>
        <div>
          <div class="font-semibold text-black-lp-300">Kota tujuan min SLA</div>
          <div class="my-1 text-black-lp-300">
            {{ dataDetail.minSlaDestination }}
          </div>
        </div>
        <div>
          <div class="font-semibold text-black-lp-300 w-36">Kota tujuan maks SLA</div>
          <div class="my-1 text-black-lp-300">
            {{ dataDetail.maxSlaDestination }}
          </div>
        </div>
        <div>
          <div class="font-semibold text-black-lp-300">Tipe kota</div>
          <div class="my-1 text-black-lp-300 capitalize">
            {{ dataDetail.type }}
          </div>
        </div>
        <div>
          <div class="font-semibold text-black-lp-300">Kode vendor</div>
          <div class="my-1 text-black-lp-300 capitalize">
            {{ dataDetail.vendorCode !== "" ? dataDetail.vendorCode : "-" }}
          </div>
        </div>
        <div>
          <div class="font-semibold text-black-lp-300">COD</div>
          <div class="my-1 text-black-lp-300 capitalize">
            {{ dataDetail.isCod }}
          </div>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Status lokasi</div>
          <div class="my-1 text-black-lp-300">
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium capitalize ${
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
                {{ dataDetail.status.toLowerCase() === 'active' ? "Aktif" : "Tidak Aktif" }}
              </div>
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Tanggal dibuat</div>
          <div class="my-1 text-black-lp-300">
            {{ this.formatDate(dataDetail.createdAt) }}
          </div>
          <div class="text-gray-lp-500">{{ dataDetail.createdBy }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Terakhir diperbaharui</div>
          <div class="my-1 text-black-lp-300">
            {{
              dataDetail.updateAt === "0001-01-01T00:00:00Z"
                ? this.formatDate(dataDetail.createdAt)
                : this.formatDate(dataDetail.updateAt)
            }}
          </div>
          <div class="text-gray-lp-500">{{ dataDetail.updatedBy }}</div>
        </div>
        <div class="py-3 inline-flex">
          <button-fill
            v-if="isEditAble"
            @click="() => goEdit(id)"
            title="Ubah"
            class="px-8 bg-red-lp-300"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { LocationController } from "@/app/ui/controllers/LocationController";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import { ROUTE_LOCATION_COVERAGE } from "@/app/infrastructures/misc/RolePermission";

@Options({
  components: {},
  computed: {
    id() {
      return this.$route.params.id;
    },
    isEditAble() {
      return checkRolePermission(ROUTE_LOCATION_COVERAGE.EDIT);
    }
  }
})
export default class DetailDistrict extends Vue {
  created() {
    this.getDetailDistrictData(this.$route.params.id);
  }

  fetchDistrictData() {
    this.getDetailDistrictData(this.$route.params.id);
  }

  goBack() {
    this.$router.push(`/network/location`);
  }

  getDetailDistrictData(id: any) {
    return LocationController.getDetailDistrict({ id });
  }

  get dataDetail() {
    return LocationController.districtDetail;
  }

  //Loading
  public get isLoading() {
    return LocationController.isLoadingDetail;
  }

  formatDate(date: string) {
    return formatDate(date);
  }

  item = {
    status: "Inactive"
  };

  goEdit(id: string) {
    this.$router.push(`/network/location/district/edit/${id}`);
  }

  //Error
  get isError() {
    return LocationController.isError;
  }

  //Error Cause
  get errorCause() {
    return LocationController.isErrorCauseDistrict;
  }
}
</script>
