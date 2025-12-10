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
          alt="back"
        />
        <div class="font-semibold text-20px mr-4 text-black-lp-200">
          Edit Route
        </div>
      </div>
      <div class="inline-flex">
        <button-fill
          v-if="!isError"
          title="Simpan"
          @click="onOpenSave"
          class="px-8 bg-red-lp-300"
        />
      </div>
    </div>

    <!-- Handle Error -->
    <ErrorMessage
      v-if="isError"
      :errorType="errorCause"
      :onTryAgain="getDetail"
    />

    <div v-else class="flex flex-row py-6 h-full">
      <div class="w-2/3 px-4 text-12px xxl:text-14px overflow-y-auto pb-16">
        <div class="py-3 flex flex-col w-3/4">
          <div class="font-semibold text-black-lp-300">Nama Route</div>
          <textarea
            :class="
              `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 w-full resize-none ${
                isDisabled ? 'bg-white text-gray-lp-600' : 'text-black-lp-300'
              }`
            "
            :rows="detailData.route_name.length > 55 ? 2 : 1"
            :value="detailData.route_name"
            :disabled="isDisabled"
          >
          </textarea>
        </div>
        <div class="py-3 flex flex-col w-3/4">
          <div class="font-semibold text-black-lp-300">Lokasi Awal</div>
          <input
            type="text"
            :class="
              `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 w-full ${
                isDisabled ? 'bg-white text-gray-lp-600' : 'text-black-lp-300'
              }`
            "
            :disabled="isDisabled"
            :value="detailData.origin_location"
          />
        </div>
        <div class="py-3 flex flex-col w-3/4">
          <div class="font-semibold text-black-lp-300">Destinasi</div>
          <input
            type="text"
            :class="
              `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 w-full ${
                isDisabled ? 'bg-white text-gray-lp-600' : 'text-black-lp-300'
              }`
            "
            :disabled="isDisabled"
            :value="detailData.destination"
          />
        </div>
        <div class="py-3 flex flex-row w-3/4">
          <div class="w-1/2 mr-4">
            <div class="font-semibold text-black-lp-300">Route Code</div>
            <input
              type="text"
              :class="
                `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 w-full ${
                  isDisabled ? 'bg-white text-gray-lp-600' : 'text-black-lp-300'
                }`
              "
              :disabled="isDisabled"
              :value="detailData.route_code"
            />
          </div>
          <div class="w-1/2">
            <div class="font-semibold text-black-lp-300">Tipe Route</div>
            <input
              type="text"
              :class="
                `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 w-full ${
                  isDisabled ? 'bg-white text-gray-lp-600' : 'text-black-lp-300'
                }`
              "
              :disabled="isDisabled"
              :value="typeRoute(detailData.route_type)"
            />
          </div>
        </div>
        <div class="flex flex-col border-t border-gray-lp-400 my-6 py-6">
          <div class="py-3">
            <div
              class="font-semibold text-black-lp-300 text-12px xxl:text-14px"
            >
              Status Route
            </div>
            <div class="my-1 text-gray-lp-500 max-w-md text-12px">
              Klik tombol dibawah untuk mengaktifkan rute. Anda dapat mengubah
              status kapan saja.
            </div>
          </div>
          <div
            class="flex flex-row text-12px xxl:text-14px items-center text-black-lp-300"
          >
            <Toggle
              :onChange="isRoute ? onOpenRoute : changeRoute"
              :isActive="isRoute"
            />
            <div class="ml-4">
              Route {{ isRoute ? "Aktif" : "Tidak Aktif" }}
            </div>
          </div>
        </div>
        <RouteOptionsSection isEdit />
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Status Route
          </div>
          <div
            v-show="!isError"
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    isRoute ? 'bg-green-lp-300' : 'bg-red-lp-600'
                  } ${isRoute ? 'text-green-lp-200' : 'text-red-lp-500'}`
                "
              >
                <span class="capitalize">
                  {{ isRoute ? "Active" : "Inactive" }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Tanggal Dibuat
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            {{ formatDate(detailData.created_at) }}
          </div>
          <div class="text-gray-lp-500">{{ detailData.created_by }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Terakhir Diubah
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            {{ formatDate(detailData.updated_at || detailData.created_at) }}
          </div>
          <div class="text-gray-lp-500">
            {{ detailData.updated_by || detailData.created_by }}
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal Route -->
  <Modal
    v-show="openRoute"
    :onClose="onCloseRoute"
    :onSubmit="
      () =>
        isRoute
          ? changeRoute(false)
          : canActiveRoute
          ? changeRoute(true)
          : onCloseRoute()
    "
    :title="
      isRoute
        ? 'Non-aktifkan Route Mapping'
        : canActiveRoute
        ? 'Aktifkan Route Mapping'
        : 'Opsi Tidak Dapat Diaktifkan'
    "
    :message="
      isRoute
        ? 'Selama Route Mapping berstatus non-aktif maka Route Mapping tidak dapat digunakan'
        : canActiveRoute
        ? 'Selama Route Mapping berstatus aktif maka Route Mapping dapat digunakan'
        : 'Mohon cek status data leg, transport atau vendor'
    "
    :image="isRoute || canActiveRoute ? 'inactive-location' : 'warning'"
    :textSuccess="
      isRoute ? 'Non-aktifkan' : canActiveRoute ? 'Aktifkan' : 'Oke'
    "
    :textCancel="isRoute || canActiveRoute ? 'Kembali' : ''"
    class="px-8"
  />

  <!-- Modal Success -->
  <Modal
    v-show="openSuccess"
    :onSubmit="goBack"
    title="Perubahan Disimpan"
    :message="`Route Mapping “${detailData.route_name}” berhasil diubah`"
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
    v-show="openModal"
    :onSubmit="onEdit"
    :onClose="onCloseSave"
    title="Konfirmasi Perubahan Route Mapping"
    :message="
      `Anda yakin akan menyimpan perubahan untuk  Route Mapping “${detailData.route_name}”`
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
import Toggle from "@/app/ui/components/toggle/index.vue";
import {
  dateToDateString,
  dateToTime,
  ellipsisString,
  firstCapitalize
} from "@/app/infrastructures/misc/Utils";
import { RouteController } from "@/app/ui/controllers/RouteController";

import { RouteOptions } from "@/domain/entities/Route";
import RouteOptionsSection from "./route-options.vue";

@Options({
  components: {
    Input,
    Toggle,
    RouteOptionsSection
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
      this.onCloseSuccess();
      next();
    }
  }
})
export default class Edit extends Vue {
  goBack() {
    this.onCloseSave();
    this.$router.push(`/network/route-management/${this.id}`);
  }

  isDisabled = true;

  // Loading
  get isLoading() {
    return RouteController.isLoading;
  }

  // Get Detail Data
  created() {
    this.getDetail();
  }

  get id() {
    return Number(this.$route.params.id);
  }

  getDetail() {
    RouteController._onGetDetail(this.id);
  }
  get detailData(): any {
    return RouteController.routeDetailData;
  }
  get canActiveRoute(): boolean {
    return !!this.detailData.route_option.find(
      (e: RouteOptions) => !e.option_status
    );
  }

  // Toggle Route
  openRoute = false;
  onOpenRoute() {
    this.openRoute = true;
  }
  onCloseRoute() {
    this.openRoute = false;
  }
  get isRoute() {
    return RouteController.isRoute;
  }
  changeRoute(value: boolean) {
    RouteController.setRoute(value);
    this.openRoute = false;
  }

  // Modal Success
  messageSuccess = "";
  onCloseSuccess() {
    return RouteController.setOpenSuccess(false);
  }
  get openSuccess() {
    return RouteController.openSuccess;
  }

  // Save data
  get openModal() {
    return RouteController.openModal;
  }
  onOpenSave() {
    RouteController.setOpenModal(true);
  }
  onCloseSave() {
    RouteController.setOpenModal(false);
  }

  async onEdit() {
    this.onCloseSave();
    RouteController._onEdit({
      id: this.id,
      isRoute: this.isRoute ? "active" : "inactive"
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

  // Ellipsis String
  ellipsisString(text: string) {
    return ellipsisString(text, 50);
  }

  // Type Route Format
  typeRoute(text: string) {
    return text
      ? `${firstCapitalize(text.split("-")[0])} to ${firstCapitalize(
          text.split("-")[1]
        )}`
      : "";
  }

  // Format Date
  formatDate(date: string) {
    return date
      ? `${dateToDateString(new Date(date))} ${dateToTime(new Date(date))} WIB`
      : "";
  }

  // Handle Error
  get isError() {
    return RouteController.isError;
  }
  get errorCause() {
    return RouteController.errorCause;
  }
  handleErrorClose() {
    RouteController.setErrorEdit(false);
  }
  get isErrorEdit() {
    return RouteController.isErrorEdit;
  }
}
</script>
