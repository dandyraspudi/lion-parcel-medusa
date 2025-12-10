<template>
  <div
    class="bg-white flex flex-col text-14px xxl:text-14px overflow-hidden h-screen relative w-full"
  >
    <DetailLayout
      :onBack="goBack"
      :title="pageType === 'update' ? 'Ubah Banner' : 'Buat Banner'"
      :vertical-separator="false"
      fullPage
      :loading="apiDetailData.loading"
    >
      <template #data>
        <div class="flex gap-y-6 flex-col">
          <div class="flex flex-col w-3/4">
            <div
              class="py-3 w-4/12 mr-4 space-y-4"
              v-show="pageType === 'update'"
            >
              <DataWrapper label="ID Banner">
                <lp-input
                  type="text"
                  v-model="detailData.id"
                  placeholder="ID Banner"
                  disabled
                />
              </DataWrapper>
            </div>
            <div class="py-3 w-4/12 mr-4 space-y-4">
              <DataWrapper label="Nama Banner">
                <lp-input
                  type="text"
                  v-model="detailData.name"
                  placeholder="Nama Banner"
                />
              </DataWrapper>
            </div>
            <div class="py-3 mr-4 w-3/5 flex flex-row gap-6">
              <DataWrapper label="Tanggal Mulai" class="w-6/12">
                <DatePickers
                  placeholder="Tanggal mulai"
                  :modelValue="
                    pageType === 'update'
                      ? detailData.formatStartDate
                      : detailData.startDate
                  "
                  @selected="setPeriodeStart"
                  :minDate="
                    pageType === 'update'
                      ? new Date(detailData.createdAt)
                      : new Date()
                  "
                  class="my-2"
                  :disabled="
                    pageType === 'update' && detailData.status === 'active'
                  "
                />
                <div
                  v-show="invalidStartDate"
                  class="text-red-lp-100 text-12px xxl:text-14px"
                >
                  {{
                    pageType === "update"
                      ? "Tanggal mulai tidak boleh kurang dari tanggal hari ini"
                      : "Tanggal mulai tidak boleh lebih dari tanggal akhir"
                  }}
                </div>
              </DataWrapper>
              <DataWrapper label="Tanggal Berakhir" class="w-6/12">
                <DatePickers
                  placeholder="Tanggal berakhir"
                  :modelValue="
                    pageType === 'update'
                      ? detailData.formatEndDate
                      : detailData.endDate
                  "
                  @selected="setPeriodeEnd"
                  :minDate="new Date(detailData.startDate)"
                  class="my-2"
                  :disabled="!detailData.startDate"
                />
              </DataWrapper>
            </div>
            <div class="py-3 w-3/5 mr-4 space-y-4">
              <DataWrapper label="Tambah URL">
                <lp-input
                  type="text"
                  v-model="detailData.url"
                  placeholder="URL link (https://example.com)"
                />
              </DataWrapper>
              <DataWrapper label="Priority" class="w-full">
                <lp-input
                  type="number"
                  v-model="detailData.priority"
                  placeholder="Contoh priority : 1"
                  :error="errorPriority"
                  errorCaption="Priority tidak boleh atau kurang dari 0"
                  :isErrorIconCaption="false"
                />
              </DataWrapper>
              <DataWrapper label="Target">
                <div class="my-2 capitalize">
                  <MultipleSelectSearch
                    :options="targetListData"
                    v-model="detailData.target"
                    modalTitle="Target"
                    placeholder="Pilih Target"
                  />
                </div>
              </DataWrapper>
            </div>
            <div class="py-3 w-full mr-4 space-y-4">
              <DataWrapper label="Upload Banner">
                <div class="flex flex-row items-center gap-8">
                  <img
                    v-if="detailData.image"
                    :src="detailData.image"
                    class="w-1/2 my-2"
                    alt="banner-config-image"
                  />
                  <UploadFile
                    v-else
                    v-model:modelValue="archiveFile"
                    caption="JPEG/JPG/PNG"
                    allowed="image/jpeg, image/jpg, image/png"
                    class="w-2/3 my-2"
                    :maxSize="0.5"
                    showPreviewImage
                    @change="onFileChange"
                    type="image"
                    :isShowRemarkError="false"
                  />
                  <button
                    v-if="detailData.image || archiveFile"
                    class="px-6 py-2 xxl:py-2.5 rounded-md border border-gray-lp-500 bg-white text-gray-lp-600"
                    @click="resetImageBanner"
                  >
                    Ubah foto
                  </button>

                  <Icons
                    v-if="detailData.image || archiveFile"
                    name="delete"
                    class="cursor-pointer h-8 text-gray-lp-600"
                    @click="resetImageBanner"
                  />
                </div>
                <div
                  :class="
                    `w-2/3 my-2 text-12px ${
                      isInvalidImage ? 'text-red-lp-1000' : 'text-gray-lp-600'
                    }`
                  "
                >
                  Maks. size : 500 KB, Format : jpg, png. Rekomendasi Ukuran
                  960px X 384px
                </div>
              </DataWrapper>
            </div>
            <div class="py-3 xxl:text-14px text-black-lp-300">
              <DataWrapper label="Status" class="my-6">
                <div class="space-y-2 pt-2">
                  <div class="text-12px font-normal text-gray-lp-500 max-w-md">
                    Klik tombol dibawah untuk mengaktifkan banner. Anda dapat
                    mengubah status kapan saja.
                  </div>
                  <Toggle
                    :onChange="onUpdateStatus"
                    v-model="detailData.isActive"
                    textActive="Aktif"
                    textInactive="Tidak Aktif"
                  />
                </div>
              </DataWrapper>
            </div>
          </div>
          <!-- Footer Menu Button-->
          <div class="flex justify-center gap-4 my-6 w-full ...">
            <div class="flex justify-end gap-4 w-11/12 ...">
              <LpButton
                class="pt-6"
                title="Batal"
                customClass="w-32"
                @click="goBack"
                outline
                textColor="red-lp-100"
              />
              <LpButton
                class="pt-6"
                :title="pageType === 'update' ? 'Simpan' : 'Upload'"
                customClass="w-32"
                textColor="white"
                @click="onSubmit"
                :disabled="!isFormValid"
              />
            </div>
          </div>
        </div>
      </template>
    </DetailLayout>
    <Modal
      v-show="openSuccess"
      :onSubmit="onCloseSuccess"
      :title="successModalTitle"
      :message="successModalMessage"
      image="image-modal-success"
      textSuccess="Oke"
      class="px-8"
    />
  </div>
</template>

<script lang="ts">
import { CMSBannerController } from "@/app/ui/controllers/CMSBannerController";
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import UploadFile from "@/app/ui/components/upload-file/index.vue";
import { BannerConfigData } from "@/domain/entities/BannerConfig";
import { CreateBannerConfigRequest } from "@/data/payload/api/CMSBannerRequest";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { ApiStateData } from "@/domain/entities/Api";

@Options({
  components: {
    DetailLayout,
    UploadFile
  }
})
export default class UpdateCreateCMSBanner extends Vue {
  beforeMount() {
    this.validatePage();
  }

  mounted() {
    if (this.pageType === "update") {
      this.fetchDetail();
    }
  }

  get id(): number {
    return Number(this.$route.params.id);
  }

  apiDetailData = new ApiStateData();
  detailData = new BannerConfigData();

  async fetchDetail() {
    try {
      this.apiDetailData.loading = true;
      this.detailData = await CMSBannerController.getBannerDetail(this.id);
      this.apiDetailData.errorType = "";
    } catch (error) {
      this.apiDetailData.errorType = parsingErrorResponse(error).type;
    } finally {
      this.apiDetailData.loading = false;
    }
  }

  pageType = "";
  successModalTitle = "Pembuatan banner berhasil!";
  successModalMessage = "Banner config yang anda buat berhasil tersimpan";
  validatePage() {
    const route = this.$route;
    if (route.path === `/cms-banner/create`) {
      this.pageType = "create";
    } else if (route.path === `/cms-banner/${route.params.id}/edit`) {
      this.pageType = "update";
      this.successModalTitle = "Perubahan berhasil disimpan!";
      this.successModalMessage = "Perubahan data yang anda lakukan berhasil. ";
    } else {
      this.goBack();
    }
  }

  goBack() {
    this.$router.back();
  }

  onUpdateStatus() {
    this.detailData.isActive = !this.detailData.isActive;
  }

  // Date
  invalidStartDate = false;
  validateDateStartEnd() {
    const dateStart = new Date(this.detailData.startDate);
    const dateEnd = new Date(this.detailData.endDate);
    const today = new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      new Date().getDate()
    );
    if (this.pageType === "create") {
      this.invalidStartDate = dateStart.getTime() > dateEnd.getTime();
      return;
    }
    this.invalidStartDate =
      this.pageType === "update" && this.detailData.status !== "active"
        ? dateStart.getTime() < today.getTime()
        : false;
  }

  public setPeriodeStart(date: Date) {
    this.detailData.startDate = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    );
    this.validateDateStartEnd();
  }

  public setPeriodeEnd(date: any) {
    this.detailData.endDate = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    );
    this.validateDateStartEnd();
  }

  // Data
  targetListData: Array<string> = ["Internal", "Partner", "Client", "Customer"];

  priorityData = [
    { name: "Priority", value: "" },
    { name: "First", value: "first" },
    { name: "Last", value: "last" }
  ];

  get errorPriority() {
    return this.detailData.priority.length && +this.detailData.priority <= 0;
  }

  archiveFile: any = "";
  resetImageBanner() {
    this.detailData.image = "";
    this.archiveFile = "";
  }

  isInvalidImage = false;
  onFileChange() {
    const file = this.archiveFile;
    if (this.archiveFile) {
      this.detailData.image = URL.createObjectURL(file);
    }
    if (this.archiveFile === "" && this.detailData.image === "") {
      this.isInvalidImage = true;
    } else {
      this.isInvalidImage = false;
    }
  }

  get isFormValid() {
    return (
      this.detailData.image &&
      this.detailData.target.length &&
      !this.errorPriority &&
      this.detailData.priority &&
      this.detailData.name &&
      !this.invalidStartDate
    );
  }

  async onSubmit() {
    const payload = new CreateBannerConfigRequest({
      name: this.detailData.name,
      target: this.detailData.target.toString().toLowerCase(),
      priority: +this.detailData.priority,
      startDate: new Date(this.detailData.startDate).toLocaleDateString(
        "fr-CA"
      ),
      endDate: new Date(this.detailData.endDate).toLocaleDateString("fr-CA"),
      url: this.detailData.url,
      status: this.detailData.isActive ? "active" : "inactive",
      bannerUrl: this.archiveFile,
    });
    try {
      MainAppController.showLoading();
      this.pageType === "create"
        ? await CMSBannerController.createBannerConfig(payload)
        : await CMSBannerController.updateBannerConfig({
            payload: payload,
            id: this.detailData.id
          });
      this.openSuccess = true;
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(
          err,
          this.pageType === "update"
            ? "Perubahan Banner Gagal !"
            : "Pembuatan Banner Gagal !",
          () => this.onSubmit()
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  openSuccess = false;

  onCloseSuccess() {
    this.openSuccess = false;
    this.goBack();
  }
}
</script>
