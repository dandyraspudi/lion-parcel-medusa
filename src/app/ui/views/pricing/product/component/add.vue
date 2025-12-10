<template>
  <div class="overflow-y-auto h-screen">
    <div
      class="flex flex-row justify-between items-center border-b border-gray-lp-400 font-montserrat"
    >
      <div class="flex flex-row my-4">
        <img
          src="@/app/ui/assets/svg/arrow-left.svg"
          @click="goBack"
          class="w-5 mr-3 cursor-pointer"
          alt="back"
        />
        <div class="font-semibold text-20px mr-4 text-black-lp-200">
          Buat Produk Baru
        </div>
      </div>
      <div class="inline-flex" v-if="disableButton">
        <button
          class="text-white bg-gray-lp-600 px-8 text-12px xxl:text-14px py-2 xxl:py-3 font-bold rounded-md focus:outline-none"
        >
          Simpan
        </button>
      </div>
      <div class="inline-flex" v-if="!disableButton">
        <button-fill
          title="Simpan"
          @click="onOpenSave()"
          class="px-8 bg-red-lp-300"
        />
      </div>
    </div>
    <div class="flex flex-row h-screen py-6">
      <div class="w-2/3 px-4 text-12px xxl:text-14px">
        <div class="py-3 w-3/4">
          <div class="font-semibold text-black-lp-300">Nama Tipe Produk</div>
          <div class="inline-block relative w-full">
            <input
              v-model="name"
              type="text"
              @input="validateName"
              @keydown.space.prevent
              placeholder="Masukkan nama tipe produk"
              :class="
                `focus:border-red-lp-100 py-1.5 xxl:py-3 px-4 rounded border ${name !==
                  '' && 'uppercase'} focus:outline-none ${dataUser.length !==
                  0 &&
                  name !== '' &&
                  'border-red-lp-700'} focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                  'bg-white'}`
              "
            />
            <div
              v-show="dataUser.length !== 0 && name !== ''"
              class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700"
            >
              <img
                src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
                class="w-5 mr-3"
                alt="warning"
              />
            </div>
          </div>
          <span v-if="dataUser.length !== 0 && name !== ''" class="text-red-700"
            >Nama Tipe Produk sudah digunakan</span
          >
        </div>
        <div class="py-3 w-3/4">
          <div class="font-semibold text-black-lp-300 pb-2">
            eCargo Product
          </div>
          <MultipleSelectSearch
            :options="eCargoProductListData"
            v-model="eCargoProduct"
            modalTitle="eCargo Product"
            keyName="name"
            keyValue="value"
            placeholder="Pilih eCargo product"
          />
        </div>
        <div class="flex flex-row w-3/4">
          <div class="py-3 w-full">
            <div class="font-semibold text-black-lp-300">Deskripsi</div>
            <div class="inline-block relative w-full">
              <textarea
                v-model="description"
                @input="validateDescription"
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
                  {{ description.length }}/1000
                </p>
              </div>
            </div>
          </div>
        </div>
        <div
          class="flex flex-col h-full text-12px border-t border-gray-lp-400 my-6 py-6"
        >
          <div class="py-3 w-full text-12px xxl:text-14px">
            <div class="font-semibold text-black-lp-300">Status Produk</div>
            <div class="my-1 text-gray-lp-500 max-w-md">
              Produk aktif akan masuk dalam daftar jenis pengiriman. Jangan
              khawatir status dapat di aktifkan atau di non-aktifkan kembali
              kapan saja
            </div>
          </div>
          <div
            class="flex flex-row text-12px xxl:text-14px items-center text-black-lp-300"
          >
            <div
              @click="() => changeRoute()"
              :class="
                `toggle-switch inline-block cursor-pointer ${
                  isRoute ? 'toggle-active bg-red-lp-100' : 'bg-gray-lp-200'
                }`
              "
            >
              <div class="toggle-knob bg-white inline-block"></div>
            </div>
            <div class="ml-4">
              Produk {{ isRoute ? "Aktif" : "Tidak Aktif" }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal Success -->
  <Modal
    v-show="openSuccess"
    :onSubmit="onCloseSuccess"
    title="Buat Produk Baru Selesai"
    :message="`Produk ${name.toUpperCase()} berhasil dibuat`"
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
    v-show="openSave"
    :onSubmit="_onCreate"
    :onClose="onCloseSave"
    title="Konfirmasi Pembuatan"
    :message="
      `Anda yakin akan menyimpan produk baru dengan nama ${name.toUpperCase()}`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { toRaw } from "vue";
import Input from "@/app/ui/components/input/index.vue";
import { ProductController } from "@/app/ui/controllers/ProductController";
import router from "@/app/ui/router";
import { convertArrayToString } from "@/app/infrastructures/misc/Utils";
import { CargoController } from "@/app/ui/controllers/CargoController";

@Options({
  components: {
    Input
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (this.hasChanged && !this.openSuccess) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      ProductController.setOpenModalSuccess(false);
      this.name = "";
      next();
    }
  }
})
export default class Add extends Vue {
  goBack() {
    this.$router.back();
  }
  async mounted() {
    await CargoController.getCargoProductList({ status: "active" });
  }


  get eCargoProductListData() {
    const rawData = toRaw(CargoController.cargoProductList.data || []);
    const cargos = rawData.map((item: any) => ({
      name: item.cargoProductTypeCode,
      value: item.cargoProductTypeCode,
      status: item.cargoProductTypeStatus
    }));

    return cargos;
  }

  item = {
    status: "Active"
  };

  isDisabled = true;

  // Toggle Route
  openRoute = false;
  onOpenRoute() {
    this.openRoute = true;
  }
  isRoute = false;
  onCloseRoute() {
    this.openRoute = false;
  }
  changeRoute() {
    this.openRoute = false;
    this.isRoute = !this.isRoute;
  }

  // Modal Success
  messageSuccess = "";
  get openSuccess() {
    return ProductController.openModalSuccess;
  }
  onCloseSuccess() {
    router.push(`/master-data/product`);
  }

  // Save data
  get openSave() {
    return ProductController.openModal;
  }
  onOpenSave() {
    ProductController.setOpenModal(true);
  }
  onCloseSave() {
    ProductController.setOpenModal(false);
  }
  _onCreate() {
    ProductController._onAddProduct({
      name: this.name.toUpperCase(),
      cargoProductType: this.convertToString(this.eCargoProduct, "value").split(
        ","
      ),
      description: this.description,
      status: this.isRoute ? "active" : "inactive"
    });
  }

  // Convert Value
  convertToString(data: Array<any>, key: string) {
    return convertArrayToString(data, key);
  }

  // Close when changed
  isEditTerminated = false;
  newPath = "";
  answer = false;

  get hasChanged() {
    return (
      this.name !== "" ||
      this.description !== "" ||
      this.isRoute !== !this.isRoute
    );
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

  // eCargo Product

  eCargoProduct = [];
  get isLoadingType() {
    return false;
  }

  // validation name
  name = "";

  checkName(value: any) {
    if (this.online) {
      ProductController.searchProduct(value);
    }
    this.name = value;
  }

  get dataUser() {
    return ProductController.productData.data;
  }

  validateName(e: any) {
    e.target.value = e.target.value.replace(/[^a-zA-Z0-9]+/g, "");
    if (this.name !== "") {
      this.checkName(e.target.value);
    }
    this.isDisable();
  }

  // validation description
  description = "";
  validateDescription(e: any) {
    this.isDisable();
  }

  // disable
  disableButton = true;
  isDisable() {
    this.disableButton = !(this.description !== "" && this.name !== "");
  }

  // check online status
  online = window.navigator.onLine;
}
</script>

<style>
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
