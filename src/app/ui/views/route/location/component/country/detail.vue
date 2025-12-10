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
        {{ dataDetail().name }} - {{ dataDetail().code }}
      </div>
    </div>
    <ErrorMessage
      v-if="isError"
      :errorType="errorCause"
      :onTryAgain="fetchCountryData"
    />
    <div v-else class="flex flex-row py-6 h-full">
      <div class="w-2/3 px-4 text-12px xxl:text-14px">
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Country ID</div>
          <div class="my-1 text-black-lp-300">{{ dataDetail().id }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Country Code</div>
          <div
            class="my-1 text-gray-lp-300 px-2 inline-flex bg-gray-lp-200 rounded"
          >
            {{ dataDetail().code }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Country Name</div>
          <div class="my-1 text-black-lp-300">{{ dataDetail().name }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Currency</div>
          <div class="my-1 text-black-lp-300">{{ dataDetail().currency }}</div>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Status Rute</div>
          <div class="my-1 text-black-lp-300">
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium capitalize ${
                    dataDetail().status.toLowerCase() === 'active'
                      ? 'bg-green-lp-300'
                      : 'bg-red-lp-600'
                  } ${
                    dataDetail().status.toLowerCase() === 'active'
                      ? 'text-green-lp-200'
                      : 'text-red-lp-500'
                  }`
                "
              >
                {{ dataDetail().status }}
              </div>
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Tanggal Dibuat</div>
          <div class="my-1 text-black-lp-300">
            {{ this.formatDate(dataDetail().createdAt) }}
          </div>
          <div class="text-gray-lp-500">{{ dataDetail().createdBy }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Terakhir Diubah</div>
          <div class="my-1 text-black-lp-300">
            {{
              dataDetail().updateAt === "0001-01-01T00:00:00Z"
                ? formatDate(dataDetail().createdAt)
                : formatDate(dataDetail().updateAt)
            }}
          </div>
          <div class="text-gray-lp-500">{{ dataDetail().updatedBy }}</div>
        </div>
        <div class="py-3 inline-flex">
          <button-fill
            v-if="isEditAble"
            title="Edit"
            class="px-8 bg-red-lp-300"
            :onClick="() => goEdit(id)"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { LocationController } from "@/app/ui/controllers/LocationController";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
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
export default class Detail extends Vue {
  goBack() {
    this.$router.push(`/network/location`);
  }

  goEdit(id: string) {
    this.$router.push(`/network/location/country/edit/${id}`);
  }

  created() {
    this.getDetailCountryData(this.$route.params.id);
  }

  fetchCountryData() {
    this.getDetailCountryData(this.$route.params.id);
  }

  getDetailCountryData(id: any) {
    return LocationController.getDetailCountry({ id });
  }

  dataDetail() {
    return LocationController.countryDetail;
  }

  //Loading
  public get isLoading() {
    return LocationController.isLoadingDetailCountry;
  }

  formatDate(date: string) {
    return formatDate(date);
  }

  //Error
  get isError() {
    return LocationController.isError;
  }

  //Error Cause
  get errorCause() {
    return LocationController.isErrorCauseCountry;
  }
}
</script>
