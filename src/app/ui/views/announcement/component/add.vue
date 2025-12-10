<template>
  <AddLayout
    :onBack="goBack"
    :onTryAgain="_onCreate"
    :isDisabled="isDisabled"
    :isConfirm="isOpenConfirm"
    :isSuccess="isSuccess"
    :onConfirmSave="onOpenConfirm"
    :onSave="_onCreate"
    :keyName="form.name"
  >
    <template v-if="!isLoading" #data>
      <DataWrapper label="Nama Aktivitas" class="w-4/5">
        <LpInput
          v-model="form.name"
          placeholder="Masukan nama aktivitas"
          maxLength="56"
          showMaxLength
        />
      </DataWrapper>
      <DataWrapper label="Deskripsi">
        <TextEditor
          v-model="form.description"
          placeholder="Tulis deskripsi berita disini"
          :maxLength="form.maxLength"
          class="my-2"
        />
      </DataWrapper>
      <DataWrapper label="Berkas Lampiran" optional>
        <UploadFile v-model="form.attachment" type="pdf" :maxSize="16" />
      </DataWrapper>
      <DataWrapper label="Banner" optional>
        <UploadImage
          v-model="form.bannerImage"
          :maxSize="5"
          caption="Max size : 5MB, Format : jpg, png. Rekomendasi Dimensi 2 : 4, (contoh: 200px X 800px)"
        />
      </DataWrapper>
      <DataWrapper label="Tanggal Rilis" class="flex flex-col w-3/5">
        <DatePickerV2
          :modelValue="releasedDate"
          :modelValueTime="releasedDateTime"
          @selected="inputDateStart"
          @selected-time="inputDateStartTime"
          :minDate="yesterdayDate"
          showTimePicker
          class="my-2"
        />
        <div
          v-show="invalidDate"
          class="text-red-lp-100 text-12px xxl:text-14px whitespace-no-wrap"
        >
          Tanggal rilis tidak boleh kurang atau minimal satu jam dari sekarang
        </div>
      </DataWrapper>
      <div class="border-t border-gray-lp-400" />
      <DataWrapper label="Target">
        <div class="text-gray-lp-500 text-12px py-2">
          Pilih target yang akan menerima notifikasi.
        </div>
        <div class="flex flex-row">
          <div class="w-1/3 flex flex-col mr-6">
            <div
              v-for="(item, index) in listTargetUser.slice(0, 3)"
              :key="index"
              :class="index === listTargetUser.length - 1 && 'pb-2'"
            >
              <Checkbox
                :item="item"
                :index="index"
                :length="listTargetUser.length"
                keyName="name"
                :isSelected="isSelected"
                :onChooseSelect="onChooseSelect"
              />
            </div>
          </div>
          <div class="w-1/3 flex flex-col">
            <div
              v-for="(item, index) in listTargetUser.slice(3)"
              :key="index"
              :class="index === listTargetUser.length - 1 && 'pb-2'"
            >
              <Checkbox
                :item="item"
                :index="index"
                :length="listTargetUser.length"
                keyName="name"
                :isSelected="isSelected"
                :onChooseSelect="onChooseSelect"
              />
            </div>
          </div>
        </div>
      </DataWrapper>
      <div class="border-t border-gray-lp-400" />
      <DataWrapper label="Tandai Pesan">
        <div class="text-gray-lp-500 text-12px py-2">
          Pesan yang ditandai akan muncul di bagian paling atas halaman
          notifikasi. Gunakan fitur ini untuk meng-highlight pesan penting.
        </div>
        <Toggle
          v-model="isPinned"
          textActive="Pesan ditandai"
          textInactive="Pesan tidak ditandai"
        />
      </DataWrapper>
    </template>
  </AddLayout>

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
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import AddLayout from "@/app/ui/layout/add-layout.vue";
import { AnnouncementController } from "@/app/ui/controllers/AnnouncementController";
import UploadFile from "@/app/ui/components/upload-file/index.vue";
import UploadImage from "@/app/ui/components/upload-image/index.vue";
import Checkbox from "@/app/ui/components/check-box/index.vue";
import {
  formatDateWithoutTime,
  formatDateNumber,
  formatTimeNumber
} from "@/app/infrastructures/misc/Utils";
import TextEditor from "@/app/ui/components/text-editor/index.vue";

@Options({
  components: {
    AddLayout,
    UploadFile,
    UploadImage,
    Checkbox,
    TextEditor
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.isSuccess) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      this.onOpenSuccess(false);
      next();
    }
  }
})
export default class Add extends Vue {
  // Edit terminated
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

  // Date
  invalidDate = false;
  get yesterdayDate() {
    const date = new Date();
    return new Date(date.setDate(date.getDate()));
  }
  get releasedDate(): Date {
    return AnnouncementController.releasedDate;
  }
  get releasedDateTime(): Date {
    return AnnouncementController.releasedDateTime;
  }
  inputDateStart(param: Date) {
    AnnouncementController.setReleasedDate(param);
  }
  inputDateStartTime(param: Date) {
    AnnouncementController.setReleasedDateTime(param);
    if (
      formatDateWithoutTime(new Date()) ===
      formatDateWithoutTime(new Date(this.releasedDate))
    ) {
      if (
        param.getHours() === new Date().getHours() - 1 &&
        param.getMinutes() >= new Date().getMinutes()
      ) {
        this.invalidDate = false;
      } else if (param.getHours() > new Date().getHours() - 1) {
        this.invalidDate = false;
      } else {
        this.invalidDate = true;
      }
    }
  }

  // misc variable
  form = {
    name: "",
    description: "",
    attachment: "",
    bannerImage: "",
    targetUser: "",
    isPinned: false,
    maxLength: 1000
  };

  // Target User
  selectedUserTarget: Array<any> = [];
  listTargetUser = [
    { name: "POS", value: "pos" },
    { name: "Subconsolidator", value: "sub-console" },
    { name: "Internal", value: "internal" },
    { name: "Consolidator", value: "console" },
    { name: "Client", value: "client" }
  ];
  isSelected(item: any) {
    return this.selectedUserTarget.find((data: any) => {
      return data["value"] ? data["value"] === item["value"] : data === item;
    });
  }
  onChooseSelect(item: any) {
    if (this.isSelected(item)) {
      const indexItemSelected = this.selectedUserTarget.findIndex(
        (data: any) => {
          return data["value"]
            ? data["value"] === item["value"]
            : data === item;
        }
      );
      this.selectedUserTarget.splice(indexItemSelected, 1);
    } else {
      this.selectedUserTarget.push(item);
    }
  }

  // Toggle Rates Status
  isPinned = false;

  // Is Disable
  get isDisabled() {
    const textOnly = this.form.description.replace(/(<([^>]+)>)/gi, "");
    return (
      !this.form.name ||
      this.form.description === "" ||
      textOnly.length > this.form.maxLength ||
      this.selectedUserTarget.length === 0 ||
      this.invalidDate
    );
  }

  get id(): number {
    return Number(this.$route.params.id);
  }

  // Loading
  get isLoading() {
    return AnnouncementController.isLoading;
  }

  // route navigation
  goBack() {
    this.$router.push(`/admin/announcement`);
  }

  // Modal Save
  get isOpenConfirm() {
    return AnnouncementController.openModal;
  }
  onOpenConfirm(value: boolean) {
    return AnnouncementController.setOpenModal(value);
  }
  get isSuccess() {
    return AnnouncementController.openSuccess;
  }
  onOpenSuccess(value: boolean) {
    AnnouncementController.setOpenSuccess(value);
  }

  // On Save to api

  _onCreate() {
    AnnouncementController._onAdd({
      name: this.form.name,
      description: this.form.description,
      releasedDate: formatDateNumber(this.releasedDate),
      releasedTime: formatTimeNumber(this.releasedDateTime),
      userTarget: this.selectedUserTarget.map((e: any) => e.value).toString(),
      bannerImage: this.form.bannerImage,
      attachment: this.form.attachment,
      pinned: this.isPinned
    });
  }
}
</script>
