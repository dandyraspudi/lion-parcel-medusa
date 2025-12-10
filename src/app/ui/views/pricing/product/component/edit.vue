<template>
  <div class="overflow-y-auto h-screen">
    <div
      class="flex flex-row justify-between items-center border-b border-gray-lp-400"
    >
      <div class="flex flex-row my-4">
        <img
          src="@/app/ui/assets/svg/arrow-left.svg"
          @click="goBack"
          class="w-5 mr-3 cursor-pointer"
          alt="arrow-left"
        />
        <div class="font-semibold text-20px mr-4 text-black-lp-200">
          Edit Produk
        </div>
      </div>
      <div class="inline-flex">
        <button-fill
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
            <div class="font-semibold text-black-lp-300">Nama Tipe Produk</div>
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
          <div class="py-3 w-full mr-4">
            <div class="font-semibold text-black-lp-300">Deskripsi</div>
            <div class="inline-block relative w-full">
              <textarea
                v-model="description"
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
        <div
          class="flex flex-col h-full text-12px border-t border-gray-lp-400 my-6 py-6"
        >
          <div class="py-3">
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
              Produk {{ isRoute() ? "Aktif" : "Tidak Aktif" }}
            </div>
          </div>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Status Produk</div>
          <div class="my-1 text-black-lp-300">
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    isRoute() ? 'bg-green-lp-300' : 'bg-red-lp-600'
                  } ${isRoute() ? 'text-green-lp-200' : 'text-red-lp-500'}`
                "
              >
                {{ isRoute() ? "Active" : "Inactive" }}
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
    :title="isRoute() ? 'Non-aktifkan Produk' : 'Aktifkan Produk'"
    :message="
      isRoute()
        ? 'Selama produk berstatus non-aktif maka produk tidak dapat digunakan dalam tipe pengiriman.'
        : 'Selama produk berstatus aktif maka produk dapat digunakan dalam tipe pengiriman.'
    "
    image="warning"
    :textSuccess="isRoute() ? 'Non-aktifkan' : 'Aktifkan'"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Modal Success -->
  <Modal
    v-show="openSuccess"
    :onSubmit="onCloseSuccess"
    title="Perubahan Disimpan"
    :message="`${messageSuccess}`"
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />

  <!-- Modal Success after Save -->
  <Modal
    v-show="openModalSuccess"
    :onSubmit="onCloseModalSuccess"
    title="Perubahan Disimpan"
    :message="`Detail Produk “${dataDetail.name}” berhasil diubah`"
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />

  <ErrorMessage
    v-if="isError"
    :onCancel="handleErrorClose"
    :errorType="errorCause"
    :onTryAgain="fetchProductData"
    modal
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
    :onClose="onCloseSave"
    title="Konfirmasi Perubahan Detail Produk"
    :message="
      `Anda yakin akan menyimpan perubahan untuk Produk “${dataDetail.name}”`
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
import {
  convertArrayToString,
  formatDate
} from "@/app/infrastructures/misc/Utils";
import router from "@/app/ui/router";
import { CargoController } from "@/app/ui/controllers/CargoController";

@Options({
  components: {
    Input
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.openSave() && !this.openModalSuccess) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      ProductController.setOpenModalSuccess(false);
      next();
    }
  }
})
export default class Edit extends Vue {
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
  created() {
    this.fetchProductData();
  }
  goBack() {
    this.$router.back();
  }

  id() {
    return this.$route.params.id;
  }

  item = {
    status: "Active"
  };

  isDisabled = true;

  // Detail data
  fetchProductData() {
    this.getDetailProductData(this.$route.params.id);
  }

  getDetailProductData(id: any) {
    return ProductController.getDetailProduct({ id });
  }
  createdAt = "";
  createdBy = "";
  updateAt = "";
  updateBy = "";

  get dataDetail() {
    const detail = ProductController.productDetail;
    this.createdAt = formatDate(detail.createdAt);
    this.createdBy = detail.createdBy;
    this.updateAt =
      detail.updateAt === "0001-01-01T00:00:00Z" || detail.updateAt === null
        ? formatDate(detail.createdAt)
        : formatDate(detail.updateAt);
    this.updateBy = detail.updatedBy;
    return detail;
  }


  get eCargoProduct() {
    return ProductController.eCargoProductDefault;
  }
  get isLoadingType() {
    return false;
  }

  // Toggle Route
  openRoute = false;
  onOpenRoute(e: any) {
    this.openRoute = true;
    this.filterInput(e);
  }
  onCloseRoute() {
    this.openRoute = false;
  }
  isRoute() {
    return ProductController.isRoute;
  }
  changeRoute() {
    ProductController.setRoute(!this.isRoute());
    this.openRoute = false;
    this.messageSuccess = `Detail Produk "${this.dataDetail.name}" berhasil diubah`;
    this.openSuccess = true;
  }
  cacheRoute() {
    return ProductController.cacheRoute;
  }
  routeForComparison() {
    return this.isRoute();
  }

  get description() {
    return ProductController.description;
  }

  get cacheDescription() {
    return ProductController.cacheDescription;
  }

  inputDescription(value: any) {
    ProductController.setDescription(value);
  }

  // Modal Success after Save
  get openModalSuccess() {
    return ProductController.openModalSuccess;
  }
  onCloseModalSuccess() {
    router.push(`/master-data/product/${this.$route.params.id}`);
  }

  // Modal Success
  messageSuccess = "";
  openSuccess = false;
  onCloseSuccess() {
    this.openSuccess = false;
  }

  // Save data
  openSave() {
    return ProductController.openModal;
  }
  onOpenSave() {
    ProductController.setOpenModal(true);
  }
  onCloseSave() {
    ProductController.setOpenModal(false);
  }

  _onEdit() {
    ProductController._onEditProduct({
      id: Number(this.id()),
      cargoProductType: this.convertToString(this.eCargoProduct, "value").split(
        ","
      ),
      isActive: this.isRoute() ? "active" : "inactive",
      description: this.description
    });
  }

  // Close when changed
  isEditTerminated = false;
  newPath = "";
  answer = false;

  get hasChanged() {
    return (
      this.cacheRoute() !== this.routeForComparison() ||
      this.description !== this.cacheDescription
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

  filterInput(e: any) {
    e.target.value = e.target.value.replace(/[\D]+/g, "");
  }

  //Error
  get isError() {
    return ProductController.isError;
  }

  //Error Cause
  get errorCause() {
    return ProductController.errorCause;
  }

  handleErrorClose() {
    ProductController.handleError();
  }

  // Convert Value
  convertToString(data: Array<any>, key: string) {
    return convertArrayToString(data, key);
  }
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
