<template>
  <PageDetailLazyLoad v-if="isLoading" :onBack="goBack" />
  <div class="h-full overflow-y-auto" v-else>
    <div
      class="py-4 flex flex-row justify-start items-center border-b border-gray-lp-400"
    >
      <img
        src="@/app/ui/assets/svg/arrow-left.svg"
        class="w-5 mr-3 cursor-pointer"
        @click="goBack"
        alt="back"
      />
      <div class="font-semibold text-20px mr-4 text-black-lp-200">
        {{ dataDetail.name }}
      </div>
    </div>
    <ErrorMessage
      v-if="isError"
      :errorType="errorCause"
      :onTryAgain="getDataDetail"
    />
    <div class="flex flex-row py-6 mb-6 h-full overflow-y-auto" v-else>
      <div class="w-2/3 px-4 text-12px xxl:text-14px">
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">ID Konfigurable</div>
          <div class="my-1 text-black-lp-300">
            {{ dataDetail.id }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">
            Nama Konfigurasi Biaya
          </div>
          <div class="my-1 text-black-lp-300">
            {{ dataDetail.name }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Deskripsi</div>
          <div class="my-1 text-black-lp-300 w-3/4">
            {{ dataDetail.description }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">
            Tipe Tambahan Biaya
          </div>
          <div
            class="my-1 text-gray-lp-300 px-2 inline-flex capitalize bg-gray-lp-200 rounded"
          >
            {{ mappingType }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">
            Tambahan Biaya
          </div>
          <div
            v-show="dataDetail.type === 'percentage'"
            class="my-1 text-black-lp-300 capitalize"
          >
            {{ dataDetail.additionalCost }}%
          </div>
          <div
            v-show="
              dataDetail.type === 'volume-weight' ||
                dataDetail.type === 'dimension'
            "
            class="my-1 text-black-lp-300 capitalize"
          >
            {{ additionalCost }}
          </div>
        </div>
        <DataWrapper
          label="Kota Penyedia Woodpacking"
          class="text-black-lp-300 capitalize mt-1"
        >
          <div class="my-3 font-normal flex flex-wrap w-10/12 gap-3">
            <div v-if="dataDetail.woodpackingAvailableCities.length === 0">-</div>
            <div
              v-else
              class="flex-col"
              v-for="(city, index) in dataDetail.woodpackingAvailableCities?.slice(0, 10)"
              :key="index"
            >
              <Chips :label="city.cityName.toLowerCase() === 'semua' ? 'Semua': city.cityName?.toUpperCase()" />
            </div>
            <div
              v-if="dataDetail.woodpackingAvailableCities?.length > 10"
              @click="modelDialog = true"
              class="text-red-lp-100 font-medium cursor-pointer mb-4"
            >
              Lihat Semua
            </div>
          </div>
        </DataWrapper>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">
            Status Konfigurasi Biaya
          </div>
          <div class="text-gray-lp-300 my-1">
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
                <span>
                  {{
                    dataDetail.status.toLowerCase() === "active"
                      ? "Aktif"
                      : "Tidak Aktif"
                  }}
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
          <div class="font-semibold text-black-lp-300">Terakhir Diperbarui</div>
          <div class="my-1 text-black-lp-300">{{ updateAt }}</div>
          <div class="text-gray-lp-500">{{ updateBy }}</div>
        </div>
        <div class="py-3 inline-flex">
          <LpButton
            title="Ubah"
            customClass="w-full"
            @click="goEdit"
            outline
            textColor="red-lp-100"
          />
        </div>
      </div>
    </div>
  </div>
  <Dialog title="Kota Penyedia Woodpacking" v-model="modelDialog">
    <div class="max-w-2xl">
      <div class="font-normal flex flex-wrap gap-3">
        <div
          class="flex-col"
          v-for="(city, index) in dataDetail.woodpackingAvailableCities"
          :key="index"
        >
          <Chips :label="city.cityName" />
        </div>
      </div>
    </div>
  </Dialog>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { ConfigPriceWoodpackingController } from "@/app/ui/controllers/ConfigPriceWoodpackingController";
import {
  dateToDateString,
  dateToTime,
  formatDate,
  formatPriceIDR
} from "@/app/infrastructures/misc/Utils";

@Options({
  components: {}
})
export default class DetailWoodpacking extends Vue {
  created() {
    this.getDataDetail();
  }
  get isLoading() {
    return ConfigPriceWoodpackingController.isLoading;
  }

  // data detail
  getDataDetail() {
    ConfigPriceWoodpackingController.getDetailWoopacking({
      id: Number(this.$route.params.id)
    });
  }

  createdAt = "";
  createdBy = "";
  updateAt = "";
  updateBy = "";

  additionalCost = "";
  modelDialog = false;

  get dataDetail() {
    const detail = ConfigPriceWoodpackingController.configPriceWoodpackingData;
    this.createdAt = formatDate(detail.createdAt);
    this.createdBy = detail.createdBy;
    this.updateAt =
      detail.updatedAt === "0001-01-01T00:00:00Z" || detail.updatedAt === null
        ? formatDate(detail.createdAt)
        : formatDate(detail.updatedAt);
    this.updateBy = detail.updatedBy;
    this.additionalCost = formatPriceIDR(detail.additionalCost);
    return detail;
  }

  get mappingType() {
    if (this.dataDetail.type === "dimension") return "Per Dimensi";
    if (this.dataDetail.type === "volume-weight") return "Per Berat Volume";
    return this.dataDetail.type;
  }

  get isError() {
    return ConfigPriceWoodpackingController.isError;
  }

  get errorCause() {
    return ConfigPriceWoodpackingController.errorCause;
  }

  formatDate(date: string) {
    return `${dateToDateString(new Date(date))}, ${dateToTime(
      new Date(date)
    )} WIB`;
  }

  goBack() {
    this.$router.push("/tarif/configurable-price");
  }

  goEdit() {
    this.$router.push(
      `/tarif/configurable-price/woodpacking/${this.$route.params.id}/edit`
    );
  }
}
</script>
