<template>
  <PageDetailLazyLoad v-if="isLoading" :onBack="goBack" />
  <div v-else class="h-full">
    <div
      class="flex flex-row justify-between items-center border-b border-gray-lp-400"
    >
      <div class="flex flex-row my-4">
        <img
          src="@/app/ui/assets/svg/arrow-left.svg"
          @click="goBack"
          class="w-5 mr-3 cursor-pointer"
          alt="arrowLeft"
        />
        <div class="font-semibold text-20px mr-4 text-black-lp-200">
          Edit Leg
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
      v-if="isError || isErrorEdit"
      :errorType="errorCause"
      :onTryAgain="fetchDetailLeg"
    />
    <div v-else class="flex flex-row h-screen py-6">
      <div class="w-2/3 px-4 text-12px xxl:text-14px overflow-y-auto">
        <div class="flex flex-row w-3/4">
          <div class="py-3 w-full">
            <div class="font-semibold text-black-lp-300">Nama Leg</div>
            <textarea
              :placeholder="dataDetail.legName"
              :class="
                `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                  'bg-white'}`
              "
              :disabled="isDisabled"
            />
          </div>
        </div>
        <div class="flex flex-row w-3/4">
          <div class="py-3 w-full">
            <div class="font-semibold text-black-lp-300">Lokasi Awal</div>
            <input
              type="text"
              :placeholder="dataDetail.legOrigin"
              :class="
                `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                  'bg-white'}`
              "
              :disabled="isDisabled"
            />
          </div>
        </div>
        <div class="w-3/4 text-12px xxl:text-14px">
          <div class="py-3 w-full">
            <div class="font-semibold text-black-lp-300">Destinasi</div>
            <input
              type="text"
              :placeholder="dataDetail.legDestination"
              :class="
                `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                  'bg-white'}`
              "
              :disabled="isDisabled"
            />
          </div>
        </div>
        <div class="flex flex-row w-3/4">
          <div class="py-3 w-1/2 mr-4">
            <div class="font-semibold text-black-lp-300">Leg Code</div>
            <input
              type="text"
              :placeholder="dataDetail.legCode"
              :class="
                `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                  'bg-white'}`
              "
              :disabled="isDisabled"
            />
          </div>
          <div class="py-3 w-1/2">
            <div class="font-semibold text-black-lp-300">Tipe Leg</div>
            <input
              type="text"
              :placeholder="dataDetail.legType"
              :class="
                `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                  'bg-white'}`
              "
              :disabled="isDisabled"
            />
          </div>
        </div>
        <div class="border-t border-gray-lp-400 my-6 py-6">
          <div class="flex flex-row w-3/4">
            <div class="py-3 w-1/2 mr-4">
              <div class="font-semibold text-black-lp-300">Transport Moda</div>
              <input
                type="text"
                :placeholder="dataDetail.transport"
                :class="
                  `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                    'bg-white'}`
                "
                :disabled="isDisabled"
              />
            </div>
            <div class="py-3 w-1/2">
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
          </div>
          <div class="flex flex-row w-3/4">
            <div class="py-3 w-1/2 mr-4">
              <div class="font-semibold text-black-lp-300">
                Estimasi SLA Min. <span class="text-gray-500">(Jam)</span>
              </div>
              <input
                type="text"
                placeholder="Estimasi Min"
                maxlength="5"
                v-model="dataDetail.minSla"
                @input="filterInputMin"
                :class="
                  `py-1.5 xxl:py-3 px-4 rounded border ${
                    validationSlaMin() || validationEmptyMin()
                      ? 'border-red-lp-200'
                      : 'border-gray-lp-400'
                  } focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                    'bg-white'}`
                "
              />
              <span
                v-show="validationSlaMin()"
                class="text-12px text-red-lp-200"
                >Estimasi SLA Min. tidak boleh 0</span
              >
              <span
                v-show="validationEmptyMin()"
                class="text-12px text-red-lp-200"
                >Estimasi SLA Min. tidak boleh kosong</span
              >
            </div>
            <div class="py-3 w-1/2">
              <div class="font-semibold text-black-lp-300">
                Estimasi SLA Max. <span class="text-gray-500">(Jam)</span>
              </div>
              <input
                type="text"
                placeholder="Estimasi Max"
                maxlength="5"
                v-model="dataDetail.maxSla"
                @input="filterInputMax"
                :class="
                  `py-1.5 xxl:py-3 px-4 rounded border ${
                    validationSlaMax() || validationEmptyMax()
                      ? 'border-red-lp-200'
                      : 'border-gray-lp-400'
                  } focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                    'bg-white'}`
                "
              />
              <span
                v-show="validationSlaMax()"
                class="text-12px text-red-lp-200"
                >SLA Max. tidak boleh lebih kecil dari SLA Min.</span
              >
              <span
                v-show="validationEmptyMax()"
                class="text-12px text-red-lp-200"
                >Estimasi SLA Max. tidak boleh kosong</span
              >
            </div>
          </div>
        </div>
        <div
          class="flex flex-col h-full text-12px border-t border-gray-lp-400 my-6 py-6"
        >
          <div class="py-3">
            <div class="font-semibold text-black-lp-300">Status Leg</div>
            <div class="my-1 text-gray-lp-500 max-w-md">
              Rute leg yang aktif akan digunakan dalam mapping rute pada Route
              Management. Jangan khawatir status dapat di aktifkan atau di
              non-aktifkan kembali kapan saja
            </div>
          </div>
          <div
            class="flex flex-row text-12px xxl:text-14px items-center text-black-lp-300"
          >
            <div
              @click="() => onOpenRoute()"
              :class="
                `toggle-switch inline-block cursor-pointer ${
                  isRoute ? 'toggle-active bg-red-lp-100' : 'bg-gray-lp-200'
                }`
              "
            >
              <div class="toggle-knob bg-white inline-block"></div>
            </div>
            <div class="ml-4">
              Rute Leg {{ isRoute ? "Aktif" : "Tidak Aktif" }}
            </div>
          </div>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Status Leg</div>
          <div class="my-1 text-black-lp-300">
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    isRoute ? 'bg-green-lp-300' : 'bg-red-lp-600'
                  } ${isRoute ? 'text-green-lp-200' : 'text-red-lp-500'}`
                "
              >
                {{ isRoute ? "Active" : "Inactive" }}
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
          <div class="my-1 text-black-lp-300">{{ updatedAt }}</div>
          <div class="text-gray-lp-500">{{ updatedBy }}</div>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal Route -->
  <Modal
    v-if="openRoute"
    :onClose="onCloseRoute"
    :onSubmit="changeRoute"
    :title="'Non-aktifkan Rute Leg'"
    :message="
      'Selama Rute Leg berstatus non-aktif maka Rute Leg tidak dapat digunakan pada Route management'
    "
    image="inactive-location"
    :textSuccess="'Non-aktifkan'"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Modal Error Transport -->
  <Modal
    v-show="isErrorTransport"
    :onSubmit="closeErrorTransport"
    title="Leg Tidak Dapat Diaktifkan"
    message="Status tidak dapat diubah menjadi aktif. Mohon cek status transport & vendor"
    image="warning"
    textSuccess="Oke"
    class="px-8"
  />

  <!-- Modal Success after simpan -->
  <Modal
    v-show="openModalSuccess"
    :onSubmit="onCloseModalSuccess"
    title="Perubahan Disimpan"
    :message="`Rute Leg “${dataDetail.legName}” berhasil diubah`"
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
    title="Konfirmasi Perubahan Rute Leg"
    :message="
      `Anda yakin akan menyimpan perubahan untuk Rute Leg ${dataDetail.legName}`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Input from "@/app/ui/components/input/index.vue";
import { LegController } from "@/app/ui/controllers/LegController";
import { formatDate } from "@/app/infrastructures/misc/Utils";
import router from "@/app/ui/router";

@Options({
  components: {
    Input
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.openModalSuccess) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      LegController.setOpenModalSave(false);
      next();
    }
  }
})
export default class Edit extends Vue {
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
  async created() {
    this.fetchDetailLeg();
  }

  fetchDetailLeg() {
    this.getDetailLeg(this.$route.params.id);
  }

  getDetailLeg(id: any) {
    LegController.getLegDetail({ id });
  }

  createdAt = "";
  createdBy = "";
  updatedAt = "";
  updatedBy = "";

  get dataDetail() {
    const detail = LegController.legDetail;
    this.createdAt = formatDate(detail.createdAt);
    this.createdBy = detail.createdName;
    this.updatedAt =
      detail.updatedAt === "0001-01-01T00:00:00Z"
        ? formatDate(detail.createdAt)
        : formatDate(detail.updatedAt);
    this.updatedBy = detail.updatedName;
    return detail;
  }

  // Toggle Route
  openRoute = false;
  onOpenRoute() {
    if (this.isRoute) {
      this.openRoute = true;
    } else {
      this.checkStatusTransport();
    }
  }
  onCloseRoute() {
    this.openRoute = false;
  }
  get isRoute() {
    return LegController.isRoute;
  }
  changeRoute() {
    LegController.setRoute(!this.isRoute);
    this.openRoute = false;
    this.messageSuccess = `Rute Leg ${this.dataDetail.legName} berhasil diubah`;
    this.openSuccess = true;
  }
  cacheRoute() {
    return LegController.cacheRoute;
  }

  // Modal Success
  messageSuccess = "";
  openSuccess = false;

  get openModalSuccess() {
    return LegController.openModalSave;
  }
  onCloseModalSuccess() {
    router.push(`/network/leg-management/${this.$route.params.id}`);
  }

  // Save data
  openSave() {
    return LegController.openModal;
  }
  onOpenSave() {
    LegController.setOpenModal(true);
  }
  onCloseSave() {
    LegController.setOpenModal(false);
  }

  _onEdit() {
    this.onCloseSave();
    this.handleClose();

    const routeValue = this.isRoute ? "active" : "inactive";

    LegController.editLeg({
      legId: Number(this.$route.params.id),
      minSla: Number(this.dataDetail.minSla),
      maxSla: Number(this.dataDetail.maxSla),
      status: this.cacheRoute() === this.isRoute ? "" : routeValue
    });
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

  filterInputMax(e: any) {
    const value = e.target.value.replace(/\D+/g, "");
    this.dataDetail.maxSla = value;
  }

  filterInputMin(e: any) {
    const value = e.target.value.replace(/\D+/g, "");
    this.dataDetail.minSla = value;
  }

  validationSlaMin() {
    if (this.dataDetail.minSla === "0") {
      return true;
    }
    return false;
  }

  validationEmptyMin() {
    if (this.dataDetail.minSla === "") {
      return true;
    }
    return false;
  }

  validationEmptyMax() {
    if (this.dataDetail.maxSla === "") {
      return true;
    }
    return false;
  }

  validationSlaMax() {
    if (
      Number(this.dataDetail.maxSla) < Number(this.dataDetail.minSla) &&
      this.dataDetail.maxSla !== ""
    ) {
      return true;
    }
    return false;
  }

  // error transport status
  checkStatusTransport() {
    LegController.getTransportDetail({ id: this.dataDetail.transportId });
  }

  get isErrorTransport() {
    return LegController.isErrorTransport;
  }

  closeErrorTransport() {
    LegController.setErrorTransport(false);
  }

  //Error
  get isError() {
    return LegController.isError;
  }

  get isErrorEdit() {
    return LegController.isErrorEdit;
  }

  //Error Cause
  get errorCause() {
    return LegController.isErrorCause;
  }

  handleClose() {
    LegController.setErrorEdit(false);
  }

  // Loading
  get isLoading() {
    return LegController.isLoadingDetail;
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
