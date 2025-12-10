<template>
  <DetailLayout
    :on-back="onBack"
    :title="`${isEditPage ? 'Ubah konfigurasi' : 'Buat Konfigurasi Baru'}`"
    :vertical-separator="false"
    :loading="apiDetailData.loading"
    :error="!!apiDetailData.errorType"
    :error-type="apiDetailData.errorType"
  >
    <template #top-right>
      <div class="inline-flex">
        <button-fill
          title="Simpan"
          class="bg-red-lp-300 px-8"
          :is-disabled="!isFormValid || isLoadingSubmit"
          @click="
            () => {
              isEditPage ? onConfirmEdit() : onSubmit();
            }
          "
        />
      </div>
    </template>
    <template #data>
      <main class="w-full">
        <section class="w-full">
          <Title label="Detail Informasi" />
          <div class="flex flex-row mt-6 w-full mb-8">
            <DataWrapper
              class="w-full mr-6"
              label="Nama konfigurasi jadwal"
              asterisk
              style="flex: 1;"
            >
              <lp-input
                v-model="form.name"
                placeholder="Cth : Pick Up JABODETABEK"
                :max-length="50"
              />
            </DataWrapper>
            <DataWrapper
              class="w-full mr-4"
              label="Referensi klien"
              asterisk
              style="flex: 1;"
            >
              <SelectSearch
                class="mt-1.5 h-10 client-ref"
                :class="[{ disabled: isEditPage || isClientBranch }]"
                :options="clientOptions"
                v-model="form.clientId"
                :is-server-side="true"
                :is-loading="clientController.isLoading"
                :key-value="'name'"
                placeholder="Pilih referensi klien"
                :is-disabled="isClientBranch || isEditPage"
                @filter="onSearchClient"
                @change="onSelectClient"
              />
            </DataWrapper>
            <DataWrapper
              class="w-full"
              label="3LC Pick Up"
              asterisk
              style="flex: 1;"
            >
              <Select
                class="mt-1.5 lettercode-select"
                custom-class="mr-0"
                :data-select="letterCodeOptions"
                :value="form.cityId"
                :isDisabled="true"
              />
            </DataWrapper>
          </div>
          <PickupCorporateAddressSection
            v-if="!apiDetailData.loading"
            ref="PickupCorporateAddressSection"
            :is-internal="isAdmin"
            :is-edit="isEditPage"
            :client-id="Number(form.clientId.value)"
            @onClickTambahAlamat="onClickTambahAlamat"
            @onAddressListUpdated="onAddressListUpdated"
            @onClickPilihAlamatLain="onClickPilihAlamatLain"
          />
          <DataWrapper label="Catatan untuk kurir" class="mb-8" optional>
            <lp-input
              v-model="form.courierNote"
              placeholder="Masukkan catatan Anda untuk kurir"
              type="textarea"
              text-area-rows="3"
              :max-length="255"
              show-max-length
            />
          </DataWrapper>
        </section>
        <section class="w-full">
          <Title label="Armada dan Jadwal" class="mb-8" />
          <div class="flex flex-row mb-8">
            <DataWrapper
              class="mr-4"
              label="Tipe armada"
              asterisk
              style="flex: 1;"
            >
              <Select
                class="mt-2"
                :data-select="transportTypeOptions"
                :value="form.transportType"
                :is-open-menu="isTransportTypeSelectOpen"
                :on-open-select="
                  () => {
                    isTransportTypeSelectOpen = true;
                  }
                "
                :on-close-select="
                  () => {
                    isTransportTypeSelectOpen = false;
                  }
                "
                :on-choose-select="
                  (_name, val) => {
                    form.transportType = val;
                  }
                "
              />
            </DataWrapper>
            <DataWrapper label="Jenis Pengiriman" asterisk style="flex: 1;">
              <MultipleSelectProduct
                class="mt-2"
                v-model="form.serviceCode"
                status="active"
                disabledJumboPackH2h="true"
                :note-for-bosspack="true"
                :disabled-bosspack="disabledBosspack"
              />
            </DataWrapper>
          </div>
          <div class="flex flex-row w-full mb-8">
            <DataWrapper
              class="mr-6"
              label="Estimasi Tonase"
              asterisk
              style="flex: 1;"
            >
              <lp-input
                v-model="form.estimateTotalTonase"
                placeholder="Masukkan estimasi tonase"
                suffix="kg"
                type="number"
              />
            </DataWrapper>
            <DataWrapper label="Estimasi jumlah koli" asterisk style="flex: 1;">
              <lp-input
                v-model="form.estimateTotalKoli"
                placeholder="Masukkan estimasi koli"
                type="number"
              />
            </DataWrapper>
          </div>
          <div class="flex flex-row mb-8 w-full">
            <DataWrapper
              class="mr-6"
              label="Tanggal mulai Pick Up"
              asterisk
              style="flex: 1;"
            >
              <DatePicker
                class="mt-2"
                v-model="form.start"
                :min-date="minDate"
                @selected="onSelectStartDate"
              />
            </DataWrapper>
            <DataWrapper
              label="Tanggal berakhir Pick Up"
              style="flex: 1;"
              asterisk
            >
              <div>
                <DatePicker
                  class="mt-2"
                  v-model="form.end"
                  :min-date="minDate"
                  :is-error="!isEndDateMoreThanStartDate"
                />
                <div
                  v-if="!isEndDateMoreThanStartDate"
                  style="color: #b82025 !important;"
                >
                  Tanggal berakhir Pick Up tidak boleh kurang dari Tanggal mulai
                  Pick Up
                </div>
              </div>
            </DataWrapper>
          </div>
          <Repetable
            class="mb-8"
            :days-value="form.repeatDays"
            :interval-value="form.intervalWeek"
            @set-interval="
              (val) => {
                form.intervalWeek = val;
              }
            "
            @set-days="
              (val) => {
                form.repeatDays = val;
              }
            "
          />
          <div class="flex flex-row w-full items-end">
            <DataWrapper
              class="relative mr-6"
              label="Jam Pick Up"
              asterisk
              style="flex: 1;"
            >
              <TimeRangePickerV2
                class="mt-2"
                v-model="form.time"
                placeholder="Minimal 4 jam dari waktu permintaan"
              />
              <div class="text-gray-lp-500 mt-1">
                Maksimal Pick Up dijemput jam 16.00 WIB
              </div>
            </DataWrapper>
            <div style="flex: 1;">
              <div
                v-if="form.start && form.time"
                class="flex flex-row bg-red-lp-100 rounded-lg p-2 text-sm font-semibold text-white items-center"
                style="width: fit-content;"
              >
                <img
                  class="mr-2"
                  src="@/app/ui/assets/svg/ill_badge_request_pickup.svg"
                  alt="request-pickup"
                />
                {{ pickupTimeLabel }}
              </div>
            </div>
          </div>
        </section>

        <!-- MODAL SUCCESS -->
        <Modal
          v-if="showModalSuccess"
          v-bind="modalMessageEntities"
          custom-width="430px"
        >
          <template #custom>
            <section>
              <h5 class="text-sm font-semibold text-gray-lp-300 mb-2">
                "{{ form.clientId.name }}" berhasil
                {{ isEditPage ? "diperbarui" : "dibuat" }}
              </h5>
              <p class="text-xs text-gray-lp-800 mb-2">
                {{ isEditPage ? "Perubahan" : "Permintaan" }} konfigurasi jadwal
                baru Pick Up telah {{ isEditPage ? "tersimpan" : "dibuat" }}.
              </p>
            </section>
            <section
              class="border border-gray-lp-200 rounded-lg p-3 text-sm text-gray-lp-300"
            >
              <div class="flex flex-row justify-between items-baseline mb-2">
                <div class="flex w-full flex-row justify-start">
                  Tipe Armada
                </div>
                <div class="font-semibold flex flex-row justify-end w-full">
                  {{ pickupScheduleSuccessModalData.transportType }}
                </div>
              </div>
              <div class="flex flex-row justify-between items-baseline mb-2">
                <div class="flex w-full flex-row justify-start">
                  Jenis Pengiriman
                </div>
                <div
                  class="font-semibold flex flex-row justify-end w-full text-right"
                >
                  {{ pickupScheduleSuccessModalData.serviceCodes }}
                </div>
              </div>
              <div class="flex flex-row justify-between items-baseline mb-2">
                <div class="flex w-full flex-row justify-start">
                  Tanggal Mulai Pickup
                </div>
                <div class="font-semibold flex flex-row justify-end w-2/3">
                  {{ pickupScheduleSuccessModalData.start }}
                </div>
              </div>
              <div class="flex flex-row justify-between items-baseline mb-2">
                <div class="flex w-full flex-row justify-start">
                  Tanggal Berakhir Pickup
                </div>
                <div class="font-semibold flex flex-row justify-end w-2/3">
                  {{ pickupScheduleSuccessModalData.end }}
                </div>
              </div>
              <div class="flex flex-row justify-between items-baseline mb-2">
                <div class="flex w-full flex-row justify-start">Pickup</div>
                <div class="font-semibold flex flex-row justify-end w-full">
                  {{ pickupScheduleSuccessModalData.pickupInterval }} Minggu
                  Sekali
                </div>
              </div>
              <div class="flex flex-row justify-between items-baseline mb-2">
                <div class="flex w-full flex-row justify-start">
                  Hari Pickup
                </div>
                <div
                  class="font-semibold flex flex-row justify-end w-full text-right"
                >
                  {{ pickupScheduleSuccessModalData.pickupRepeatDays }}
                </div>
              </div>
              <div class="flex flex-row justify-between items-baseline mb-2">
                <div class="flex w-full flex-row justify-start">Jam Pickup</div>
                <div class="font-semibold flex flex-row justify-end w-full">
                  {{ pickupScheduleSuccessModalData.timePickup }}
                </div>
              </div>
            </section>
          </template>
          <template #custom-button>
            <div class="w-36">
              <lp-button
                class="text-white"
                is-width-full
                font-bold
                title="OK"
                @click="onCloseModalSucces"
              />
            </div>
          </template>
        </Modal>
        <!-- END MODAL SUCCESS -->

        <!-- MODAL FAILED -->
        <Modal v-if="showModalFailed" v-bind="modalErrorMessageEntities">
          <template #custom-button>
            <div class="w-full flex flex-row items-center">
              <div class="w-36 mr-4">
                <button-outline
                  is-width-full
                  font-bold
                  title="Kembali"
                  @click="
                    () => {
                      showModalFailed = false;
                    }
                  "
                />
              </div>
              <div class="w-36">
                <lp-button
                  class="text-white"
                  is-width-full
                  font-bold
                  title="Ulangi"
                  @click="onSubmit"
                />
              </div>
            </div>
          </template>
        </Modal>
        <!-- END MODAL FAILED -->

        <!-- MODAL CONFIRM -->
        <Modal v-if="showModalConfirm" v-bind="modalConfirmEntities">
          <template #custom-button>
            <div class="w-full flex flex-row items-center">
              <div class="w-36 mr-4">
                <button-outline
                  is-width-full
                  font-bold
                  title="Kembali"
                  @click="
                    () => {
                      showModalConfirm = false;
                    }
                  "
                />
              </div>
              <div class="w-36">
                <lp-button
                  class="text-white"
                  is-width-full
                  font-bold
                  title="Simpan"
                  @click="onSubmit"
                />
              </div>
            </div>
          </template>
        </Modal>

        <!-- MODAL SAVED ADDRESS LIST -->
        <SavedAddressList
          v-if="isSavedAddressListOpen"
          v-model:isShown="isSavedAddressListOpen"
          @selectAddress="onSelectAddress"
          @updateDefaultAddress="updateListPickupCorporateAddress(false)"
          @addressDeleted="updateListPickupCorporateAddress(true)"
          :clientId="Number(form.clientId.value)"
          :selectedAddress="selectedAddress"
        />

        <!-- MODAL ADD ADDRESS -->
        <ModalAddNewAddress
          formType="add"
          v-show="isAddAddressOpen"
          :isVisible="isAddAddressOpen"
          :onClose="onClickTambahAlamat"
          @onSuccess="onSuccessTambahAlamat"
          :clientId="Number(form.clientId.value)"
          :forceDefault="true"
        />
      </main>
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import {
  ApiRequestList,
  ErrorMessageEntities,
  ModalMessageEntities,
  OptionsClass,
} from "@/domain/entities/MainApp";
import { Options, Vue } from "vue-class-component";
import Geolocation from "../geolocation/index.vue";
import Repetable from "../repeatable/index.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { ClientController } from "@/app/ui/controllers/ClientController";
import { CnManifestController } from "@/app/ui/controllers/CnManifestController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { debounce } from "lodash";
import { PickupScheduleFormApiRequest } from "@/data/payload/api/PickupScheduleApiRequest";
import {
  CLIENT_ERROR,
  formatDate,
  formatDateNormal,
  parsingErrorResponse,
} from "@/app/infrastructures/misc/Utils";
import { PickupScheduleController } from "@/app/ui/controllers/PickupScheduleController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import {
  PickupCorporateAddress,
  PickupSchedule,
} from "@/domain/entities/PickupSchedule";
import {
  configDates,
  configDay,
} from "@/app/infrastructures/misc/common-library/modules/Date";
import { DistrictData } from "@/domain/entities/Location";
import { ApiStateData } from "@/domain/entities/Api";
import { CourierManagementController } from "@/app/ui/controllers/CourierManagementController";
import { ApiRequestCourierVehicleList } from "@/data/payload/api/CourierManagementApiRequest";
import PickupCorporateAddressSection from "@/app/ui/views/pickup/components/pickup-corporate-address-section.vue";
import ModalAddNewAddress from "../modal-add-new-address/index.vue";
import SavedAddressList from "@/app/ui/views/pickup/components/saved-address-list/index.vue";

@Options({
  components: {
    Geolocation,
    Repetable,
    PickupCorporateAddressSection,
    ModalAddNewAddress,
    SavedAddressList,
  },
})
export default class ScheduleConfigForm extends Vue {
  controller = PickupScheduleController;
  accountController = AccountController;
  cnManifestController = CnManifestController;
  clientController = ClientController;
  locationController = LocationController;
  courierManagementController = CourierManagementController;

  isTransportTypeSelectOpen = false;
  isLoadingSubmit = false;
  modalMessageEntities = new ModalMessageEntities();
  modalErrorMessageEntities = new ErrorMessageEntities();
  showModalSuccess = false;
  showModalFailed = false;
  showModalConfirm = false;
  pickupScheduleData = new PickupSchedule();
  modalConfirmEntities = new ModalMessageEntities({
    image: "badge-confirmation-general",
    title: "Simpan perubahan konfigurasi jadwal Pick Up?",
    message: "Pastikan data yang Anda masukkan sudah benar.",
  });
  apiDetailData = new ApiStateData();
  isAddAddressOpen = false;

  form = {
    name: "",
    clientId: new OptionsClass({}),
    cityId: "",
    courierNote: "",
    transportType: "",
    serviceCode: [] as string[],
    estimateTotalKoli: "",
    estimateTotalTonase: "",
    start: "",
    end: "",
    time: "",
    cityTimezone: "",
    intervalWeek: 1,
    repeatDays: [] as string[],
  };

  letterCodeOptions = [new OptionsClass({ name: "-", value: "" })];
  transportTypeOptions = [
    new OptionsClass({ name: "Pilih tipe armada", value: "" }),
  ];
  isLoadingAutofill = false;
  startDate = this.form.start;
  isSavedAddressListOpen = false;
  listDataSavedAddress: PickupCorporateAddress[] = [];

  get isEditPage() {
    return this.$route.name === "pickup-scheduled-edit";
  }

  get isClientBranch() {
    return this.accountController.accountData.isClientBranchAccount;
  }

  get isClientParent() {
    return this.accountController.accountData.isClientParentAccount;
  }

  get isAdmin() {
    return this.accountController.accountData.isInternalAccount;
  }

  get parentId() {
    return this.accountController.accountData.account_type_detail.id;
  }

  get minDate() {
    return new Date(new Date().setDate(new Date().getDate() + 1));
  }

  get clientOptions() {
    if (this.isClientParent) {
      const options = this.clientController.clientData.data.map((client) => {
        return new OptionsClass({
          name: client.companyName,
          value: client.id.toString(),
        });
      });

      return options;
    }
    if (this.isAdmin) {
      const options = this.clientController.clientMappingData.map((client) => {
        return new OptionsClass({
          name: client.clientName,
          value: client.clientId.toString(),
          code: client.clientOriginCity.split("-")[0],
        });
      });

      return options;
    }

    return [];
  }

  get isEndDateMoreThanStartDate(): boolean {
    return this.form.end
      ? new Date(this.form.end) >= new Date(this.form.start)
      : true;
  }

  get listPickupCorporateAddress(): PickupCorporateAddress[] {
    return PickupScheduleController.listPickupCorporateAddress;
  }
  get selectedAddress(): PickupCorporateAddress {
    return PickupScheduleController.selectedAddress;
  }

  get isFormValid(): boolean {
    const { pcaDistrictId, pcaAddress, pcaLatlon } = this.selectedAddress;
    return (
      !!this.form.name &&
      !!this.form.clientId.value &&
      !!pcaDistrictId &&
      !!this.form.cityId &&
      !!pcaAddress &&
      !!pcaLatlon &&
      !!this.form.transportType &&
      !!this.form.serviceCode.length &&
      !!this.form.start &&
      !!this.form.end &&
      !!this.form.time &&
      !!this.form.repeatDays.length &&
      this.isEndDateMoreThanStartDate
    );
  }

  get pickupScheduleSuccessModalData() {
    return {
      transportType: this.form.transportType,
      serviceCodes: this.form.serviceCode.join(", "),
      start: this.form.start
        ? formatDateNormal(this.form.start, "D MMMM YYYY")
        : "-",
      end: this.form.end ? formatDateNormal(this.form.end, "D MMMM YYYY") : "-",
      pickupInterval: this.form.intervalWeek || 1,
      pickupRepeatDays: this.form.repeatDays
        .map((day) => configDay(day))
        .join(", "),
      timePickup: this.form.time
        ? `${formatDate(this.form.time, "HH:mm")} ${
            configDates(this.form.cityTimezone).id
          }`
        : "-",
    };
  }

  get id() {
    return this.$route.params.id;
  }

  get pickupTimeLabel(): string {
    return `Barang dipickup tanggal ${formatDateNormal(
      this.startDate,
      "DD MMMM YYYY"
    )} - ${this.form.time}`;
  }

  created(): void {
    if (this.isEditPage) {
      this.apiDetailData.loading = true;
    }
  }

  mounted(): void {
    this.fetchClientOptions("");
    this.fetchVehicles("");

    if (this.isEditPage) {
      this.fetchDetail();
    } else {
      if (this.isClientBranch) {
        this.setAutofill(
          this.accountController.accountData.account_type_detail.id
        );
      }
    }
  }

  unmounted() {
    PickupScheduleController.setSelectedAddressPickupCorporateAddress(
      new PickupCorporateAddress()
    );
  }

  get loading() {
    return this.apiDetailData.loading || MainAppController.loadingModal;
  }

  fetchDetail(): void {
    this.apiDetailData.loading = true;
    this.controller
      .getDetailPickupSchedule(this.id)
      .then(async (res) => {
        this.startDate = res.pickupScheduleNextRun;
        this.fetchClientOptions(res.pickupScheduleClientName);

        const clientId = new OptionsClass({
          name: res.pickupScheduleClientName,
          value: res.pickupScheduleClientId.toString(),
          code: this.accountController.accountData.account_location.city_code,
        });
        this.letterCodeOptions = [
          new OptionsClass({
            name: res.pickupScheduleCityId,
            value: res.pickupScheduleCityId,
          }),
        ];
        this.form = {
          ...this.form,
          clientId: clientId,
          cityId: res.pickupScheduleCityId,
          cityTimezone: res.pickupScheduleCityTimezone,
          courierNote: res.pickupScheduleCourierNote,
          end: res.pickupScheduleEnd,
          start: res.pickupScheduleStart,
          estimateTotalKoli: res.pickupScheduleEstTotalKoli.toString(),
          estimateTotalTonase: res.pickupScheduleEstTotalTonase.toString(),
          intervalWeek: res.pickupScheduleIntervalWeek,
          name: res.pickupScheduleName,
          repeatDays: res.pickupScheduleRepeatDays.split(","),
          serviceCode: res.pickupScheduleServiceCodes.split(","),
          time: res.pickupScheduleTime,
          transportType: res.pickupScheduleTransportType,
        };

        PickupScheduleController.setSelectedAddressPickupCorporateAddress(
          res.pickupCorporateAddress
        );
      })
      .catch((error) => {
        this.apiDetailData.errorType =
          parsingErrorResponse(error).type === "internet-error"
            ? "internet"
            : parsingErrorResponse(error).type;
      })
      .finally(() => {
        this.apiDetailData.loading = false;
      });
  }

  fetchClientOptions(search: string): void {
    if (this.isAdmin) {
      this.clientController._onGetCLientMappingList({
        isBranch: true,
        isParent: false,
        limit: 10,
        page: 1,
        search,
      });
    }

    if (this.isClientParent) {
      this.clientController._onGetList({
        clientParentId: this.accountController.accountData.account_type_detail
          .id,
        limit: 10,
        page: 1,
        search,
        status: "",
      });
    }
  }

  fetchDistricts(search: string, cityCode = "", limit = 10) {
    return new Promise((resolve) => {
      this.locationController
        .getDistrictList({
          page: 1,
          limit: limit,
          search,
          status: "active",
          cache: true,
          cityCode: cityCode,
          excludeCountry: "",
          type: "",
        })
        .then((res) => resolve(res));
    });
  }

  fetchVehicles(search = "") {
    this.courierManagementController
      .getListVehicle(new ApiRequestCourierVehicleList({ search }))
      .then((res) => {
        this.transportTypeOptions = res.data.map(
          (item: { id: number; vehicle_name: string }) => {
            return new OptionsClass({
              name: item.vehicle_name,
              value: item.vehicle_name,
            });
          }
        );
        this.transportTypeOptions.unshift(
          new OptionsClass({ name: "Pilih tipe armada", value: "" })
        );
      });
  }

  onSearchDistricts = debounce((search: string) => {
    this.fetchDistricts(search);
  }, 500);

  onSearchClient = debounce((search: string) => {
    this.fetchClientOptions(search);
  }, 500);

  onSelectDistrict(item: OptionsClass): void {
    if (item.value) {
      this.form.cityTimezone = item.code || "";
    } else {
      this.form.cityTimezone = "";
    }
  }

  async onSelectClient(value: OptionsClass) {
    if (value?.value) {
      // set autofill
      this.setAutofill(Number(value.value));

      PickupScheduleController.setSelectedAddressPickupCorporateAddress(
        new PickupCorporateAddress({
          ...this.selectedAddress,
          pcaClientId: Number(value?.value),
        })
      );

      if (this.isAdmin) {
        this.updateListPickupCorporateAddress();
      }
    } else {
      this.form.cityId = "";
      this.letterCodeOptions = [new OptionsClass({ name: "-", value: "" })];
    }
  }
  onConfirmEdit(): void {
    this.showModalConfirm = true;
  }

  onBack(): void {
    if (this.isEditPage) {
      this.$router.push(`/pickup/scheduled-pickup/${this.id}`);
    } else {
      this.$router.push("/pickup/schedule-list");
    }
  }

  async onSubmit(): Promise<void> {
    this.showModalFailed = false;
    this.showModalSuccess = false;
    this.showModalConfirm = false;
    const parentId = this.isClientParent
      ? this.accountController.accountData.account_type_detail.id
      : 0;

    const {
      pcaId,
      pcaAddress,
      pcaLatlon,
      pcaDistrict: { code },
    } = this.selectedAddress;

    const payload = new PickupScheduleFormApiRequest({
      psName: this.form.name,
      psClientId: Number(this.form.clientId.value),
      psClientParentId: parentId,
      psDistrictId: String(code),
      psCityId: this.form.cityId,
      psPcaId: pcaId,
      psAddress: pcaAddress,
      psGeoloc: pcaLatlon,
      psCourierNote: this.form.courierNote,
      psTransportType: this.form.transportType,
      psServiceCodes: this.form.serviceCode.join(","),
      psStart: formatDateNormal(this.form.start, "YYYY-MM-DD"),
      psEnd: this.form.end ? formatDateNormal(this.form.end, "YYYY-MM-DD") : "",
      psIntervalWeek: this.form.intervalWeek || 1,
      psRepeatDays: this.form.repeatDays.join(","),
      psEstimateTotalKoli: Number(this.form.estimateTotalKoli),
      psEstimateTotalTonase: Number(this.form.estimateTotalTonase),
      psTime: this.form.time,
      psCityTimezone: this.form.cityTimezone,
    });

    try {
      MainAppController.showLoading();
      this.isLoadingSubmit = true;
      if (this.isEditPage) {
        await this.controller.updatePickupSchedule({
          payload,
          id: Number(this.id),
        });
      } else {
        await this.controller.createPickupSchedule(payload);
      }
      this.modalMessageEntities = {
        ...this.modalMessageEntities,
        image: "badge-success",
      };
      this.showModalSuccess = true;
    } catch (error) {
      const message = error.response.data.message;
      this.modalErrorMessageEntities = new ErrorMessageEntities({
        type: CLIENT_ERROR,
        title: `"${this.form.clientId.name}" gagal ${
          this.isEditPage ? "diperbarui" : "dibuat"
        }`,
        message:
          typeof message === "string"
            ? "Permintaan konfigurasi jadwal baru Pick Up gagal dibuat. Cek & coba kembali."
            : message.id,
        onTryAgain: this.onSubmit,
        isFailed: true,
        buttonSuccessText: "Ulangi",
      });
      this.showModalFailed = true;
    } finally {
      this.isLoadingSubmit = false;
      MainAppController.closeLoading();
    }
  }

  onCloseModalSucces(): void {
    this.showModalSuccess = false;
    this.$router.push("/pickup/schedule-list");
  }

  async setAutofill(clientId: number): Promise<void> {
    try {
      // get detail client
      this.isLoadingAutofill = true;
      const clientDetail = await this.clientController.fetchClientDetail(
        clientId
      );
      // set 3lc options
      this.letterCodeOptions = [
        new OptionsClass({
          name: clientDetail.clientCityCode,
          value: clientDetail.clientCityCode,
        }),
      ];
      const districtResp: DistrictData[] = (await this.fetchDistricts(
        clientDetail.clientDistrictName,
        "",
        100
      )) as DistrictData[];
      // autofill 3lc, address & district
      this.form = {
        ...this.form,
        cityId: clientDetail.clientCityCode,
        clientId: new OptionsClass({
          name: clientDetail.clientName,
          value: clientDetail.clientId.toString(),
        }),
        cityTimezone: districtResp[0].timezone,
      };
    } catch (error) {
      this.isLoadingAutofill = false;
    } finally {
      this.isLoadingAutofill = false;
    }
  }

  onSelectStartDate(): void {
    this.startDate = this.form.start;
  }

  get disabledBosspack() {
    return (
      (new Date().getHours() === 14 && new Date().getMinutes() > 0) ||
      new Date().getHours() > 14
    );
  }

  onClickPilihAlamatLain() {
    this.isSavedAddressListOpen = true;
  }

  onAddressListUpdated(listDataSavedAddress: PickupCorporateAddress[]) {
    this.listDataSavedAddress = listDataSavedAddress;
  }

  onSelectAddress(data: PickupCorporateAddress) {
    PickupScheduleController.setSelectedAddressPickupCorporateAddress(data);
  }

  async updateListPickupCorporateAddress(isSelectAddress = true) {
    await PickupScheduleController.getListPickupCorporateAddress(
      new ApiRequestList({
        clientId: this.isAdmin ? this.form?.clientId?.value : undefined,
        page: 1,
        limit: 50,
        isTotalData: false,
        selectAddress: isSelectAddress,
      })
    );
  }

  onClickTambahAlamat() {
    this.isAddAddressOpen = !this.isAddAddressOpen;
  }

  onSuccessTambahAlamat() {
    this.isAddAddressOpen = false;
    this.updateListPickupCorporateAddress();
  }
}
</script>
<style scoped>
::v-deep .lettercode-select > div > div {
  @apply bg-gray-lp-1500;
}

::v-deep .client-ref.disabled > div {
  @apply bg-gray-lp-1500;
}

::v-deep .client-ref.disabled input {
  @apply bg-gray-lp-1500;
}

::v-deep .client-ref-input.disabled textarea {
  @apply bg-gray-lp-1500;
}
</style>
