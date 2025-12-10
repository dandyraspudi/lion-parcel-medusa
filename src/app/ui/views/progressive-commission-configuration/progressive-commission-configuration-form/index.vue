<template>
  <DetailLayout
    :onBack="goBack"
    :title="titlePage"
    :loading="loadingDetail"
    :error="errorDetail.isError"
    :errorType="errorDetail.errorType"
    :onTryAgain="fetchDetailCommissionProgressiveConfiguration"
    full-page
    custom-class="px-0"
    :vertical-separator="false"
    v-model:leave-page-confirmation="leavePageConfirmation"
    @leave-page="onLeavePage"
  >
    <template #top-right>
      <div class="inline-flex">
        <lp-button
          text-color="white"
          customClass="w-full py-2.5"
          title="Simpan"
          @click="onSaveForm"
          :disabled="!isFormValid"
        />
      </div>
    </template>
    <template #data>
      <div class="w-10/12 space-y-6 pb-8 px-4">
        <div class="grid grid-cols-2 gap-y-4 gap-x-6">
          <DataWrapper label="Tanggal Mulai">
            <DatePicker
              v-model="form.startDate"
              v-bind="datePickerAttributes"
              class="my-2"
              :disabled="!isFormTypeAdd"
            />
          </DataWrapper>
          <DataWrapper label="Tanggal Berakhir">
            <DatePicker
              class="my-2"
              v-model="form.endDate"
              v-bind="datePickerAttributes"
            />
          </DataWrapper>
          <DataWrapper label="Berlaku Untuk">
            <select-search class="my-2" is-disabled model-value="All POS" />
          </DataWrapper>
        </div>
        <hr />
        <DataWrapper>
          <Title label="Digunakan Untuk" />
          <div class="mt-6 px-3">
            <div class="flex flex-row gap-x-2 lp-checkbox p-field-checkbox">
              <Checkbox
                id="checkbox-forward-commission-detail-shipment-label"
                name="commission-applied-to-label"
                value="shipment"
                v-model="form.commissionAppliedTo"
                @change="onChangeCommissionAppliedTo"
              />
              <label for="checkbox-forward-commission-detail-shipment-label"
                >Shipment</label
              >
            </div>
            <div class="grid grid-cols-4 gap-4 py-3 pl-8">
              <div
                v-for="(option, index) in availableShipmentPrefix"
                :key="option"
                class="gap-x-2 flex flex-row lp-checkbox p-field-checkbox"
                :class="`${index > 5 && index % 3 === 0 && 'col-span-2'}`"
              >
                <Checkbox
                  :id="`checkbox-forward-commission-detail-${option}`"
                  name="commission-applied-to"
                  :value="option"
                  @change="onChangeCommissionShipmentPrefix"
                  v-model="form.commissionShipmentPrefix"
                />
                <label :for="`checkbox-forward-commission-detail-${option}`">{{
                  option
                }}</label>
              </div>
            </div>
            <div
              class="flex flex-row gap-x-2 lp-checkbox p-field-checkbox py-3"
            >
              <Checkbox
                id="checkbox-forward-commission-detail-retail-label"
                name="commission-applied-to-label"
                value="retail"
                v-model="form.commissionAppliedTo"
              />
              <label for="checkbox-forward-commission-detail-shipment-label"
                >Retail</label
              >
            </div>
            <div
              class="flex flex-row gap-x-2 lp-checkbox p-field-checkbox py-3"
            >
              <Checkbox
                id="checkbox-forward-commission-detail-client-label"
                name="commission-applied-to-label"
                value="client"
                v-model="form.commissionAppliedTo"
              />
              <label for="checkbox-forward-commission-detail-shipment-label"
                >Client</label
              >
            </div>
          </div>
        </DataWrapper>
        <hr />
        <div class="space-y-6">
          <Title label="Kalkulasi Perhitungan" />
          <DataWrapper label="Parameter Perhitungan" class="px-3">
            <CustomDropdown
              :options="optionParameter"
              @select="selectParameter"
              placeholder="Pilih parameter perhitungan"
              isCustomWidth
              :selectedItem="form.commissionParameter"
              class="w-full mt-1.5"
            />
          </DataWrapper>
        </div>
        <hr />
        <div class="space-y-4">
          <Title label="Perhitungan Tier" />
          <div class="px-3 flex flex-wrap flex-row">
            <div class="w-3/12 font-semibold text-12px xxl:text-14px">
              Id
            </div>
            <div class="w-4/12 font-semibold text-12px xxl:text-14px">
              Batas Akhir Milestone
            </div>
            <div class="w-4/12 font-semibold text-12px xxl:text-14px">
              Tambahan Komisi
            </div>
          </div>
          <div class="px-3 w-full">
            <div class="border-t"></div>
            <div
              v-for="(config, index) of form.milestones"
              :key="index"
              class="flex flex-wrap flex-row items-start py-6 border-b border-dashed"
            >
              <div class="w-3/12">
                <div class="w-10/12">
                  <lp-input disabled :model-value="index + 1" />
                </div>
              </div>
              <div class="w-4/12">
                <div class="w-10/12">
                  <lp-input
                    :error-icon="false"
                    v-bind="isErrorMilestone(index)"
                    v-model="config.milestone"
                    :format="formatMilestone"
                    prefix="IDR"
                  />
                </div>
              </div>
              <div class="w-4/12">
                <div class="w-10/12">
                  <lp-input
                    :error-icon="false"
                    :error="isErrorCommission(index)"
                    :format="formatCommission"
                    v-model="config.commission"
                    prefix="%"
                  />
                </div>
              </div>
              <div
                v-show="ableToRemoveMilestones"
                @click="removeMilestones(index)"
                class="self-center cursor-pointer ml-3 relative"
              >
                <img src="@/app/ui/assets/svg/x-gray.svg" alt="x" />
              </div>
            </div>
            <div
              v-show="ableToAddMilestones"
              class="flex flex-row justify-between py-4"
            >
              <div
                @click="addMilestones"
                class="cursor-pointer flex gap-3 text-red-lp-300"
              >
                <img
                  src="@/app/ui/assets/svg/plus-active.svg"
                  alt="plus active"
                />
                Tambah Milestone
              </div>
            </div>
          </div>
        </div>
        <hr />
        <DataWrapper label="Syarat & Ketentuan">
          <lp-input
            v-model="form.termsAndConditions"
            :maxLength="2000"
            showMaxLength
            textAreaRows="10"
            type="textarea"
            placeholder="Tulis syarat & ketentuan"
          />
        </DataWrapper>
      </div>
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import Checkbox from "primevue/checkbox";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import {
  formatInputFloat,
  formatInputNumberOnly,
  parseInputFloatToFloat
} from "@/app/infrastructures/misc/Utils";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { FormProgressiveCommissionConfiguration } from "@/domain/entities/ProgressiveCommissionConfiguration";
import { ProgressiveCommissionConfigurationController } from "@/app/ui/controllers/ProgressiveCommissionConfigurationController";
import { SubmitProgressiveCommissionConfigurationRequest } from "@/data/payload/api/ProgressiveCommissionConfigurationApiRequest";

@Options({
  components: {
    DetailLayout,
    Tooltip,
    Checkbox
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (this.answerLeavingPage) {
      next();
    } else {
      this.leavePageConfirmation = true;
      this.nextPath = to.path;
      next(false);
    }
  }
})
export default class ProgressiveCommissionConfigurationForm extends Vue {
  mounted() {
    this.initFormProgressiveCommission();
  }

  loadingDetail = false;
  get errorDetail() {
    return {
      isError: ProgressiveCommissionConfigurationController.isError,
      errorType: ProgressiveCommissionConfigurationController.errorCause
    };
  }
  get detailCommissionProgressive() {
    return ProgressiveCommissionConfigurationController.progressiveCommissionDetail;
  }
  async fetchDetailCommissionProgressiveConfiguration() {
    this.loadingDetail = true;
    const response = await ProgressiveCommissionConfigurationController.getProgressiveCommissionDetail(
      Number(this.$route.params.id)
    );
    this.loadingDetail = false;
    if (response) {
      this.form = new FormProgressiveCommissionConfiguration({
        id: this.detailCommissionProgressive.programId,
        startDate: this.$moment(
          this.detailCommissionProgressive.startDate
        ).toDate(),
        endDate: this.$moment(
          this.detailCommissionProgressive.endDate
        ).toDate(),
        termsAndConditions: this.detailCommissionProgressive.termCondition,
        commissionAppliedTo: this.detailCommissionProgressive.programUsedFor,
        commissionShipmentPrefix: this.detailCommissionProgressive
          .programPrefix,
        commissionParameter: {
          value: this.detailCommissionProgressive.parameterCalculation.join(
            ","
          ),
          name:
            this.optionParameter.find(
              (option: any) =>
                option.value ===
                this.detailCommissionProgressive.parameterCalculation.join(",")
            )?.name || ""
        },
        milestones: this.detailCommissionProgressive.mileStones.map(
          (item: any) => {
            return {
              idMilestone: item.id,
              milestone: this.formatMilestone(item.limit.toString()),
              commission: this.formatCommission(item.commission.toString())
            };
          }
        )
      });
    }
  }

  initFormProgressiveCommission() {
    if (this.isFormTypeAdd) {
      this.form = new FormProgressiveCommissionConfiguration();
    } else {
      this.fetchDetailCommissionProgressiveConfiguration();
    }
  }

  form = new FormProgressiveCommissionConfiguration();
  addMilestones() {
    this.form.milestones.push({
      milestone: "",
      commission: ""
    });
  }
  removeMilestones(index: number) {
    this.form.milestones.splice(index, 1);
  }
  formatMilestone(value: string) {
    return formatInputNumberOnly(value);
  }
  isErrorMilestone(index: number) {
    if (index === 0) {
      return {
        error: false
      };
    }
    return {
      error:
        parseInputFloatToFloat(this.form.milestones[index].milestone) <=
        parseInputFloatToFloat(this.form.milestones[index - 1].milestone),
      errorCaption: `Harus lebih besar dari batas akhir milestone sebelumnya`
    };
  }
  formatCommission(value: string) {
    const maxValue = 100;
    if (parseInputFloatToFloat(value) > maxValue) {
      return value.substring(0, value.length - 1);
    }
    return formatInputFloat(value);
  }
  isErrorCommission(index: number) {
    return (
      parseInputFloatToFloat(this.form.milestones[index].commission) < 0 ||
      parseInputFloatToFloat(this.form.milestones[index].commission) > 100
    );
  }

  get datePickerAttributes() {
    return {
      minDate: this.isFormTypeAdd
        ? this.$moment()
            .add("1", "days")
            .toDate()
        : this.$moment(this.form.startDate)
            .add("1", "days")
            .toDate()
    };
  }

  get titlePage() {
    return this.isFormTypeAdd ? "Buat Program" : "Ubah Program";
  }
  get isFormTypeAdd() {
    return this.$route.meta.formType === "add";
  }

  leavePageConfirmation = false;
  saveConfirmation = false;
  nextPath = "";
  answerLeavingPage = false;
  goBack() {
    let path = "/tarif/commission-configuration/progressive-commisson";
    if (!this.isFormTypeAdd) {
      path += `/${this.$route.params.id}`;
    }
    this.$router.push(path);
  }
  onLeavePage() {
    this.answerLeavingPage = true;
    this.$router.push(this.nextPath);
  }
  onCloseSuccess() {
    MainAppController.closeMessageModal();
    this.answerLeavingPage = true;
    this.goBack();
  }

  onSaveForm() {
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        title: this.isFormTypeAdd
          ? "Simpan Informasi Program Baru?"
          : "Simpan Perubahan Terbaru?",
        message: this.isFormTypeAdd
          ? "Program baru yang Anda buat akan tersimpan di Aplikasi"
          : "Perubahan yang Anda berikan akan tersimpan di Aplikasi",
        textCancel: "Tidak",
        textSuccess: "Ya",
        onSubmit: this.isFormTypeAdd
          ? () => this.submitCreateNewProgram()
          : () => this.submitEditProgram(),
        onClose: () => MainAppController.closeMessageModal(),
        image: "leaving-page-illustration"
      })
    );
  }
  async submitCreateNewProgram() {
    MainAppController.closeMessageModal();
    MainAppController.showLoading();
    const response = await ProgressiveCommissionConfigurationController.addProgressiveCommissionConfiguration(
      new SubmitProgressiveCommissionConfigurationRequest({
        startDate: this.form.parsedStartDateToString(),
        endDate: this.form.parsedEndDateToString(),
        termsAndConditions: this.form.termsAndConditions,
        bookingAppliedTo: this.form.parsedAppliedTo(),
        bookingShipmentPrefix: this.form.parsedPrefix(),
        quantifier: this.form.commissionParameter.value,
        tierCalculation: this.form.milestones.map(
          (item: any, index: number) => {
            return {
              ...item,
              idMilestone: index + 1
            };
          }
        )
      })
    );
    MainAppController.closeLoading();
    if (response) {
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          title: "Pembuatan Program Berhasil !",
          message:
            "Program Komisi Progressive yang Anda buat berhasil tersimpan",
          textSuccess: "OK",
          onSubmit: () => this.onCloseSuccess(),
          image: "image-modal-success"
        })
      );
    }
  }
  async submitEditProgram() {
    MainAppController.closeMessageModal();
    MainAppController.showLoading();
    const response = await ProgressiveCommissionConfigurationController.editProgressiveCommissionConfiguration(
      new SubmitProgressiveCommissionConfigurationRequest({
        id: this.form.id,
        startDate: this.form.parsedStartDateToString(),
        endDate: this.form.parsedEndDateToString(),
        termsAndConditions: this.form.termsAndConditions,
        bookingAppliedTo: this.form.parsedAppliedTo(),
        bookingShipmentPrefix: this.form.parsedPrefix(),
        quantifier: this.form.commissionParameter.value,
        tierCalculation: this.form.milestones
      })
    );
    MainAppController.closeLoading();
    if (response) {
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          title: "Perubahan Program Berhasil",
          message:
            "Program Komisi Progressive yang Anda ubah berhasil tersimpan",
          textSuccess: "OK",
          onSubmit: () => this.onCloseSuccess(),
          image: "image-modal-success"
        })
      );
    }
  }
  get isMilestonesValid() {
    for (const index in this.form.milestones) {
      if (
        !this.form.milestones[index].milestone ||
        !this.form.milestones[index].commission
      ) {
        return false;
      }
      if (
        this.isErrorMilestone(Number(index)).error ||
        this.isErrorCommission(Number(index))
      ) {
        return false;
      }
    }
    return true;
  }
  get isFormValid() {
    const validateForm =
      !!this.form.startDate &&
      !!this.form.endDate &&
      !!this.form.termsAndConditions &&
      !!this.form.commissionParameter.value &&
      this.isMilestonesValid;
    if (this.isFormTypeAdd) return validateForm;
    return (
      validateForm && this.detailCommissionProgressive.status === "waiting"
    );
  }

  // commission applied to
  onChangeCommissionAppliedTo() {
    if (this.form.commissionAppliedTo.includes("shipment")) {
      this.form.commissionShipmentPrefix = this.availableShipmentPrefix;
    } else {
      this.form.commissionShipmentPrefix = [];
    }
  }
  onChangeCommissionShipmentPrefix() {
    if (this.form.commissionShipmentPrefix.length) {
      if (!this.form.commissionAppliedTo.includes("shipment")) {
        this.form.commissionAppliedTo = [
          "shipment",
          ...this.form.commissionAppliedTo
        ];
      }
    } else {
      this.form.commissionAppliedTo = this.form.commissionAppliedTo.filter(
        (appliedTo: string) => appliedTo !== "shipment"
      );
    }
  }
  get availableShipmentPrefix() {
    return [
      "AG",
      "AI",
      "DO",
      "TKP01",
      "AD",
      "ACA",
      "T1",
      "AO",
      "ACB",
      "TKLP",
      "AP",
      "ACR",
      "B1",
      "AS",
      "CCR",
      "B2",
      "TKP"
    ];
  }

  // commission parameter
  optionParameter = [
    { name: "Publish Rate", value: "publish_rate" },
    {
      name: "Publish Rate + Shipping Surcharge",
      value: "publish_rate,shipping_surcharge"
    },
    {
      name: "Publish Rate + Shipping Surcharge + Origin Forward Rate",
      value: "publish_rate,shipping_surcharge,origin_forward_rate"
    },
    {
      name: "Publish Rate + Shipping Surcharge + Destination Forward Rate",
      value: "publish_rate,shipping_surcharge,destination_forward_rate"
    },
    {
      name:
        "Publish Rate + Shipping Surcharge + Origin Forward Rate + Destination Forward Rate",
      value:
        "publish_rate,shipping_surcharge,origin_forward_rate,destination_forward_rate"
    }
  ];
  selectParameter(item: any) {
    if (this.form.commissionParameter.value === item.value) {
      this.form.commissionParameter = {
        name: "",
        value: ""
      };
    } else {
      this.form.commissionParameter = item;
    }
  }

  get ableToAddMilestones() {
    if (this.isFormTypeAdd) {
      return this.form.milestones.length < 5;
    }
    return (
      this.form.milestones.length < 5 &&
      this.detailCommissionProgressive.status === "waiting"
    );
  }
  get ableToRemoveMilestones() {
    if (this.isFormTypeAdd) {
      return this.form.milestones.length > 1;
    }
    return (
      this.form.milestones.length > 1 &&
      this.detailCommissionProgressive.status === "waiting"
    );
  }
}
</script>
<style scoped>
.lp-checkbox ::v-deep(.p-checkbox .p-checkbox-box) {
  border-color: #e0e0e0 !important;
}
.lp-checkbox ::v-deep(.p-checkbox .p-checkbox-box.p-highlight) {
  background-color: #B82025 !important;
  border-color: #B82025 !important;
}
.lp-checkbox ::v-deep(.p-checkbox .p-checkbox-box.p-disabled) {
  background-color: #a7a8aa !important;
}
</style>
