<template>
  <PageDetailLazyLoad v-if="isLoading" :onBack="goBack" />
  <div v-else class="overflow-y-auto h-screen">
    <div
      class="
        flex flex-row
        justify-between
        items-center
        border-b border-gray-lp-400
      "
    >
      <div class="flex flex-row my-4">
        <img
          src="@/app/ui/assets/svg/arrow-left.svg"
          @click="goBack"
          class="w-5 mr-3 cursor-pointer"
        />
        <div class="font-semibold text-20px mr-4 text-black-lp-200">
          Ubah Vendor
        </div>
      </div>
      <div>
        <div class="inline-flex" v-if="!isDisabledButton()">
          <button-fill
            title="Simpan"
            @click="openModalSave"
            class="px-8 bg-red-lp-300"
          />
        </div>
        <div class="inline-flex" v-else>
          <button
            class="
              text-white
              bg-gray-lp-600
              px-8
              text-12px xxl:text-14px
              py-2
              xxl:py-3
              font-bold
              rounded-md
              focus:outline-none
            "
          >
            Simpan
          </button>
        </div>
      </div>
    </div>
    <div class="flex flex-row py-6">
      <div class="w-2/3 px-4 text-12px xxl:text-14px">
        <div class="w-3/4">
          <div class="flex flex-row py-3">
            <div class="w-1/2 mr-4">
              <div class="font-semibold text-black-lp-300">Nama Vendor</div>
              <input
                type="text"
                v-model="detailVendor.name"
                :class="
                  `py-1.5 xxl:py-3 px-3 rounded border opacity-50 border-gray-lp-400 focus:outline-none text-black-lp-200 my-2 w-full ${isDisabled &&
                    'bg-white'}`
                "
                :disabled="isDisabled"
              />
            </div>
            <div class="w-1/2 mr-4">
              <div class="font-semibold text-black-lp-300">Kode Vendor</div>
              <input
                type="text"
                v-model="detailVendor.code"
                :class="
                  `py-1.5 xxl:py-3 px-3 rounded border opacity-50 border-gray-lp-400 focus:outline-none text-black-lp-200 my-2 w-full ${isDisabled &&
                    'bg-white'}`
                "
                :disabled="isDisabled"
              />
            </div>
          </div>
          <div class="py-3">
            <div class="font-semibold text-black-lp-300">Alamat</div>
            <textarea
              v-model="detailVendor.address"
              class="
                pt-4
                pb-8
                xxl:pt-4
                xxl:pb-10
                px-3
                rounded
                border border-gray-lp-400
                focus:outline-none
                focus:shadow
                my-1.5
                text-black-lp-300
                w-full
                resize-none
              "
            />
          </div>
          <div class="flex flex-row py-3">
            <div class="w-1/2 mr-4">
              <div class="font-semibold text-black-lp-300">Email</div>
              <div class="inline-block relative w-full">
                <input
                  type="text"
                  @input="validateEmail"
                  v-model="detailVendor.email"
                  placeholder="e.g email@gmail.com"
                  @keydown.space.prevent
                  :class="
                    validEmail
                      ? 'py-1.5 xxl:py-3 px-3 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-full'
                      : 'focus:border-red-lp-100 focus:outline-none py-1.5 xxl:py-3 px-3 rounded border my-1.5 border-red-lp-100 w-full'
                  "
                />
                <div
                  v-show="!validEmail"
                  class="
                    pointer-events-none
                    absolute
                    inset-y-0
                    right-0
                    flex
                    items-center
                    px-2
                    text-gray-700
                  "
                >
                  <img
                    src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
                    class="w-5 mr-3"
                  />
                </div>
              </div>
              <span
                v-show="!validEmail"
                class="text-red-lp-100 text-12px xxl:text-14px whitespace-no-wrap"
                >Masukan Email dengan benar</span
              >
            </div>
            <div class="w-1/2">
              <div class="font-semibold text-black-lp-300">No. Telepon</div>
              <div class="flex flex-row items-center relative w-full">
                <div
                  :class="
                    detailVendor.phone_number.length < 5
                      ? 'border-red-lp-100 bg-gray-lp-700 rounded-l-md border-r-0 text-black-lp-300 text-center my-1.5 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2'
                      : 'bg-gray-lp-700 rounded-l-md text-black-lp-300 text-center my-1.5 border-gray-lp-400 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2'
                  "
                >
                  +62
                </div>
                <input
                  type="text"
                  @keydown.space.prevent
                  maxlength="13"
                  @input="validatePhoneNumber()"
                  v-model="detailVendor.phone_number"
                  :class="
                    detailVendor.phone_number.length < 5
                      ? 'focus:border-red-lp-100 focus:outline-none py-1.5 xxl:py-3 px-3 rounded border my-1.5 border-red-lp-100 w-full'
                      : 'py-1.5 xxl:py-3 px-3 rounded-l-none rounded-r-md border border-gray-lp-400 focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-full'
                  "
                />
                <div
                  v-show="detailVendor.phone_number.length < 5"
                  class="
                    pointer-events-none
                    absolute
                    inset-y-0
                    right-0
                    flex
                    items-center
                    px-2
                    text-gray-700
                  "
                >
                  <img
                    src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
                    class="w-5 mr-3"
                  />
                </div>
              </div>
              <span
                v-show="detailVendor.phone_number.length < 5"
                class="text-red-lp-100 text-12px xxl:text-14px whitespace-no-wrap"
                >Masukkan No. Telepon dengan benar</span
              >
            </div>
          </div>
          <div class="flex flex-row py-3">
            <div class="w-1/2 mr-4">
              <div class="font-semibold text-black-lp-300">
                No. Registrasi Pajak (NPWP)
              </div>
              <div class="inline-block relative w-full">
                <div
                  :class="
                    detailVendor.tax_number.length < 20
                      ? 'flex flex-row items-center focus:border-red-lp-100 focus:outline-none py-1.5 xxl:py-3 px-3 rounded border my-1.5 border-red-lp-100 w-full'
                      : 'custom-input-regtax xxl:py-3'
                  "
                >
                  <input
                    type="text"
                    maxlength="20"
                    placeholder="e.g 999999999999999"
                    class="focus:outline-none w-full"
                    v-model="detailVendor.tax_number"
                    @input="formatted"
                  />
                  <p
                    class="font-normal text-length-tax"
                    v-show="detailVendor.tax_number.length === 20"
                  >
                    {{ detailVendor.tax_number.length }}/20
                  </p>
                </div>
                <div
                  v-show="detailVendor.tax_number.length < 20"
                  class="
                    pointer-events-none
                    absolute
                    inset-y-0
                    right-0
                    flex
                    items-center
                    px-2
                    text-gray-700
                  "
                >
                  <img
                    src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
                    class="w-5 mr-3"
                  />
                </div>
              </div>
              <span
                v-show="detailVendor.tax_number.length < 20"
                class="text-red-lp-100 text-12px xxl:text-14px whitespace-no-wrap"
                >Masukkan No. Registrasi Pajak (NPWP) <br />
                dengan benar</span
              >
            </div>
            <div class="w-1/2" />
          </div>
        </div>
        <div
          class="flex flex-col text-12px border-t border-gray-lp-400 my-3 py-3"
        >
          <div class="py-3">
            <div
              class="font-semibold text-12px xxl:text-14px text-black-lp-300"
            >
              Periode Kontrak
            </div>
            <div class="my-1 text-gray-lp-500 max-w-md">
              Kontrak akan berlaku sesuai dengan tanggal periode yang dipilih.
            </div>
          </div>
          <div class="w-2/3 flex flex-row py-3">
            <div class="w-1/2 mr-4">
              <div class="font-semibold text-black-lp-300 mb-2">
                Dimulai Dari
              </div>
              <DatePickerV2
                :disabled="invalidEndDate"
                :modelValue="contractStart"
                @selected="inputDateStart"
              />
              <span
                class="text-red-lp-100 text-12px xxl:text-14px whitespace-no-wrap"
                v-show="invalidStartDate"
                >Tanggal mulai tidak boleh lebih atau sama dengan tanggal
                akhir</span
              >
              <span
                class="text-red-lp-100 text-12px xxl:text-14px whitespace-no-wrap"
                v-show="invalidEndDate"
                >Tanggal akhir tidak boleh kurang atau sama dengan tanggal
                mulai</span
              >
            </div>
            <div class="w-1/2">
              <div class="font-semibold text-black-lp-300 mb-2">Sampai</div>
              <DatePickerV2
                :disabled="invalidStartDate"
                :modelValue="contractEnd"
                @selected="inputDateEnd"
              />
            </div>
          </div>
        </div>
        <div
          class="flex flex-col text-12px border-t border-gray-lp-400 mb-3 py-6"
        >
          <div class="py-3">
            <div
              class="font-semibold text-12px xxl:text-14px text-black-lp-300"
            >
              Status Vendor
            </div>
            <div class="my-1 text-gray-lp-500 max-w-md">
              Klik tombol dibawah untuk
              {{ !isRoute() ? "mengaktifkan" : "menonaktifkan" }} vendor. Anda
              dapat mengubah status kapan saja.
            </div>
          </div>
          <div
            class="flex flex-row text-12px xxl:text-14px items-center text-black-lp-300"
          >
            <div
              @click="() => onOpenRoute()"
              :class="
                `toggle-switch inline-block cursor-pointer ${
                  isRoute() ? 'toggle-active bg-red-lp-100' : 'bg-gray-lp-200'
                }`
              "
            >
              <div class="toggle-knob bg-white inline-block"></div>
            </div>
            <div class="ml-4">
              {{ isRoute() ? "Aktif" : "Tidak Aktif" }}
            </div>
          </div>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Status Vendor</div>
          <div class="my-1 text-black-lp-300">
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    isRoute() ? 'bg-green-lp-300' : 'bg-red-lp-600'
                  } ${isRoute() ? 'text-green-lp-200' : 'text-red-lp-500'}`
                "
              >
                <span class="capitalize">
                  {{ isRoute() ? "Active" : "Inactive" }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Tanggal Dibuat</div>
          <div class="text-gray-lp-300 my-1">
            {{ formatDate(detailVendor.created_at) }}
          </div>
          <div class="text-gray-lp-500">{{ detailVendor.created_by }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Tanggal Diubah</div>
          <div class="text-gray-lp-300 my-1">
            {{ formatDate(detailVendor.updated_at) }}
          </div>
          <div class="text-gray-lp-500">{{ detailVendor.updated_by }}</div>
        </div>
      </div>
    </div>
  </div>
  <Modal
    v-show="openRoute"
    :onClose="onCloseRoute"
    :onSubmit="changeRoute"
    title="Konfirmasi Penonaktifan"
    message="Penonaktifan status akan membuat vendor tidak dapat digunakan dalam Rute Mapping."
    image="warning"
    textSuccess="Nonaktifkan"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Modal Success -->
  <Modal
    v-show="openSuccess"
    :onSubmit="onCloseSuccess"
    title="Perubahan Berhasil !"
    :message="`${messageSuccess}`"
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />

  <!-- Close when changed -->
  <Modal
    v-show="isEditTerminated"
    :onSubmit="handlerClose"
    :onClose="handlerCancelClose"
    title="Yakin Keluar Halaman ?"
    message="Anda belum selesai mengisi form. Permintaan tidak akan diproses jika Anda keluar dari halaman ini."
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Save data -->
  <Modal
    v-show="openSave()"
    :onSubmit="_onEdit"
    :onClose="closeModalSave"
    title="Konfirmasi Perubahan Detail Vendor"
    :message="
      `Anda yakin ingin menyimpan perubahan detail Vendor “${detailVendor.name}” ?`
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

import {
  convertPhoneNumber,
  dateToDateString,
  dateToTime,
  formattedNPWP
} from "@/app/infrastructures/misc/Utils";
import { VendorController } from "@/app/ui/controllers/VendorController";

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
      VendorController.setOpenModalSuccess(false);
      next();
    }
  }
})
export default class Edit extends Vue {
  async created() {
    this.fetchVendor();
  }

  updated() {
    this.removePrefix();
  }

  isDisabled = true;
  openRoute = false;
  phoneValue = 0;
  route = true;
  isEditTerminated = false;
  newPath = "";
  answer = false;
  validEmail = true;
  disabledButton = true;
  arrowDown = true;
  invalidStartDate = false;
  invalidEndDate = false;

  get isLoading() {
    return VendorController.isLoadingDetail;
  }

  getDetailVendorData(id: any) {
    return VendorController.getVendorDetail({ id });
  }

  fetchVendor() {
    this.getDetailVendorData(this.$route.params.id);
  }

  get detailVendor(): any {
    return VendorController.vendorDetail;
  }

  get contractStart(): any {
    return VendorController.convertContractStart;
  }

  get contractEnd(): any {
    return VendorController.convertContractEnd;
  }

  get messageSuccess() {
    return VendorController.messageSuccess;
  }

  validateEmail() {
    this.validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      this.detailVendor.email
    );
  }

  removePrefix() {
    if (this.detailVendor.phone_number.startsWith("+62")) {
      this.detailVendor.phone_number = this.detailVendor.phone_number.replace(
        "+62",
        ""
      );
    }
  }

  validatePhoneNumber() {
    const regex = /[^0-9]+/g;
    this.detailVendor.phone_number = this.detailVendor.phone_number.replace(
      regex,
      ""
    );
  }

  inputDateStart(param: Date) {
    VendorController.setContractStart(param);
    const secondDate = new Date(this.contractEnd);
    this.invalidStartDate =
      param.getTime() > secondDate.getTime() ||
      param.getTime() === secondDate.getTime();
  }

  inputDateEnd(param: Date) {
    VendorController.setContractEnd(param);
    const secondDate = new Date(this.contractStart);
    this.invalidEndDate =
      param.getTime() < secondDate.getTime() ||
      param.getTime() === secondDate.getTime();
  }

  formatted() {
    this.detailVendor.tax_number = this.detailVendor.tax_number.replace(
      /[^0-9]+/g,
      ""
    );
    this.detailVendor.tax_number = formattedNPWP(this.detailVendor.tax_number);
  }

  isDisabledButton() {
    if (
      this.detailVendor.email !== "" &&
      this.detailVendor.address !== "" &&
      this.detailVendor.phone_number !== "" &&
      this.detailVendor.tax_number !== "" &&
      this.detailVendor.tax_number.length === 20 &&
      this.contractStart.toString() !== "" &&
      this.contractEnd.toString() !== "" &&
      this.validEmail &&
      !this.invalidStartDate &&
      !this.invalidEndDate
    ) {
      this.disabledButton = false;
    } else {
      return (this.disabledButton = true);
    }
  }

  onOpenRoute() {
    if (this.isRoute()) {
      this.openRoute = !this.openRoute;
    } else {
      this.openRoute = false;
      VendorController.setRoute(true);
    }
  }

  onCloseRoute() {
    this.openRoute = false;
  }

  changeRoute() {
    VendorController.setRoute(!this.isRoute());
    this.openRoute = false;
  }

  // Modal Success
  get openSuccess() {
    return VendorController.openModalSuccess;
  }
  onCloseSuccess() {
    this.goBack();
  }

  formatDate(date: string) {
    return `${dateToDateString(new Date(date))}, ${dateToTime(
      new Date(date)
    )} WIB`;
  }

  goBack() {
    this.$router.push(`/network/vendor/${this.$route.params.id}`);
  }

  isRoute() {
    return VendorController.isRoute;
  }

  openSave() {
    return VendorController.openModal;
  }

  openModalSave() {
    VendorController.setModalOpenSave(true);
  }

  closeModalSave() {
    VendorController.setModalOpenSave(false);
  }

  _onEdit() {
    VendorController.editVendor({
      vendor_id: Number(this.$route.params.id),
      address: this.detailVendor.address,
      email: this.detailVendor.email,
      status: this.isRoute() ? "active" : "inactive",
      phone_number: convertPhoneNumber(this.detailVendor.phone_number),
      tax_number: this.detailVendor.tax_number,
      contract_start: new Date(this.contractStart).toISOString(),
      contract_end: new Date(this.contractEnd).toISOString()
    });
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
}
</script>

<style scoped>
.custom-input-regtax {
  @apply flex flex-row items-center py-1.5  px-3 rounded border border-gray-lp-400 my-1.5 text-black-lp-300 w-full justify-between;
}

.custom-input-regtax:focus-within {
  @apply outline-none shadow;
}

.text-length-tax {
  color: #aaaaaa;
}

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
