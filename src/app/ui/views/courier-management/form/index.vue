<template>
  <DetailLayout
    :onBack="onBack"
    :title="title"
    :fullPage="!isDetail && !isEdit"
    :vertical-separator="isDetail || isEdit"
    :loading="detailEntities.loading"
    :error="!!detailEntities.message"
    :errorType="detailEntities.message"
    :onTryAgain="fetchDetail"
    :subData="subData"
    class="pr-0"
  >
    <template #top-right>
      <lp-button
        v-if="!isDetail"
        @click="onSaveCourier"
        title="Simpan"
        textColor="white"
        :disabled="!isFormValid"
      />
    </template>
    <template #data>
      <div class="space-y-6 px-4 w-3/4" :class="{ 'w-11/12': isEdit }">
        <Title v-if="isDetail || isEdit" label="Detail Kurir" />
        <div class="grid grid-cols-2 gap-6">
          <DataWrapper
            label="Nama kurir"
            :asterisk="!isDetail"
            class="w-full"
            :value="dataCourier.fullname"
          >
            <LpInput
              v-if="!isDetail"
              placeholder="Masukkan nama kurir"
              v-model="dataCourier.fullname"
            />
          </DataWrapper>
          <DataWrapper
            label="No. handphone"
            :asterisk="!isDetail"
            class="w-full"
            :value="dataCourier.phoneNumber"
          >
            <div
              v-if="isDetail"
              class="text-black-lp-300 text-14px inline-flex space-x-2 items-center"
            >
              <span>{{ dataCourier.phoneNumber }}</span>
              <Icons
                name="whatsapp"
                :class="
                  `w-5 ${
                    dataCourier.phoneNumber
                      ? 'text-green-lp-100 cursor-pointer'
                      : 'text-gray-lp-600 cursor-not-allowed'
                  }`
                "
                @click="goToWhatsapp"
              />
            </div>
            <LpInput
              v-else
              placeholder="812345678901"
              :format="formatNumber"
              @change="validatePhone"
              prefix="+62"
              v-model="dataCourier.phoneNumber"
              :errorCaption="errorCaption.phoneNumber"
              :error="error.phoneNumber"
              :disabled="isEdit"
              :disableBackground="isEdit"
            />
          </DataWrapper>
          <DataWrapper
            label="Jenis kurir"
            class="w-full"
            :value="dataCourier.courierType"
            :asterisk="!isDetail"
          >
            <Select
              v-if="!isDetail"
              :onOpenSelect="onOpenSelectCourierType"
              :onCloseSelect="onCloseSelectCourierType"
              :isOpenMenu="isOpenCourierType"
              :onChooseSelect="onSelectCourierType"
              :dataSelect="courierTypeList"
              :value="dataCourier.courierType"
              :isDisabled="partnerData.isDisabled"
              :disabledBackground="partnerData.isDisabled"
              :errorCaption="errorCaption.courierType"
              :isError="error.courierType"
              class="w-full whitespace-no-wrap my-2 z-10"
              customClass="mr-0"
            />
          </DataWrapper>
          <DataWrapper
            label="Informasi jenis kurir"
            class="w-full"
            :value="dataCourier.announcementCourierType"
            :asterisk="!isDetail"
          >
            <Select
              v-if="!isDetail"
              :onOpenSelect="onOpenSelectAnnouncementCourierType"
              :onCloseSelect="onCloseSelectAnnouncementCourierType"
              :isOpenMenu="isOpenAnnouncementCourierType"
              :onChooseSelect="onSelectAnnouncementCourierType"
              :dataSelect="announcementCourierTypeList"
              :value="dataCourier.announcementCourierType"
              :isDisabled="partnerData.isDisabled"
              :disabledBackground="partnerData.isDisabled"
              class="w-full whitespace-no-wrap my-2 z-10"
              customClass="mr-0"
            />
          </DataWrapper>
          <DataWrapper
            label="Tipe kendaraan"
            :asterisk="!isDetail"
            class="w-full"
            :value="vehicleName"
          >
            <Select
              v-if="!isDetail"
              :onOpenSelect="onOpenSelectVehicleType"
              :onCloseSelect="onCloseSelectVehicleType"
              :isOpenMenu="isOpenVehicleType"
              :onChooseSelect="onSelectVehicleType"
              :dataSelect="vehicleTypeList"
              :value="dataCourier.vehicleType"
              :isDisabled="partnerData.isDisabled"
              :disabledBackground="partnerData.isDisabled"
              class="w-full whitespace-no-wrap my-2 z-10"
              customClass="mr-0"
            />
          </DataWrapper>
          <DataWrapper
            label="Plat nomor"
            :asterisk="!isDetail"
            class="w-full"
            :value="dataCourier.vehiclePlate"
          >
            <LpInput
              v-if="!isDetail"
              placeholder="Masukkan plat nomor"
              v-model="dataCourier.vehiclePlate"
              :error="error.vehiclePlate"
              :errorCaption="errorCaption.vehiclePlate"
              :format="formatPlateNumber"
              @update:modelValue="validateVehicleNumber"
            />
          </DataWrapper>
          <DataWrapper
            :label="partnerData.label"
            :asterisk="!isDetail"
            class="w-full"
            :value="dataCourier.partner.name"
          >
            <SelectSearch
              v-if="!isDetail"
              :options="partnerList"
              @filter="filterPartnerList"
              keyName="name"
              keyValue="partnerExternalCode"
              :placeholder="partnerData.placeholder"
              :isLoading="isLoadingPartnerList"
              :isDisabled="partnerData.isDisabled"
              :disabledBackground="partnerData.isDisabled"
              v-model="dataCourier.partner"
              @focus="validateCourierType"
              class="my-2"
            />
          </DataWrapper>
          <DataWrapper
            v-if="!isTruck"
            :label="isEdit ? 'Nama Bank' : 'Bank'"
            :asterisk="!isDetail"
            class="w-full"
            :value="dataCourier.bank.bankName"
          >
            <Select
              v-if="!isDetail"
              :onOpenSelect="onOpenSelectBank"
              :onCloseSelect="onCloseSelectBank"
              :isOpenMenu="isOpenBank"
              :onChooseSelect="onSelectBank"
              :dataSelect="bankList"
              :value="dataCourier.bank.bankId"
              class="w-full whitespace-no-wrap my-2 z-10"
              customClass="mr-0"
            />
          </DataWrapper>
          <DataWrapper
            v-if="
              (isEdit && dataCourier.courierType === 'POS') ||
                (!isDetail &&
                  dataCourier.courierType === 'POS' &&
                  (dataCourier.partner.partnerIsCodDelivery ||
                    dataCourier.courierIsCod))
            "
            label="Bisa pengiriman COD?"
            class="w-full col-span-2"
          >
            <Checkbox
              v-if="!isDetail"
              item="Iya"
              :isSelected="() => dataCourier.courierIsCod"
              keyName="cod"
              :onChooseSelect="onChecked"
            />
          </DataWrapper>
          <DataWrapper
            v-if="isDetail"
            class="w-full col-span-2"
            label="COD"
            :value="dataCourier.courierIsCod ? 'YA' : 'TIDAK'"
          />
          <DataWrapper
            v-if="!isTruck"
            label="Nama pemilik rekening"
            :asterisk="!isDetail"
            class="w-full"
            :value="dataCourier.bank.bankAccountName"
          >
            <LpInput
              v-if="!isDetail"
              placeholder="Masukkan nama pemilik rekening"
              v-model="dataCourier.bank.bankAccountName"
            />
          </DataWrapper>
          <DataWrapper
            v-if="!isTruck"
            label="Nomor rekening"
            :asterisk="!isDetail"
            class="w-full"
            :value="dataCourier.bank.bankAccount"
          >
            <LpInput
              v-if="!isDetail"
              placeholder="Masukkan nomor rekening"
              v-model="dataCourier.bank.bankAccount"
              :error="error.bankAccount"
              :errorCaption="errorCaption.bankAccount"
              @update:modelValue="validateBankAccount"
            />
          </DataWrapper>
          <DataWrapper
            label="Status kurir"
            class="mb-6 col-span-2 border-t-2 mt-2 pt-6"
            v-if="isEdit"
          >
            <div class="space-y-2 pt-2">
              <div class="text-12px font-normal text-gray-lp-500 max-w-md mb-6">
                Anda bisa mengaktifkan status ini kapan saja
              </div>
              <Toggle
                @update:modelValue="onUpdateStatusCourier"
                v-model="courierStatusToggle"
                textActive="Aktif"
                textInactive="Tidak Aktif"
              />
            </div>
          </DataWrapper>
        </div>
        <div v-if="isDetail && eligibleListPerangkat">
          <p class="text-20px font-semibold text-gray-lp-300">
            Perangkat Terhubung
          </p>

          <div
            v-for="(data, index) in dataDeviceCourier"
            :key="index"
            class="py-1"
          >
            <div
              class="flex flex-row justify-between border rounded-lg py-4 p-2 items-center"
            >
              <div
                class="flex flex-row items-center space-x-6 text-gray-lp-300"
              >
                <p class="text-sm">{{ index + 1 }}</p>
                <div class="text-sm">
                  <p class="font-semibold">
                    {{ data.deviceName }} ({{ data.deviceOs }})
                  </p>
                  <p>{{ formatLastActive(data.lastLoginAt) }}</p>
                </div>
              </div>
              <div
                @click="showModalConfirmLogout(data)"
                class="text-sm text-red-lp-100 font-semibold flex flex-row space-x-1 cursor-pointer"
              >
                <img
                  src="@/app/ui/assets/svg/logout-red.svg"
                  class="w-5 h-5 cursor-pointer"
                  alt="logout"
                />
                <p class="cursor-pointer">Hapus</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </DetailLayout>

  <!-- Modal response -->
  <Modal
    v-show="showModal"
    :onSubmit="dialogData.onSuccess"
    :onClose="dialogData?.onClose"
    :title="dialogData.title"
    :message="dialogData.message"
    :image="dialogData.image"
    :textSuccess="dialogData.textSuccess"
    :textCancel="dialogData?.textCancel"
  />
</template>

<script lang="ts">
import {
  checkRolePermission,
  formatInputNumberOnlyV2,
  parsingErrorResponse
} from "@/app/infrastructures/misc/Utils";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { PartnerController } from "@/app/ui/controllers/PartnerController";
import { PosController } from "@/app/ui/controllers/PosController";
import { ClientPartnerOptions } from "@/domain/entities/CnManifest";
import { debounce } from "lodash";
import { Options, Vue } from "vue-class-component";
import { CourierManagementController } from "@/app/ui/controllers/CourierManagementController";
import { ApiRequestCourierManagementCreate } from "@/data/payload/api/CourierManagementApiRequest";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import {
  ErrorMessageEntities,
  OptionsClass,
  SubData
} from "@/domain/entities/MainApp";
import { CourierListDevice, CourierManagementDetail } from "@/domain/entities/CourierManagement";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { COURIER_MANAGEMENT } from "@/app/infrastructures/misc/RolePermission";
import validatePlateNumber from "@/app/infrastructures/misc/common-library/ValidatePlateNumber";
import { ValidateMsisdn } from "@/app/infrastructures/misc/common-library/ValidateInputPhoneNumber";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { FlagsPermissionCourierManagement } from "@/feature-flags/flags-permission-courier-management";
import Checkbox from "@/app/ui/components/check-box/index.vue";
import moment from "moment";

@Options({
  components: {
    Checkbox
  },
  watch: {
    $route(to, from) {
      if (this.isDetail || this.isEdit) {
        this.fetchDetail();
      }
      this.mappingAccountType();
    }
  }
})
export default class FormCourier extends Vue {
  deleteDataSelected = {} as any;

  get isEditable(): boolean {
    let haveAccess = false;
    switch (this.accountType) {
      case "pos":
      case "console":
      case "sub-console":
        haveAccess =
          FlagsMedusa.config_modify_courier_enable.isEnabled() &&
          !this.dataCourier.announcementCourierType.match(/kvp/gi);
        break;

      default:
        haveAccess = true;
        break;
    }
    return haveAccess && checkRolePermission(COURIER_MANAGEMENT.EDIT);
  }

  mounted() {
    if (this.isDetail || this.isEdit) {
      this.fetchDetail();
      this.getDetailListDevice();
    }
    this.mappingAccountType();
  }

  mappingAccountType() {
    switch (this.accountType) {
      case "pos":
        this.dataCourier.courierType = "POS";
        this.dataCourier.announcementCourierType = "POS";
        this.dataCourier.vehicleType = "MOTORCYCLE";
        this.dataCourier.partner = new ClientPartnerOptions({
          partnerExternalCode:
            AccountController.accountData.account_type_detail
              .partnerExternalCode,
          name: AccountController.accountData.account_type_detail.company_name,
          partnerIsCodDelivery:
            AccountController.accountData.account_type_detail
              .partnerIsCodDelivery
        });
        this.partnerData = {
          label: "Nama POS",
          placeholder: "Masukkan nama pos",
          isDisabled: true
        };
        break;
      case "console":
      case "sub-console":
        this.dataCourier.courierType = "TRUCK";
        this.dataCourier.announcementCourierType = "TRUCK";
        this.dataCourier.vehicleType = "TRUCK";
        this.dataCourier.partner = new ClientPartnerOptions({
          partnerExternalCode:
            AccountController.accountData.account_type_detail
              .partnerExternalCode,
          name: AccountController.accountData.account_type_detail.company_name
        });
        this.partnerData = {
          label: "Nama Consolidator",
          placeholder: "",
          isDisabled: true
        };
        break;
      default:
        this.partnerData = {
          label: "Nama POS",
          placeholder: "Masukkan nama pos",
          isDisabled: this.isEdit
        };
        break;
    }
  }

  get id(): string {
    return String(this.$route.params?.id);
  }
  get isDetail(): boolean {
    return !!(this.$route.name as string)?.match(/detail/i);
  }
  get isEdit() {
    return !!(this.$route.name as string)?.match(/edit/i);
  }
  get title(): string {
    if (this.isDetail) {
      return String(this.$route.params?.id);
    } else if (this.isEdit) {
      return "Ubah detail kurir";
    }
    return "Tambah Kurir";
  }

  detailEntities = new ResponsePayloadV2();
  dataCourier = new CourierManagementDetail();
  detailDeviceEntites = new ResponsePayloadV2();
  dataDeviceCourier: any = [];
  modalConfirmLogout = false;

  async getDetailListDevice() {
    try {
      this.detailDeviceEntites.loading = true;
      this.detailDeviceEntites = await CourierManagementController.getDetailListDevice(
        +this.id
      )
      this.dataDeviceCourier = this.detailDeviceEntites.data;
    } catch (error) {
      const errorEntities: ErrorMessageEntities = parsingErrorResponse(error);
      this.detailDeviceEntites.message = errorEntities.type;
    } finally {
      this.detailDeviceEntites.loading = false;
    }
  }
  async fetchDetail(): Promise<void> {
    try {
      this.detailEntities.loading = true;
      this.detailEntities = await CourierManagementController.getDetail(
        +this.id
      );
      this.dataCourier = this.detailEntities.data;
      this.courierStatusToggle = this.detailEntities.data.courierStatus.match(
        /^active/gi
      );
      if (
        this.isEdit &&
        this.dataCourier.announcementCourierType.match(/kvp/i) &&
        this.accountType !== "internal"
      ) {
        this.goToCourierDetail();
      }
    } catch (error) {
      const errorEntities: ErrorMessageEntities = parsingErrorResponse(error);
      this.detailEntities.message = errorEntities.type;
    } finally {
      this.detailEntities.loading = false;
    }
  }
  get subData(): SubData {
    if (this.isDetail) {
      return new SubData({
        status: this.dataCourier.courierStatus,
        // isEditable: this.isEditable,
        isEditable: FlagsMedusa.config_modify_courier_enable.isEnabled(),
        goEdit: () => this.$router.push(`/courier-management/${this.id}/edit`)
      });
    }
    return new SubData({
      status: this.dataCourier.courierStatus
    });
  }

  async logoutDevice() {
    try {
      this.modalConfirmLogout = false;
      this.showModal = false;
      MainAppController.showLoading();
      await CourierManagementController.logoutDevice(
        this.deleteDataSelected.id
      );
      this.fetchDetail();
      this.getDetailListDevice();
      this.$toast.add({
        severity: "success",
        summary: "Perangkat berhasil dihapus",
        iconClosePosition: "start",
        textColor: 'black',
        life: 10000
      });
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(error, "Gagal menghapus perangkat!")
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  showModalConfirmLogout(data: any) {
    this.deleteDataSelected = data;
    this.modalConfirmLogout = true;
    this.showModal = true;
  }

  partnerType = "";
  isOpenCourierType = false;
  isOpenAnnouncementCourierType = false;
  isOpenVehicleType = false;
  isOpenBank = false;
  courierStatusToggle = false;
  courierTypeList = [
    new OptionsClass({
      name: "Pilih tipe kurir",
      value: ""
    }),
    new OptionsClass({
      name: "POS",
      value: "POS"
    }),
    new OptionsClass({
      name: "KVP",
      value: "KVP"
    }),
    new OptionsClass({
      name: "Truck",
      value: "TRUCK"
    })
  ];

  announcementCourierTypeList = [
    new OptionsClass({
      name: "Pilih announcement tipe kurir",
      value: ""
    }),
    new OptionsClass({
      name: "POS",
      value: "POS"
    }),
    new OptionsClass({
      name: "KVP",
      value: "KVP"
    }),
    new OptionsClass({
      name: "Truck",
      value: "TRUCK"
    })
  ];

  vehicleTypeList = [
    new OptionsClass({
      name: "Pilih tipe kendaraan",
      value: ""
    }),
    new OptionsClass({
      name: "Sepeda Motor",
      value: "MOTORCYCLE"
    }),
    new OptionsClass({
      name: "Truck",
      value: "TRUCK"
    })
  ];

  bankList = [
    new OptionsClass({
      name: "Pilih Bank",
      value: ""
    }),
    new OptionsClass({
      name: "BCA",
      value: "BCA"
    }),
    new OptionsClass({
      name: "Maybank",
      value: "MAYBANK"
    }),
    new OptionsClass({
      name: "Mandiri",
      value: "MANDIRI"
    }),
    new OptionsClass({
      name: "BRI",
      value: "BRI"
    })
  ];

  error = {
    phoneNumber: false,
    vehiclePlate: false,
    courierType: false,
    bankAccount: false
  };

  errorCaption = {
    phoneNumber: "Nomor telepon tidak valid, mohon ulangi kembali",
    vehiclePlate: "Plat nomor tidak valid, mohon ulangi kembali",
    bankAccount: "Nomor bank tidak valid, mohon ulangi kembali",
    courierType: "Tipe kurir wajib diisi"
  };

  partnerData = {
    label: "",
    placeholder: "",
    isDisabled: false
  };

  showModal = false;
  isModalConfirmation = false;

  get dialogData() {
    if (this.isModalConfirmation) {
      return {
        title: "Simpan perubahan data kurir?",
        message: "Pastikan detail kurir yang Anda ubah sudah benar.",
        image: "badge-confirmation-general",
        textSuccess: "Simpan",
        textCancel: "Kembali",
        onSuccess: this.onEditCourier,
        onClose: this.onCloseModal
      };
    } else if (this.isEdit) {
      return {
        title: "Data kurir berhasil diperbarui",
        message: "Silakan cek detail kurir yang telah Anda ubah.",
        image: "badge-success",
        textSuccess: "Cek Kurir",
        onSuccess: this.goToCourierDetail
      };
    } else if (this.modalConfirmLogout) {
      return {
        title: "Konfirmasi hapus perangkat",
        message: `Perangkat <b>${this.deleteDataSelected.deviceName} (${this.deleteDataSelected.deviceOs})</b> tidak akan bisa lagi mengakses akun Anda kecuali Anda masuk kembali`,
        image: "badge-confirmation-general",
        textSuccess: "Hapus",
        textCancel: "Batalkan",
        onSuccess: this.logoutDevice,
        onClose: this.onCloseModal
      };
    }
    return {
      title: "Data kurir berhasil ditambah",
      message: "Cek detail kurir yang telah Anda tambahkan.",
      image: "badge-success",
      textSuccess: "Cek Kurir",
      onSuccess: this.goToCourierList
    };
  }

  get accountType() {
    if (AccountController.accountData.account_type === "partner") {
      return AccountController.accountData.account_type_detail.type;
    }
    return AccountController.accountData.account_type;
  }

  get isLoadingPartnerList() {
    return PosController.isLoading;
  }

  get isTruck() {
    return this.dataCourier.courierType.match(/^truck/gi);
  }

  get isFormValid() {
    return (
      !!(
        this.dataCourier.fullname &&
        this.dataCourier.phoneNumber &&
        this.dataCourier.courierType &&
        this.dataCourier.announcementCourierType &&
        this.dataCourier.vehicleType &&
        this.dataCourier.vehiclePlate &&
        this.dataCourier.partner.partnerExternalCode &&
        ((this.dataCourier.bank.bankId &&
          this.dataCourier.bank.bankAccount &&
          this.dataCourier.bank.bankAccountName) ||
          this.isTruck)
      ) &&
      !(
        this.error.phoneNumber ||
        this.error.bankAccount ||
        this.error.courierType ||
        this.error.vehiclePlate
      )
    );
  }

  get vehicleName(): string {
    const vehicle = this.vehicleTypeList.find(
      v => v.value === this.dataCourier.vehicleType
    );
    return vehicle ? vehicle.name : "";
  }

  onUpdateStatusCourier(value: boolean) {
    this.dataCourier.courierStatus = value ? "active" : "inactive";
  }

  onBack() {
    this.isEdit ? this.goToCourierDetail() : this.goToCourierList();
  }

  goToCourierList() {
    this.$router.push("/courier-management");
  }

  goToCourierDetail() {
    this.$router.push(`/courier-management/${this.id}`);
    this.onCloseModal();
    this.fetchDetail();
  }

  onOpenSelectCourierType() {
    this.isOpenCourierType = true;
  }

  onCloseSelectCourierType() {
    this.isOpenCourierType = false;
  }

  onSelectCourierType(key: string, value: string) {
    this.dataCourier.courierIsCod = false;
    switch (value) {
      case "POS":
      case "KVP":
        this.dataCourier.vehicleType = "MOTORCYCLE";
        this.vehicleTypeList = [
          new OptionsClass({
            name: "Pilih tipe kendaraan",
            value: ""
          }),
          new OptionsClass({
            name: "Sepeda Motor",
            value: "MOTORCYCLE"
          })
        ];
        break;
      case "TRUCK":
        this.vehicleTypeList = [
          new OptionsClass({
            name: "Pilih tipe kendaraan",
            value: ""
          }),
          new OptionsClass({
            name: "Truck",
            value: "TRUCK"
          })
        ];
        this.dataCourier.vehicleType = "TRUCK";
        break;
      default:
        this.dataCourier.vehicleType = "";
        this.vehicleTypeList = [
          new OptionsClass({
            name: "Pilih tipe kendaraan",
            value: ""
          }),
          new OptionsClass({
            name: "Sepeda Motor",
            value: "MOTORCYCLE"
          }),
          new OptionsClass({
            name: "Truck",
            value: "TRUCK"
          })
        ];
        break;
    }
    if (value === "POS") {
      this.partnerType = "pos";
    } else {
      this.partnerType = "console";
    }
    this.error.courierType = !value;
    this.dataCourier.courierType = value;
  }

  onOpenSelectAnnouncementCourierType() {
    this.isOpenAnnouncementCourierType = true;
  }

  onCloseSelectAnnouncementCourierType() {
    this.isOpenAnnouncementCourierType = false;
  }

  onSelectAnnouncementCourierType(key: string, value: string) {
    this.dataCourier.announcementCourierType = value;
  }

  onOpenSelectVehicleType() {
    this.isOpenVehicleType = true;
  }

  onCloseSelectVehicleType() {
    this.isOpenVehicleType = false;
  }

  onSelectVehicleType(key: string, value: string) {
    this.dataCourier.vehicleType = value;
  }

  onOpenSelectBank() {
    this.isOpenBank = true;
  }

  onCloseSelectBank() {
    this.isOpenBank = false;
  }

  onSelectBank(key: string, value: string) {
    this.dataCourier.bank.bankId = value;
  }

  partnerList: ClientPartnerOptions[] = [];
  filterPartnerList = debounce(async (search: string) => {
    const response = await PartnerController.fetchListPartnerOptions({
      page: 1,
      limit: 10,
      search: search,
      type: this.partnerType
    });
    this.partnerList = response;
  }, 250);

  formatPlateNumber(value: string) {
    return value.toUpperCase().replace(" ", "");
  }

  formatNumber(value: string) {
    return formatInputNumberOnlyV2(value);
  }

  validatePhone(value: string) {
    this.error.phoneNumber = ValidateMsisdn(value).error;
  }

  validateCourierType() {
    this.error.courierType = !this.dataCourier.courierType;
    if (this.dataCourier.courierType) {
      this.filterPartnerList("");
    }
  }

  validateVehicleNumber() {
    this.error.vehiclePlate = validatePlateNumber(
      this.dataCourier.vehiclePlate
    );
  }

  validateBankAccount() {
    this.error.bankAccount = !/^.{10,16}$/.test(
      this.dataCourier.bank.bankAccount
    );
  }

  onSaveCourier() {
    if (this.isEdit) {
      this.showModal = true;
      this.isModalConfirmation = true;
      return;
    }
    this.onCreateCourier();
  }

  onCloseModal() {
    this.modalConfirmLogout = false;
    this.showModal = false;
  }

  async onCreateCourier() {
    this.onCloseModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    try {
      await CourierManagementController.createCourier(
        new ApiRequestCourierManagementCreate({
          payload: new CourierManagementDetail({
            ...this.dataCourier,
            phoneNumber: `+62${this.dataCourier.phoneNumber}`
          })
        })
      );
      this.showModal = true;
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(
          error,
          "Gagal Menambahkan Kurir",
          this.onCreateCourier
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  async onEditCourier() {
    this.isModalConfirmation = false;
    this.onCloseModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    try {
      await CourierManagementController.editCourier(
        new ApiRequestCourierManagementCreate({
          payload: new CourierManagementDetail(this.dataCourier)
        })
      );
      this.showModal = true;
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(error, "Gagal Mengubah Kurir", this.onEditCourier)
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  goToWhatsapp() {
    if (this.dataCourier.phoneNumber) {
      const phoneFormat = this.dataCourier.phoneNumber.replace(/\+/g, "");
      window.open(
        `https://api.whatsapp.com/send?phone=${phoneFormat}`,
        "_blank"
      );
    }
  }

  onChecked() {
    this.dataCourier.courierIsCod = !this.dataCourier.courierIsCod;
  }

  formatLastActive(isoDate: string): string {
    const target = moment(isoDate).utcOffset(7); // +07:00
    const now = moment().utcOffset(7);

    const isToday = now.isSame(target, 'day');
    const prefix = isToday
      ? 'Terakhir aktif hari ini'
      : 'Terakhir aktif ' + target.format('D MMM YYYY');

    return `${prefix}, ${target.format('H:mm')} WIB`;
  }

  eligibleListPerangkat() {
    return FlagsPermissionCourierManagement.permission_courier_management_eligible_device_connect.isEnabled();
  }
}
</script>
