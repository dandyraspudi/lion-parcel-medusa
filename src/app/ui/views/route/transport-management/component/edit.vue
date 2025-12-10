<template>
  <PageDetailLazyLoad v-if="isLoading" :onBack="goBack" />
  <template v-else>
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
          alt="back"
        />
        <div class="font-semibold text-20px mr-4 text-black-lp-200">
          Ubah Transportasi
        </div>
      </div>
      <div class="inline-flex">
        <button-fill
          v-show="!isError"
          title="Simpan"
          @click="onOpenSave"
          class="px-8 bg-red-lp-300"
        />
      </div>
    </div>
    <ErrorMessage
      v-if="isError"
      :errorType="errorCause"
      :onTryAgain="fetchTransportData"
    />
    <div v-else class="flex flex-row py-6 h-screen text-12px xxl:text-14px">
      <div class="w-2/3 px-4 overflow-y-auto">
        <div class="py-3 w-3/4">
          <div class="font-semibold text-black-lp-300">Kode Transportasi</div>
          <input
            type="text"
            :placeholder="dataDetail.transportCode"
            :class="
              `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                'bg-white'}`
            "
            :disabled="isDisabled"
          />
        </div>
        <div class="py-3 w-3/4">
          <div class="font-semibold text-black-lp-300">Nama Vendor</div>
          <input
            type="text"
            :placeholder="dataDetail.vendorName"
            :class="
              `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                'bg-white'}`
            "
            :disabled="isDisabled"
          />
        </div>
        <div class="flex flex-row w-3/4">
          <div class="py-3 w-1/2 mr-4">
            <div class="font-semibold text-black-lp-300">Kode Vendor</div>
            <input
              type="text"
              :placeholder="dataDetail.vendorCode"
              :class="
                `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                  'bg-white'}`
              "
              :disabled="isDisabled"
            />
          </div>
          <div class="py-3 w-1/2">
            <div class="font-semibold text-black-lp-300">Tipe Transportasi</div>
            <input
              type="text"
              :placeholder="dataDetail.transportType"
              :class="
                `py-1.5 capitalize xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                  'bg-white'}`
              "
              :disabled="isDisabled"
            />
          </div>
        </div>
        <div
          class="
            flex flex-col
            h-full
            text-12px
            border-t border-gray-lp-400
            my-6
            py-6
          "
        >
          <div class="py-3">
            <div class="font-semibold text-black-lp-300">
              Status Transportasi
            </div>
            <div class="my-1 text-gray-lp-500 max-w-md">
              Klik tombol dibawah untuk
              {{ isStatus ? "menonaktifkan" : "mengaktifkan" }} transportasi.
              Anda dapat mengubah status kapan saja.
            </div>
          </div>
          <div
            class="flex flex-row text-12px xxl:text-14px items-center text-black-lp-300"
          >
            <div
              @click="() => onOpenStatus()"
              :class="
                `toggle-switch inline-block cursor-pointer ${
                  isStatus ? 'toggle-active bg-red-lp-100' : 'bg-gray-lp-200'
                }`
              "
            >
              <div class="toggle-knob bg-white inline-block"></div>
            </div>
            <div class="ml-4">
              {{ isStatus ? "Aktif" : "Tidak Aktif" }}
            </div>
          </div>
        </div>
      </div>
      <div class="h-screen border-l"></div>
      <div class="w-1/3 px-8 border-gray-lp-400">
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Status Transportasi</div>
          <div class="my-1 text-black-lp-300">
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    isStatus ? 'bg-green-lp-300' : 'bg-red-lp-600'
                  } ${isStatus ? 'text-green-lp-200' : 'text-red-lp-500'}`
                "
              >
                {{ isStatus ? "Active" : "Inactive" }}
              </div>
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Tanggal Dibuat</div>
          <div class="my-1 text-black-lp-300">{{ createdAt }}</div>
          <div class="text-gray-lp-500">{{ dataDetail.createdBy }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Tanggal Diubah</div>
          <div class="my-1 text-black-lp-300">{{ updatedAt }}</div>
          <div class="text-gray-lp-500">{{ dataDetail.updatedBy }}</div>
        </div>
      </div>
    </div>

    <!-- Handle Error Edit -->
    <ErrorMessage
      v-if="isErrorEdit"
      :onCancel="handleErrorClose"
      :errorType="errorCause"
      :onTryAgain="_onEdit"
      modal
    />

    <!-- Modal Confirmation Inactive -->
    <Modal
      v-show="openStatus"
      :onClose="onCloseStatus"
      :onSubmit="changeStatus"
      title="Konfirmasi Penonaktifan"
      message="Penonaktifan status akan membuat transportasi tidak dapat digunakan dalam Rute & Leg Management serta Rute Mapping."
      image="warning"
      textSuccess="Nonaktifkan"
      textCancel="Kembali"
      class="px-8"
    />

    <!-- Modal Activate Failed -->
    <Modal
      v-show="isErrorVendorStatus"
      :onSubmit="onCloseActivateFailed"
      title="Pengaktifan Gagal !"
      message="Mohon lakukan pengecekan status data vendor yang Anda pilih."
      image="warning"
      textSuccess="OK"
      class="px-8"
    />

    <!-- Modal Success -->
    <Modal
      v-show="openSuccess"
      :onSubmit="onCloseSuccess"
      title="Perubahan Disimpan"
      :message="
        `Detail transportasi “${dataDetail.transportCode}” berhasil diubah`
      "
      image="image-modal-success"
      textSuccess="OK"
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
      :onClose="onCloseSave"
      title="Konfirmasi Perubahan"
      :message="
        `Anda yakin ingin menyimpan perubahan detail transportasi “${dataDetail.transportCode}“ ?`
      "
      image="are-you-sure"
      textSuccess="Simpan"
      textCancel="Kembali"
      class="px-8"
    />
  </template>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { dateToDateString, dateToTime } from "@/app/infrastructures/misc/Utils";
import Input from "@/app/ui/components/input/index.vue";

import { TransportController } from "@/app/ui/controllers/TransportController";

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
      TransportController.setOpenModalSuccess(false);
      next();
    }
  },
  computed: {
    createdAt() {
      return `${dateToDateString(
        new Date(this.dataDetail.createdAt)
      )}, ${dateToTime(new Date(this.dataDetail.createdAt))} WIB`;
    },
    updatedAt() {
      return `${dateToDateString(
        new Date(this.dataDetail.updatedAt)
      )}, ${dateToTime(new Date(this.dataDetail.updatedAt))} WIB`;
    }
  }
})
export default class Edit extends Vue {
  mounted() {
    this.fetchTransportData();
  }

  fetchTransportData() {
    this.getDetailTransportData(this.$route.params.id);
  }

  //Loading
  get isLoading() {
    return TransportController.isLoadingDetail;
  }

  //Error
  get isError() {
    return TransportController.isError;
  }

  //is Eligible to Activate
  get isErrorVendorStatus() {
    return TransportController.isErrorVendorStatus;
  }

  //Error Edit
  get isErrorEdit() {
    return TransportController.isErrorEdit;
  }

  handleErrorClose() {
    TransportController.setErrorEdit(false);
  }

  //Error Cause
  get errorCause() {
    return TransportController.isErrorCause;
  }

  getDetailTransportData(id: any) {
    TransportController.getTransportDetail({ id });
  }

  checkStatusVendor() {
    TransportController.getVendorDetail({ id: this.dataDetail.vendorId });
  }

  get dataDetail() {
    return TransportController.transportDetail;
  }

  _onEdit() {
    this.onCloseSave();
    this.handleErrorClose();
    TransportController.editTransport({
      id: this.dataDetail.id,
      status: this.dataDetail.status
    });
  }

  goBack() {
    this.$router.push(`/network/transport-management/${this.dataDetail.id}`);
  }

  isDisabled() {
    return true;
  }

  // Toggle Status
  openStatus = false;
  onOpenStatus() {
    if (this.isStatus) {
      this.openStatus = true;
    } else {
      this.checkStatusVendor();
    }
  }
  onCloseStatus() {
    this.openStatus = false;
  }
  onCloseActivateFailed() {
    TransportController.setErrorVendorStatus(false);
  }
  get isStatus() {
    return this.dataDetail.status === "active";
  }
  changeStatus() {
    if (this.isStatus) {
      this.onCloseStatus();
      this.dataDetail.status = "inactive";
    }
  }

  // Modal Success
  get openSuccess() {
    return TransportController.openModalSuccess;
  }
  onCloseSuccess() {
    this.$router.push(`/network/transport-management/${this.$route.params.id}`);
  }

  // Save data
  openSave() {
    return TransportController.openModal;
  }
  onOpenSave() {
    TransportController.setOpenModal(true);
  }
  onCloseSave() {
    TransportController.setOpenModal(false);
  }

  // Close when changed
  isEditTerminated = false;
  newPath = "";
  answer = false;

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
