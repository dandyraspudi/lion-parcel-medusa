<template>
  <PageDetailLazyLoad v-if="isLoading" :onBack="goBack" />

  <DetailLayout
    scrollSidebar
    customClass="px-0"
    :onBack="goBack"
    title=" Edit Lokasi"
    :loading="isLoading"
    :error="isError"
    :errorType="errorCause"
    :onTryAgain="fetchCityData"
  >
    <template #top-right v-if="!isError">
      <div class="inline-flex">
        <LpButton
          text-color="white"
          customClass="w-full py-2.5 px-8"
          title="Simpan"
          @click="onOpenSave"
        />
      </div>
    </template>
    <template #data>
      <div class="space-y-6 pb-8 px-4">
        <DataWrapper label="City Code" class="w-8/12">
          <input
            type="text"
            placeholder="REM"
            :class="
              `py-1.5 xxl:py-2 px-4 opacity-50 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                'bg-white'}`
            "
            :value="dataDetail().code"
            :disabled="isDisabled"
          />
        </DataWrapper>
        <div class="flex flex-row w-8/12">
          <DataWrapper label="Nama Lokasi" class="py-3 w-1/2 mr-5">
            <input
              type="text"
              placeholder="Rembang"
              :class="
                `py-1.5 xxl:py-2 px-4 opacity-50 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                  'bg-white'}`
              "
              :value="dataDetail().name"
              :disabled="isDisabled"
            />
          </DataWrapper>
          <DataWrapper class="py-3 w-1/2" label="Timezone">
            <Select
              :dataSelect="statusData"
              :onOpenSelect="onOpenStatusSelect"
              :onCloseSelect="onCloseStatusSelect"
              :onChooseSelect="onSelectStatus"
              :value="statusName"
              :isOpenMenu="statusSelect"
              class="w-full opacity-50"
              :isDisabled="isDisabled"
            />
          </DataWrapper>
        </div>
        <div class="flex flex-row w-8/12">
          <DataWrapper class="py-3 w-1/2 mr-4" label="Origin Transit">
            <input
              type="text"
              placeholder=""
              :class="
                `py-1.5 xxl:py-2 px-4 opacity-50 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                  'bg-white'}`
              "
              :value="dataDetail().originTransit"
              :disabled="isDisabled"
            />
          </DataWrapper>
          <DataWrapper class="py-3 w-1/2 mr-2" label="Destination Transit">
            <input
              type="text"
              placeholder=""
              :class="
                `py-1.5 xxl:py-2 px-4 opacity-50 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                  'bg-white'}`
              "
              :value="dataDetail().destinationTransit"
              :disabled="isDisabled"
            />
          </DataWrapper>
        </div>
        <hr />
        <DataWrapper label="Free Trade Zone" class="my-6">
          <div class="space-y-2 pt-2">
            <div class="text-12px font-normal text-gray-lp-500 max-w-md">
              Lokasi dengan status Free Trade Zone yang aktif merupakan kawasan
              perdagangan bebas.
            </div>
            <Toggle
              @click="changeFreeTradeZone"
              v-model="isFreeTradeZone"
              textActive="Aktif"
              textInactive="Tidak Aktif"
            />
          </div>
        </DataWrapper>
        <hr />
        <DataWrapper label="Status Rute" class="my-6">
          <div class="space-y-2 pt-2">
            <div class="text-12px font-normal text-gray-lp-500 max-w-md">
              Rute dengan status yang aktif akan digunakan sebagai lokasi awal
              atau destinasi pada modul route mapping
            </div>
            <Toggle
              @click="onOpenRoute"
              v-model="isRoute"
              textActive="Rute Aktif"
              textInactive="Rute Tidak Aktif"
            />
          </div>
        </DataWrapper>
        <hr />
        <DataWrapper label="Sunday Delivery" class="my-6">
          <div class="space-y-2 pt-2">
            <div class="text-12px font-normal text-gray-lp-500 max-w-md">
              Klik tombol dibawah jika ingin mengaktifkan sunday delivery
            </div>
            <Toggle
              @click="changeSundayDelivery"
              v-model="isSundayDelivery"
              textActive="Aktif"
              textInactive="Tidak Aktif"
            />
          </div>
        </DataWrapper>
      </div>
    </template>
    <template #sub-data>
      <DataWrapper
        label="Status Rute"
        :value="isRoute ? 'Active' : 'Inactive'"
        :customStyleValue="
          `max-w-max rounded-full px-2 py-0 font-medium capitalize ${
            isRoute ? 'bg-green-lp-300' : 'bg-red-lp-600'
          } ${isRoute ? 'text-green-lp-200' : 'text-red-lp-500'}`
        "
      >
      </DataWrapper>
      <DataWrapper
        label="Tanggal Dibuat"
        :value="createdAt"
        :caption="createdBy"
      />
      <DataWrapper
        label="Tanggal Dibuat"
        :value="updateAt"
        :caption="updateBy"
      />
    </template>
  </DetailLayout>

  <!-- Modal Route -->
  <Modal
    v-show="openRoute"
    :onClose="onCloseRoute"
    :onSubmit="changeRoute"
    :title="isRoute ? 'Non-aktifkan Lokasi' : 'Aktifkan Lokasi'"
    :message="
      isRoute
        ? 'Selama lokasi berstatus non-aktif maka lokasi tidak dapat digunakan dalam “route mapping”'
        : 'Selama lokasi berstatus aktif maka lokasi dapat digunakan dalam “route mapping”'
    "
    image="inactive-location"
    :textSuccess="isRoute ? 'Non-aktifkan' : 'Aktifkan'"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Modal Success -->
  <Modal
    v-show="openSuccess"
    :onSubmit="onCloseSuccess"
    title="Perubahan Disimpan"
    :message="`Lokasi ${dataDetail().name} berhasil diubah`"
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
    :onClose="onCloseSave"
    title="Konfirmasi Perubahan Data Lokasi"
    :message="
      `Anda yakin akan menyimpan perubahan untuk  lokasi “${
        dataDetail().name
      } - ${dataDetail().code}”`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
    :isLoading="isLoading"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Input from "@/app/ui/components/input/index.vue";
import { LocationController } from "@/app/ui/controllers/LocationController";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";

@Options({
  components: {
    Input
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.openSuccess && !this.isError) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      LocationController.setOpenModalSuccess(false);
      next();
    }
  }
})
export default class Edit extends Vue {
  created() {
    this.getDetailCityData(this.$route.params.id);
  }

  id() {
    return this.$route.params.id;
  }

  goBack() {
    this.$router.back();
  }

  fetchCityData() {
    this.getDetailCityData(this.$route.params.id);
  }

  item = {
    status: "Active"
  };

  isDisabled = true;

  // Filter
  statusData = [
    { name: "WIB", value: "wib" },
    { name: "WITA", value: "wita" },
    { name: "WIT", value: "wit" }
  ];
  statusSelect = false;
  statusName = "WIB";

  onOpenStatusSelect() {
    this.statusSelect = true;
  }
  onCloseStatusSelect() {
    this.statusSelect = false;
  }
  onSelectStatus(name: string) {
    this.onCloseStatusSelect();
    this.statusName = name;
  }

  // Detail data
  getDetailCityData(id: any) {
    return LocationController.getDetailCity({ id });
  }

  createdAt = "";
  createdBy = "";
  updateAt = "";
  updateBy = "";

  dataDetail() {
    const detail = LocationController.cityDetail;
    switch (detail.timezone) {
      case "GMT+7:00":
        this.statusName = "WIB";
        break;
      case "GMT+8:00":
        this.statusName = "WITA";
        break;
      case "GMT+9:00":
        this.statusName = "WIT";
        break;
    }
    this.createdAt = formatDate(detail.createdAt);
    this.createdBy = detail.createdBy;
    this.updateAt =
      detail.updateAt === "0001-01-01T00:00:00Z"
        ? formatDate(detail.createdAt)
        : formatDate(detail.updateAt);
    this.updateBy = detail.updatedBy;
    return detail;
  }

  // Toggle Route
  openRoute = false;
  onOpenRoute() {
    if (this.isRoute) {
      this.openRoute = true;
    } else {
      LocationController.setRoute(!this.isRoute);
    }
  }
  onCloseRoute() {
    this.openRoute = false;
  }
  get isRoute() {
    return LocationController.isRoute;
  }
  changeRoute() {
    LocationController.setRoute(!this.isRoute);
    this.openRoute = false;
    this.messageSuccess = `Lokasi “${this.dataDetail().name} - ${
      this.dataDetail().code
    }”`;
  }
  cacheRoute() {
    return LocationController.cacheRoute;
  }
  routeForComparison() {
    return this.isRoute;
  }

  // Toggle Free Trade Zone
  get isFreeTradeZone() {
    return LocationController.isFreeTradeZone;
  }
  changeFreeTradeZone() {
    LocationController.setFreeTradeZone(!this.isFreeTradeZone);
  }
  cacheFreeTradeZone() {
    return LocationController.cacheFreeTradeZone;
  }
  freeTradeZoneForComparison() {
    return this.isFreeTradeZone;
  }

  // Modal Success
  messageSuccess = "";
  get openSuccess() {
    return LocationController.openModalSuccess;
  }
  onCloseSuccess() {
    LocationController.refreshES();
    this.$router.push(`/network/location/city/${this.$route.params.id}`);
  }

  // Save data
  openSave() {
    return LocationController.openModal;
  }
  onOpenSave() {
    LocationController.setOpenModal(true);
  }
  onCloseSave() {
    LocationController.setOpenModal(false);
  }

  get isSundayDelivery() {
    return LocationController.isSundayDelivery;
  }

  changeSundayDelivery() {
    LocationController.setIsSundayDelivery(!this.isSundayDelivery);
  }

  _onEdit() {
    LocationController._onEditCity({
      id: Number(this.id()),
      isActive: this.isRoute ? "active" : "inactive",
      freeTradeZone: this.isFreeTradeZone ? "yes" : "no",
      sundayDelivery: this.isSundayDelivery ? "1" : "0"
    });
  }

  // Close when changed
  isEditTerminated = false;
  newPath = "";
  answer = false;

  get hasChanged() {
    return (
      this.cacheRoute() !== this.routeForComparison() ||
      this.cacheFreeTradeZone() !== this.freeTradeZoneForComparison()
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

  //Error
  get isError() {
    return LocationController.isError;
  }

  //Error Cause
  get errorCause() {
    return LocationController.isErrorCauseCity;
  }

  handleErrorClose() {
    LocationController.handleError();
    this.getDetailCityData(this.$route.params.id);
  }

  //Loading
  public get isLoading() {
    return LocationController.isLoadingDetailCity;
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
