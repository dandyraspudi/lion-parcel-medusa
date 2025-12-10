<!-- eslint-disable vue/no-parsing-error -->
<template>
  <DetailLayout
    :onBack="goBack"
    :title="$route.meta?.name"
    custom-class="px-0"
    :fullPage="!isEdit"
    v-model:leave-page-confirmation="leavePageConfirmation"
    @leave-page="onLeavePage"
    :verticalSeparator="isEdit"
    :loading="detailEntities.loading"
    :error="!!detailEntities.message"
    :errorType="detailEntities.message"
    :onTryAgain="fetchDetail"
  >
    <template #top-right>
      <div class="inline-flex">
        <LpButton
          text-color="white"
          customClass="w-full py-2.5"
          title="Simpan"
          @click="onSave"
          :disabled="isDisableForm"
        />
      </div>
    </template>
    <template #data>
      <div :class="`px-4 ${isEdit ? 'w-4/5' : 'w-3/5'}`">
        <div class="space-y-6 pb-8">
          <div class="grid grid-cols-2 gap-y-6 gap-x-6">
            <DataWrapper class="col-span-2" label="Nama Kendala" asterisk>
              <LpInput
                v-model="form.name"
                placeholder="Contoh: Kebanjiran Area A"
                v-model:isError="error.errorName"
                minLength="3"
                showMaxLength
                maxLength="20"
                :disabled="isEdit"
              />
            </DataWrapper>
            <DataWrapper label="3LC" asterisk>
              <SelectCity
                status="active"
                class="mt-1.5"
                placeholder="Ketik atau pilih 3LC"
                v-model="form.cityData"
                keyName="code"
                @change="onChangeCity"
                v-model:isError="error.errorCityCode"
                :disabled="isEdit"
              />
            </DataWrapper>
            <DataWrapper label="Kecamatan" asterisk class="relative">
              <MultipleSelectSearch
                class="mt-1.5"
                customDisplayAll="Semua Kecamatan"
                :options="listDistrict"
                v-model="form.districtData"
                v-model:isError="error.errorDistrict"
                :errorDataShow="error.districtData"
                modalTitle="Kota Asal"
                keyName="name"
                keyValue="code"
                :isLoading="isLoadingDistrict"
                placeholder="Ketik atau pilih kecamatan"
                @focus="fetchDistrict"
                @filter="filterDistrict"
                @remove="onRemoveDistrict"
                :isDisabled="!form.cityData.code"
              />
              <div
                v-if="error.districts.length"
                class="absolute rounded-lg border border-red-lp-100 px-4 py-3 bg-red-lp-1300 text-red-lp-100 flex flex-row items-start"
                style="right: -368px; top: 26px; width: 352px;"
              >
                <span class="text-14px">
                  <span class="font-bold">{{ error.districts }}</span> sudah
                  terdaftar. Hapus atau ubah dengan Kecamatan lainnya
                </span>
                <Icons
                  name="icon-x"
                  class="w-12 ml-2 cursor-pointer"
                  @click="error.districts = ''"
                />
              </div>
            </DataWrapper>
            <DataWrapper class="col-span-2" label="Catatan" asterisk>
              <LpInput
                v-model="form.remarks"
                type="textarea"
                v-model:isError="error.errorRemarks"
                placeholder="Masukkan catatan kendala yang sedang terjadi"
                minLength="3"
                showMaxLength
                maxLength="200"
              />
            </DataWrapper>
            <DataWrapper label="Tanggal Mulai" asterisk>
              <DatePicker
                v-model="form.startDate"
                class="my-2"
                :maxDate="isEdit? new Date() : maxDate"
                @selected="form.endDate = ''"
                v-model:isError="error.errorStartDate"
              />
            </DataWrapper>
            <DataWrapper label="Tanggal Berakhir" optional>
              <DatePicker
                v-model="form.endDate"
                class="my-2"
                v-bind="endDateAttributes"
                v-model:isError="error.errorEndDate"
              />
            </DataWrapper>
          </div>
        </div>
      </div>
    </template>
    <template v-if="isEdit" #sub-data>
      <DataWrapper label="Status">
        <ChipsV2 :label="detailData.statusData" />
      </DataWrapper>
      <DataWrapper
        label="Tanggal Dibuat"
        :value="formatDate(form.createdAt)"
        :caption="form.createdBy"
      />
      <DataWrapper
        label="Tanggal Diubah"
        :value="formatDate(form.updatedAt)"
        :caption="form.updatedBy"
      />
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import {
  DistrictsForm,
  ServiceDelayDetail,
  ServiceDelayErrorDetail,
  ServiceDelayFormResponse
} from "@/domain/entities/ServiceDelay";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { DistrictData } from "@/domain/entities/Location";
import { debounce } from "lodash";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { ServiceDelayController } from "@/app/ui/controllers/ServiceDelayController";
import { ServiceDelayApiRequest } from "@/data/payload/api/ServiceDelayApiRequest";
import {
  ErrorMessageEntities,
  ModalMessageEntities
} from "@/domain/entities/MainApp";
import { formatDateNumber } from "@/app/infrastructures/misc/Utils";

@Options({
  beforeRouteLeave(to: any, _: any, next: any) {
    if (this.answerLeavingPage || to.name === "login") {
      this.answerLeavingPage = false;
      next();
    } else {
      this.leavePageConfirmation = true;
      this.nextPath = to.path;
      next(false);
    }
  }
})
export default class ServiceDelayAdd extends Vue {
  get id(): number {
    return Number(this.$route.params?.id);
  }
  get isEdit(): boolean {
    return !!this.id;
  }

  leavePageConfirmation = false;
  saveConfirmation = false;
  nextPath = "";
  answerLeavingPage = false;
  goBack() {
    this.$router.push(
      this.isEdit
        ? `/network/service-delay/${this.id}`
        : "/network/service-delay"
    );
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

  form = new ServiceDelayDetail();
  error = new ServiceDelayErrorDetail();

  detailEntities = new ResponsePayloadV2();
  get detailData(): ServiceDelayDetail {
    return this.detailEntities.data;
  }
  async fetchDetail(): Promise<void> {
    try {
      this.detailEntities.loading = true;
      this.detailEntities = await ServiceDelayController.getDetail(this.id);
      this.form = this.detailEntities.data;
      this.error = new ServiceDelayErrorDetail({
        errorName: !this.form.name,
        errorCityCode: !this.form.cityCode,
        errorDistrict: !this.form.districtData.length && !this.form.allDistrict,
        errorRemarks: !this.form.remarks,
        errorStartDate: !this.form.startDate,
        errorEndDate: !this.form.endDate
      });
      this.form = {
        ...this.form,
        districtData: this.form.allDistrict
          ? [
              {
                name: "Semua Kecamatan",
                code: "All",
              },
            ]
          : this.form.districtData,
      };
    } catch (error) {
      const errorEntities: ErrorMessageEntities = parsingErrorResponse(error);
      this.detailEntities.message = errorEntities.type;
    } finally {
      this.detailEntities.loading = false;
    }
  }
  mounted() {
    if (this.isEdit) {
      this.fetchDetail();
    }
  }

  get maxDate() {
    const today = new Date();
    today.setDate(today.getDate() + 7);
    return today
  }

  onChangeCity(): void {
    this.form.districtData = [];
    this.fetchDistrict("");
  }

  async fetchDistrict(search: string) {
    this.isLoadingDistrict = true;
    await LocationController.getDistrictList({
      search: search,
      status: "active",
      page: 1,
      limit: 20,
      type: "",
      cityCode: this.form.cityData.code,
      cache: true
    });
    this.isLoadingDistrict = false;
  }

  isLoadingDistrict = false;
  get listDistrictExcludeOptions () : DistrictData[] {
    return LocationController.districtData.districtData;
  }

  get listDistrict() {
    const resp = [
      {
        name: "Semua Kecamatan",
        code: "All"
      },
      ...this.listDistrictExcludeOptions
    ];
    return resp;    
  }
  filterDistrict = debounce(async (search: string) => {
    this.fetchDistrict(search);
  }, 250);
  onRemoveDistrict(item: DistrictData): void {
    if (this.isEdit) {
      const findForm = this.form.districtData.find(
        (el: DistrictData) => el.code === item.code
      );
      this.error.removeDistrictData.push(
        new DistrictData({
          ...item,
          sddId: findForm?.sddId,
          status: "REMOVE"
        })
      );
    }
  }

  get endDateAttributes() {
    return {
      minDate: this.form.startDate
        ? new Date(this.form.startDate)
        : this.$moment(new Date(new Date().setHours(0, 0, 0, 0)))
            .add("1", "days")
            .toDate()
    };
  }
  formatDate(date: string): string {
    return formatDate(date);
  }

  get isDisableForm(): boolean {
    return (
      this.error.errorName ||
      this.error.errorCityCode ||
      this.error.errorDistrict ||
      this.error.errorRemarks ||
      this.error.errorStartDate
    );
  }
  get filterDistrictError(): DistrictData[] {
    return this.error.removeDistrictData.filter(
      (item: DistrictData) => item.sddId
    );
  }
  mergeArrays(arr1: DistrictData[], arr2: DistrictData[]): DistrictData[] {
    const mergedArray = [...arr1, ...arr2];
    const map = new Map<string, DistrictData>();

    for (const item of mergedArray) {
      const existingItem = map.get(item.code);
      if (existingItem) {
        if (item.sddId) {
          existingItem.sddId = item.sddId;
        }
        if (item.status !== "REMOVE") {
          existingItem.status = item.status;
        }
      } else {
        map.set(item.code, item);
      }
    }

    return Array.from(map.values());
  }
  async onSave(): Promise<void> {
    MainAppController.showLoading();
    MainAppController.closeErrorMessage();
    this.error.districts = "";

    try {
      let errorDistricts: ServiceDelayFormResponse[] = [];
      if (!this.isEdit) {
        const res = await ServiceDelayController.create(
          new ServiceDelayApiRequest({
            payload: new ServiceDelayDetail({
              ...this.form,
              cityCode: this.form.cityData.code,
              districts: this.form.districtData[0]?.code?.toLowerCase() === "all" ? "" : this.form.districtData
                .map((el: DistrictData) => el.code)
                .join(),
              startDate: formatDateNumber(this.form.startDate),
              endDate: this.form.endDate
                ? formatDateNumber(this.form.endDate)
                : "",
              allDistrict: this.form.districtData[0]?.code?.toLowerCase() === "all"
            })
          })
        );
        errorDistricts = res.data;
      } else {
        const res = await ServiceDelayController.edit(
          new ServiceDelayApiRequest({
            payload: new ServiceDelayDetail({
              ...this.form,
              cityCode: this.form.cityData.code,
              districts: this.form.districtData[0]?.code?.toLowerCase() === "all" ? [] : this.mergeArrays(
                this.form.districtData,
                this.filterDistrictError
              ).map(
                (el: DistrictData) =>
                  new DistrictsForm({
                    sddId: el.sddId,
                    status: !el.status.match(/^remove$/gi) ? "ADD" : el.status,
                    district: new DistrictData({
                      ...el,
                      createdAt: undefined,
                      updateAt: undefined,
                      createdBy: undefined,
                      updatedBy: undefined
                    })
                  })
              ),
              startDate: formatDateNumber(this.form.startDate),
              endDate: this.form.endDate
                ? formatDateNumber(this.form.endDate)
                : "",
              allDistrict: this.form.districtData[0]?.code?.toLowerCase() === "all"
            })
          })
        );
        errorDistricts = res.data;
      }

      this.onErrorDistricts(errorDistricts);
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(
          error,
          `Area Keterlambatan Gagal ${this.isEdit ? "Diubah" : "Dibuat"}`,
          () => this.onSave()
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  onErrorDistricts(errorDistricts: any[]): void {
    if (errorDistricts.length) {
      this.error.districts = errorDistricts
        .map((item: ServiceDelayFormResponse) => item.district.name)
        .join(", ");
      this.error.districtData = errorDistricts.map(
        (item: ServiceDelayFormResponse) =>
          new DistrictData({
            name: item.district.name,
            code: item.district.code
          })
      );
    } else {
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          title: `Area Keterlambatan Berhasil ${
            this.isEdit ? "Diubah" : "Dibuat"
          }`,
          message: this.isEdit
            ? `Perubahan detail “${this.form.name}” telah tersimpan`
            : `Anda berhasil menambahkan ‘${this.form.name}” ke daftar area keterlambatan`,
          textSuccess: "OK",
          onSubmit: this.onCloseSuccess,
          image: "image-modal-success"
        })
      );
    }
  }
}
</script>
