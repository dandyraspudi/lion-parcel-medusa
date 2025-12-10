<template>
  <div
    class="flex flex-row justify-between items-center border-b border-gray-lp-400 z-20"
  >
    <div class="flex flex-row my-4">
      <img
        src="@/app/ui/assets/svg/arrow-left.svg"
        @click="goBack"
        class="w-5 mr-3 cursor-pointer"
        alt="arrow-left"
      />
      <div class="font-semibold text-20px mr-4 text-black-lp-200 title-layout">
        {{ getTitle }}
      </div>
    </div>
    <div class="inline-flex">
      <button-fill
        :isDisabled="!isFormValid"
        @click="onOpenSave"
        title="Simpan"
        class="bg-red-lp-300 px-8"
      />
    </div>
  </div>
  <div class="w-full px-4 text-12px xxl:text-14px overflow-y-auto pb-20 mt-6">
    <div class="w-1/2">
      <DataWrapper label="Program ID" class="w-9/12">
        <lp-input
          :model-value="isFormTypeEdit ? form.id : 'XXXXXX'"
          placeholder="XXXXXX"
          :disabled="true"
        />
      </DataWrapper>
    </div>
    <div class="mt-4">
      <DataWrapper label="Nama Program" class="w-9/12">
        <lp-input
          placeholder="Masukkan Nama Program"
          :maxLength="200"
          v-model="form.name"
          :error="errorMandatory[0]"
          @focus="setFieldIndex(0)"
          :errorIcon="false"
          errorCaption="Nama Program wajib diisi"
          :disabled="isFormTypeEdit"
        />
      </DataWrapper>
    </div>
    <div class="mt-4 flex flex-row w-9/12">
      <DataWrapper label="Minimal Pendapatan" class="w-1/2 mr-4">
        <lp-input
          placeholder="E.g 20.000"
          prefix="IDR"
          :format="formatMoney"
          v-model="form.minimumRevenue"
          :error="errorMandatory[1]"
          @focus="setFieldIndex(1)"
          :errorIcon="false"
          errorCaption="Minimal Pendapatan wajib diisi"
          :disabled="isFormTypeEdit"
        />
        <div
          v-show="validationMinRevenueEqualMaxRevenue"
          class="text-red-lp-100 text-12px xxl:text-14px"
        >
          Minimum pendapatan tidak boleh sama dengan maximum pendapatan
        </div>
      </DataWrapper>
      <DataWrapper label="Maksimal Pendapatan" class="w-1/2">
        <lp-input
          placeholder="E.g 20.000"
          prefix="IDR"
          :format="formatMoney"
          v-model="form.maximumRevenue"
          :error="errorMandatory[2]"
          @focus="setFieldIndex(2)"
          :errorIcon="false"
          errorCaption="Maksimal Pendapatan wajib diisi"
          :disabled="isFormTypeEdit"
        />
        <div
          v-show="validationMaxRevenue"
          class="text-red-lp-100 text-12px xxl:text-14px"
        >
          Maksimum pendapatan tidak boleh kurang dari minimum pendapatan
        </div>
        <div
          v-show="validationMaxRevenueCannotZero"
          class="text-red-lp-100 text-12px xxl:text-14px"
        >
          Maksimum pendapatan tidak boleh 0
        </div>
        <div
          v-show="validationMinRevenueEqualMaxRevenue"
          class="text-red-lp-100 text-12px xxl:text-14px"
        >
          Maximum pendapatan tidak boleh sama dengan minimum pendapatan
        </div>
      </DataWrapper>
    </div>
    <div class="mt-4 flex flex-row w-9/12">
      <DataWrapper label="Tanggal Berlaku" class="w-1/2 mr-2">
        <div class="flex flex-row">
          <div class="mr-2">
            <DatePicker
              v-model="form.validStartDate"
              :minDate="new Date(new Date().setDate(new Date().getDate() + 1))"
              class="my-2"
              :disabled="isStatusActive && isFormTypeEdit"
            />
            <div
              v-show="invalidStartDate"
              class="text-red-lp-100 text-10px xxl:text-14px"
            >
              Tanggal mulai tidak boleh lebih dari tanggal akhir
            </div>
            <div
              v-show="validateSameDate"
              class="text-red-lp-100 text-10px xxl:text-14px"
            >
              Tanggal mulai dan tanggal akhir tidak boleh sama
            </div>
          </div>
          <div class="ml-4">
            <DatePicker
              class="my-2"
              v-model="form.validEndDate"
              :minDate="minimumDateForEndDate"
            />
            <div
              v-show="invalidEndDate"
              class="text-red-lp-100 text-10px xxl:text-14px"
            >
              Tanggal akhir tidak boleh kurang dari tanggal mulai
            </div>
            <div
              v-show="validateSameDate"
              class="text-red-lp-100 text-10px xxl:text-14px"
            >
              Tanggal mulai dan tanggal akhir tidak boleh sama
            </div>
          </div>
        </div>
      </DataWrapper>
      <DataWrapper label="Program Berlaku Untuk" class="w-1/2">
        <lp-input
          :model-value="form.appliedTo"
          placeholder="All POS"
          :disabled="true"
        />
      </DataWrapper>
    </div>
    <div class="flex w-full flex-row gap-x-6 my-6">
      <div class="w-4/12 font-semibold text-12px xxl:text-14px flex flex-row">
        Nama Milestone
      </div>
      <div class="w-50 font-semibold text-12px xxl:text-14px">
        Batas Pendapatan
      </div>
      <div class="w-44 font-semibold text-12px text-left">
        Tipe Hadiah
      </div>
      <div class="w-40 font-semibold text-12px text-left">
        Detail Hadiah
      </div>
    </div>
    <div class="w-full">
      <div class="border-t mt-4"></div>
      <div
        v-for="(key, index) in listMilestones"
        :key="index"
        class="flex flex-col py-6 border-b"
      >
        <div class="flex flex-row items-center gap-x-6">
          <div class="w-4/12">
            <lp-input
              placeholder="Masukan nama milestone"
              :maxLength="30"
              v-model="key.mileStoneName"
              @focus="setFieldIndex(3 + 4 * index)"
              :error="errorMandatory[3 + 4 * index]"
              :errorIcon="false"
              errorCaption="nama milestone wajib diisi"
            />
            <div
              v-show="!isMilestoneNameValid(index)"
              class="text-red-lp-100 text-12px xxl:text-14px"
            >
              Nama milestone tidak boleh sama
            </div>
          </div>
          <div class="w-52">
            <lp-input
              placeholder="E.g 20.000"
              prefix="IDR"
              :format="formatMoney"
              v-model="key.mileStoneLimitReach"
              @focus="setFieldIndex(4 + 4 * index)"
              :error="errorMandatory[4 + 4 * index]"
              :errorIcon="false"
              errorCaption="Batas pendapatan wajib diisi"
              :disabled="key.isNewMileStone === true ? false : isStatusActive"
            />
            <div
              v-show="!isMilestoneLimitReachValid(index)"
              class="text-red-lp-100 text-12px xxl:text-14px"
            >
              Diluar rentang pendapatan
            </div>
            <div
              v-show="!isMilestoneLimitReachNotSameValid(index)"
              class="text-red-lp-100 text-12px xxl:text-14px"
            >
              Harus lebih dari sebelumnya
            </div>
          </div>
          <div class="w-44 text-12px xxl:text-14px font-montserrat text-center">
            <CustomDropdown
              :options="prizeTypeData"
              placeholder="pilih"
              @select="
                $event => {
                  onSelectPrizeType($event, index);
                }
              "
              :selected-item="key.mileStonePrizeType"
              :class="'w-40'"
              :error="errorMandatory[5 + 4 * index]"
              errorCaption="tipe hadiah wajib diisi"
            />
          </div>
          <div class="w-50">
            <lp-input
              v-if="key.mileStonePrizeType?.value === 'uang'"
              placeholder="E.g 20.000"
              prefix="IDR"
              :format="formatMoney"
              v-model="key.mileStonePrizeDescription"
              @focus="setFieldIndex(6 + 4 * index)"
              :error="errorMandatory[6 + 4 * index]"
              :errorIcon="false"
              errorCaption="detail hadiah wajib diisi"
            />
            <div
              v-if="key.mileStonePrizeType?.value === 'uang'"
              v-show="isMilestoneDetailPrizeZero(index)"
              class="text-red-lp-100 text-12px xxl:text-14px"
            >
              Detail Hadiah tidak boleh 0
            </div>
            <lp-input
              v-else
              placeholder="Masukkan detail hadiah"
              v-model="key.mileStonePrizeDescription"
              :maxLength="200"
              @focus="setFieldIndex(6 + 4 * index)"
              :error="errorMandatory[6 + 4 * index]"
              :errorIcon="false"
              errorCaption="detail hadiah wajib diisi"
            />
          </div>
          <div class="w-20">
            <div
              @click="removeMilestone(index)"
              v-show="listMilestones.length > 1 && !isFormTypeEdit"
              class="self-center cursor-pointer ml-3"
            >
              <div
                class="img-close-icon"
                @mouseenter="isHoverEnter(index)"
                @mouseleave="isHoverDelete = false"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      v-if="isMaxMilestones"
      class="flex flex-row justify-between text-12px xxl:text-14px px-6 my-6"
    >
      <div
        @click="addMilestones()"
        class="cursor-pointer flex gap-3 text-red-lp-300"
      >
        <img src="@/app/ui/assets/svg/plus-active.svg" alt="plus-active" />
        Tambah Milestone
      </div>
    </div>
    <div class="mt-6">
      <DataWrapper label="Syarat & Ketentuan" class="w-full">
        <lp-input
          placeholder="Masukkan syarat & ketentuan program"
          type="textarea"
          textAreaRows="3"
          :maxLength="2000"
          :showMaxLength="true"
          v-model="form.termsAndConditions"
          :error="
            errorMandatory[7 + (listMilestones.length - 1) * 4] ||
              validationTermsAndConditionEmpty(form.termsAndConditions)
          "
          @focus="setFieldIndex(7 + (listMilestones.length - 1) * 4)"
          :errorIcon="false"
          errorCaption="Syarat & ketentuan wajib diisi"
        />
      </DataWrapper>
    </div>
  </div>

  <!-- Close when changed -->
  <Modal
    v-show="isEditTerminated"
    :onSubmit="handlerClose"
    :onClose="handlerCancelClose"
    title="Yakin Keluar Halaman ?"
    message="Anda belum selesai mengisi form. Permintaan tidak akan diproses jika Anda keluar dari halaman ini."
    image="stop-program"
    textSuccess="Keluar"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Save data -->
  <Modal
    v-show="openSave"
    :onSubmit="submitProgram"
    :onClose="closeModalBooking"
    :title="isFormTypeEdit ? `Konfirmasi Perubahan` : `Konfirmasi Pembuatan`"
    :message="
      isFormTypeEdit
        ? `Anda yakin ingin menyimpan perubahan program “${form.name}” ?`
        : `Anda yakin ingin menyimpan pembuatan program “${form.name}” ?`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import {
  formatInputMoneyWithDecimal,
  parseInputFloatToFloat
} from "@/app/infrastructures/misc/Utils";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import { KejarCuanConfigurationController } from "../../controllers/KejarCuanConfigurationController";
import {
  KejarCuanConfigurationForm,
  MileStoneData
} from "@/domain/entities/KejarCuan";
import { MainAppController } from "@/app/ui/controllers/MainAppController";

@Options({
  components: {
    Tooltip
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.openSave && !this.forceRouter) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      next();
    }
  },
  computed: {
    getTitle() {
      return this.$route.meta.name;
    },
    formType() {
      return this.$route.meta.formType;
    }
  }
})
export default class Form extends Vue {
  mounted() {
    if (this.isFormTypeEdit) {
      // fetch detail,
      this.getDetailKejarCuanConfiguration(this.id);
    } else {
      this.resetForm();
    }
  }

  get id() {
    return +this.$route.params.id;
  }
  async getDetailKejarCuanConfiguration(id: number) {
    await KejarCuanConfigurationController.getDetailKejarCuanConfiguration(id);
    KejarCuanConfigurationController.mutateKejarCuanConfigurationForm(
      new KejarCuanConfigurationForm({
        ...KejarCuanConfigurationController.detailKejarCuan,
        milestones: KejarCuanConfigurationController.detailKejarCuan.milestones.map(
          (milestone: MileStoneData) => {
            return new MileStoneData({
              mileStoneId: milestone.mileStoneId,
              mileStoneName: milestone.mileStoneName,
              mileStoneLimitReach: milestone.mileStoneLimitReach,
              mileStonePrizeDescription: milestone.mileStonePrizeDescription,
              mileStonePrizeType: this.prizeTypeData[
                milestone.mileStonePrizeType === "uang" ? 1 : 0
              ]
            });
          }
        )
      })
    );
  }

  programStatus = "active";
  get isFormTypeEdit() {
    return this.$route.meta.formType === "edit";
  }
  get isStatusActive() {
    return this.isFormTypeEdit && this.form.status === "active";
  }
  goBack() {
    if (!this.isFormTypeEdit) {
      return this.$router.push("/admin/kejar-cuan-configuration/");
    }
    return this.$router.push(
      `/admin/kejar-cuan-configuration/${Number(this.$route.params.id)}`
    );
  }
  formatMoney(value: string) {
    return formatInputMoneyWithDecimal(value);
  }

  get listMilestones() {
    return this.form.milestones;
  }

  addMilestones() {
    this.listMilestones.push({
      mileStoneId: 0,
      mileStoneName: "",
      mileStoneLimitReach: "",
      mileStonePrizeType: "",
      mileStonePrizeDescription: "",
      isNewMileStone: true
    });
  }

  isHoverDelete = false;
  tempIndexToRemove = -1;
  cacheIndex = 0;
  removeMilestone(index: number) {
    this.isHoverDelete = false;
    this.tempIndexToRemove = index;
    if (this.tempIndexToRemove > -1) {
      this.listMilestones.splice(this.tempIndexToRemove, 1);
      this.tempIndexToRemove = -1;
    }
  }

  isHoverEnter(indexParam: number) {
    this.isHoverDelete = true;
    this.cacheIndex = indexParam;
  }

  // filter kurs tukar
  prizeTypeData = [
    { name: "Barang", value: "barang" },
    { name: "Uang", value: "uang" }
  ];
  onSelectPrizeType(item: any, index: number) {
    this.listMilestones[index].mileStonePrizeType = item;
    this.listMilestones[index].mileStonePrizeDescription = "";
  }

  isEditTerminated = false;
  forceRouter = false;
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

  openSave = false;
  onOpenSave() {
    this.openSave = true;
  }
  closeModalBooking() {
    this.openSave = false;
  }

  async submitProgram() {
    this.closeModalBooking();
    if (this.isFormTypeEdit) {
      const resp = await KejarCuanConfigurationController.editKejarCuanConfiguration(
        this.id
      );
      if (resp) {
        this.forceRouter = true;
        await this.goBack();
        MainAppController.setSnackbar(true);
        MainAppController.setSnackbarMessage(
          `Anda berhasil merubah program ${this.form.name}`
        );
      }
    } else {
      const resp = await KejarCuanConfigurationController.addKejarCuanConfiguration();
      if (resp) {
        this.forceRouter = true;
        await this.goBack();
        MainAppController.setSnackbar(true);
        MainAppController.setSnackbarMessage(
          `Anda berhasil membuat program ${this.form.name}`
        );
      }
    }
  }

  get form() {
    return KejarCuanConfigurationController.kejarCuanConfigurationForm;
  }

  get validateSameDate() {
    return (
      this.form.validStartDate.getDate() +
        this.form.validStartDate.getMonth() +
        this.form.validStartDate.getFullYear() ===
        this.form.validEndDate.getDate() +
          this.form.validEndDate.getMonth() +
          this.form.validEndDate.getFullYear() &&
      this.form.validStartDate.getMonth() ===
        this.form.validEndDate.getMonth() &&
      this.form.validStartDate.getFullYear() ===
        this.form.validEndDate.getFullYear()
    );
  }
  get invalidStartDate() {
    return (
      this.form.validStartDate.getTime() > this.form.validEndDate.getTime()
    );
  }
  get invalidEndDate() {
    return (
      this.form.validEndDate.getTime() < this.form.validStartDate.getTime()
    );
  }

  get minimumDateForEndDate() {
    const date =
      this.form.validStartDate.getTime() >= new Date().getTime()
        ? this.form.validStartDate
        : new Date();
    return new Date(new Date().setDate(date.getDate() + 1));
  }

  get validateMilestone() {
    for (let i = 0; i < this.listMilestones.length; i++) {
      if (
        !this.isMilestoneNameValid(i) ||
        !this.isMilestoneLimitReachValid(i) ||
        !this.isMilestoneLimitReachNotSameValid(i) ||
        this.isMilestoneDetailPrizeZero(i)
      ) {
        return false;
      }
    }
    return true;
  }

  get isFormValid() {
    let result = false;
    if (
      this.payload.name &&
      this.payload.minimumRevenue &&
      this.payload.maximumRevenue &&
      this.payload.startDate &&
      this.payload.endDate &&
      this.payload.appliedTo &&
      this.payload.milestones &&
      this.payload.termsAndConditions &&
      this.checkIntersection() &&
      !this.invalidStartDate &&
      !this.invalidEndDate &&
      !this.validateSameDate &&
      !this.validationMinRevenueEqualMaxRevenue &&
      !this.validationMaxRevenueCannotZero &&
      !this.validationMaxRevenue &&
      this.validateMilestone
    ) {
      result = true;
    }
    return result;
  }

  get payload() {
    return {
      name: this.form.name,
      minimumRevenue: this.form.minimumRevenue,
      maximumRevenue: this.form.maximumRevenue,
      startDate: this.form.validStartDate,
      endDate: this.form.validEndDate,
      appliedTo: "All POS",
      milestones: this.listMilestones,
      termsAndConditions: this.form.termsAndConditions
    };
  }

  get convertedArr() {
    return this.listMilestones.map((key: any) => ({
      milestoneName: key.mileStoneName,
      limitRevenue: key.mileStoneLimitReach,
      prizeType: key.mileStonePrizeType,
      detailPrize: key.mileStonePrizeDescription,
      isNewMileStone: key.isNewMileStone
    }));
  }

  checkIntersection() {
    const result = true;
    for (const item of this.convertedArr) {
      if (
        item.milestoneName === "" ||
        item.limitRevenue === "" ||
        item.prizeType === "" ||
        item.detailPrize === ""
      ) {
        return false;
      }
    }
    return result;
  }

  // error indicator mandatory
  currentFieldIndex = 0;
  setFieldIndex(index: number) {
    if (index > this.currentFieldIndex) {
      this.currentFieldIndex = index;
    }
  }
  get errorMandatory() {
    const errorMandatory = [
      !this.payload.name && this.currentFieldIndex > 0,
      !this.payload.minimumRevenue && this.currentFieldIndex > 1,
      !this.payload.maximumRevenue && this.currentFieldIndex > 2
    ];
    for (let i = 0; i < this.listMilestones.length; i++) {
      errorMandatory.push(
        !this.listMilestones[i].mileStoneName &&
          this.currentFieldIndex > 3 + 4 * i
      );
      errorMandatory.push(
        !this.listMilestones[i].mileStoneLimitReach &&
          this.currentFieldIndex > 4 + 4 * i
      );
      errorMandatory.push(
        !this.listMilestones[i].mileStonePrizeType &&
          this.currentFieldIndex > 5 + 4 * i
      );
      errorMandatory.push(
        !this.listMilestones[i].mileStonePrizeDescription &&
          this.currentFieldIndex > 6 + 4 * i
      );
    }
    errorMandatory.push(
      !this.payload.termsAndConditions &&
        this.currentFieldIndex > 7 + (this.listMilestones.length - 1) * 4
    );
    return errorMandatory;
  }
  get validationMinRevenueEqualMaxRevenue() {
    const minRevenue = Number(
      this.form.minimumRevenue
        .toString()
        .split(".")
        .join("")
        .split(",")[0]
    );
    const maxRevenue = Number(
      this.form.maximumRevenue
        .toString()
        .split(".")
        .join("")
        .split(",")[0]
    );

    return (
      this.form.minimumRevenue !== "" &&
      this.form.maximumRevenue !== "" &&
      minRevenue === maxRevenue
    );
  }
  get validationMaxRevenueCannotZero() {
    let result = false;
    if (
      !this.validationMinRevenueEqualMaxRevenue &&
      this.form.maximumRevenue === "0"
    ) {
      return (result = true);
    }
    return result;
  }
  isTermsAndConditionEmpty = false;
  validationTermsAndConditionEmpty(val: string) {
    if (val === "") {
      return true;
    } else {
      return false;
    }
  }
  get validationMaxRevenue() {
    const minRevenue = Number(
      this.form.minimumRevenue
        .toString()
        .split(".")
        .join("")
        .split(",")[0]
    );
    const maxRevenue = Number(
      this.form.maximumRevenue
        .toString()
        .split(".")
        .join("")
        .split(",")[0]
    );
    return !this.validationMinRevenueEqualMaxRevenue && minRevenue > maxRevenue;
  }
  isMilestoneDetailPrizeZero(index: number) {
    if (this.listMilestones[index].mileStonePrizeDescription === "0") {
      return true;
    }
    return false;
  }
  isMilestoneNameValid(index: number) {
    if (this.listMilestones[index].mileStoneName) {
      const checkMilestoneName = this.listMilestones.findIndex(
        (data: any, j: number) =>
          data.mileStoneName === this.listMilestones[index].mileStoneName &&
          j !== index
      );
      return checkMilestoneName <= -1;
    }
    return true;
  }

  isMilestoneLimitReachNotSameValid(index: number) {
    if (this.listMilestones[index].mileStoneLimitReach) {
      const checkMilestoneLimitReach = this.listMilestones.findIndex(
        (data: any, j: number) => {
          return (
            (parseInputFloatToFloat(data.mileStoneLimitReach) ===
              parseInputFloatToFloat(
                this.listMilestones[index].mileStoneLimitReach
              ) &&
              j !== index) ||
            (parseInputFloatToFloat(data.mileStoneLimitReach) >
              parseInputFloatToFloat(
                this.listMilestones[index].mileStoneLimitReach
              ) &&
              j < index &&
              this.isMilestoneLimitReachValid(index))
          );
        }
      );
      return checkMilestoneLimitReach <= -1;
    }
    return true;
  }

  isMilestoneLimitReachValid(index: number) {
    if (this.listMilestones[index].mileStoneLimitReach) {
      const minRevenue = parseInputFloatToFloat(this.form.minimumRevenue);
      const maxRevenue = parseInputFloatToFloat(this.form.maximumRevenue);
      const checkMilestoneLimitReach = this.listMilestones.findIndex(() => {
        return (
          parseInputFloatToFloat(
            this.listMilestones[index].mileStoneLimitReach
          ) < minRevenue ||
          parseInputFloatToFloat(
            this.listMilestones[index].mileStoneLimitReach
          ) > maxRevenue
        );
      });
      return checkMilestoneLimitReach <= -1;
    }
    return true;
  }

  get isMaxMilestones() {
    return this.listMilestones.length < 30;
  }

  resetForm() {
    KejarCuanConfigurationController.mutateKejarCuanConfigurationForm(
      new KejarCuanConfigurationForm()
    );
  }
}
</script>

<style scoped>
.img-close-icon {
  height: 1.3rem;
  width: 1.3rem;
  background-image: url("../../assets/svg/x-gray.svg");
}
.img-close-icon:hover {
  background-image: url("../../assets/svg/x-red.svg");
}
</style>
