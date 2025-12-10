<template>
  <DetailLayout
    :onBack="goBack"
    :title="isEditPage ? 'Ubah Hub' : 'Buat Hub'"
    :vertical-separator="isEditPage"
    :fullpage="!isEditPage"
    :loading="isLoading"
    :error="isError"
    :errorType="errCause"
    :onTryAgain="{}"
  >
    <template #top-right>
      <div class="inline-flex">
        <LpButton
          text-color="white"
          customClass="w-full p-4"
          title="Simpan"
          @click="isEditPage ? showModalConfirmation() : onSave()"
          :disabled="isMandatory || errorInput"
        />
      </div>
    </template>
    <template #data>
      <div class="w-full px-4 text-12px xxl:text-14px overflow-y-auto pb-20">
        <Title label="Detail Hub" />
        <div class="grid grid-cols-2 mt-4 gap-6">
          <DataWrapper label="Nama Hub" asterisk>
            <lp-input
              v-model="form.hubName"
              :error="error.hubName"
              :isErrorIconInput="false"
              errorCaption="Nama Hub telah digunakan. Cek & coba lagi"
              @change="error.hubName = false"
              placeholder="Masukkan nama Hub"
            />
          </DataWrapper>
          <DataWrapper label="Kota Hub" asterisk>
            <SelectSearch
              :options="cityListData"
              @filter="fetchCityList"
              keyName="name"
              keyValue="code"
              placeholder="Ketik atau pilih kota Hub"
              v-model="form.originCity"
              :isLoading="isLoadingCity"
              class="my-2"
            />
          </DataWrapper>
          <DataWrapper label="Alamat" asterisk>
            <lp-input
              v-model="form.hubAddress"
              type="textarea"
              placeholder="Masukan alamat Hub"
            />
          </DataWrapper>
          <DataWrapper label="Kecamatan, Kota" asterisk>
            <SelectSearch
              :is-show-error-indicator="false"
              :error-caption="''"
              :options="districts"
              @filter="fetchDistricts"
              :isLoading="isLoadingDistricts"
              keyName="name"
              keyValue="id"
              placeholder="Ketik atau pilih kecamatan, kota"
              v-model="form.hubDistrict"
              class="my-2"
            />
          </DataWrapper>
          <DataWrapper label="No. Handphone" asterisk>
            <lp-input
              :isErrorIconInput="false"
              flag="indonesia"
              prefix="+62"
              :debounce="500"
              :format="formatNumber"
              v-model="form.hubPhoneNumber"
              :error="error.phone"
              @change="validatePhone"
              :errorCaption="
                form.hubPhoneNumber.length > 1
                  ? 'Panjang karakter antara 10-15 angka'
                  : 'Masukan No. Handphone dengan benar'
              "
              maxLength="15"
              placeholder="eg. 08123467890"
            />
          </DataWrapper>
        </div>
        <div class="border-t my-6 border-gray-lp-400" />
        <Title label="Informasi Kontak" />
        <div class="grid grid-cols-2 mt-4 gap-6">
          <DataWrapper label="Nama" asterisk>
            <lp-input
              v-model="form.hubContactPersonName"
              placeholder="Masukkan nama kontak"
            />
          </DataWrapper>
          <DataWrapper label="No. Handphone" asterisk>
            <lp-input
              :isErrorIconInput="false"
              flag="indonesia"
              prefix="+62"
              :debounce="500"
              :format="formatNumber"
              v-model="form.hubContactPersonPhoneNumber"
              :error="error.contactPhone"
              @change="validateContactPhone"
              :errorCaption="
                form.hubContactPersonPhoneNumber.length > 1
                  ? 'Panjang karakter antara 10-15 angka'
                  : 'Masukan No. Handphone dengan benar'
              "
              maxLength="15"
              placeholder="eg. 08123467890"
            />
          </DataWrapper>
          <DataWrapper label="Email" asterisk>
            <lp-input
              v-model="form.hubContactPersonEmail"
              @change="validateEmail"
              errorCaption="Format email email salah. Cek & coba lagi"
              :error="error.contactEmail"
              placeholder="Masukkan email "
            />
          </DataWrapper>
        </div>
        <div class="border-t my-6 border-gray-lp-400" />
        <DataWrapper label="Status Hub" class="my-6">
          <div class="space-y-2 pt-2">
            <div class="text-12px font-normal text-gray-lp-500 max-w-md">
              Anda bisa mengaktifkan status Hub kapan saja
            </div>
            <Toggle
              :onChange="onUpdateStatus"
              v-model="form.isActive"
              textActive="Aktif"
              textInactive="Tidak Aktif"
              :customLabel="true"
            >
              <template #custom-label>
                <div
                  class="ml-2 rounded-full px-2 py-0 text-14px font-normal text-black"
                >
                  {{ labelToggle }}
                </div>
              </template>
            </Toggle>
          </div>
        </DataWrapper>
      </div>
    </template>
    <template v-if="isEditPage" #sub-data>
      <DataWrapper
        label="Status Hub"
        :value="form.status ? 'Aktif' : 'Tidak Aktif'"
        :customStyleValue="`max-w-max font-medium rounded-full px-2 py-0 ${
          form.status ? 'bg-green-lp-300' : 'bg-red-300'
        } ${form.status ? 'text-green-lp-200' : 'text-red-lp-200'} capitalize`"
      />
      <DataWrapper
        label="Tanggal Dibuat"
        :value="formatDate(form.hubCreatedAt)"
        :caption="form.hubCreatedBy"
      />
      <DataWrapper
        label="Terakhir Diperbarui"
        :value="formatDate(form.hubUpdatedAt)"
        :caption="form.hubUpdatedBy"
      />
    </template>
  </DetailLayout>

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
</template>
<script lang="ts">
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import router from "@/app/ui/router";
import { Hub } from "@/domain/entities/Hub";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import debounce from "lodash/debounce";
import { Options, Vue } from "vue-class-component";

@Options({
  components: {},
  computed: {
    getTitle() {
      return this.$route.meta.name;
    },
  },
  beforeRouteLeave(to: any, _: any, next: any) {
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
      this.openSuccess = false;
      next();
    }
  },
})
export default class FormHub extends Vue {
  form = new Hub();

  // error
  error = {
    phone: false,
    contactPhone: false,
    contactEmail: false,
    hubName: false,
  };
  newPath = "";
  answer = false;
  openSuccess = false;
  isEditTerminated = false;
  pageType = "create";
  isLoading = false;
  errCause = "";
  isError = false;

  onOpenClosePage(to: any) {
    this.isEditTerminated = true;
    this.newPath = to.path;
  }

  handlerClose() {
    this.isEditTerminated = false;
    this.answer = true;
    router.push(this.newPath);
  }

  handlerCancelClose() {
    this.answer = false;
    this.isEditTerminated = false;
  }

  get errorInput() {
    let result = false;
    Object.entries(this.error).forEach(([, value]) => {
      if (value) {
        result = value;
      }
    });
    return result;
  }

  get isMandatory() {
    return !(
      this.form.hubName &&
      this.form.hubDistrict &&
      this.form.originCity &&
      this.form.hubAddress &&
      this.form.hubPhoneNumber &&
      this.form.hubContactPersonName &&
      this.form.hubContactPersonPhoneNumber &&
      this.form.hubContactPersonEmail
    );
  }

  get isEditPage() {
    return this.pageType === "update";
  }

  mounted() {
    this.fetchCityList("");
    this.fetchDistricts("");
    this.validatePage(this.$route);
  }

  mappingDetailHub(id: number) {
    this.form = new Hub({
      hubId: +id,
      hubName: "Hub 1",
      hubCode: "HP1",
      originCity: "Jakarta",
      consolidator: "PT Lion Express",
      hubAddress:
        "Jl. Kedoya Agave Raya No.55, Kedoya Sel., Kec. Kb. Jeruk, Kota Jakarta Barat",
      hubDistrict: "Kebon Jeruk, Jakarta Barat",
      hubPhoneNumber: "81234567890",
      hubContactPersonName: "John Dhoe",
      hubContactPersonPhoneNumber: "81234567890",
      hubContactPersonEmail: "johndhoe@mail.com",
      status: "Aktif",
      isActive: true,
      hubCreatedAt: "2021-08-14T05:08:18+07:00",
      hubCreatedBy: "Console CGK",
      hubUpdatedAt: "2021-08-14T05:08:18+07:00",
      hubUpdatedBy: "Console CGK",
    });
  }

  validatePage(route: any) {
    if (route.params.id) {
      this.pageType = "update";
      this.mappingDetailHub(route.params.id);
    }
  }

  formatDate(date: string) {
    return formatDate(date);
  }

  //city
  get cityListData() {
    return LocationController.cityData.cityData.map((e) => ({
      code: e.code,
      name: `${e.name}`,
    }));
  }

  fetchCityList = debounce((search: string) => {
    if (search.length > 2 || !search) {
      LocationController.getCityList({
        search: search,
        status: "",
        page: 1,
        limit: 10,
      });
    }
  }, 500);

  get isLoadingCity() {
    return LocationController.isLoading;
  }

  // districts
  fetchDistricts = debounce((search: string) => {
    LocationController.getDistrictList({
      search: search,
      status: "",
      page: 1,
      limit: 10,
      cache: true
    });
  }, 250);

  get districts() {
    return LocationController.districtData.districtData.map((e) => ({
      id: e.id,
      name: `${e.name}, ${e.cityName}`,
      code: `${e.code}`,
      cityCode: `${e.cityCode}`,
    }));
  }

  get isLoadingDistricts() {
    return LocationController.isLoadingDistrict;
  }

  //phone
  formatNumber(value: string) {
    return value.replace(/^62|^0|[\D]+/g, "");
  }

  validatePhone(value: string) {
    this.error.phone = !/^\d+$/.test(value) || value.length < 10;
  }

  validateContactPhone(value: string) {
    this.error.contactPhone = !/^\d+$/.test(value) || value.length < 10;
  }

  // email
  validateEmail(value: string) {
    this.error.contactEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  // back
  goBack() {
    router.go(-1);
  }

  //status
  onUpdateStatus() {
    this.form.isActive = !this.form.isActive;
  }

  get labelToggle() {
    return this.form.isActive ? "Aktif" : "Tidak Aktif"
  }

  showModalConfirmation() {
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        image: "are-you-sure",
        title: "Ubah Hub?",
        message: "Pastikan data yang diperbarui telah sesuai",
        textSuccess: "Simpan",
        textCancel: "Kembali",
        onClose: () => {
          MainAppController.closeMessageModal();
        },
        onSubmit: () => {
          MainAppController.closeMessageModal();
          this.onSave();
        },
      })
    );
  }

  onSave() {
    MainAppController.showLoading();
    //only testing for UI error

    setTimeout(() => {
      if (this.form.hubName === "HUB Selatan") {
        this.error.hubName = true;
        MainAppController.closeLoading();
        return;
      }
      MainAppController.closeLoading();
      MainAppController.showMessageModal(
      new ModalMessageEntities({
        image: "image-modal-success",
        title: `Hub Berhasil ${this.isEditPage ? "Disimpan" : "Dibuat"}`,
        message: this.isEditPage
          ? "Perubahan Hub telah tersimpan"
          : "Hub akan terhubung dengan consolidator yang sudah Anda pilih.",
        textSuccess: "OK",
        onSubmit: () => {
          MainAppController.closeMessageModal();
          this.$router.push(`/partner/${this.$route.meta.form}`);
        },
      })
    );
    }, 1000);
    this.openSuccess = true;
  }
}
</script>
