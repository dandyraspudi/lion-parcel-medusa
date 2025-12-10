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
        {{ insurance.configPrice.configurablePriceName }}
      </div>
    </div>
    <ErrorMessage
      v-if="isError"
      :errorType="errorCause"
      :onTryAgain="fetchDetailInsurance"
    />
    <div class="flex flex-row py-6 mb-6 h-full overflow-y-auto" v-else>
      <div class="w-2/3 pr-8 pl-4 text-12px xxl:text-14px">
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">ID Configurable</div>
          <div class="my-1 text-black-lp-300">
            {{ insurance.configPrice.id }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">
            Nama Configurable Price
          </div>
          <div class="my-1 text-black-lp-300">
            {{ insurance.configPrice.configurablePriceName }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Deskripsi</div>
          <div class="my-1 text-black-lp-300 w-3/4">
            {{ insurance.configPrice.configurablePriceDescription }}
          </div>
        </div>
        <div
          class="flex flex-col text-12px xxl:text-14px border-t border-gray-lp-400 mt-6"
        >
          <div
            class="font-semibold font-montserrat text-black-lp-300 text-20px pt-10 pb-8"
          >
            Daftar Asuransi
          </div>
          <Accordion
            v-for="(e, i) in insurance.configurableInsurance.insuranceTypes"
            :key="i"
            :label="e.name"
            class="text-12px xxl:text-14px mb-5"
          >
            <template #header>
              <div class="font-semibold label-accordion flex flex-row">
                {{ e.name }}
                <img
                  src="@/app/ui/assets/svg/insurance-info.svg"
                  class="w-4 ml-2"
                  alt="info"
                />
              </div>
            </template>
            <div
              class="flex flex-row justify-center w-full text-gray-lp-300 py-8"
            >
              <div class="flex flex-col w-1/3 pl-12">
                <p class="text-12px xxl:text-14px font-semibold">
                  Harga Barang Min.
                </p>
                <p class="text-12px xxl:text-14px mt-2">
                  IDR {{ e.priceGoodsMin }} <br/>
                  RM {{ e.priceGoodsMinMY }}
                </p>
                <p class="text-12px xxl:text-14px font-semibold mt-4">
                  Harga Barang Maks.
                </p>
                <p class="text-12px xxl:text-14px mt-2">
                  IDR {{ e.priceGoodsMax }} <br/>
                  RM {{ e.priceGoodsMaxMY }}
                </p>
              </div>
              <div class="flex flex-col w-1/3 pl-12">
                <p class="text-12px xxl:text-14px font-semibold">
                  Harga Premi Min.
                </p>
                <p class="text-12px xxl:text-14px mt-2">
                  IDR {{ e.pricePremiMin }} <br/>
                  RM {{ e.pricePremiMinMY }}
                </p>
                <p class="text-12px xxl:text-14px font-semibold mt-4">
                  Harga Premi Maks.
                </p>
                <p class="text-12px xxl:text-14px mt-2">
                  IDR {{ e.pricePremiMax }} <br/>
                  RM {{ e.pricePremiMaxMY }}
                </p>
              </div>
              <div class="flex flex-col w-1/3 pl-16">
                <p class="text-12px xxl:text-14px font-semibold">
                  Biaya Asuransi
                </p>
                <p class="text-12px xxl:text-14px mt-2">{{ e.cost }}%</p>
                <p class="text-12px xxl:text-14px font-semibold mt-4">
                  Komisi POS
                </p>
                <p class="text-12px xxl:text-14px mt-2">
                  {{ e.commisionPos }}%
                </p>
              </div>
            </div>
          </Accordion>
        </div>
        <div
          class="flex flex-col text-12px xxl:text-14px border-t border-gray-lp-400 mt-6"
        >
          <div class="py-3 mt-4">
            <div class="font-semibold text-black-lp-300">Nama Vendor</div>
            <div class="my-1 text-black-lp-300">
              {{ insurance.configurableInsurance.insuranceVendorName }}
            </div>
          </div>
          <div class="py-3">
            <div class="font-semibold text-black-lp-300">API Url</div>
            <div class="my-1 text-black-lp-300 capitalize">
              {{ insurance.configurableInsurance.insuranceIsApiUrl }}
            </div>
          </div>
          <div
            class="py-3"
            v-show="insurance.configurableInsurance.insuranceIsApiUrl === 'yes'"
          >
            <div class="font-semibold text-black-lp-300">API Url</div>
            <div class="flex flex-row items-center relative">
              <input
                type="hidden"
                id="link-api"
                :value="insurance.configurableInsurance.insuranceApiUrl"
              />
              <input
                type="text"
                v-model="insurance.configurableInsurance.insuranceApiUrl"
                :class="
                  `py-2 xxl:py-3 px-3 font-montserrat text-12px xxl:text-14px rounded-r-none rounded border w-3/4 border-gray-lp-400 focus:outline-none text-black-lp-200 my-2 ${isDisabled &&
                    'bg-white'}`
                "
                :disabled="isDisabled"
              />
              <div
                @click.stop.prevent="
                  () =>
                    getCopyText(insurance.configurableInsurance.insuranceApiUrl)
                "
                class="bg-gray-lp-700 flex flex-row rounded-r-md font-montserrat text-12px xxl:text-14px cursor-pointer text-red-lp-100 font-semibold text-center my-1.5 border-gray-lp-400 border outline-none focus:shadow items-center py-2 xxl:py-3 px-3"
              >
                <img
                  src="@/app/ui/assets/svg/duplicate.svg"
                  class="w-5"
                  alt="copy"
                />
                Copy
              </div>
            </div>
          </div>
          <div
            class="py-3"
            v-show="insurance.configurableInsurance.insuranceIsApiUrl === 'yes'"
          >
            <div class="font-semibold text-black-lp-300">API Token</div>
            <div class="flex flex-row items-center relative">
              <input
                type="hidden"
                v-model="insurance.configurableInsurance.insuranceApiToken"
                id="api-token"
              />
              <input
                type="text"
                v-model="insurance.configurableInsurance.insuranceApiToken"
                :class="
                  `py-2 xxl:py-3 px-3 w-3/4 font-montserrat text-12px xxl:text-14px rounded-r-none rounded border border-gray-lp-400 focus:outline-none text-black-lp-200 my-2 ${isDisabled &&
                    'bg-white'}`
                "
                :disabled="isDisabled"
              />
              <div
                @click.stop.prevent="
                  () =>
                    getCopyText(
                      insurance.configurableInsurance.insuranceApiToken
                    )
                "
                class="bg-gray-lp-700 flex flex-row rounded-r-md text-red-lp-100 cursor-pointer font-semibold text-center my-1.5 border-gray-lp-400 border outline-none focus:shadow items-center py-2 xxl:py-3 text-12px xxl:text-14px px-3"
              >
                <img
                  src="@/app/ui/assets/svg/duplicate.svg"
                  class="w-5"
                  alt="copy"
                />
                Copy
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l h-full border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">
            Status Configurable Price
          </div>
          <div class="text-gray-lp-300 my-1">
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    statusInsurance ? 'bg-green-lp-300' : 'bg-red-lp-600'
                  } ${
                    statusInsurance ? 'text-green-lp-200' : 'text-red-lp-500'
                  }`
                "
              >
                <span>
                  {{ statusInsurance ? "Active" : "Inactive" }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Tanggal Dibuat</div>
          <div class="text-gray-lp-300 my-1">
            {{ formatDate(insurance.configPrice.configurablePriceCreatedAt) }}
          </div>
          <div class="text-gray-lp-500">
            {{ insurance.configPrice.configurablePriceCreatedBy }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Terakhir Diubah</div>
          <div class="text-gray-lp-300 my-1">
            {{
              insurance.configPrice.configurablePriceUpdatedAt ===
                "0001-01-01T00:00:00Z" ||
              insurance.configPrice.configurablePriceUpdatedAt === "" ||
              insurance.configPrice.configurablePriceUpdatedAt === null
                ? formatDate(insurance.configPrice.configurablePriceCreatedAt)
                : formatDate(insurance.configPrice.configurablePriceUpdatedAt)
            }}
          </div>
          <div class="text-gray-lp-500">
            {{
              insurance.configPrice.configurablePriceUpdatedAt ===
                "0001-01-01T00:00:00Z" ||
              insurance.configPrice.configurablePriceUpdatedAt === "" ||
              insurance.configPrice.configurablePriceUpdatedAt === null
                ? insurance.configPrice.configurablePriceCreatedBy
                : insurance.configPrice.configurablePriceUpdatedBy
            }}
          </div>
        </div>
        <div class="py-3 inline-flex">
          <button-fill
            v-if="isEditAble"
            title="Edit"
            @click="goEdit($route.params.id)"
            class="px-8 bg-red-lp-300"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import dateToDateString from "@/app/infrastructures/misc/common-library/DateToDateString";
import dateToTime from "@/app/infrastructures/misc/common-library/DateToTime";
import { PRICING_CONFIGURABLE_PRICE } from "@/app/infrastructures/misc/RolePermission";
import { InsuranceController } from "@/app/ui/controllers/InsuranceController";
import Accordion from "@/app/ui/components/accordion/index.vue";
import copy from "copy-text-to-clipboard";

@Options({
  components: {
    Accordion
  }
})
export default class Detail extends Vue {
  isDisabled = true;

  get isEditAble() {
    return checkRolePermission(PRICING_CONFIGURABLE_PRICE.EDIT);
  }

  mounted() {
    this.getDetailInsurance(this.$route.params.id);
  }

  getDetailInsurance(id: any) {
    return InsuranceController.getDetailInsurance({ id });
  }

  fetchDetailInsurance() {
    this.getDetailInsurance(this.$route.params.id);
  }

  get isLoading() {
    return InsuranceController.isLoading;
  }

  get isError() {
    return InsuranceController.isError;
  }

  get errorCause() {
    return InsuranceController.errorCause;
  }

  get statusInsurance() {
    return InsuranceController.isStatusInsurance;
  }

  formatDate(date: string) {
    return `${dateToDateString(new Date(date))}, ${dateToTime(
      new Date(date)
    )} WIB`;
  }

  get insurance(): any {
    return InsuranceController.insurance;
  }

  goBack() {
    this.$router.push("/tarif/configurable-price");
  }

  goEdit(id: any) {
    this.$router.push(`/tarif/configurable-price/insurance/${id}/edit`);
  }

  getCopyText(value: string) {
    copy(value);
    if (copy(value)) {
      alert("copied");
    }
  }
}
</script>
