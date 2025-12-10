<template>
  <DetailLayout
    :onBack="goBack"
    :title="title"
    :fullPage="!isDetail && !isEdit"
    :vertical-separator="isDetail"
    :loading="detailEntities.loading"
    :error="!!detailEntities.message"
    :errorType="detailEntities.message"
    :onTryAgain="fetchDetail"
    :subData="subData"
    v-model:leave-page-confirmation="leavePageConfirmation"
    @leave-page="onLeavePage"
  >
    <template #top-right>
      <lp-button
        v-if="!isDetail"
        title="Simpan"
        textColor="white"
        @click="onConfirm"
        :disabled="isDisabled"
      />
    </template>
    <template #data>
      <div class="space-y-6 px-4 w-3/4" :class="{ 'w-11/12': isEdit }">
        <div class="grid grid-cols-2 gap-6">
          <DataWrapper
            label="ID"
            :asterisk="!isDetail"
            class="w-full"
            :value="detailData.id"
          >
            <LpInput v-if="!isDetail" v-model="detailData.id" disabled />
          </DataWrapper>
          <DataWrapper
            label="Nama Denda"
            :asterisk="!isDetail"
            class="w-full"
            :value="detailData.name"
          >
            <LpInput v-if="!isDetail" v-model="detailData.name" disabled />
          </DataWrapper>
          <DataWrapper
            label="Berlaku Untuk"
            :asterisk="!isDetail"
            class="w-full"
            :value="detailData.appliedTo"
          >
            <LpInput v-if="!isDetail" v-model="detailData.appliedTo" disabled />
          </DataWrapper>
          <DataWrapper
            label="Tipe Partner"
            class="w-full"
            :value="detailData.partnerType"
            :asterisk="!isDetail"
          >
            <LpInput
              v-if="!isDetail"
              v-model="detailData.partnerType"
              disabled
            />
          </DataWrapper>
          <DataWrapper
            label="Deskripsi Denda"
            class="w-full col-span-2"
            :value="detailData.description"
            :asterisk="!isDetail"
          >
            <LpInput
              v-if="isEdit"
              v-model="detailData.description"
              type="textarea"
              placeholder="Masukkan deskripsi"
              maxLength="220"
            />
          </DataWrapper>
          <DataWrapper
            label="Persentase Denda H+1"
            :asterisk="!isDetail"
            class="w-full"
            :value="`${formatDecimal(detailData.percentagePenalty)}%`"
            :tooltipDescription="
              isEdit
                ? 'Persentase denda yang dikenakan jika saldo minus lewat dari hari pertama'
                : ''
            "
          >
            <LpInput
              v-if="!isDetail"
              placeholder="Masukkan persentase denda H+1"
              v-model="detailData.percentagePenalty"
              @change="onChangePercentage($event, 'percentagePenalty')"
              :error="errors.percentagePenalty"
              v-bind="errorData"
            />
          </DataWrapper>
          <DataWrapper
            label="Persentase Denda Setelah H+1"
            :asterisk="!isDetail"
            class="w-full"
            :value="`${formatDecimal(detailData.percentageAfterPenalty)}%`"
            :tooltipDescription="
              isEdit
                ? 'Persentase denda yang dikenakan jika saldo minus memasuki hari kedua dan selanjutnya'
                : ''
            "
          >
            <LpInput
              v-if="!isDetail"
              placeholder="Masukkan persentase denda setelah H+1"
              v-model="detailData.percentageAfterPenalty"
              @change="onChangePercentage($event, 'percentageAfterPenalty')"
              :error="errors.percentageAfterPenalty"
              v-bind="errorData"
            />
          </DataWrapper>
          <DataWrapper
            label="Batas Waktu POS Top Up Saldo"
            :asterisk="!isDetail"
            class="w-full"
            :tooltipDescription="isEdit ? 'Berlaku setiap hari ' : ''"
          >
            <span v-if="isDetail">
              {{ cutOffTimeFormat }}
              <span class="text-gray-lp-600">(Setiap Hari)</span>
            </span>
            <Datepicker
              v-else
              v-model="detailData.cutOffTime"
              :showDatePicker="false"
              showTimePicker
              manualInput
              :showChevron="false"
              placeholder="06:00"
              :setDefaultDate="isEdit"
              customClassTime="w-full mt-1.5"
            />
          </DataWrapper>
          <DataWrapper
            label="Total Maks. Saldo Minus Per Kota"
            :asterisk="!isDetail"
            class="w-full"
            :value="maxMinusBalanceFormat"
            :tooltipDescription="
              isEdit
                ? 'Maksimal saldo minus dihitung berdasarkan akumulasi POS di satu kota '
                : ''
            "
          >
            <LpInput
              v-if="!isDetail"
              placeholder="Masukkan total maks. saldo minus per kota"
              v-model="detailData.maxMinusBalance"
              :format="formatInputMoneyWithDecimal"
              prefix="IDR"
              @change="onChangeValue($event, 'maxMinusBalance')"
              :error="errors.maxMinusBalance"
              :errorIcon="false"
              errorCaption="Min. 0"
            />
          </DataWrapper>
          <DataWrapper
            label="Termasuk Hari Minggu & Libur Nasional"
            :asterisk="!isDetail"
            class="w-full"
            :value="includeDayOffFormat"
          >
            <CustomDropdown
              v-if="!isDetail"
              :options="includeDayOffListData"
              v-model:selectedItem="detailData.includeDayOffData"
              placeholder="Termasuk hari minggu & libur nasional"
              class="mt-1.5"
            />
          </DataWrapper>
          <DataWrapper
            label="Tipe Embargo COD"
            :asterisk="!isDetail"
            class="w-full"
            :value="embargoCodTypeFormat"
            customStyleValue="capitalize"
          >
            <MultipleSelectSearch
              v-if="!isDetail"
              :options="embargoCodTypeData"
              v-model="detailData.embargoCodTypeData"
              keyName="name"
              keyValue="value"
              placeholder="Ketik atau pilih tipe embargo COD"
              class="mt-1.5"
              @change="onChangeValue($event, 'embargoCodType')"
              :error="errors.embargoCodType"
              :errorIcon="false"
              errorCaption="Min. 1 tipe"
            />
          </DataWrapper>
          <DataWrapper
            v-if="!isDetail"
            label="Status Denda Saldo Minus"
            class="col-span-2"
          >
            <div class="space-y-2 pt-2">
              <div class="text-12px font-normal text-gray-lp-500 max-w-md">
                Klik tombol di bawah ini untuk mengaktifkan atau menonaktifkan
                status
              </div>
              <Toggle
                @update:modelValue="onClickToggleStatus"
                v-model="detailData.statusData"
                textActive="Aktif"
                textInactive="Tidak Aktif"
              />
            </div>
          </DataWrapper>
        </div>
      </div>
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import formatTimeCustom from "@/app/infrastructures/misc/common-library/FormatTimeCustom";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import formatDecimal from "@/app/infrastructures/misc/common-library/FormatDecimal";
import formatNumber from "@/app/infrastructures/misc/common-library/FormatNumber";
import formatInputDecimal from "@/app/infrastructures/misc/common-library/FormatInputDecimal";
import formatInputMoneyWithDecimal from "@/app/infrastructures/misc/common-library/FormatInputMoneyWithDecimal";
import {
  ErrorMessageEntities,
  OptionsClass,
  SubData
} from "@/domain/entities/MainApp";
import {
  BalanceMinusPenaltyDetail,
  BalanceMinusPenaltyDetailError,
  EMBARGO_COD_TYPE_LIST
} from "@/domain/entities/BalanceMinusPenalty";
import { CONFIRM_LIST_DATA } from "@/domain/entities/MainApp";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { BalanceMinusPenaltyController } from "@/app/ui/controllers/BalanceMinusPenaltyController";
import { BALANCE_MINUS_PENALTY } from "@/app/infrastructures/misc/RolePermission";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { BalanceMinusPenaltyApiRequest } from "@/data/payload/api/BalanceMinusPenaltyApiRequest";

@Options({
  beforeRouteLeave(to: any, _: any, next: any) {
    if (this.isEdit) {
      if (MainAppController.messageModal || to.name === "login") {
        MainAppController.closeMessageModal();
        next();
        this.fetchDetail();
      } else {
        this.leavePageConfirmation = true;
        this.nextPath = to.path;
        next(false);
      }
    } else {
      next();
      this.fetchDetail();
    }
  }
})
export default class FormCourier extends Vue {
  leavePageConfirmation = false;
  nextPath = "";
  onLeavePage() {
    MainAppController.setOpenMessageModal(true);
    this.$router.push(this.nextPath);
  }

  get isEditable(): boolean {
    return checkRolePermission(BALANCE_MINUS_PENALTY.EDIT);
  }

  mounted() {
    this.fetchDetail();
  }

  get id(): number {
    return Number(this.$route.params?.id);
  }
  get isDetail(): boolean {
    return !!(this.$route.name as string)?.match(/detail/i);
  }
  get isEdit() {
    return !!(this.$route.name as string)?.match(/edit/i);
  }
  get title(): string {
    if (this.isDetail) {
      return this.detailData.name;
    }
    return `Ubah ${this.detailData.name}`;
  }
  get subData(): SubData {
    if (this.isDetail) {
      return new SubData({
        status: this.detailData.status,
        isEditable: this.isEditable,
        createdAt: this.detailData.createdAt,
        createdBy: this.detailData.createdBy,
        updatedAt: this.detailData.updatedAt,
        updatedBy: this.detailData.updatedBy,
        goEdit: this.goEdit
      });
    }
    return new SubData();
  }

  detailEntities = new ResponsePayloadV2();
  detailData = new BalanceMinusPenaltyDetail();

  async fetchDetail(): Promise<void> {
    try {
      this.detailEntities.loading = true;
      this.detailEntities = await BalanceMinusPenaltyController.getDetail(
        this.id
      );
      this.detailData = this.detailEntities.data;
    } catch (error) {
      const errorEntities: ErrorMessageEntities = parsingErrorResponse(error);
      this.detailEntities.message = errorEntities.type;
    } finally {
      this.detailEntities.loading = false;
    }
  }
  errors = new BalanceMinusPenaltyDetailError();
  get errorData(): any {
    return {
      errorIcon: false,
      errorCaption: "Min. harus lebih dari 0 dan Maks. 100",
      format: formatDecimal,
      suffix: "%"
    };
  }
  get isDisabled(): boolean {
    return (
      !this.detailData.description ||
      this.errors.percentagePenalty ||
      this.errors.percentageAfterPenalty ||
      this.errors.description ||
      this.errors.cutOffTime ||
      this.errors.maxMinusBalance ||
      this.errors.embargoCodType
    );
  }
  onChangePercentage(value: string, key: string) {
    this.errors[key] =
      !value ||
      !Number(formatNumber(value, { reset: true })) ||
      +formatInputDecimal(value) > 100;
  }
  onChangeValue(value: string, key: string) {
    this.errors[key] = !value || !value?.length;
  }
  formatDecimal(value: string) {
    return formatDecimal(value);
  }
  get cutOffTimeFormat(): string {
    return `${formatTimeCustom({
      date: this.detailData.cutOffTime.toString(),
      isSecond: false
    })} WIB`;
  }
  formatInputMoneyWithDecimal(value: any) {
    return formatInputMoneyWithDecimal(value);
  }
  get maxMinusBalanceFormat(): string {
    return String(
      formatNumber(this.detailData.maxMinusBalance, {
        suffix: "IDR"
      })
    );
  }
  get includeDayOffFormat(): string {
    return this.detailData.includeDayOff ? "Ya" : "Tidak";
  }
  get includeDayOffListData() {
    return CONFIRM_LIST_DATA;
  }
  get embargoCodTypeFormat(): string {
    return this.detailData.embargoCodType.replace(/,/gi, ", ");
  }
  get embargoCodTypeData(): OptionsClass[] {
    return EMBARGO_COD_TYPE_LIST;
  }
  onClickToggleStatus(value: boolean) {
    this.detailData.status = value ? "active" : "inactive";
  }

  goBack() {
    this.$router.push(
      this.isDetail
        ? "/finance/balance-minus-penalty"
        : `/finance/balance-minus-penalty/${this.id}`
    );
  }
  goEdit() {
    this.$router.push(`/finance/balance-minus-penalty/${this.id}/edit`);
  }
  onConfirm() {
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        image: "badge-confirmation-general",
        title: `Simpan Perubahan “${this.detailData.name}”?`,
        message:
          "Pastikan kembali, detail denda saldo minus yang diperbarui sudah benar dan sesuai",
        textCancel: "Kembali",
        onClose: MainAppController.closeMessageModal,
        textSuccess: "Simpan",
        onSubmit: this.onEdit
      })
    );
  }
  async onEdit() {
    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    try {
      await BalanceMinusPenaltyController.edit(
        new BalanceMinusPenaltyApiRequest({
          payload: this.detailData
        })
      );
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          image: "badge-success",
          title: `“${this.detailData.name}” Berhasil Diperbarui`,
          message: "Perubahan detail denda saldo minus telah tersimpan",
          textSuccess: "OK",
          onSubmit: this.goBack,
          imageWidth: "32",
          imageHeight: "32"
        })
      );
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(
          error,
          "Gagal Mengubah Denda Saldo Minus!",
          this.onEdit
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }
}
</script>
