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
          Edit Announcement
        </div>
      </div>
      <div class="inline-flex">
        <button-fill
          title="Simpan"
          @click="target.length > 0 ? onOpenSave() : null"
          :isDisabled="target.length <= 0"
          class="px-8 bg-red-lp-300"
        />
      </div>
    </div>

    <!-- Handle Error -->
    <ErrorMessage
      v-if="isError || isErrorEdit"
      :errorType="errorCause"
      :onTryAgain="isErrorEdit ? onSave : getDetailData"
    />

    <div v-else class="flex flex-row h-full pb-4 ">
      <div
        class="w-2/3 px-4 text-12px xxl:text-14px pb-24 overflow-y-auto"
        style="padding-right: 10%"
      >
        <div class="pt-4">
          <div class="py-2 w-full">
            <div class="font-semibold text-black-lp-300 mb-2">
              Nama Aktivitas
            </div>
            <div
              :class="
                `${inputFocus && 'input'}
              relative
              py-1.5
              xxl:py-3
              px-3
              rounded-md
              border
              border-gray-lp-400
              my-1.5
              text-black-lp-300
              flex
              flex-row`
              "
            >
              <input
                v-model="detailData.name"
                placeholder="masukkan nama aktivitas"
                :maxlength="56"
                type="text"
                class="outline-none focus:outline-none w-4/5"
                @focus="
                  () => {
                    inputFocus = true;
                  }
                "
                @blur="
                  () => {
                    inputFocus = false;
                  }
                "
              />
              <div
                class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-700"
              >
                <p class="text-12px text-gray-lp-500">
                  {{ detailData.name.length }}/{{ 56 }}
                </p>
              </div>
            </div>
          </div>
          <div class="py-2 w-full">
            <div class="font-semibold text-black-lp-300 mb-2">Deskripsi</div>
            <text-editor
              v-model="description"
              placeholder="Tulis deskripsi berita disini"
              :maxLength="1000"
            />
          </div>
          <div class="py-2 w-full">
            <div class="mb-2">
              <span class="font-semibold text-black-lp-300"
                >Berkas Lampiran</span
              ><span class="text-gray-lp-500"> (Optional)</span>
            </div>
            <!-- berkas lampiran ubah -->
            <div class="flex flex-col my-4">
              <div
                v-if="fileName && !isDataValidate"
                class="items-center text-12px justify-between flex flex-row cursor-pointer border-2 border-dashed py-3 px-4 rounded-lg my-2"
              >
                <div class="flex flex-row w-4/5">
                  <img
                    src="@/app/ui/assets/svg/attachment.svg"
                    class="w-3 mr-3"
                    alt="attachment"
                  />
                  <div class="text-gray-lp-300">{{ fileName }}</div>
                </div>
                <div
                  class="text-red-lp-200 font-semibold"
                  @click="$refs.file.click()"
                >
                  {{ loadingUpload ? "Loading..." : "Ubah File" }}
                </div>
                <img
                  src="@/app/ui/assets/svg/trash.svg"
                  alt="trash"
                  class="w-5 cursor-pointer ml-4"
                  @click="setDefault"
                />
              </div>
              <div
                v-else
                @click="$refs.file.click()"
                class="items-center text-12px justify-between flex flex-row cursor-pointer border-2 border-dashed py-3 px-4 rounded-lg my-2"
              >
                <div class="flex flex-row">
                  <img
                    src="@/app/ui/assets/svg/attachment.svg"
                    class="w-3 mr-3"
                    alt="attachment"
                  />
                  <div class="text-gray-lp-300">
                    {{
                      attachment
                        ? attachment.slice(
                            attachment.search(/([a-zA-Z0-9]+).(pdf)/g)
                          ).length > 2
                          ? attachment.slice(
                              attachment.search(/([a-zA-Z0-9]+).(pdf)/g)
                            )
                          : attachment.replace(
                              /([a-z]+)\:\/\/([a-z]+).([a-z]+).com\/([a-z\-]+)\//g,
                              ""
                            ).length > 2
                          ? attachment.replace(
                              /([a-z]+)\:\/\/([a-z]+).([a-z]+).com\/([a-z\-]+)\//g,
                              ""
                            )
                          : attachment
                        : "-"
                    }}
                  </div>
                </div>
                <div class="text-red-lp-200 font-semibold">
                  {{ loadingUpload ? "Loading..." : "Ubah File" }}
                </div>
              </div>
              <input
                type="file"
                ref="file"
                @change="
                  e => {
                    onUploadPdf(e);
                  }
                "
                :accept="`.pdf`"
                class="hidden"
                :disabled="isLoading"
              />
              <p v-show="isDataValidate" class="text-12px text-red-lp-700">
                Pastikan kembali format file sesuai dan ukuran file tidak lebih
                dari 16MB
              </p>
            </div>
            <!-- berkas lampiran ubah -->
          </div>
          <div class="py-2 w-full">
            <div class="font-semibold text-black-lp-300 mb-2">
              <span class="font-semibold text-black-lp-300">Banner</span
              ><span class="text-gray-lp-500"> (Optional)</span>
            </div>
            <div class="flex flex-row align-middle items-center">
              <img
                v-if="imagePreview || bannerImage"
                :src="imagePreview || bannerImage"
                alt="banner"
                class="w-3/4 h-48 object-cover"
              />
              <div v-else class="w-3/4 h-48 object-cover bg-gray-400"></div>
              <div
                class="border border-gray-lp-400 rounded-md p-3 ml-5 cursor-pointer flex flex-row align-middle font-semibold text-black-lp-300 text-center"
                style="height:30%;"
                @click="$refs.banner.click()"
              >
                Ubah File
              </div>
              <img
                v-show="!imagePreview && bannerImage"
                src="@/app/ui/assets/svg/trash.svg"
                alt="trash"
                class="w-5 cursor-pointer ml-4"
                @click="deleteBannerImage"
              />
              <img
                v-show="imagePreview"
                src="@/app/ui/assets/svg/trash.svg"
                alt="trash"
                class="w-5 cursor-pointer ml-4"
                @click="setDefaultImage"
              />
              <input
                type="file"
                ref="banner"
                @change="e => onUploadImage(e)"
                :accept="`.jpg,.png`"
                class="hidden"
                :disabled="isLoading"
              />
            </div>
            <div
              :class="
                `${bannerError ? 'text-red-lp-100' : `text-gray-lp-500`} mt-2`
              "
            >
              Max size : 5MB, Format : jpg, png. Rekomendasi Dimensi 2 : 4,
              (contoh: 200px X 800px)
            </div>
          </div>
          <div class="pt-2 w-full">
            <div class="font-semibold text-black-lp-300 mb-2">
              Tanggal Rilis
            </div>
          </div>
          <div class="py-2 flex flex-row w-full">
            <div class="w-3/5">
              <div
                :class="
                  `flex flex-row w-full ${invalidEndDate && 'date-error'}`
                "
              >
                <Pickers
                  :modelValue="releasedAt"
                  :modelValueTime="releaseTime"
                  @selected="inputDateStart"
                  @selected-time="inputDateStartTime"
                  :minuteStep="1"
                  :minDate="new Date()"
                  :showTimePicker="true"
                  :showDatePicker="true"
                />
              </div>
              <span
                class="text-red-lp-100 text-12px xxl:text-14px mt-2 ml-1"
                v-if="invalidEndDate"
                >Tanggal akhir tidak boleh kurang atau sama dengan tanggal
                sekarang</span
              >
            </div>
          </div>
          <div class="py-4 border-t border-gray-lp-400">
            <div
              class="pt-2 text-12px xxl:text-14px text-gray-lp-300 font-semibold"
            >
              Target
            </div>
            <div class="my-1 text-gray-lp-500">
              Target akan menerima notifikasi pada akun genesis mereka
            </div>
            <div class="flex flex-row">
              <div class="w-1/4" style="min-width:180px">
                <div
                  v-for="(item, index) in options.slice(0, 3)"
                  :key="index"
                  :class="`${index === options.length - 1 && 'pb-2'}`"
                >
                  <check-box
                    :item="item"
                    :index="index"
                    :length="options.length"
                    :keyName="keyName"
                    :isSelected="isSelected"
                    :onChooseSelect="onChooseSelect"
                  />
                </div>
              </div>
              <div class="w-1/4" style="min-width:180px">
                <div
                  v-for="(item, index) in options.slice(3)"
                  :key="index + 3"
                  :class="`${index === options.length - 1 && 'pb-2'}`"
                >
                  <check-box
                    :item="item"
                    :index="index + 3"
                    :length="options.length"
                    :keyName="keyName"
                    :isSelected="isSelected"
                    :onChooseSelect="onChooseSelect"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="py-4 border-t border-gray-lp-400">
            <div
              class="pt-2 text-12px xxl:text-14px text-gray-lp-300 font-semibold"
            >
              Tandai Pesan
            </div>
            <div class="my-1 text-gray-lp-500">
              Pesan yang ditandai akan muncul di bagian paling atas halaman
              notifikasi. Gunakan fitur ini untuk meng-highlight pesan penting.
            </div>
            <Toggle :onChange="() => onToggle(!pinned)" :isActive="pinned" />
          </div>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400 mt-4"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Status
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    detailData.status.toLowerCase() === 'sent'
                      ? 'bg-green-lp-300 text-green-lp-200'
                      : 'bg-gray-lp-200 text-black-lp-300'
                  }`
                "
              >
                <span class="capitalize">
                  {{ detailData.status }}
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
            {{ formatDate(detailData.createdAt) }}
          </div>
          <div class="text-gray-lp-500">
            {{ detailData.createdName }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Terakhir Diubah
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            {{ formatDate(detailData.updatedAt || detailData.createdAt) }}
          </div>
          <div class="text-gray-lp-500">
            {{ detailData.updatedBy || detailData.createdName }}
          </div>
        </div>
        <div class="py-3">
          <ButtonOutline
            @click="() => onOpenDelete(true)"
            icon="delete"
            class="flex flex-col items-center justify-center cursor-pointer btn-delete w-1/4"
            style="max-width:25%;cursor:pointer;"
          />
        </div>
      </div>
    </div>
  </div>

  <!-- Modal Success -->
  <Modal
    v-show="openSuccess"
    :onSubmit="isDeleteSuccess ? goList : goBack"
    title="Perubahan Berhasil Disimpan !"
    :message="`Berita “${detailData.name}” berhasil diubah`"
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
    v-show="openSave"
    :onSubmit="onSave"
    :onClose="onCloseSave"
    title="Konfirmasi Perubahan"
    :message="`Anda yakin ingin menyimpan perubahan “${detailData.name}”`"
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />

  <Modal
    v-show="isConfirmDelete"
    :onSubmit="onDelete"
    :onClose="() => onOpenDelete(false)"
    title="Yakin ingin menghapus aktivitas ini?"
    message="Pastikan kembali, Anda akan kehilangan data aktivitas ketika Anda hapus aktivitas ini"
    image="delete-confirm"
    textSuccess="Hapus"
    textCancel="Kembali"
    class="px-8"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import {
  dateToDateString,
  dateToTime,
  formatDateNumber,
  formatDateWithoutTime,
  formatTimeNumber
} from "@/app/infrastructures/misc/Utils";
import { AnnouncementController } from "@/app/ui/controllers/AnnouncementController";
import CheckBox from "@/app/ui/components/check-box/index.vue";
import Toggle from "@/app/ui/components/toggle/index.vue";
import TextEditor from "@/app/ui/components/text-editor/index.vue";

@Options({
  components: {
    Tooltip,
    CheckBox,
    Toggle,
    TextEditor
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
    this.$router.back();
  }

  // Get Data
  mounted() {
    this.getDetailData();
  }

  get id(): number {
    return Number(this.$route.params.id);
  }

  getDetailData() {
    AnnouncementController._onGetDetail(this.id);
  }

  // Handle Error
  get isLoading() {
    return AnnouncementController.isLoading;
  }

  get isError() {
    return AnnouncementController.isError;
  }

  get errorCause() {
    return AnnouncementController.isErrorCause;
  }

  handleErrorClose() {
    AnnouncementController.handleError();
  }

  get isErrorEdit() {
    return AnnouncementController.isErrorEdit;
  }

  // Modal Success
  get openSuccess() {
    return AnnouncementController.openSuccess;
  }
  onCloseSuccess() {
    AnnouncementController.setOpenSuccess(false);
  }

  // Save data
  onOpenSave() {
    return AnnouncementController.setOpenModal(true);
  }
  get openSave() {
    return AnnouncementController.openModal;
  }
  onCloseSave() {
    AnnouncementController.setOpenModal(false);
  }
  goList() {
    AnnouncementController.setDeleteSuccess(false);
    this.$router.push("/admin/announcement");
  }

  onSave() {
    AnnouncementController.handleError();
    AnnouncementController._onEdit({
      id: this.detailData.id,
      name: this.detailData.name,
      description: this.description,
      releaseDate: formatDateNumber(this.releasedAt),
      releaseTime: formatTimeNumber(this.releaseTime),
      userTarget: this.target.map((item: any) => item.userTarget).join(","),
      bannerImage: this.isBannerChange
        ? this.changeBannerImage
        : this.bannerImage,
      attachment: this.modelValue ? this.modelValue : "",
      pinned: this.pinned,
      isDeleteBanner: this.isDeleteBanner
    });
  }

  // Delete data
  onDelete() {
    AnnouncementController._onDeleteEdit(this.id);
  }
  get isConfirmDelete() {
    return AnnouncementController.openDelete;
  }
  onOpenDelete(value: boolean) {
    AnnouncementController.setOpenDelete(value);
  }
  get isDeleteSuccess() {
    return AnnouncementController.isDeleteSuccess;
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

  // Utils
  formatDate(date: string) {
    return `${dateToDateString(new Date(date))}, ${dateToTime(
      new Date(date)
    )} WIB`;
  }

  // payload
  description = "";
  attachment = "";
  bannerImage = "";
  releasedAt: any = "";
  releaseTime: any = "";
  target: any = [];
  pinned = false;

  // data
  get detailData() {
    const detail = AnnouncementController.announcementDetail;
    this.description = detail.description;
    this.attachment = detail.attachment;
    this.bannerImage = detail.bannerImage;
    this.releasedAt = new Date(detail.releasedAt);
    this.releaseTime = new Date(detail.releasedAt);
    this.target = detail.announcementTarget.map(item => {
      return { userTarget: item.userTarget };
    });
    this.pinned = detail.pinned;
    return detail;
  }

  inputDateStart(param: Date) {
    this.releasedAt = param;
  }
  inputDateStartTime(param: Date) {
    this.releaseTime = param;
    if (
      formatDateWithoutTime(new Date()) ===
      formatDateWithoutTime(new Date(this.releasedAt))
    ) {
      if (
        param.getHours() === new Date().getHours() - 1 &&
        param.getMinutes() >= new Date().getMinutes()
      ) {
        this.invalidEndDate = false;
      } else if (param.getHours() > new Date().getHours() - 1) {
        this.invalidEndDate = false;
      } else {
        this.invalidEndDate = true;
      }
    }
  }

  // Select Box
  get options() {
    return [
      { name: "POS", value: "pos" },
      { name: "Subconsolidator", value: "sub-console" },
      { name: "Internal", value: "internal" },
      { name: "Consolidator", value: "console" },
      { name: "Client", value: "client" }
    ];
  }
  keyName = "name";
  keyValue = "value";
  isSelected(item: any) {
    return this.target.find((data: any) => {
      return data.userTarget === item[this.keyValue];
    });
  }
  onChooseSelect(item: any) {
    if (this.isSelected(item)) {
      const indexItemSelected = this.target.findIndex((data: any) => {
        return data.userTarget === item[this.keyValue];
      });
      this.target.splice(indexItemSelected, 1);
    } else {
      this.target.push({ userTarget: item.value });
    }
  }

  // Toggle
  onToggle(value: boolean) {
    this.pinned = value;
  }

  // Change File
  modelValue: any = "";
  isClear = false;
  maxRows = 100000;
  isDataValidate = false;
  loadingUpload = false;
  fileName: any = "";
  imagePreview: any = "";
  changeBannerImage: any = "";
  bannerError = false;
  isBannerChange = false;
  isDeleteBanner = false;

  onUploadImage(file: any) {
    if (this.isClear) this.isClear = false;
    const files = file.target.files[0];
    if (files && files.size < 5000001) {
      this.imagePreview = URL.createObjectURL(files);
      this.changeBannerImage = files;
      this.bannerError = false;
      this.isBannerChange = true;
    } else {
      this.bannerError = true;
      this.isBannerChange = false;
    }
  }

  deleteBannerImage() {
    this.isDeleteBanner = true;
    this.isBannerChange = true;
    this.bannerImage = "";
  }

  setDefaultImage() {
    this.imagePreview = "";
    this.bannerError = false;
    this.changeBannerImage = "";
    this.isBannerChange = false;
  }

  onUploadPdf(file: any) {
    if (this.isClear) this.isClear = false;
    const files = file.target.files[0];
    if (files.size > 1024 * 1024 * 16) this.isDataValidate = true;
    else this.setValue(files);
  }

  setValue(file: any) {
    this.fileName = file.name;
    this.modelValue = file;
    this.isDataValidate = false;
  }

  setDefault() {
    this.modelValue = "";
    (this.$refs.file as HTMLFormElement).value = "";
    this.fileName = "";
    this.isDataValidate = false;
    this.loadingUpload = false;
  }

  // Watch isClear changed
  updated() {
    if (this.isClear) this.setDefault();
  }

  inputFocus = false;
  invalidEndDate = false;
}
</script>
<style>
.input {
  box-shadow: 0 0 10px #fcd0d8 !important;
  border-color: #B82025;
}
.mx-datepicker {
  width: 100%;
}
.date-error div {
  border-color: #B82025 !important;
}
.date-error input {
  border-color: #B82025 !important;
}
.btn-delete img {
  min-width: 15px;
}
</style>
