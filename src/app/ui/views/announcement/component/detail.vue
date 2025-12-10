<template>
  <DetailLayout
    :onBack="goBack"
    :loading="isLoading"
    :error="isError"
    :errorType="errorCause"
    :onTryAgain="getDetail"
    :title="detailData.name"
    :isConfirm="isConfirmDelete"
    :onDelete="onDelete"
    :onConfirm="onOpenDelete"
  >
    <template v-if="!isLoading" #data>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
          Announcement ID
        </div>
        <div class="my-1 font-normal">
          {{ detailData.id }}
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
          Nama Aktivitas
        </div>
        <div class="my-1 font-normal w-10/12">
          {{ firstCapitalizeString(detailData.name) }}
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
          Deskripsi
        </div>
        <div class="my-1 font-normal">
          <div v-sanitize-html="detailData.description" class="ql-editor"></div>
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold mb-2">
          Berkas Lampiran
        </div>
        <download-attachment
          v-if="detailData.attachment"
          :name="detailData.attachment"
          :url="detailData.attachment"
          :maxLength="45"
        />
        <div v-else class="my-1 font-normal w-8/12">
          -
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold mb-2">
          Banner
        </div>
        <img
          v-if="detailData.bannerImage"
          :src="detailData.bannerImage"
          class="w-full h-48 cursor-pointer object-cover rounded"
          @click="onOpenShowImage"
          alt=""
        />
        <div v-else class="font-normal w-8/12">
          -
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
          Tanggal Rilis
        </div>
        <div class="my-1 font-normal w-8/12">
          {{ formatDateToString(detailData.releasedAt) }}
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
          Target
        </div>
        <div class="my-3 font-normal flex flex-wrap w-10/12 gap-3">
          <div
            class="flex-col"
            v-for="(item, index) in detailData.announcementTarget"
            :key="index"
          >
            <Chips
              :label="item.userTarget"
              :class="item.userTarget === 'pos' ? 'uppercase' : 'capitalize'"
            />
          </div>
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
          Tandai Pesan
        </div>
        <div class="my-1 font-normal w-8/12">
          {{ detailData.pinned ? "Pesan Ditandai" : "-" }}
        </div>
      </div>
    </template>
    <template #sub-data>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
          Status
        </div>
        <div class="my-1 font-normal">
          <div class="flex">
            <div
              class="rounded-full px-2 py-0 font-medium"
              :class="styleStatusBaseRates"
            >
              <span class="capitalize">
                {{
                  detailData.status.toLowerCase() === "send"
                    ? "Sent"
                    : detailData.status
                }}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
          Tanggal Dibuat
        </div>
        <div class="my-1 font-normal">
          {{ formatDateToString(detailData.createdAt) }}
        </div>
        <div class="text-gray-lp-500">
          {{ detailData.createdName }}
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">
          Terakhir Diubah
        </div>
        <div class="my-1 font-normal">
          {{ formatDateToString(detailData.updatedAt || detailData.createdAt) }}
        </div>
        <div class="text-gray-lp-500">
          {{ detailData.updatedBy }}
        </div>
      </div>
      <div v-if="isEditAble" class="py-3 inline-flex">
        <button-fill
          @click="goEdit"
          title="Edit"
          class="px-8 bg-red-lp-300 mr-2"
        />
        <ButtonOutline
          @click="() => onOpenDelete(true)"
          icon="delete"
          class="px-8"
        />
      </div>
    </template>
  </DetailLayout>

  <!-- Zoom out banner image -->
  <modal-show-image
    v-show="isShow"
    :onClose="onCloseShowImage"
    :image="detailData.bannerImage"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import Table from "@/app/ui/components/table/index.vue";
import {
  checkRolePermission,
  dateToDateString,
  firstCapitalize,
  formatDate
} from "@/app/infrastructures/misc/Utils";
import { ANNOUNCEMENT } from "@/app/infrastructures/misc/RolePermission";
import { AnnouncementController } from "@/app/ui/controllers/AnnouncementController";
import { AnnouncementData } from "@/domain/entities/Announcement";
import ModalShowImage from "@/app/ui/components/modal-show-image/index.vue";
import "@/app/ui/assets/css/quill.core.css";

@Options({
  components: {
    DetailLayout,
    Table,
    ModalShowImage
  },
  computed: {
    isEditAble() {
      return (
        checkRolePermission(ANNOUNCEMENT.EDIT) &&
        this.detailData.status.toLowerCase() === "draft"
      );
    }
  }
})
export default class Detail extends Vue {
  // misc variable
  modelDialog = false;
  get id(): number {
    return Number(this.$route.params.id);
  }

  // Get Data
  created() {
    this.getDetail();
  }

  getDetail() {
    AnnouncementController._onGetDetail(this.id);
  }

  // Detail Data
  get detailData(): AnnouncementData {
    return AnnouncementController.announcementDetail;
  }

  // Loading
  get isLoading() {
    return AnnouncementController.isLoading;
  }

  get styleStatusBaseRates() {
    if (this.detailData.status.toLowerCase() === "send")
      return "bg-green-lp-300 text-green-lp-200";
    else return "bg-gray-lp-200 text-gray-lp-300";
  }

  // route navigation
  goBack() {
    this.$router.push("/admin/announcement");
  }
  goEdit() {
    this.$router.push(`/admin/announcement/${this.$route.params.id}/edit`);
  }

  // Delete
  onDelete() {
    AnnouncementController._onDelete(this.id);
  }
  get isConfirmDelete() {
    return AnnouncementController.openDelete;
  }
  onOpenDelete(value: boolean) {
    AnnouncementController.setOpenDelete(value);
  }

  // Format Periode
  formatPeriode(start: string, end: string) {
    return `${dateToDateString(start)} - ${dateToDateString(end)}`;
  }

  // Format Date
  formatDateToString(date: string) {
    return formatDate(date);
  }

  firstCapitalizeString(text: string) {
    return firstCapitalize(text);
  }

  // Handle Error
  get isError() {
    return AnnouncementController.isError;
  }
  get errorCause() {
    return AnnouncementController.isErrorCause;
  }

  // Show image
  isShow = false;
  onOpenShowImage() {
    this.isShow = true;
  }
  onCloseShowImage() {
    this.isShow = false;
  }
}
</script>
<style lang="css" scoped>
::v-deep a {
  @apply text-red-lp-100;
}
</style>
