<template>
  <PageDetailLazyLoad v-if="isLoading" :onBack="goBack" />
  <div v-else class="overflow-y-auto h-screen">
    <div
      class="flex flex-row justify-between items-center border-b border-gray-lp-400"
    >
      <div class="flex flex-row my-4">
        <img
          src="@/app/ui/assets/svg/arrow-left.svg"
          @click="goBack"
          class="w-5 mr-3 cursor-pointer"
          alt="back"
        />
        <div class="font-semibold text-20px mr-4 text-black-lp-200">
          Ubah Konfigurasi Biaya
        </div>
      </div>
      <div class="inline-flex">
        <button-fill
          :disabled="!isFormValid"
          title="Simpan"
          @click="onOpenSave"
          class="px-8 bg-red-lp-300"
        />
      </div>
    </div>
    <div class="flex flex-row h-screen py-6">
      <div class="w-2/3 px-4 text-12px xxl:text-14px">
        <div class="flex flex-row w-3/4">
          <div class="py-3 w-full mr-4">
            <div class="font-semibold text-black-lp-300">
              Nama Konfigurasi Biaya
            </div>
            <input
              type="text"
              :placeholder="dataDetail.name"
              :class="
                `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                  'bg-white'}`
              "
              :disabled="isDisabled"
            />
          </div>
        </div>
        <div class="flex flex-row w-3/4">
          <div class="py-3 w-full mr-4">
            <div class="font-semibold text-black-lp-300">
              Deskripsi
              <span class="font-normal text-gray-lp-500">(optional)</span>
            </div>
            <div class="inline-block relative w-full">
              <textarea
                v-model="dataDetail.description"
                @input="e => inputDescription(e.target.value)"
                cols="70"
                rows="7"
                maxlength="1000"
                placeholder="Tulis deskripsi produk disini"
                :class="
                  `focus:border-red-lp-100
            py-1.5 xxl:py-3 px-4 rounded border focus:outline-none focus:shadow my-1
            text-black-lp-300 w-full ${isDisabled && 'bg-white'}`
                "
              />
              <div
                class="pointer-events-none absolute inset-y-0 right-0 flex items-end px-2 py-4 text-gray-700"
              >
                <p class="text-12px text-gray-lp-500">
                  {{ dataDetail.description.length }}/1000
                </p>
              </div>
            </div>
          </div>
        </div>
        <div class="flex flex-row w-3/4">
          <div class="py-3 w-2/3 mr-4">
            <div class="font-semibold text-black-lp-300 pb-2">
              Tipe Tambahan Biaya
            </div>
            <Select
              :dataSelect="
                typeName === 'percentage' ? typeData : typeDataVolume
              "
              :onOpenSelect="onOpenTypeSelect"
              :onCloseSelect="onCloseTypeSelect"
              :onChooseSelect="onSelectType"
              :value="typeName"
              :isOpenMenu="typeSelect"
              class="w-full z-10"
            />
          </div>
        </div>
        <div class="flex flex-row w-3/4">
          <div class="py-3 w-1/2 mr-4">
            <div
              class="font-semibold text-black-lp-300 pb-2 flex flex-row space-x-2"
            >
              <p class="whitespace-no-wrap">Nilai Tambah Biaya</p>
              <span
                v-show="typeName === 'Per Berat Volume'"
                class="font-normal text-gray-lp-500 whitespace-no-wrap"
                >(Per Berat Volume)</span
              >
            </div>
            <div v-show="typeValue.toLowerCase() === 'percentage'">
              <div class="flex flex-row items-center relative w-1/2">
                <input
                  type="text"
                  class="py-1.5 xxl:py-3 px-3 rounded-r-none rounded-l-md border border-gray-lp-400 focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-full"
                  v-model="dataDetail.additionalCost"
                  @input="onInputFormatRupiah(minPrice)"
                  @keydown.space.prevent
                />
                <div
                  class="bg-gray-lp-700 rounded-r-md text-black-lp-300 text-center my-1.5 border-gray-lp-400 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2"
                >
                  %
                </div>
              </div>
              <div class="text-gray-lp-500 text-12px whitespace-no-wrap">
                Woodpacking = Base Rate x Tambahan Biaya
              </div>
            </div>
            <div v-show="typeValue.toLowerCase() === 'volume-weight' || typeValue.toLowerCase() === 'dimension'">
              <div class="flex flex-row items-center relative w-1/2">
                <div
                  class="bg-gray-lp-700 rounded-l-md text-black-lp-300 text-center my-1.5 border-gray-lp-400 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2"
                >
                  IDR
                </div>
                <input
                  type="text"
                  class="py-1.5 xxl:py-3 px-3 rounded-l-none rounded-r-md border border-gray-lp-400 focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-full"
                  v-model="dataDetail.additionalCost"
                  @input="onInputFormatRupiah(minPrice)"
                  @keydown.space.prevent
                />
              </div>
            </div>
          </div>
        </div>
        <div class="w-3/4">
          <DataWrapper class="col-span-2" label="Kota Penyedia Woodpacking">
          <div class="mt-1.5">
            <MultipleSelectSearch
              option-name="name"
              @focus="filterCity"
              @filter="filterCity"
              :options="listCity"
              v-model="searchCity"
              keyName="city_name"
              keyValue="city_code"
              placeholder="Ketik atau pilih kota"
              :isLoading="isLoadingCity"
              showReset
              able-to-delete-in-modal
              customDisplayAll="Semua"
            />
          </div>
        </DataWrapper>
        </div>
        <div
          class="flex flex-col h-full text-12px border-t border-gray-lp-400 my-6 py-6"
        >
          <div class="py-3">
            <div class="font-semibold text-black-lp-300">
              Status Konfigurasi Biaya
            </div>
            <div class="my-1 text-gray-lp-500 max-w-md">
              Anda bisa mengaktifkan status ini kapan saja
            </div>
          </div>
          <div
            class="flex flex-row text-12px xxl:text-14px items-center text-black-lp-300"
          >
            <div
              @click="onOpenRoute"
              :class="
                `toggle-switch inline-block cursor-pointer ${
                  isRoute ? 'toggle-active bg-red-lp-100' : 'bg-gray-lp-200'
                }`
              "
            >
              <div class="toggle-knob bg-white inline-block"></div>
            </div>
            <div class="ml-4">
              {{ isRoute ? "Aktif" : "Tidak Aktif" }}
            </div>
          </div>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">
            Status Konfigurasi Biaya
          </div>
          <div class="my-1 text-black-lp-300">
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    isRoute ? 'bg-green-lp-300' : 'bg-red-lp-600'
                  } ${isRoute ? 'text-green-lp-200' : 'text-red-lp-500'}`
                "
              >
                {{ isRoute ? "Aktif" : "Tidak Aktif" }}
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
      </div>
    </div>
  </div>

  <!-- Modal Route -->
  <Modal
    v-show="openRoute"
    :onClose="onCloseRoute"
    :onSubmit="changeRoute"
    :title="
      isRoute
        ? 'Non-aktifkan Configurable Price'
        : 'Aktifkan Configurable Price'
    "
    message="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod"
    image="warning"
    :textSuccess="isRoute ? 'Non-aktifkan' : 'Aktifkan'"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Modal Success -->
  <Modal
    v-show="openSuccess"
    :onSubmit="onCloseSuccess"
    title="Perubahan Disimpan"
    :message='`Detail Configurable Price "${dataDetail.name}" berhasil diubah`'
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />

  <!-- Close when changed -->
  <Modal
    v-show="isEditTerminated"
    :onSubmit="handlerClose"
    :onClose="handlerCancelClose"
    title="Yakin ingin keluar?"
    message="Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar halaman ini."
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Save data -->
  <Modal
    v-show="openSave()"
    :onSubmit="_onEdit"
    :onClose="onCloseSave"
    title="Konfirmasi Perubahan Configurable Price"
    :message="
      `Anda yakin akan menyimpan perubahan untuk Configurable Price “${dataDetail.name}”`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Options, Vue } from "vue-class-component";
import Input from "@/app/ui/components/input/index.vue";
import { ConfigPriceWoodpackingController } from "@/app/ui/controllers/ConfigPriceWoodpackingController";
import { formatDate, formatPriceIDR, parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import router from "@/app/ui/router";
import debounce from "lodash/debounce";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { CityData } from "@/domain/entities/Location";
import { WoodpackingAvailableCities } from "@/domain/entities/ConfigWoodpacking";

@Options({
  components: {
    Input
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.openSuccess) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      ConfigPriceWoodpackingController.setOpenSuccess(false);
      next();
    }
  }
})
export default class EditWoodpacking extends Vue {
  isDisabled = true;
  disabledButton = true;
  openStatus = false;
  modalSuccess = false;
  messageSuccess = "";
  isEditTerminated = false;
  modalSave = false;
  answer = false;
  newPath = "";
  isLoadingCity = false;
  listCity: any = [];
  searchCity: Array<any> = [];

   created() {
    this.getDataDetail();
  }

  async onGetCityList(search: string) {
    try {
      this.isLoadingCity = true;
      this.listCity = await LocationController.getCityList(
        {
          status: "",
          search,
          page: 1,
          limit: 10,
        }
      );
      this.listCity = [
        {
          city_code: "ALL",
          city_name: "Semua",
        },
        ...this.listCity.cityData.map((key: CityData) => {
          return {
            city_code: key.code,
            city_name: key.name,
          };
        }),
      ];
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(error, "Gagal Mendapatkan List City!", () =>
          this.onGetCityList(search)
        )
      );
    } finally {
      this.isLoadingCity = false;
    }
  }

  filterCity = debounce((search: string) => {
    if (search.length > 2 || !search) this.onGetCityList(search);
  }, 250);

  get isLoading() {
    return ConfigPriceWoodpackingController.isLoading;
  }

  // data detail
  async getDataDetail() {
    const res = await ConfigPriceWoodpackingController.getDetailWoopacking({
      id: Number(this.$route.params.id)
    });
    this.typeValue = res.type;
    this.typeName = this.onMappingType(res.type);
    this.searchCity = res.woodpackingAvailableCities.map((key: WoodpackingAvailableCities)=> {
      return {city_code: key.cityCode, city_name: key.cityName}
    })
  }

  createdAt = "";
  createdBy = "";
  updateAt = "";
  updateBy = "";

  additionalCost = "";
   
  onMappingType(type: string) {
    if (type === "dimension") return "Per Dimensi";
    if (type === "volume-weight") return "Per Berat Volume";
    return type;
  }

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

  goBack() {
    this.$router.back();
  }

  // Tipe Tambahan Biaya
  typeSelect = false;
  onOpenTypeSelect() {
    this.typeSelect = true;
  }
  onCloseTypeSelect() {
    this.typeSelect = false;
  }
  typeName = "";
  typeValue = "";
  onSelectType(name: string, value: string) {
    this.onCloseTypeSelect();
    this.typeName = name;
    this.typeValue = value;
  }

  typeData = [
    { name: "Percentage", value: 'percentage' },
    { name: "Per Berat Volume", value: "volume-weight" },
    { name: "Per Dimensi", value: "dimension" }
  ];

  typeDataVolume = [
    { name: "Per Berat Volume", value: 'volume-weight' },
    { name: "Percentage", value: "percentage" },
    { name: "Per Dimensi", value: "dimension" }
  ];

  // Toggle Route
  openRoute = false;
  onOpenRoute() {
    if (this.isRoute) {
      this.openRoute = true;
    } else {
      ConfigPriceWoodpackingController.setRoute(!this.isRoute);
    }
  }
  onCloseRoute() {
    this.openRoute = false;
  }
  get isRoute() {
    return ConfigPriceWoodpackingController.isRoute;
  }
  changeRoute() {
    ConfigPriceWoodpackingController.setRoute(!this.isRoute);
    this.openRoute = false;
    this.messageSuccess = `Detail Configurable Price "${this.dataDetail.name}" berhasil diubah`;
  }

  replaceComma(str: string) {
    return str.replace(/,/g, "");
  }

  onCloseModalSuccess() {
    this.modalSuccess = false;
  }

  onOpenClosePage(to: any) {
    this.isEditTerminated = true;
    this.newPath = to.path;
  }

  handlerClose() {
    this.isEditTerminated = false;
    this.answer = true;
    this.$router.push(this.newPath);
  }

  handlerCancelClose() {
    this.answer = false;
    this.isEditTerminated = false;
  }

  // Save data
  openSave() {
    return ConfigPriceWoodpackingController.openModal;
  }
  onOpenSave() {
    ConfigPriceWoodpackingController.setOpenModal(true);
  }
  onCloseSave() {
    ConfigPriceWoodpackingController.setOpenModal(false);
  }

  get openSuccess() {
    return ConfigPriceWoodpackingController.openSuccess;
  }

  onCloseSuccess() {
    router.push(
      `/tarif/configurable-price/woodpacking/${this.$route.params.id}`
    );
  }

  _onEdit() {
    ConfigPriceWoodpackingController.editConfig({
      id: Number(this.$route.params.id),
      typeName: this.dataDetail.name.toLowerCase(),
      description: this.dataDetail.description,
      status: this.isRoute ? "active" : "inactive",
      additionalCost: Number(this.dataDetail.additionalCost),
      type: this.typeValue,
      woodpackingAvailableCities: this.searchCity
    });
  }

  get isFormValid() {
    return (this.searchCity.length && this.typeValue.length)
  }
}
</script>

<style scoped>
/* Toggle */
.toggle-switch,
.toggle-switch .toggle-knob {
  -moz-transition: all 0.2s ease-in;
  -webkit-transition: all 0.2s ease-in;
  -o-transition: all 0.2s ease-in;
  transition: all 0.2s ease-in;
}

.toggle-switch {
  height: 30px;
  width: 55px;
  margin: 2px;
  margin-bottom: 5px;
  border-radius: 30px;
  border: solid 1px #d2d6de;
  box-shadow: inset 1px 1px 9px -3px rgba(4, 4, 4, 0.08),
    1px 2px 6px -2px rgba(0, 0, 0, 0.01);
}

.toggle-switch .toggle-knob {
  width: 28px;
  height: 26px;
  border: solid 1px rgba(126, 126, 126, 0.07);
  box-shadow: 0 1px 3px rgba(107, 106, 106, 0.26),
    0 5px 1px rgba(107, 106, 106, 0.13);
  border-radius: 26px;
  margin: 1px 1px;
}

.toggle-switch.toggle-active {
  border: solid 1px transparent;
}

.toggle-switch.toggle-active .toggle-knob {
  margin-left: 24px;
}
</style>
