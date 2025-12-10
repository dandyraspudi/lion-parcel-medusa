<template>
  <DetailLayout
    title="Ubah komoditas"
    :onBack="goBack"
    :onTryAgain="fetchDetailCommodity"
    :errorCause="errorCause"
    :error="isError"
    :loading="isLoading"
  >
    <template #data>
      <div class="flex flex-col gap-6 w-11/12">
        <div class="flex flex-row gap-6 w-full">
          <DataWrapper
            class="flex-1 disabled"
            label="ID komoditas"
            :fontSize="14"
          >
            <LpInput v-model="detailCommodity.commodity_id" disabled />
          </DataWrapper>
          <DataWrapper
            class="flex-1 disabled"
            label="Kode komoditas"
            :fontSize="14"
          >
            <LpInput v-model="detailCommodity.commodity_code" disabled />
          </DataWrapper>
        </div>
        <div class="flex flex-row gap-6 w-full">
          <DataWrapper
            class="flex-1 disabled"
            label="Nama komoditas"
            :fontSize="14"
          >
            <LpInput v-model="detailCommodity.commodity_name" disabled />
          </DataWrapper>
          <DataWrapper
            class="flex-1 disabled"
            label="Commodity Name"
            :fontSize="14"
          >
            <LpInput v-model="detailCommodity.commodity_name_en" disabled />
          </DataWrapper>
        </div>
        <div class="flex flex-row gap-6 w-full">
          <DataWrapper
            class="flex-1"
            label="Nama komoditas"
            :fontSize="14"
            optional
          >
            <LpInput
              v-model="detailCommodity.commodity_name"
              :maxLength="255"
              type="textarea"
              showMaxLength
            />
          </DataWrapper>
        </div>
        <div class="flex flex-row gap-6 w-full">
          <DataWrapper
            class="flex-1 disabled"
            label="Komoditas eCargo"
            :fontSize="14"
          >
            <LpInput v-model="detailCommodity.commodity_group" disabled />
          </DataWrapper>
          <DataWrapper
            class="flex-1 disabled"
            label="Tipe layanan"
            :fontSize="14"
          >
            <LpInput
              :modelValue="detailCommodity.commodity_service_type || '-'"
              disabled
            />
          </DataWrapper>
        </div>
        <div class="flex flex-row gap-6 w-full">
          <DataWrapper
            class="flex-1"
            label="Harmonized system code"
            :fontSize="14"
          >
            <LpInput v-model="detailCommodity.hs_code" />
          </DataWrapper>
          <DataWrapper class="flex-1" label="Min. harga barang" :fontSize="14">
            <div class="flex flex-row items-center relative w-full">
              <div
                class="
                    bg-gray-lp-700
                    rounded-l-md
                    text-black-lp-300 text-center
                    my-1.5
                    border-gray-lp-400 border
                    outline-none
                    focus:shadow
                    items-center
                    py-1.5
                    xxl:py-3
                    text-12px xxl:text-14px
                    px-2
                  "
              >
                Rp
              </div>
              <input
                type="text"
                class="
                    py-1.5
                    xxl:py-3
                    px-3
                    rounded-l-none rounded-r-md
                    border border-gray-lp-400
                    focus:outline-none
                    focus:shadow
                    my-1.5
                    text-black-lp-300
                    w-full
                  "
                v-model="minPrice"
                @input="onInputFormatRupiah()"
                @keydown.space.prevent
              />
            </div>
          </DataWrapper>
        </div>
        <div class="flex flex-row gap-6 w-full">
          <DataWrapper class="flex-1" label="Dangerous Goods" :fontSize="14">
            <div class="flex flex-col gap-2">
              <div class="text-sm text-gray-lp-600 mt-2">
                Aktifkan untuk menandai komoditas ini sebagai barang berbahaya.
              </div>
              <Toggle
                textActive="Aktif"
                textInactive="Tidak aktif"
                v-model="detailCommodity.isDangerousGoods"
              />
            </div>
          </DataWrapper>
        </div>
        <div class="flex flex-row gap-6 w-full">
          <DataWrapper class="flex-1" label="Dokumen surcharge" :fontSize="14">
            <div class="flex flex-col gap-2">
              <div class="text-sm text-gray-lp-600 mt-2">
                Aktifkan untuk menambahkan biaya tambahan pada setiap dokumen
                yang dikirimkan dengan komoditas ini.
              </div>
              <Toggle
                textActive="Aktif"
                textInactive="Tidak aktif"
                :modelValue="isDocumentSurcharge()"
                @click="onOpenDocumentSurcharge"
              />
            </div>
          </DataWrapper>
        </div>
        <div class="flex flex-row gap-6 w-full">
          <DataWrapper class="flex-1" label="Surcharge" :fontSize="14">
            <div class="flex flex-col gap-2">
              <div class="text-sm text-gray-lp-600 mt-2">
                Aktifkan untuk menambahkan biaya tambahan pada setiap pengiriman
                komoditas ini.
              </div>
              <Toggle
                textActive="Aktif"
                textInactive="Tidak aktif"
                :modelValue="isSurchangeApplicable()"
                @click="onOpenSurchangeApplicable"
              />
            </div>
          </DataWrapper>
        </div>
      </div>
      <Modal
        v-show="openSurchangeApplicable"
        :onClose="onCloseSurchangeApplicable"
        :onSubmit="changeSurchangeApplicable"
        title="Konfirmasi Penonaktifan"
        :message="
          `Anda yakin ingin menonaktifkan biaya tambahan untuk komoditas “${detailCommodity.commodity_name} - ${detailCommodity.commodity_code}” ?`
        "
        image="warning"
        textSuccess=" Nonaktifkan"
        textCancel="Kembali"
        class="px-8"
      />

      <Modal
        v-show="openDocumentSurcharge"
        :onClose="onCloseDocumentSurcharge"
        :onSubmit="changeDocumentSurcharge"
        title="Konfirmasi Penonaktifan"
        :message="
          `Anda yakin ingin menonaktifkan biaya tambahan pengiriman dokumen untuk komoditas “${detailCommodity.commodity_name} - ${detailCommodity.commodity_code}” ?`
        "
        image="warning"
        textSuccess="Nonaktifkan"
        textCancel="Kembali"
        class="px-8"
      />

      <Modal
        v-show="openStatusCommodity"
        :onClose="onCloseStatusCommodity"
        :onSubmit="changeStatusCommodity"
        title="Konfirmasi Penonaktifkan"
        message="Penonaktifan status akan membuat komoditas tidak dapat digunakan dalam pengiriman."
        image="warning"
        textSuccess="Nonaktifkan"
        textCancel="Kembali"
        class="px-8"
      />

      <!-- Modal Success -->
      <Modal
        v-show="modalSuccess"
        :onSubmit="onCloseModalSuccess"
        title="Perubahan Disimpan"
        :message="`${messageSuccess}`"
        image="image-modal-success"
        textSuccess="Oke"
        class="px-8"
      />

      <!-- Close when changed -->
      <Modal
        v-show="isEditTerminated"
        :onClose="handlerCancelClose"
        :onSubmit="handlerClose"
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
        :onSubmit="editCommodity"
        :onClose="closeModalSave"
        title="Konfirmasi Perubahan"
        :message="
          `Anda yakin ingin menyimpan perubahan detail komoditas “${detailCommodity.commodity_name} - ${detailCommodity.commodity_code}” ?`
        "
        image="are-you-sure"
        textSuccess="Simpan"
        textCancel="Kembali"
        class="px-8"
      />
    </template>
    <template #sub-data>
      <div class="flex flex-col gap-6">
        <DataWrapper label="Status Komoditas" :fontSize="14">
          <ChipsV2 class="my-2" :label="detailCommodity.commodity_status" />
        </DataWrapper>
        <DataWrapper
          label="Tanggal dibuat"
          :value="formatDate(detailCommodity.created_at)"
        />
        <DataWrapper
          label="Terakhir diperbarui"
          :value="formatDate(detailCommodity.updated_at)"
          :caption="detailCommodity.updated_by"
        />
        <DataWrapper class="flex-1" label="Status Komoditas" :fontSize="14">
          <div class="flex flex-col gap-2">
            <div class="text-sm text-gray-lp-600 mt-2">
              Klik tombol di bawah untuk mengaktifkan atau menonaktifkan status
            </div>
            <Toggle
              textActive="Aktif"
              textInactive="Tidak aktif"
              :modelValue="isStatusCommodity()"
              @click="onOpenStatusCommodity"
            />
          </div>
        </DataWrapper>
      </div>
    </template>
    <template #top-right>
      <LpButton
        title="Simpan"
        @click="openModalSave"
        custom-class="w-36"
        textColor="white"
      />
    </template>
  </DetailLayout>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Options, Vue } from "vue-class-component";
import Input from "@/app/ui/components/input/index.vue";
import {
  dateToDateString,
  dateToTime,
  formatInputMoney
} from "@/app/infrastructures/misc/Utils";
import { CommodityController } from "@/app/ui/controllers/CommodityController";

@Options({
  components: {
    Input
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.modalSuccess) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      CommodityController.setModalSuccess(false);
      next();
    }
  }
})
export default class Edit extends Vue {
  isDisabled = true;
  disabledButton = true;
  openSurchangeApplicable = false;
  openDocumentSurcharge = false;
  openStatusCommodity = false;
  isEditTerminated = false;
  answer = false;
  newPath = "";
  minPrice = "0";

  getDetailCommodity(id: any) {
    return CommodityController.getCommodityDetail({ id }).then(() => {
      this.minPrice = formatInputMoney(
        this.detailCommodity.commodity_min_price
      );
    });
  }

  fetchDetailCommodity() {
    this.getDetailCommodity(this.$route.params.id);
  }

  get detailCommodity() {
    return CommodityController.commodity;
  }

  get minimumPriceView() {
    this.minPrice = CommodityController.minimumPriceView;
    return CommodityController.minimumPriceView;
  }

  get isLoading() {
    return CommodityController.isLoadingDetail;
  }

  get modalSuccess() {
    return CommodityController.modalSuccess;
  }

  get messageSuccess() {
    return CommodityController.messageSuccess;
  }

  get isError() {
    return CommodityController.isError;
  }

  get errorCause() {
    return CommodityController.errorCause;
  }

  // get documentSurcharge() {
  //   return this.detailCommodity.commodity_document_surcharge === "yes";
  // }

  // set documentSurcharge(val: boolean) {
  //   this.detailCommodity.commodity_document_surcharge = val ? "yes" : "no";
  // }

  // get surcharge() {
  //   return this.detailCommodity.commodity_surcharge_applicable === "yes";
  // }

  // set surcharge(val: boolean) {
  //   this.detailCommodity.commodity_surcharge_applicable = val ? "yes" : "no";
  // }

  formatDate(date: string) {
    return `${dateToDateString(new Date(date))}, ${dateToTime(
      new Date(date)
    )} WIB`;
  }

  goBack() {
    this.$router.push(`/master-data/commodity/${this.$route.params.id}`);
  }

  isSurchangeApplicable() {
    return CommodityController.isSurchangeApplicable;
  }

  isDocumentSurcharge() {
    return CommodityController.isDocumentSurcharge;
  }

  isStatusCommodity() {
    return CommodityController.isStatusCommodity;
  }

  onInputFormatRupiah() {
    if (/^0/.test(this.minPrice)) {
      this.minPrice = this.minPrice.replace(/^0/, "");
    } else {
      this.minPrice = this.minPrice.replace(/[\D]+/g, "");
      this.minPrice = formatInputMoney(this.minPrice);
      this.setMinimumPrice(this.minPrice);
    }
  }

  setMinimumPrice(val: string) {
    CommodityController.setMinimumPriceView(val);
  }

  isDisabledButton() {
    this.disabledButton = this.minimumPriceView === "";
  }

  changeSurchangeApplicable() {
    CommodityController.setSurchargeApplicable(!this.isSurchangeApplicable());
    this.onCloseSurchangeApplicable();
  }

  changeDocumentSurcharge() {
    CommodityController.setDocumentSurcharge(!this.isDocumentSurcharge());
    this.onCloseDocumentSurcharge();
  }

  changeStatusCommodity() {
    CommodityController.setStatusCommodity(!this.isStatusCommodity());
    this.onCloseStatusCommodity();
  }

  replaceComma(str: string) {
    return str.replace(/[,.]/g, "");
  }

  editCommodity() {
    CommodityController.editCommodity({
      commodity_id: this.detailCommodity.commodity_id,
      description: String(this.detailCommodity.description),
      hs_code: this.detailCommodity.hs_code,
      surcharge_applicable: this.isSurchangeApplicable() ? "yes" : "no",
      document_surcharge: this.isDocumentSurcharge() ? "yes" : "no",
      commodity_service_type: String(
        this.detailCommodity.commodity_service_type
      ),
      min_price: Number(this.replaceComma(this.minPrice)),
      status: this.isStatusCommodity() ? "active" : "inactive",
      is_dangerous_goods: this.detailCommodity.isDangerousGoods
    });
    this.closeModalSave();
  }

  onOpenSurchangeApplicable() {
    if (this.isSurchangeApplicable() === true) {
      this.openSurchangeApplicable = !this.openSurchangeApplicable;
    } else {
      this.openSurchangeApplicable = false;
      CommodityController.setSurchargeApplicable(true);
    }
  }

  onCloseSurchangeApplicable() {
    this.openSurchangeApplicable = false;
  }

  onOpenStatusCommodity() {
    if (this.isStatusCommodity() === true) {
      this.openStatusCommodity = !this.openStatusCommodity;
    } else {
      this.openStatusCommodity = false;
      CommodityController.setStatusCommodity(true);
    }
  }

  onCloseStatusCommodity() {
    this.openStatusCommodity = false;
  }

  onOpenDocumentSurcharge() {
    if (this.isDocumentSurcharge() === true) {
      this.openDocumentSurcharge = !this.openDocumentSurcharge;
    } else {
      this.openDocumentSurcharge = false;
      CommodityController.setDocumentSurcharge(true);
    }
  }

  onCloseDocumentSurcharge() {
    this.openDocumentSurcharge = false;
  }

  onCloseModalSuccess() {
    this.$router.push(`/master-data/commodity/${this.$route.params.id}`);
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

  openSave() {
    return CommodityController.modalSave;
  }

  openModalSave() {
    CommodityController.setModalSave(true);
  }

  closeModalSave() {
    CommodityController.setModalSave(false);
  }

  mounted() {
    this.getDetailCommodity(this.$route.params.id);
  }
}
</script>

<style scoped>
.textarea-address {
  @apply pt-4 pl-4 pr-3 rounded border border-gray-lp-400 my-1.5;
}

.textarea-address:focus-within {
  @apply outline-none shadow;
}

.textarea-inside {
  min-height: 80px;
  max-height: 100%;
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

::v-deep .disabled input {
  background: #f0f0f0;
}
</style>
